// Python week 16, day 5 — watching for changes: snapshots with a stable key, the comparison and its threshold, a new layout, what "gone" means, messages worth reading, running with nobody watching.
// Checked 2026-12-29 on Python 3.14 with beautifulsoup4 4.15.0 and shop_site.py (days 1, 2 and 3).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('مراقبة التغيرات', 'Watching for changes'),
  goal: B('تحفظ لقطة في كل مرة، وتقارنها بما قبلها، وترسل رسالة حين يستحق الأمر فقط، ولا يخدعك تصميم جديد للموقع.',
    'You keep a snapshot each time, compare it with the one before, send a message only when it is worth it, and are not fooled by a new layout of the site.'),
  learn: [
    L(B('لقطة لها مفتاح ثابت', 'A snapshot with a steady key'),
      B('المراقب ثلاث خطوات: **اجمع** الآن، **قارن** بالمرة الماضية، **أخبر** بالفرق. والخطوة الأولى كتبتها في الأيام الماضية.\n\nاللقطة ملف JSON فيه ما رأيته في لحظة: وقتها، ولكل منتج اسمه وسعره. والمهم **المفتاح** الذي يعرف به البرنامج أن هذا المنتج هو نفسه منتج الأمس:\n\n- **رقم الصنف** (SKU) إن وُجد، أو **مسار الرابط** مثل `/item/7.html`. ثابتان.\n- **الاسم** سيئ: يضيفون إليه «عرض خاص»، فيظهر عندك منتج جديد ومنتج اختفى.\n- **الترتيب في القائمة** أسوأ: منتج جديد في الأول يزيح الباقي كله.\n\nوالسعر **نص** في JSON كما تعلمت: `"34.00"`، ثم `Decimal` عند القراءة. و`null` حين لا سعر.\n\nواحفظ كل لقطة في ملف باسم وقتها، ولا تكتب فوق القديم: عندك بعد شهر تاريخ أسعار كامل، ترسمه في الأسبوع العشرين. واسم يبدأ بالسنة يجعل الترتيب الأبجدي هو ترتيب الزمن.',
        'A watcher has three steps: **gather** now, **compare** with the last time, **tell** the difference. You wrote the first step in the last days.\n\nA snapshot is a JSON file with what you saw at one moment: its time, and the name and price of each product. What matters is the **key**, by which the program knows that this product is the same as yesterday’s:\n\n- **The item number** (SKU) if there is one, or the **path of the link**, such as `/item/7.html`. Both are steady.\n- **The name** is bad: they add “special offer” to it, and you see one new product and one that is gone.\n- **The place in the list** is worse: a new product at the top moves all of the rest.\n\nThe price is a **text** in the JSON as you learned: `"34.00"`, and then a `Decimal` when you read it. It is `null` when there is no price.\n\nKeep each snapshot in a file named by its time, and do not write over the old one: after a month you have a full history of prices, to draw in week 20. A name that starts with the year makes the order of the alphabet the order of time.'),
      `import json
import os
from datetime import datetime, timezone
from decimal import Decimal
from pathlib import Path

def save(folder, items, now=None):
    """items: {key: {"name": ..., "price": Decimal or None}}"""
    now = now or datetime.now(timezone.utc)
    folder = Path(folder)
    folder.mkdir(exist_ok=True)
    rows = {key: item | {"price": None if item["price"] is None else str(item["price"])} for key, item in items.items()}
    path = folder / now.strftime("%Y-%m-%dT%H%M%SZ.json")
    draft = path.with_suffix(".tmp")
    draft.write_text(json.dumps({"taken_at": now.isoformat(), "items": rows}, ensure_ascii=False, indent=1), encoding="utf-8")
    os.replace(draft, path)
    return path

def last(folder):
    """The items of the newest snapshot, or None on the first run."""
    files = sorted(Path(folder).glob("*.json"))
    if not files:
        return None
    rows = json.loads(files[-1].read_text(encoding="utf-8"))["items"]
    return {key: item | {"price": None if item["price"] is None else Decimal(item["price"])} for key, item in rows.items()}

print(last("snaps"))
print(save("snaps", {"/item/3.html": {"name": "حقيبة ظهر", "price": Decimal("42.50")}}, datetime(2027, 1, 4, 6, 0, tzinfo=timezone.utc)).name)
print(save("snaps", {"/item/3.html": {"name": "حقيبة ظهر", "price": Decimal("34.00")}, "/item/7.html": {"name": "Stapler", "price": None}},
           datetime(2027, 1, 5, 6, 0, tzinfo=timezone.utc)).name)
print(last("snaps"))`,
      B('اسم ملف مثل `5-1-2027.json`. ترتيبه الأبجدي يخلط الأيام والشهور، فتقارن بلقطة خاطئة.', 'A file name such as `5-1-2027.json`. The order of the alphabet mixes the days and months, and you compare with the wrong snapshot.'), { run: 1 }),
    L(B('المقارنة، وحد «يستحق»', 'The comparison, and what is “worth it”'),
      B('المفاتيح مجموعات، فالمقارنة سطران: `new.keys() - old.keys()` ما ظهر، و`old.keys() - new.keys()` ما غاب. وما في الاثنين تقارن سعره.\n\n**لا تخبر بكل فرق.** هللة واحدة ليست خبراً. ضع حداً: نسبة مثل 2%، ومبلغاً مثل ريال. ويكفي أن يبلغ أحدهما أو تشترط الاثنين، حسب بضاعتك.\n\n**وفخ الحد:** سعر يزيد 1% كل يوم لا يبلغ الحد أبداً، وبعد شهر زاد الثلث دون أن تعلم. السبب أنك تقارن بـ**الأمس**. والحل أن تقارن بـ**آخر سعر أخبرت به**، وتحفظه في ملف وحده. لا يتغير إلا حين تخبر.\n\n**و`None` ليست صفراً.** منتج كان بسعر ثم صار «عند الطلب» خبر من نوع آخر: اكتبه «لم يعد له سعر»، لا «انخفض 100%».\n\nوفي **أول تشغيل** لا يوجد ما تقارن به. لا ترسل ألف «منتج جديد»: احفظ، وقل «بدأت المراقبة».',
        'Keys are sets, so the comparison is two lines: `new.keys() - old.keys()` is what came, and `old.keys() - new.keys()` is what is missing. For those in both you compare the price.\n\n**Do not tell every difference.** One halala is no news. Set a threshold: a percentage such as 2%, and an amount such as one riyal. Either of them may be enough, or you may ask for both, as fits your goods.\n\n**The trap in a threshold:** a price that goes up 1% every day never gets to it, and after a month it is up by a third without you knowing. The reason is that you compare with **yesterday**. The answer is to compare with **the last price that you told**, kept in a file of its own. It changes only when you tell.\n\n**And `None` is not zero.** A product that had a price and is now “on request” is news of another kind: write “has no price any more”, and not “down 100%”.\n\nOn the **first run** there is nothing to compare with. Do not send a thousand “new product” lines: save, and say “the watch has started”.'),
      `from decimal import Decimal

def compare(told, now, percent=Decimal(2), amount=Decimal(1)):
    """told: the last price that was reported for each key. Returns (new, missing, changed)."""
    new = sorted(now.keys() - told.keys())
    missing = sorted(told.keys() - now.keys())
    changed = []
    for key in sorted(told.keys() & now.keys()):
        before, after = told[key], now[key]
        if before == after:
            continue
        if before is None or after is None:
            changed.append((key, before, after))
        elif abs(after - before) >= amount and abs(after - before) * 100 >= before * percent:
            changed.append((key, before, after))
    return new, missing, changed

D = Decimal
told = {"bag": D("42.50"), "chair": D("117.50"), "mouse": D("167.50"), "tape": D("230.00"), "clock": D("255.00")}
now = {"bag": D("34.00"), "chair": D("129.90"), "mouse": D("167.51"), "clock": None, "headset": D("1249.00")}
print(compare(told, now))

# 1% more every day for thirty days
for name in ("yesterday", "last told"):
    price, reference, messages = D("100"), D("100"), 0
    for day in range(30):
        price = (price * D("1.01")).quantize(D("0.01"))
        if compare({"x": reference}, {"x": price})[2]:
            messages += 1
            reference = price
        elif name == "yesterday":
            reference = price
    print(f"compared with {name}: {messages} messages, the price went from 100 to {price}")`,
      B('حساب النسبة من السعر الجديد. الانخفاض من 100 إلى 80 هو 20%، لا 25%. اقسم على **القديم**.', 'Working out the percentage from the new price. From 100 to 80 is down 20%, and not 25%. Divide by the **old** one.'), { run: 1 }),
    L(B('حين يغيّر الموقع تصميمه', 'When the site changes its layout'),
      B('سيحدث هذا. وأخطر ما فيه أنه **بلا خطأ**: `select` تعيد قائمة فارغة، والبرنامج يحفظ لقطة فيها صفر منتج، ويرسل «اختفى 20 منتجاً». ثم يصلحون الموقع فيرسل «20 منتجاً جديداً».\n\n**الحارس قبل الحفظ.** قارن بالمعتاد، أي باللقطة الماضية:\n\n- العدد أقل من نصف المعتاد؟ توقف.\n- أكثر من خُمس المنتجات فقد سعره؟ توقف.\n\nوتوقف تعني: لا تحفظ لقطة، ولا ترسل رسالة أسعار، بل رسالة **إلى صاحب البرنامج**: «الموقع تغير، انظر في الكود»، ومعها الصفحة محفوظة في ملف. واللقطة الجيدة الأخيرة باقية كما هي.\n\n**ومحددات احتياطية** تؤخر الانكسار: قائمة تجربها بالترتيب، `ld+json` ثم `.price` ثم `[data-role=amount]`. واكتب في السجل أيها نجح: إذا صار البرنامج يعمل بالاحتياطي، فالأصلي مات وأنت لا تدري.\n\nولا تكتب محدداً يصف الطريق كله، مثل `body > main > div:nth-child(3) > p`. يكسره أي سطر إعلان.',
        'It will happen. The worst of it is that there is **no error**: `select` returns an empty list, the program saves a snapshot with no products, and sends “20 products are gone”. Then they repair the site, and it sends “20 new products”.\n\n**A guard before the saving.** Compare with what is usual, which is the last snapshot:\n\n- Is the count under half of the usual one? Stop.\n- Has more than a fifth of the products lost its price? Stop.\n\nTo stop means: save no snapshot and send no message about prices, but a message **to the owner of the program**: “the site has changed, look at the code”, with the page kept in a file. The last good snapshot stays as it is.\n\n**Fallback selectors** put the break off: a list that you try in order, `ld+json`, then `.price`, then `[data-role=amount]`. Write in the log which one worked: if the program now lives on the fallback, the first is dead and you do not know it.\n\nDo not write a selector that describes the whole road, such as `body > main > div:nth-child(3) > p`. Any line of advertising breaks it.'),
      `import re
from decimal import Decimal
from bs4 import BeautifulSoup

PRICE = [".price", "[data-role=amount]"]                  # tried in this order

def read(html):
    """{path: price}, and which selector gave each price."""
    items, used = {}, {}
    for card in BeautifulSoup(html, "html.parser").select("article.product"):
        price = None
        for selector in PRICE:
            tag = card.select_one(selector)
            if tag:
                number = re.search(r"\\d[\\d,]*\\.\\d\\d", tag.get_text())
                price = Decimal(number[0].replace(",", "")) if number else None
                used[selector] = used.get(selector, 0) + 1
                break
        items[card.a["href"]] = price
    return items, used

def guard(now, usual):
    """The reasons not to believe what was read. An empty list means: go on."""
    reasons = []
    if len(now) < len(usual) / 2:
        reasons.append(f"{len(now)} products, usually {len(usual)}")
    lost = [k for k in now if now[k] is None and usual.get(k) is not None]
    if len(lost) > len(now) / 5:
        reasons.append(f"{len(lost)} of {len(now)} lost their price")
    return reasons

card = '<article class="product"><a href="/{0}">x</a>{1}</article>'
old = "".join(card.format(n, f'<p class="price">SAR {n}.00</p>') for n in range(1, 6))
usual, used = read(old)
print(len(usual), used)
for title, page in (("second layout", old.replace('p class="price"', 'div data-role="amount"')),
                    ("third layout", old.replace('class="price"', 'class="css-9x"')),
                    ("all new", old.replace("article", "section"))):
    now, used = read(page)
    print(f"{title}: {used} {guard(now, usual) or 'fine'}")`,
      B('حارس بعدد ثابت مثل `if len(items) < 10`. يصير خاطئاً حين يكبر المتجر أو يصغر. قارن بالمعتاد.', 'A guard with a fixed number, such as `if len(items) < 10`. It becomes wrong when the shop grows or shrinks. Compare with the usual.'), { run: 1 }),
    L(B('هل اختفى حقاً؟ ورسالة تُقرأ', 'Is it really gone? And a message that is read'),
      B('**«اختفى» أصعب الأخبار إثباتاً.** ربما فشلت صفحة واحدة من القائمة، أو انتقل المنتج من صفحة إلى أخرى وأنت تقرأ. فلا تقل «اختفى» إلا إذا:\n\n- نجح المرور على **كل** الصفحات هذه المرة، و\n- غاب مرتين متتاليتين. احفظ عداداً لكل مفتاح غائب، ويعود إلى الصفر إذا ظهر.\n\n**والرسالة لإنسان مشغول:**\n\n- الأهم أولاً: الخلاصة في السطر الأول، «3 تغيرات في الأسعار».\n- السعر قبل وبعد والنسبة، والرابط.\n- عشرة أسطر على الأكثر، ثم «و14 غيرها»، والباقي في التقرير.\n- **رسالة واحدة** في كل مرور، لا رسالة لكل منتج.\n- لا شيء تغير؟ لا رسالة.\n\nمن تصله عشرون رسالة في اليوم يكتم الصوت، ثم تفوته المهمة. اسمه **إرهاق التنبيه**.\n\n**لكن الصمت له معنيان**: لا جديد، أو البرنامج مات. فأرسل مرة في الأسبوع سطراً: «أعمل، 28 مروراً، آخرها اليوم 06:00». وعطل مستمر يُخبَر به مرة حين يبدأ، ومرة حين ينتهي، كما في الأسبوع 13.',
        '**“Gone” is the hardest news to prove.** Maybe one page of the list failed, or the product moved from one page to another while you were reading. So do not say “gone” unless:\n\n- the walk went through **all** of the pages this time, and\n- it was missing twice in a row. Keep a counter for each missing key, which goes back to zero if it shows.\n\n**The message is for a busy person:**\n\n- What matters comes first: the sum in line one, “3 price changes”.\n- The price before and after, the percentage, and the link.\n- Ten lines at most, then “and 14 more”, with the rest in the report.\n- **One message** for each walk, not one for each product.\n- Nothing changed? No message.\n\nA person who gets twenty messages a day turns the sound off, and then misses the one that matters. It is called **alert fatigue**.\n\n**But silence has two meanings**: nothing new, or the program is dead. So send a line once a week: “I am working, 28 walks, the last today at 06:00”. A trouble that goes on is told once when it starts and once when it ends, as in week 13.'),
      `from decimal import Decimal

def update_missing(counts, known, seen, complete, after=2):
    """counts: {key: times in a row it was missing}. Returns (the new counts, the keys that are gone)."""
    if not complete:                                     # a page failed: say nothing about what is missing
        return counts, []
    counts = {key: counts.get(key, 0) + 1 for key in known - seen}
    return counts, sorted(key for key, times in counts.items() if times == after)

def message(changed, added, gone, limit=10):
    """One message, or None if there is nothing to tell. The biggest change comes first."""
    def percent(row):
        return (row[2] - row[1]) * 100 / row[1]
    changed = sorted(changed, key=lambda row: -abs(percent(row)))
    lines = [f"{'↓' if after < before else '↑'} {name}: {before} → {after} ({percent((name, before, after)):+.0f}%)" for name, before, after in changed]
    lines += [f"new: {name}" for name in added] + [f"gone: {name}" for name in gone]
    if not lines:
        return None
    rest = len(lines) - limit
    return "\\n".join([f"{len(changed)} price changes, {len(added)} new, {len(gone)} gone", *lines[:limit]] + ([f"and {rest} more"] if rest > 0 else []))

counts, known = {}, {"a", "b", "c"}
for seen, complete in (({"a", "b"}, True), ({"a"}, False), ({"a", "b"}, True), ({"a", "b"}, True)):
    counts, gone = update_missing(counts, known, seen, complete)
    print(counts, gone)

D = Decimal
print(message([("Chair", D("117.50"), D("129.90")), ("Bag", D("42.50"), D("34.00"))], ["Headset"], ["Envelope"], limit=3))
print(message([], [], []))`,
      B('«غيرها» بلا عدد. فرق بين «و2 غيرها» و«و300 غيرها»: الثانية تعني أن شيئاً انكسر.', '“And more” with no number. “And 2 more” is not the same as “and 300 more”: the second means that something broke.'), { run: 1 }),
    L(B('يعمل ولا أحد يراقبه', 'It works with nobody watching'),
      B('المراقب يعمل كل ست ساعات وحده: بمجدول المهام في ويندوز، أو `cron` في لينكس، وتجدهما في الأسبوع العشرين. أو يرسل نتيجته JSON إلى Webhook في n8n، وهي توزعها. وقبل أن تجدوله راجع خمسة أشياء:\n\n1. **المسارات من مكان الملف**: `Path(__file__).parent`. المجدول يبدأ من مجلد آخر.\n2. **سجل في ملف**: لا نافذة ترى فيها `print`. استعمل `logging`.\n3. **رمز الخروج**: `sys.exit(1)` عند الفشل، فيعرف المجدول أنه فشل.\n4. **واحد فقط في الوقت نفسه**: مرور طويل قد يبدأ التالي قبل أن ينتهي. ملف قفل يُصنع بـ `open(path, "x")`، التي تفشل إذا كان موجوداً. وقفل قديم من برنامج مات يُتجاوز بعد مدة.\n5. **ليس على رأس الساعة**: الجميع يبدأ في 06:00:00. اختر 06:17.\n\n**وكم مرة؟** بقدر ما تحتاج، لا بقدر ما تستطيع. إذا كنت تقرر مرة في اليوم، فمرور واحد في اليوم يكفي.',
        'A watcher runs by itself every six hours: with the Task Scheduler in Windows, or `cron` in Linux, which come in week 20. Or it sends its result as JSON to a Webhook in n8n, which passes it on. Before you schedule it, go through five things:\n\n1. **Paths from the place of the file**: `Path(__file__).parent`. The scheduler starts in another folder.\n2. **A log in a file**: there is no window to see a `print` in. Use `logging`.\n3. **The exit code**: `sys.exit(1)` when it fails, so that the scheduler knows.\n4. **One at a time**: a long walk may not be over when the next one starts. A lock file is made with `open(path, "x")`, which fails if it is there. An old lock from a program that died is passed over after a time.\n5. **Not on the hour**: everybody starts at 06:00:00. Choose 06:17.\n\n**How often?** As often as you need, not as often as you can. If you decide once a day, one walk a day is enough.'),
      `import os
import time
from contextlib import contextmanager
from pathlib import Path

class Busy(Exception):
    pass

@contextmanager
def only_one(path, too_old=3600):
    """A lock file: the second copy of the program stops at once."""
    path = Path(path)
    if path.exists() and time.time() - path.stat().st_mtime > too_old:
        path.unlink(missing_ok=True)                     # left by a program that died
    try:
        with open(path, "x", encoding="utf-8") as f:     # "x": fails if the file is there
            f.write(str(os.getpid()))
    except FileExistsError:
        raise Busy(f"another copy is working: {path}") from None
    try:
        yield
    finally:
        path.unlink(missing_ok=True)

with only_one("watch.lock"):
    print("first copy: working")
    try:
        with only_one("watch.lock"):
            print("never here")
    except Busy as e:
        print("second copy:", e)
print("free again:", not Path("watch.lock").exists())

Path("watch.lock").write_text("999", encoding="utf-8")    # a program died two hours ago
os.utime("watch.lock", (time.time() - 7200,) * 2)
with only_one("watch.lock"):
    print("the old lock was passed over")`,
      B('`except Exception: pass` حول البرنامج كله «حتى لا يتوقف». يصير صامتاً، ولا تعرف أنه لم يعمل منذ شهر.', '`except Exception: pass` around the whole program “so that it does not stop”. It becomes silent, and you do not know that it has not worked for a month.'), { run: 1 })
  ],
  practice: [
    P('شغّل موقع التدريب ليوم 1 واحفظ لقطة، ثم ليوم 2 واحفظ لقطة ثانية وقارن.', 'Run the practice site for day 1 and save a snapshot, then for day 2, save a second one and compare.', 'منتج جديد، ومنتج غائب، وسعران تغيرا، وثالث تغير بهللة فلا يُذكر.', 'One new product, one missing, two prices that changed, and a third that moved by one halala and is not told.'),
    P('شغّله ليوم 3 دون أن تعدل المحددات.', 'Run it for day 3 without changing your selectors.', 'الحارس يوقف: 20 منتجاً بلا سعر. واللقطة الأخيرة كما هي.', 'The guard stops it: 20 products with no price. The last snapshot is as it was.'),
    P('أضف محدداً احتياطياً ليوم 3 وأعد.', 'Add a fallback selector for day 3 and run it again.', 'لا رسالة: الأسعار هي أسعار يوم 2. والسجل يقول إن الاحتياطي هو الذي عمل.', 'No message: the prices are those of day 2. The log says that the fallback did the work.'),
    P('غيّر المفتاح من الرابط إلى الاسم المقطوع في القائمة، وقارن اليومين.', 'Change the key from the link to the shortened name in the list, and compare the two days.', 'منتجان قد يبدآن بالأحرف نفسها فيضيع أحدهما. ولهذا المفتاح هو الرابط.', 'Two products may start with the same letters, and one is lost. This is why the key is the link.'),
    P('اكتب الرسالة التي تريد أن تصلك عن خمسة منتجات تهمك، بيدك أولاً.', 'Write by hand the message that you want to get about five products you care about.', 'أقل من ستة أسطر، وتعرف منها هل تفتح الرابط أم لا.', 'Fewer than six lines, and you know from it whether to open the link.'),
    P('شغّل برنامجك من مجلد آخر: `python C:\\path\\watch.py`.', 'Run your program from another folder: `python C:\\path\\watch.py`.', 'إذا ظهرت مجلدات اللقطات في المكان الجديد، فمساراتك لا تبدأ من `__file__`.', 'If the snapshot folders show up in the new place, your paths do not start from `__file__`.')
  ],
  drills: [
    D(B('اكتب `diff(old, new)`: قاموسان من المفتاح إلى السعر. تعيد ثلاث قوائم مرتبة: ما ظهر، وما غاب، وما تغير سعره `(المفتاح, قبل, بعد)`.', 'Write `diff(old, new)`: two dictionaries from a key to a price. It returns three sorted lists: what came, what is missing, and what changed price as `(key, before, after)`.'),
      'def diff(old, new):\n    changed = [(k, old[k], new[k]) for k in old]\n    return [], [], changed\n',
      { test: 'assert diff({"b": 5, "a": 3, "c": 9}, {"d": 1, "b": 4, "c": 9, "e": 2}) == (["d", "e"], ["a"], [("b", 5, 4)])\nassert diff({}, {}) == ([], [], [])\nassert diff({"a": None, "b": 2}, {"a": 3, "b": None}) == ([], [], [("a", None, 3), ("b", 2, None)])' },
      [B('`new.keys() - old.keys()` مجموعة، فرتّبها بـ `sorted`.', '`new.keys() - old.keys()` is a set, so sort it with `sorted`.'), B('المشترك: `old.keys() & new.keys()`.', 'In both: `old.keys() & new.keys()`.')],
      'def diff(old, new):\n    added = sorted(new.keys() - old.keys())\n    missing = sorted(old.keys() - new.keys())\n    changed = [(k, old[k], new[k]) for k in sorted(old.keys() & new.keys()) if old[k] != new[k]]\n    return added, missing, changed\n'),
    D(B('اكتب `worth_telling(before, after, percent)`: هل يستحق التغير رسالة؟ نعم إذا بلغ `percent` في المئة من السعر **القديم** صعوداً أو نزولاً، أو إذا ظهر السعر أو اختفى (`None`). وإذا كان القديم صفراً فأي تغير يستحق.', 'Write `worth_telling(before, after, percent)`: is the change worth a message? Yes if it is at least `percent` per cent of the **old** price, up or down, or if the price came or went (`None`). If the old one is zero, any change is worth it.'),
      'def worth_telling(before, after, percent):\n    return (after - before) / after * 100 > percent\n',
      { test: 'from decimal import Decimal as Dec\nassert worth_telling(Dec(100), Dec(95), 5) is True, "exactly 5% down"\nassert worth_telling(Dec(100), Dec("95.01"), 5) is False\nassert worth_telling(Dec(100), Dec(105), 5) is True\nassert worth_telling(None, Dec(5), 5) is True and worth_telling(Dec(5), None, 5) is True\nassert worth_telling(None, None, 5) is False and worth_telling(Dec(0), Dec(0), 5) is False\nassert worth_telling(Dec(0), Dec(1), 5) is True' },
      [B('المتساويان أولاً، ثم `None`، ثم الحساب.', 'Equal ones first, then `None`, then the sum.'), B('بلا قسمة: `abs(after - before) * 100 >= before * percent`.', 'With no division: `abs(after - before) * 100 >= before * percent`.')],
      'def worth_telling(before, after, percent):\n    if before == after:\n        return False\n    if before is None or after is None:\n        return True\n    return abs(after - before) * 100 >= before * percent\n'),
    D(B('اكتب `first_match(find, selectors)`: `find(selector)` تعيد نصاً أو `None`. تجرب المحددات بالترتيب، وتعيد `(النص بلا مسافات في طرفيه, المحدد)` لأول نص غير فارغ، أو `(None, None)`.', 'Write `first_match(find, selectors)`: `find(selector)` returns a text or `None`. It tries the selectors in order, and returns `(the text with no spaces at its ends, the selector)` for the first text that is not empty, or `(None, None)`.'),
      'def first_match(find, selectors):\n    return find(selectors[0]), selectors[0]\n',
      { test: 'page = {".old": None, ".price": "  ", "[data-role=amount]": " SAR 5.00 ", ".last": "x"}\nassert first_match(page.get, [".old", ".price", "[data-role=amount]", ".last"]) == ("SAR 5.00", "[data-role=amount]")\nassert first_match(page.get, [".old"]) == (None, None)\nassert first_match(page.get, []) == (None, None)\nasked = []\nfirst_match(lambda s: asked.append(s) or "a", ["1", "2"])\nassert asked == ["1"], "stop at the first one that works"' },
      [B('`text = (find(selector) or "").strip()` تعالج `None` والفراغ معاً.', '`text = (find(selector) or "").strip()` deals with `None` and with spaces together.')],
      'def first_match(find, selectors):\n    for selector in selectors:\n        text = (find(selector) or "").strip()\n        if text:\n            return text, selector\n    return None, None\n'),
    D(B('اكتب `guard(now, usual)`: قاموسان من المفتاح إلى السعر. تعيد `"count"` إذا كان العدد أقل من نصف المعتاد، وإلا `"prices"` إذا كان **أكثر من** خُمس منتجات الآن بلا سعر وكان لها سعر، وإلا `None`. وفي أول تشغيل `usual` فارغ: تعيد `"count"` إذا لم نجد شيئاً.', 'Write `guard(now, usual)`: two dictionaries from a key to a price. It returns `"count"` if there are fewer than half of the usual, or else `"prices"` if **more than** a fifth of the products now have no price and used to have one, or else `None`. On the first run `usual` is empty: it returns `"count"` if we found nothing.'),
      'def guard(now, usual):\n    if len(now) < 10:\n        return "count"\n    return None\n',
      { test: 'usual = {n: n + 1 for n in range(10)}\nassert guard(usual, usual) is None\nassert guard({n: 1 for n in range(5)}, usual) is None, "exactly half"\nassert guard({n: 1 for n in range(4)}, usual) == "count"\nassert guard({}, {}) == "count"\nassert guard({1: 5}, {}) is None\nassert guard(usual | {1: None, 2: None}, usual) is None, "exactly a fifth"\nassert guard(usual | {1: None, 2: None, 3: None}, usual) == "prices"\nno_price = {n: None for n in range(10)}\nassert guard(no_price, no_price) is None, "they never had one"' },
      [B('`if not now or len(now) * 2 < len(usual)`', '`if not now or len(now) * 2 < len(usual)`'), B('`usual.get(key) is not None` تقول إن السعر كان موجوداً.', '`usual.get(key) is not None` says that there was a price.')],
      'def guard(now, usual):\n    if not now or len(now) * 2 < len(usual):\n        return "count"\n    lost = sum(price is None and usual.get(key) is not None for key, price in now.items())\n    return "prices" if lost * 5 > len(now) else None\n'),
    D(B('اكتب `missing_twice(counts, known, seen)`: `counts` كم مرة متتالية غاب كل مفتاح. تعيد `(العدادات الجديدة, قائمة مرتبة بما غاب للمرة الثانية الآن)`. ومن ظهر يخرج من العدادات، ومن قيل عنه مرة لا يُقال ثانية.', 'Write `missing_twice(counts, known, seen)`: `counts` is how many times in a row each key was missing. It returns `(the new counts, a sorted list of those missing for the second time now)`. One that shows leaves the counts, and one that was told is not told again.'),
      'def missing_twice(counts, known, seen):\n    for key in known - seen:\n        counts[key] = counts.get(key, 0) + 1\n    return counts, [k for k in counts if counts[k] >= 2]\n',
      { test: 'known = {"a", "b", "c"}\nfirst = {}\nc1, gone = missing_twice(first, known, {"a"})\nassert c1 == {"b": 1, "c": 1} and gone == []\nassert first == {}, "do not change what you were given"\nc2, gone = missing_twice(c1, known, {"a", "c"})\nassert c2 == {"b": 2} and gone == ["b"]\nc3, gone = missing_twice(c2, known, {"a"})\nassert c3 == {"b": 3, "c": 1} and gone == [], "told once"\nassert missing_twice({"c": 1, "b": 1}, known, {"a"})[1] == ["b", "c"]' },
      [B('ابنِ قاموساً جديداً من `known - seen`، فيخرج من ظهر وحده.', 'Build a new dictionary from `known - seen`, and those that show leave by themselves.'), B('`times == 2`، لا `>= 2`.', '`times == 2`, and not `>= 2`.')],
      'def missing_twice(counts, known, seen):\n    counts = {key: counts.get(key, 0) + 1 for key in known - seen}\n    return counts, sorted(key for key, times in counts.items() if times == 2)\n')
  ],
  code: [
    C(B('آخر سعر أخبرت به، في ملف', 'The last price told, in a file'), `import json
import os
from decimal import Decimal
from pathlib import Path

class Told:
    """told.json: the price of each key when you last sent a message about it."""
    def __init__(self, path):
        self.path = Path(path)
        rows = json.loads(self.path.read_text(encoding="utf-8")) if self.path.exists() else {}
        self.first_run = not self.path.exists()
        self.prices = {key: None if price is None else Decimal(price) for key, price in rows.items()}

    def save(self):
        """Call it only after the message has gone out."""
        rows = {key: None if price is None else str(price) for key, price in self.prices.items()}
        draft = self.path.with_suffix(".tmp")
        draft.write_text(json.dumps(rows, ensure_ascii=False, indent=1), encoding="utf-8")
        os.replace(draft, self.path)

told = Told("told.json")
print("first run:", told.first_run)
told.prices["/item/3.html"] = Decimal("34.00")
told.save()
print(Told("told.json").first_run, Told("told.json").prices)`),
    C(B('هيكل برنامج يعمل وحده', 'The frame of a program that runs by itself'), `import logging
import sys
from pathlib import Path

HERE = Path(__file__).parent if "__file__" in globals() else Path(".")   # never the folder it was started from
log = logging.getLogger("watch")

def run():
    """The whole work. Returns a short line for the log."""
    return "20 products, 2 changes, 1 message"

def main():
    logging.basicConfig(filename=HERE / "watch.log", encoding="utf-8", level=logging.INFO, force=True,
                        format="%(asctime)s %(levelname)s %(message)s")
    try:
        log.info("done: %s", run())
        return 0
    except Exception:
        log.exception("the walk failed")                  # the whole traceback goes into the log
        return 1

if __name__ == "__main__":
    code = main()
    print("exit code:", code)
    if code:
        sys.exit(code)`)
  ],
  words: [
    W('snapshot', 'صورة من البيانات في لحظة معينة', 'a picture of the data at one moment', 'Save a snapshot after every walk.'),
    W('threshold', 'الحد الذي يستحق بعده التغير رسالة', 'the limit from which a change is worth a message', 'The threshold is two per cent.'),
    W('sanity check', 'فحص سريع: هل هذه النتيجة معقولة أصلاً؟', 'a quick check: can this result be true at all?', 'The sanity check stopped the empty list.'),
    W('fallback selector', 'محدد تجربه حين لا يجد الأول شيئاً', 'a selector that you try when the first one finds nothing', 'The fallback selector found the price.'),
    W('alert fatigue', 'حين تكثر التنبيهات فلا يقرؤها أحد', 'when there are so many alerts that nobody reads them', 'Twenty messages a day lead to alert fatigue.'),
    W('stale lock', 'ملف قفل تركه برنامج مات قبل أن يحذفه', 'a lock file left by a program that died before deleting it', 'The stale lock was two hours old.')
  ],
  read: [
    R('Python: open() mode "x"', 'https://docs.python.org/3/builtins/functions.html#open', 'الفتح الذي يفشل إذا كان الملف موجوداً، وهو أصل ملف القفل.', 'The way to open that fails if the file is there, which is the base of a lock file.'),
    R('n8n: Webhook node', 'https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/', 'كيف تستقبل n8n نتيجة برنامجك وتوزعها.', 'How n8n receives the result of your program and passes it on.')
  ],
  challenge: B('اجعل مراقبك يتذكر آخر سعر أخبرك به، وجرّبه على ثلاثة أيام من موقع التدريب بالترتيب 1 ثم 2 ثم 2. الرسالة الثانية بعد يوم 2 يجب ألا تأتي، إلا خبر المنتج الذي غاب مرتين. ثم شغّل يوم 3: رسالة واحدة إلى صاحب البرنامج، ولا رسالة أسعار.',
    'Make your watcher remember the last price it told you, and try it on three walks of the practice site in the order 1, 2 and 2. After day 2 there must be no second message, except the news of the product that was missing twice. Then run day 3: one message to the owner of the program, and none about prices.'),
  quiz: [
    Q(B('ما أفضل مفتاح لمنتج في اللقطة؟', 'What is the best key for a product in a snapshot?'), [B('مسار رابطه أو رقم صنفه', 'The path of its link or its item number'), B('اسمه كما يظهر في القائمة الآن', 'Its name as it shows in the list now'), B('ترتيبه في القائمة', 'Its place in the list'), B('اسمه مع سعره في نص واحد', 'Its name and its price together in one text')], B('الاسم يتغير بكلمة «عرض»، والترتيب يتغير بمنتج جديد. فيظهر لك اختفاء وظهور لم يحدثا.', 'A name changes with the word “offer”, and a place changes with a new product. You would see things come and go that did not.')),
    Q(B('سعر يزيد 1% كل يوم، والحد 2%، ولم تصل رسالة منذ شهر. ما الخطأ؟', 'A price goes up 1% every day, the threshold is 2%, and no message came for a month. What is wrong?'), [B('المقارنة بالأمس، لا بآخر سعر أُخبر به', 'It compares with yesterday, not the last told'), B('الحد صغير جداً، ويجب أن يكون 5% أو أكثر', 'The threshold is too small, and should be 5% or more'), B('السعر محفوظ نصاً فلا تنجح مقارنته', 'The price is kept as a text, so it cannot be compared'), B('اللقطات كثيرة فيقرأ البرنامج أقدمها', 'There are many snapshots, so it reads the oldest')], B('كل يوم فرق صغير لا يبلغ الحد. قارن بما قلته آخر مرة، ولا تغيره إلا حين تخبر.', 'Each day is a small difference under the threshold. Compare with what you told last, and change it only when you tell.')),
    Q(B('جاءتك رسالة «اختفى 20 منتجاً»، والمتجر مفتوح وكل شيء فيه. ما الذي كان ناقصاً؟', 'You got “20 products are gone”, and the shop is open with everything in it. What was not there?'), [B('حارس يفحص العدد قبل الحفظ', 'A guard on the count before the saving'), B('انتظار أطول بين الطلبات إلى الموقع', 'A longer wait between the requests to the site'), B('مخزن للصفحات يبقى يوماً كاملاً', 'A cache of pages that lasts for a whole day'), B('إعادة المحاولة عند الخطأ 503', 'New tries when the site answers 503')], B('تغير التصميم فلم يطابق المحدد شيئاً، ولا خطأ في ذلك عند بايثون. فاسأل أنت: هل هذا معقول؟', 'The layout changed and the selector fitted nothing, which is no error for Python. So you have to ask: can this be true?')),
    Q(B('ماذا يفعل البرنامج حين يوقفه الحارس؟', 'What does the program do when the guard stops it?'), [B('لا يحفظ، ويخبر صاحب البرنامج', 'It saves nothing and tells its owner'), B('يحفظ اللقطة ويكتب فيها ملاحظة', 'It saves the snapshot with a note in it'), B('يحذف اللقطة الماضية ويبدأ من جديد', 'It deletes the last snapshot and starts over'), B('يعيد المرور فوراً حتى ينجح', 'It walks again at once until it works')], B('فتبقى اللقطة الجيدة أساساً للمقارنة بعد أن تصلح الكود.', 'So the good snapshot stays as the base of the comparison after you repair the code.')),
    Q(B('فشلت صفحة واحدة من ثلاث في هذا المرور. ماذا تقول عن الغائب؟', 'One page of three failed in this walk. What do you say about what is missing?'), [B('لا شيء، فالمرور ناقص', 'Nothing, as the walk is not complete'), B('أنه اختفى، فلم يعد في القائمة', 'That it is gone, as it is not in the list'), B('أنه نفد من المخزن مؤقتاً', 'That it is out of stock for now'), B('أن سعره صار صفراً', 'That its price is now zero')], B('ثلث المنتجات لم تره. ولا يُحسب الغياب إلا في مرور كامل، ومرتين.', 'You did not see a third of the products. A miss counts only in a complete walk, and twice.')),
    Q(B('مراقب يرسل فقط حين يتغير شيء، ولم يصل منه شيء منذ ثلاثة أسابيع. ما الذي ينقصه؟', 'A watcher sends only when something changes, and nothing came for three weeks. What does it need?'), [B('سطر أسبوعي يقول إنه يعمل', 'A weekly line that says it is working'), B('رسالة بعد كل مرور دون استثناء', 'A message after every walk, with no exception'), B('حد أصغر حتى تكثر الرسائل', 'A smaller threshold, for more messages'), B('مرور كل دقيقة بدل كل ست ساعات', 'A walk each minute and not every six hours')], B('الصمت له معنيان: لا جديد، أو البرنامج مات. وسطر واحد في الأسبوع يفرق بينهما.', 'Silence has two meanings: nothing new, or the program is dead. One line a week tells them apart.')),
    T(B('انخفض السعر من 80 إلى 60. كم في المئة انخفض؟ اكتب الرقم فقط.', 'A price went down from 80 to 60. By how many per cent? Write only the number.'), ['25', '25%', '-25', '-25%', '25 %'], B('الفرق 20 على القديم 80، أي الربع. ولو قسمت على الجديد لخرج 33.', 'The difference of 20 over the old 80 is a quarter. Dividing by the new one would give 33.'), {}, 'print((80 - 60) * 100 // 80)'),
    T(B('ما وضع الفتح في `open` الذي يفشل إذا كان الملف موجوداً؟ اكتب الحرف.', 'Which mode of `open` fails if the file is already there? Write the letter.'), ['x', '"x"', "'x'"], B('يصنع الملف ويفحص وجوده في خطوة واحدة، فلا تدخل نسختان معاً.', 'It makes the file and checks for it in one step, so two copies do not get in together.')),
    O(B('رتّب مروراً واحداً للمراقب.', 'Put one walk of the watcher in order.'), [B('أخذ القفل', 'Take the lock'), B('جمع المنتجات', 'Gather the products'), B('سؤال الحارس', 'Ask the guard'), B('حفظ اللقطة', 'Save the snapshot'), B('المقارنة بآخر ما قيل', 'Compare with what was last told'), B('إرسال الرسالة', 'Send the message'), B('حفظ ما قيل الآن', 'Save what was told now')], B('ما قيل يُحفظ بعد الإرسال: إذا فشل الإرسال، يُعاد الخبر في المرة القادمة ولا يضيع.', 'What was told is saved after the sending: if the sending fails, the news comes again next time and is not lost.'))
  ]
};
