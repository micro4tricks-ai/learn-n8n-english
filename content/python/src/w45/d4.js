// Python week 45, day 4 — a new version that nobody notices: a table for two versions of the code, four ways to change over, how many requests a canary needs, a release that goes back by itself, and a switch in the program.
// Checked 2027-01-01 with Python 3.14.10 here and in the page. The SQL ran on PostgreSQL 16 with 12,000 rows, and the Caddyfile with Caddy 2.10 and two containers: 95 and 5 of 100 requests; no error among 362 requests when the door was turned first, and 51 errors of 243 when the old one was stopped first.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('نسخة جديدة لا يلاحظها أحد', 'A new version that nobody notices'),
  goal: B('تغيّر جدولاً والنسختان تعملان، وتختار طريقة التبديل بعدد من يتضرر، وتحسب كم طلباً يكفي قبل أن تفتح للجميع، وتكتب نشراً يرجع وحده حتى مع الصمت، وتفصل النشر عن البداية بمفتاح له تاريخ نهاية.',
        'You change a table while two versions work, choose the way to change over by how many are hurt, count how many requests are enough before you open the door to all, write a release that goes back by itself even in silence, and separate the release from the start with a flag that has an end date.'),
  learn: [
    L(B('جدول لنسختين', 'One table for two versions'),
      B('في اليوم الثاني عملت النسختان معاً دقيقة أو دقيقتين. والجدول واحد. تريد أن يصير اسم العمود `mobile` بدل `phone`. سطر SQL واحد؟\n\n```\nrename, v1 and v4 side by side    ERROR: table customers has no column named phone\n```\n\nمنذ تلك اللحظة تقع النسخة القديمة عند كل عميل، وهي ما زالت تخدم الجميع. وإذا رجعت إليها لاحقاً، وقعت أيضاً. **الكود يرجع في ثانية، والجدول لا يرجع.**\n\n**الطريق: وسّع، ثم ضيّق** (expand and contract). أربعة إصدارات صغيرة بدل واحد:\n\n| الخطوة | الجدول | الكود |\n|---|---|---|\n| 1 | أضف `mobile` فارغاً | ‏v1، كما هو |\n| 2 | كما هو | ‏v2 تكتب الاثنين وتقرأ `phone` |\n| 3 | املأ الصفوف القديمة | ‏v3 تقرأ `mobile` |\n| 4 | احذف `phone`، بعد أيام | ‏v4 لا تعرف `phone` |\n\n**القاعدة التي تحكمها:** في كل لحظة تعمل النسخة الحالية والتي قبلها مع الجدول نفسه. جرّب كل جارتين، كما يفعل المثال.\n\nوانظر إلى الخطأين اللذين لا يصيحان:\n\n```\ntoo early: v2 and v3 LOST: the number of Reem\nskipped:   v1 and v3 LOST: the number of Maha\n```\n\n- الأول: v3 تقرأ قبل أن تُملأ الصفوف القديمة. ريم عميلة منذ سنة، ورقمها فارغ.\n- الثاني: قفز أحدهم فوق v2. كتبت v1 مها في `phone` فقط، وv3 لا تراها.\n\nلا خطأ في السجل، ولا رمز 500. فقط أرقام اختفت. لذلك في القالب جزء ثالث **يعدّ** قبل أن تتابع: يجب أن يكون الرقمان صفراً.\n\n**وفي PostgreSQL شيئان آخران:**\n\n- ‏`SET lock_timeout = \'2s\'` قبل كل `ALTER`. بدونه ينتظر الأمر قفلاً، **ويصطف خلفه كل طلب في المتجر**.\n- املأ على دفعات صغيرة. `UPDATE` واحد لمليون صف يقفلها كلها حتى ينتهي.\n\n**متى لا تحتاج إلى هذا؟** لوحة داخلية، وتوقف دقيقة ليلاً مقبول: أوقف، وغيّر، وشغّل. أربعة إصدارات ثمن، فادفعه حين يستحق.',
        'On day two both versions worked side by side for a minute or two. And there is one table. You want the column to be named `mobile` in place of `phone`. One line of SQL?\n\n```\nrename, v1 and v4 side by side    ERROR: table customers has no column named phone\n```\n\nFrom that moment the old version fails for each customer, and it is still serving all of them. And if you go back to it later, it fails as well. **Code goes back in a second, and a table does not.**\n\n**The way: first expand, and then contract.** Four small releases in place of one:\n\n| Step | The table | The code |\n|---|---|---|\n| 1 | add an empty `mobile` | v1, as it is |\n| 2 | as it is | v2 writes both and reads `phone` |\n| 3 | fill the old rows | v3 reads `mobile` |\n| 4 | delete `phone`, days later | v4 does not know `phone` |\n\n**The rule behind it:** at each moment the present version and the one before it work with the same table. Try each pair of neighbours, as the example does.\n\nAnd see the two mistakes that do not shout:\n\n```\ntoo early: v2 and v3 LOST: the number of Reem\nskipped:   v1 and v3 LOST: the number of Maha\n```\n\n- The first: v3 reads before the old rows are filled. Reem has been a customer for a year, and the number is empty.\n- The second: somebody jumped over v2. v1 wrote Maha into `phone` only, and v3 does not see that.\n\nNo error in the log, and no code 500. Just numbers that have gone. So the template has a third part that **counts** before you go on: both numbers have to be zero.\n\n**And with PostgreSQL there are two more things:**\n\n- `SET lock_timeout = \'2s\'` before each `ALTER`. Without it the command waits for a lock, **and each request of the shop lines up behind it**.\n- Fill in small bites. One `UPDATE` for a million rows locks them all until it is done.\n\n**When do you not need this?** A page inside the shop, where a stop of a minute at night is fine: stop, change, start. Four releases are a price, so pay it when it is worth it.'),
      `import sqlite3

def database(steps):
    db = sqlite3.connect(":memory:")
    db.execute("CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, phone TEXT)")
    db.execute("INSERT INTO customers (name, phone) VALUES ('Reem', '0550001111')")
    for step in steps:
        db.execute(step)
    return db

# four versions of the code: how each writes a customer, and how each reads the number
CODE = {
    "v1 knows only phone": ("INSERT INTO customers (name, phone) VALUES (?, ?)", 1, "SELECT phone FROM customers WHERE name = ?"),
    "v2 writes both, reads phone": ("INSERT INTO customers (name, phone, mobile) VALUES (?, ?, ?)", 2, "SELECT phone FROM customers WHERE name = ?"),
    "v3 writes both, reads mobile": ("INSERT INTO customers (name, phone, mobile) VALUES (?, ?, ?)", 2, "SELECT mobile FROM customers WHERE name = ?"),
    "v4 knows only mobile": ("INSERT INTO customers (name, mobile) VALUES (?, ?)", 1, "SELECT mobile FROM customers WHERE name = ?"),
}
ADD, FILL, DROP = "ALTER TABLE customers ADD COLUMN mobile TEXT", "UPDATE customers SET mobile = phone WHERE mobile IS NULL", "ALTER TABLE customers DROP COLUMN phone"

def together(steps, old, new):
    """Both versions work at the same time. Does each find what was there before, and what the other one has just written?"""
    db = database(steps)
    try:
        for who, version in (("Maha", old), ("Fahad", new)):
            write, times, _ = CODE[version]
            db.execute(write, (who, *["0550002222"] * times))
        lost = [who for version in (old, new) for who in ("Reem", "Maha", "Fahad") if db.execute(CODE[version][2], (who,)).fetchone()[0] is None]
        return f"LOST: the number of {', '.join(lost)}" if lost else "fine"
    except sqlite3.OperationalError as error:
        return f"ERROR: {error}"

v1, v2, v3, v4 = CODE
print("in one step")
print("   rename, v1 and v4 side by side   ", together(["ALTER TABLE customers RENAME COLUMN phone TO mobile"], v1, v4))
print("in small steps")
for name, steps, old, new in (("add,       v1 and v2", [ADD], v1, v2), ("too early: v2 and v3", [ADD], v2, v3), ("fill,      v2 and v3", [ADD, FILL], v2, v3),
                              ("skipped:   v1 and v3", [ADD, FILL], v1, v3), ("           v3 and v4", [ADD, FILL], v3, v4), ("drop,      only v4  ", [ADD, FILL, DROP], v4, v4)):
    print(f"   {name}", together(steps, old, new))`,
      B('نُشر تغيير اسم العمود مع الكود في أمر واحد. ظهر خطأ بعد خمس دقائق في مكان آخر تماماً، فرجع الفريق إلى النسخة السابقة. لم تعمل: العمود لم يعد موجوداً. صار خطأ صغير توقفاً لأربعين دقيقة.', 'The new column name and the code went out in a single command. Five minutes later there was a mistake at quite another place, so the team went back to the version before. It did not work: the column had gone. A small mistake became forty minutes without a shop.'), { run: 1 }),
    L(B('أربع طرق للتبديل', 'Four ways to change over'),
      B('في النسخة الجديدة خطأ لم يره أحد. يصيب 8 طلبات من كل مئة. كم عميلاً يتضرر قبل أن ترجع؟ هذا لا يقرره الخطأ، بل **طريقة النشر**:\n\n```\n                                   customers hurt  noticed after  machines\nall at once (one copy)                         48          1 min         1\nblue and green: turn the door                  48          1 min         2\nrolling: one of 4 each minute                  24          1 min      1.25\ncanary: 5% for 10 minutes                       5          4 min      1.05\n```\n\n- **دفعة واحدة:** أوقف وشغّل. بسيط، والرجوع بطيء لأن القديمة توقفت.\n- **أزرق وأخضر:** النسختان كاملتان، والباب يتحول. الرجوع في ثانية. لكن **كل** العملاء يرون الخطأ قبله.\n- **متدحرج (rolling):** نسخ كثيرة، تُبدَّل واحدة بعد أخرى. هذا ما يفعله Kubernetes من نفسه.\n- **تجربة صغيرة (canary):** خمسة في المئة أولاً، وتنظر، ثم الباقي.\n\n**والسطر الأخير في المثال هو الأهم:**\n\n```\n... and nobody looks at it alone               56         11 min\n```\n\nخمسة في المئة، لكن الفريق يراقب **مجموع** الأخطاء في المتجر. ثمانية أخطاء بين ألفي طلب لا تُرى. بعد عشر دقائق فُتح الباب للجميع، فصار هذا أسوأ الخمسة. **التجربة بلا مقارنة ليست تجربة.** قارن نسبة الجديدة بنسبة القديمة، في الدقائق نفسها.\n\n**وعلى خادم واحد؟** القالب `Caddyfile` يفعل الثلاثة برقمين:\n\n```\n100 0   the old one alone\n95 5    a canary\n0 100   the new one alone\n```\n\nجرّبناه مع حاويتين. 95 و5 من كل مئة، بالضبط. ثم أرسلنا طلبات متتابعة أثناء التبديل: وجّهنا الباب ثم أوقفنا القديمة، **فلا خطأ في 362 طلباً**. وحين أوقفنا القديمة قبل أن نوجّه الباب: 51 خطأ.\n\n**وفخ صغير:** اربط **مجلد** الملف بالحاوية، لا الملف وحده. كثير من المحررات تكتب ملفاً جديداً بالاسم نفسه، فتبقى الحاوية تقرأ القديم، و`reload` لا يغيّر شيئاً.\n\n**فأيها لك؟** خادم واحد ومتجر صغير: أزرق وأخضر، ودقيقة 95/5 في المنتصف. أضف الباقي حين يتضرر أحد من غيابه.',
        'The new version has a fault that nobody has seen. It hits 8 of each hundred requests. How many customers are hurt before you go back? It is not the fault that decides this, but **the way of the release**:\n\n```\n                                   customers hurt  noticed after  machines\nall at once (one copy)                         48          1 min         1\nblue and green: turn the door                  48          1 min         2\nrolling: one of 4 each minute                  24          1 min      1.25\ncanary: 5% for 10 minutes                       5          4 min      1.05\n```\n\n- **All at once:** stop and start. It is simple, and the way back is slow, as the old one has stopped.\n- **Blue and green:** both versions are complete, and the door turns. The way back takes a second. But before that, **all** customers see the fault.\n- **Rolling:** many copies, changed one after the other. This is what Kubernetes does by itself.\n- **Canary:** five per cent first, you look, and then the rest.\n\n**And the last line of the example matters the most:**\n\n```\n... and nobody looks at it alone               56         11 min\n```\n\nFive per cent, but the team watches the **total** of all errors in the shop. Eight errors among two thousand requests are not seen. After ten minutes the door opened for everybody, and so this became the worst of the five. **A trial without a comparison is no trial.** Compare the rate of the new one with the rate of the old one, in the same minutes.\n\n**And on a single server?** The template `Caddyfile` does three of them with two numbers:\n\n```\n100 0   the old one alone\n95 5    a canary\n0 100   the new one alone\n```\n\nWe tried it with two containers. 95 and 5 of each hundred, exactly. Then we sent one request after another during the change: we turned the door and then stopped the old one, **and there was no error among 362 requests**. And when we stopped the old one before we turned the door: 51 errors.\n\n**And a small trap:** connect the **folder** of this file to the container, and not the file alone. Many editors write a new file under the same name, so the container goes on reading the old one, and a `reload` changes nothing.\n\n**So which one is for you?** One server and a small shop: blue and green, with a minute of 95/5 in the middle. Add the rest when somebody is hurt because it is missing.'),
      `PER_MINUTE = 200                       # requests
FAULT = 0.08                           # the new version has a fault that hits 8 of 100 requests
BACK = 2                               # minutes until the old version has all of the work again

def release(share_at, alarm):
    """share_at(minute) gives the part of the customers that goes to the new version. alarm: so many errors, and it is noticed."""
    hurt, minute, noticed = 0.0, 0, None
    while noticed is None or minute < noticed + BACK:
        hurt += PER_MINUTE * share_at(minute) * FAULT
        minute += 1
        if noticed is None and hurt >= alarm:
            noticed = minute
    return round(hurt), noticed

def canary(minute): return 0.05 if minute < 10 else 1.0

WAYS = {
    "all at once (one copy)": (lambda m: 1.0, 3, 1, "the old one has to start first"),
    "blue and green: turn the door": (lambda m: 1.0, 3, 2, "seconds, as the old one still runs"),
    "rolling: one of 4 each minute": (lambda m: min(1, (m + 1) / 4), 3, 1.25, "one after the other, minutes"),
    "canary: 5% for 10 minutes": (canary, 3, 1.05, "seconds, and few have seen it"),
    "... and nobody looks at it alone": (canary, 12, 1.05, "8 errors among 2,000 requests: who sees that?"),
}
print(f"{'':34}{'customers hurt':>15}{'noticed after':>15}{'machines':>10}   the way back")
for name, (share, alarm, machines, back) in WAYS.items():
    hurt, noticed = release(share, alarm)
    print(f"{name:34}{hurt:15}{noticed:11} min{machines:10}   {back}")`,
      B('فخر الفريق بتجربة 5% لكل إصدار. لم يكن أحد ينظر إلى أرقام النسخة الجديدة وحدها، لأن اللوحة تعرض المجموع. خطأ في الدفع عبر أول عشر دقائق بسلام ثم وصل إلى الجميع. كانت خطوة إضافية، لا حماية.', 'A team was proud of its 5% trial for each release. Nobody looked at the numbers of the new version alone, as the page showed the total. A mistake in the payments went through the first ten minutes in peace, and then got to everybody. It had been one more step, and no protection.'), { run: 1 }),
    L(B('كم طلباً يكفي؟', 'How many requests are enough?'),
      B('خمسون طلباً ذهبت إلى النسخة الجديدة، ولا خطأ. «ممتاز، افتح للجميع!» هل هذا دليل؟\n\nالنسخة القديمة تفشل في 5 من كل ألف، لأن عند العملاء شبكات سيئة. إذن **خطأ واحد لا يعني شيئاً، وصفر أخطاء قد لا يعني شيئاً**.\n\nنسأل سؤالين، وكلاهما حساب من الأسبوع 39:\n\n1. **كم خطأ يكون مفاجأة؟** لو كانت الجديدة جيدة كالقديمة، فمتى يكون هذا الرقم نادراً، مرة في كل مئة؟ هذا **رقم التوقف**.\n2. **وهل سنلاحظ نسخة سيئة حقاً؟**\n\n```\nrequests   stop at     noticed, if the new version fails for\n           errors      1%      2%      5%\n      50         3         1%      8%     46%\n     200         5         5%     37%     97%\n    1000        12        30%     98%    100%\n    3000        26        79%    100%    100%\n```\n\nاقرأ السطر الأول. نسخة تفشل في **5%** من الطلبات، عشرة أضعاف القديمة، ومع خمسين طلباً يفوتك ذلك في أكثر من نصف المرات. ومع ألف طلب ترى حتى 2%.\n\n**فاحسب من النهاية:** أي سوء لا تقبله؟ لنقل 2%. إذن تحتاج إلى ألف طلب. والمتجر يأخذ 200 في الدقيقة:\n\n```\n1% -> 500 minutes     5% -> 100 minutes     25% -> 20 minutes\n```\n\nخمسة في المئة لعشر دقائق تعطيك مئة طلب. هذا يمسك الكوارث، ولا يمسك 2%. فإما وقت أطول، أو نسبة أكبر بعد الخطوة الأولى. لذلك تصعد الخطوات: 5% ضد الكوارث، ثم 25% ضد الباقي.\n\n**وثلاث قواعد حتى لا تخدع نفسك:**\n\n- **اكتب رقم التوقف قبل أن تبدأ.** بعد البداية يجد الجميع سبباً: «هذا عميل واحد فقط».\n- **لا تنظر كل دقيقة وتتوقف عند أول رقم جيد.** من ينظر مئة مرة يرى ما يريد. للرجوع يمكنك أن تتوقف مبكراً، وللمتابعة انتظر العدد كله.\n- **ليس كل شيء خطأً 500.** نسخة تحسب الشحن صفراً لا تفشل أبداً. ضع بجانبها رقماً من العمل: طلبات مكتملة من كل مئة سلة.\n\n**وإذا لم يكن عندك ألف طلب في اليوم؟** فالتجربة الصغيرة ليست لك. أزرق وأخضر، وتجربة الصورة، وعينك نصف ساعة بعد النشر.',
        'Fifty requests went to the new version, and there was no error. “Great, open it for everybody!” Is that a proof?\n\nThe old version fails for 5 of each thousand, as customers have bad networks. So **one error says nothing, and no errors may say nothing too**.\n\nWe ask two questions, and both are sums of week 39:\n\n1. **How many errors would be a surprise?** If the new one were as good as the old one, when is this number rare, once in a hundred times? That is the **stop number**.\n2. **And would we notice a version that is really bad?**\n\n```\nrequests   stop at     noticed, if the new version fails for\n           errors      1%      2%      5%\n      50         3         1%      8%     46%\n     200         5         5%     37%     97%\n    1000        12        30%     98%    100%\n    3000        26        79%    100%    100%\n```\n\nRead the first line. A version fails for **5%** of the requests, ten times as often as the old one, and with fifty requests you miss that more than half of the time. And with a thousand you even see 2%.\n\n**So count from the end:** how bad is too bad for you? Let us say 2%. Then you need a thousand requests. And the shop takes 200 a minute:\n\n```\n1% -> 500 minutes     5% -> 100 minutes     25% -> 20 minutes\n```\n\nFive per cent for ten minutes gives you a hundred requests. That catches a disaster, and not the 2%. So either a longer time, or a larger share after the first step. This is why the steps go up: 5% against disasters, and then 25% against the rest.\n\n**And three rules, so that you do not fool yourself:**\n\n- **Write down the stop number before you begin.** Afterwards everybody finds a reason: “that was only one customer”.\n- **Do not look each minute and stop at the first good number.** Whoever looks a hundred times sees what they want to see. You may go back early, and to go on you wait for the whole number.\n- **Not everything is an error 500.** A version that counts the delivery as zero never fails. Put a number of the business next to it: finished orders for each hundred baskets.\n\n**And if you do not have a thousand requests in a day?** Then a canary is not for you. Take blue and green, the smoke test of the image, and your own eyes for half an hour after the release.'),
      `from math import comb

def at_least(k, n, p):
    """How likely are k errors or more among n requests, if each fails with the chance p?"""
    return 1 - sum(comb(n, i) * p ** i * (1 - p) ** (n - i) for i in range(k))

def stop_number(n, usual, false_alarm=0.01):
    """The smallest number of errors that would be a surprise (1 in 100) if the new version were as good as the old one."""
    k = 1
    while at_least(k, n, usual) > false_alarm:
        k += 1
    return k

USUAL = 0.005                          # the old version fails for 5 of 1,000
print("requests   stop at     noticed, if the new version fails for")
print("           errors      1%      2%      5%")
for n in (50, 200, 1000, 3000):
    k = stop_number(n, USUAL)
    print(f"{n:8} {k:9}    ", "  ".join(f"{at_least(k, n, bad):6.0%}" for bad in (0.01, 0.02, 0.05)))

print("\\n200 requests in the new version, 2 errors: stop?", 2 >= stop_number(200, USUAL))
print("minutes for 1,000 requests, with 200 a minute:", *(f"{share:.0%} -> {1000 / (200 * share):.0f}" for share in (0.01, 0.05, 0.25)))`,
      B('ظهر خطأ واحد في أول أربعين طلباً، فتوقف النشر. أعيد بعد ساعة، وظهر خطأ آخر، فتوقف. ثلاثة أيام والفريق يبحث عن خطأ غير موجود: النسخة القديمة كانت تفشل بالنسبة نفسها، ولم يكتبها أحد.', 'There was one error in the first forty requests, so the release was stopped. An hour later it began again, there was another one, and it was stopped. For three days the team looked for a fault that did not exist: the old version failed just as often, and nobody had ever written that down.'), { run: 1 }),
    L(B('يرجع وحده', 'It goes back by itself'),
      B('الآن تضع الدروس الثلاثة في برنامج: يصعد بالنسبة خطوة خطوة، ويسأل كل دقيقة عن تقرير، **ويقرر بلا إنسان**. لماذا؟ لأن الإنسان الذي نشر في الرابعة عصراً يشرب الشاي في الرابعة وعشر دقائق.\n\n```\na fault that shows at once\n   minute 5: 5 errors in 50 requests at 5%. BACK to the old version\nthe new version hangs\n   minute 15: three minutes without a report. BACK to the old version\nat four in the morning\n   minute 10: only 10 requests at 5%, that is no proof. BACK to the old version\n```\n\n1. **الأول** هو ما يتوقعه الجميع.\n2. **الثاني هو ما يُنسى.** النسخة معلّقة، فلا ترسل أخطاء، ولا ترسل شيئاً. برنامج يعدّ الأخطاء فقط يرى صفراً ويتابع. **الصمت ليس خبراً جيداً.**\n3. **والثالث أدق.** عشرة طلبات في عشر دقائق، وكلها جيدة. لا دليل على شيء. والقرار عند الشك: ارجع.\n\n**القاعدة واحدة في الثلاثة:** النسخة الجديدة يجب أن **تثبت** نفسها. لا نسأل «هل يوجد سبب للرجوع؟» بل «هل يوجد سبب للمتابعة؟».\n\nومن هذه الفكرة حيلة قديمة لمن يغيّر إعدادات خادم بعيد: قبل التغيير يشغّل مؤقتاً يعيد الإعداد القديم بعد عشر دقائق. نجح التغيير؟ يلغي المؤقت. أغلق على نفسه الباب؟ ينتظر، فيُفتح. والتمرين الثالث يكتبها.\n\n**وما الذي يُبطل الرجوع كله؟**\n\n- جدول لا تفهمه النسخة القديمة (الدرس الأول).\n- القديمة توقفت وحُذفت. اتركها تعمل حتى السطر `DONE`.\n- شيء خرج ولا يعود: رسائل أُرسلت، أو مبلغ خُصم. اليوم الخامس.\n\n**وخطأ يحتاج إلى زحام** يعبر الخطوتين الأوليين، لأنه لا يظهر في 50 طلباً في الدقيقة. التدرج لا يمسك كل شيء. لكنه أمسكه في دقيقة، لا في ساعة.',
        'Now you put the three lessons into one program: it raises the share step by step, asks for a report each minute, **and decides without a person**. Why? Because the person who released at four in the afternoon is having tea at ten past four.\n\n```\na fault that shows at once\n   minute 5: 5 errors in 50 requests at 5%. BACK to the old version\nthe new version hangs\n   minute 15: three minutes without a report. BACK to the old version\nat four in the morning\n   minute 10: only 10 requests at 5%, that is no proof. BACK to the old version\n```\n\n1. **The first** is what everybody expects.\n2. **The second is what people forget.** The version hangs, so it sends no errors, and it sends nothing else either. A program that only counts errors sees zero and goes on. **Silence is no good news.**\n3. **And the third is finer.** Ten requests in ten minutes, and all of them went well. That proves nothing. And when in doubt, go back.\n\n**There is one rule in all three:** the new version has to **prove** itself. We do not ask “is there a reason to go back?”, but “is there a reason to go on?”.\n\nFrom this idea comes an old trick for those who change the settings of a server far away: before the change they start a timer that brings back the old setting after ten minutes. Did it go well? They stop the timer. Did they lock themselves out? They wait, and the door opens. The third drill writes this.\n\n**And what makes any way back useless?**\n\n- A table that the old version does not understand (lesson one).\n- The old version has been stopped and deleted. Leave it running until the line `DONE`.\n- Something that went out and does not come back: messages that were sent, or money that was taken. Day five.\n\n**And a fault that needs a crowd** gets through the first two steps, as it does not show at 50 requests a minute. Steps do not catch everything. But they caught it within a minute, and not within an hour.'),
      `STEPS = [(5, 10), (25, 10), (100, 30)]             # per cent of the customers, and for how many minutes

def release(report):
    """report(minute) gives (requests, errors) of the new version in this minute, or None if there is no answer."""
    minute, story = 0, []
    for share, minutes in STEPS:
        requests = errors = silent = 0
        for _ in range(minutes):
            minute += 1
            seen = report(minute)
            silent = silent + 1 if seen is None else 0
            if seen:
                requests, errors = requests + seen[0], errors + seen[1]
            if silent == 3:
                return story + [f"minute {minute}: three minutes without a report. BACK to the old version"]
            if errors >= 5 and errors > 0.02 * requests:
                return story + [f"minute {minute}: {errors} errors in {requests} requests at {share}%. BACK to the old version"]
        if requests < 50:
            return story + [f"minute {minute}: only {requests} requests at {share}%, that is no proof. BACK to the old version"]
        story.append(f"minute {minute}: {share}% went well ({requests} requests, {errors} errors)")
    return story + ["DONE: the old version may stop now"]

def traffic(minute): return 10 if minute <= 10 else 50 if minute <= 20 else 200
CASES = {
    "a good version": lambda m: (traffic(m), m % 7 == 0),
    "a fault that shows at once": lambda m: (traffic(m), 1),
    "a fault that needs a crowd": lambda m: (traffic(m), 0 if m <= 20 else 9),
    "the new version hangs": lambda m: None if m > 12 else (traffic(m), 0),
    "at four in the morning": lambda m: (1, 0),
}
for title, report in CASES.items():
    print(title)
    for line in release(report):
        print("  ", line)`,
      B('كان النشر الآلي يرجع إذا زادت الأخطاء. نسخة فيها حلقة لا تنتهي توقفت عن الجواب تماماً، فلم تسجّل خطأ واحداً. رأى البرنامج «0 أخطاء» ورفعها إلى 100%. ظل المتجر صامتاً 50 دقيقة مع علامة خضراء.', 'The automatic release went back when errors went up. A version with an endless loop stopped answering at all, and so it did not log a single error. The program saw “0 errors” and raised it to 100%. The shop was silent for 50 minutes, with a green sign.'), { run: 1 }),
    L(B('مفتاح داخل البرنامج', 'A switch in the program'),
      B('هدى تريد السلة الجديدة يوم الخميس الأبيض، في الثامنة صباحاً. هل تنشر في الثامنة صباحاً؟ لا. **النشر والبداية شيئان.** تنشر الكود يوم الأحد **مطفأً**، وتشغّله يوم الخميس بتغيير رقم.\n\nهذا هو feature flag: `if on("new-basket", customer):`. ومعه تبدأ بـ30% من الناس. لكن أي 30%؟\n\n```\n   reem   by chance each time: NN.NN...    by a fixed number: ........   (90)\n   sara   by chance each time: ...N....    by a fixed number: NNNNNNNN   (7)\n```\n\nبالصدفة ترى ريم السلة الجديدة، ثم القديمة، ثم الجديدة، فتظن أن الموقع معطوب. **رقم ثابت** لكل عميل، من 0 إلى 99، يحل ثلاثة أشياء معاً:\n\n1. العميل نفسه يرى الشيء نفسه دائماً، وعلى كل جهاز.\n2. من 10 إلى 30% لا يخسر أحد ما عنده: أرقام 0 إلى 9 تبقى داخل 0 إلى 29.\n3. لا تحفظ شيئاً. الرقم يُحسب من الاسم.\n\n**ولماذا اسم المفتاح داخل البصمة؟** بدونه يكون العشرة في المئة هم **الناس أنفسهم** في كل تجربة. يرى بعضهم كل خطأ أولاً، وتختلط نتيجتا تجربتين. معه 113 شخصاً فقط من 999 في الاثنتين.\n\n**ليس `hash()`!** نتيجتها للنصوص تختلف في كل تشغيل للبرنامج. استعمل `hashlib`.\n\n**ولكل مفتاح ثمن.** مفتاحان يعنيان أربعة برامج، وعشرة تعني 1,024، ولا أحد يختبرها كلها. لذلك في القالب `flags.toml` لكل مفتاح **مسؤول وتاريخ نهاية**، واختبار يصير أحمر بعده:\n\n```\n   fast-search  100%  until 2026-11-30  <- over: delete the flag and the old code\n   old-prices     0%  until 2026-10-01  <- over: delete the flag and the new code\n```\n\n**وماذا يحدث لمفتاح مجهول؟** مطفأ، مع سطر في السجل. نسخة قديمة قد تسأل عن مفتاح حذفته، ولا يجوز أن تقع.\n\n**والمفتاح ليس حماية.** لا تخفِ به صفحة المدير: الصلاحيات في مكانها (الأسبوع 44). ولا يحل محل الاختبار: الكود المطفأ يُختبر وهو مشغّل.',
        'Huda wants the new basket on the day of the great sale, at eight in the morning. Do you release at eight in the morning? No. **A release and a start are two things.** You release the code on Sunday, **switched off**, and switch it on that day by changing a number.\n\nThat is a feature flag: `if on("new-basket", customer):`. And with it you begin with 30% of the people. But which 30%?\n\n```\n   reem   by chance each time: NN.NN...    by a fixed number: ........   (90)\n   sara   by chance each time: ...N....    by a fixed number: NNNNNNNN   (7)\n```\n\nBy chance Reem sees the new basket, then the old one, then the new one, and thinks that the site is broken. **A fixed number** for each customer, from 0 to 99, solves three things at once:\n\n1. The same customer always sees the same thing, on each device.\n2. From 10 to 30% nobody loses what they have: the numbers 0 to 9 stay inside of 0 to 29.\n3. You store nothing. The number is counted from the name.\n\n**And why is the name of the flag in the fingerprint?** Without it the ten per cent would be **the very same people** in each trial. Some would see each mistake first, and the results of two trials would be mixed. With it only 113 people of 999 are in both.\n\n**Not `hash()`!** For texts it gives another result each time the program starts. Use `hashlib`.\n\n**And each flag has a price.** Two flags mean four programs, ten of them mean 1,024, and nobody tests them all. So in the template `flags.toml` each flag has **an owner and an end date**, and there is a test that turns red after that:\n\n```\n   fast-search  100%  until 2026-11-30  <- over: delete the flag and the old code\n   old-prices     0%  until 2026-10-01  <- over: delete the flag and the new code\n```\n\n**And what happens with an unknown flag?** It is off, with a line in the log. An old version may ask for a flag that you have deleted, and it must not fall over.\n\n**And a flag is no protection.** Do not hide the page of the manager with it: rights have their own place (week 44). Nor does it replace a test: code that is switched off is tested while it is on.'),
      `import hashlib
import random

def number(flag, customer):
    """A fixed number from 0 to 99 for this customer and this flag. Another flag gives another number."""
    return int(hashlib.sha256(f"{flag}:{customer}".encode()).hexdigest(), 16) % 100

def on(flag, customer, percent):
    return number(flag, customer) < percent

random.seed(4)
print("three customers open the page eight times each, and the new basket is for 30% of the people")
for name in ("reem", "maha", "sara"):
    chance = "".join("N" if random.random() < 0.3 else "." for _ in range(8))
    fixed = "".join("N" if on("new-basket", name, 30) else "." for _ in range(8))
    print(f"   {name:6} by chance each time: {chance}    by a fixed number: {fixed}   ({number('new-basket', name)})")

people = [f"customer {n}" for n in range(10_000)]
ten, thirty = ({p for p in people if on("new-basket", p, percent)} for percent in (10, 30))
print(f"\\n10% are {len(ten)} people, 30% are {len(thirty)}, and {len(ten - thirty)} of the first have lost the new basket")
fast = {p for p in people if on("fast-search", p, 10)}
print(f"another flag at 10%: {len(ten & fast)} people are in both trials. With one number for all flags it would be all {len(ten)}")

FLAGS = {"new-basket": (30, "2027-02-15"), "fast-search": (100, "2026-11-30"), "old-prices": (0, "2026-10-01")}
today = "2027-01-18"
for flag, (percent, end) in FLAGS.items():
    what = "" if today <= end else "  <- over: delete the flag and the old code" if percent == 100 else "  <- over: delete the flag and the new code" if percent == 0 else "  <- over: decide"
    print(f"   {flag:12} {percent:3}%  until {end}{what}")`,
      B('بقي مفتاح `old-prices` سنتين، مطفأً، بلا مسؤول. في يوم تنظيف شغّله أحدهم بالخطأ وهو يغيّر السطر الذي فوقه. عاد المتجر إلى أسعار 2024 ثلاث ساعات. المفتاح المنسي باب مفتوح إلى كود لا يذكره أحد.', 'The flag `old-prices` stayed for two years, switched off and without an owner. One day somebody was tidying up, changed the line above it, and switched it on by mistake. For three hours the shop was back at the prices of 2024. A forgotten flag is an open door to code that nobody remembers.'), { run: 1 })
  ],
  practice: [
    P('في `d1.py` جرّب `[ADD]` مع v3 وv4. ماذا يُفقد؟ وأي خطوة نسيت؟', 'In `d1.py` try `[ADD]` with v3 and v4. What is lost? And which step did you forget?', 'رقم ريم: صف قديم لم يُملأ. لذلك يأتي الملء قبل أول نسخة تقرأ `mobile`.', 'The number of Reem: an old row that was not filled. So the filling comes before the first version that reads `mobile`.'),
    P('خذ آخر تغيير في جدول مشروعك. اكتبه كخطوات، وبجانب كل خطوة: هل يمكن الرجوع منها؟', 'Take the last change in a table of your project. Write it as steps, and next to each: can you go back from it?', 'خطوة واحدة فقط يجب أن تكون بلا رجوع، وهي الأخيرة.', 'Only one step should have no way back, and that is the last one.'),
    P('في `d2.py` اجعل `FAULT = 0.5`. كم يتضرر في كل طريقة الآن؟', 'In `d2.py` write `FAULT = 0.5`. How many are hurt in each way now?', 'كلها تُلاحظ في الدقيقة الأولى. التجربة الصغيرة 15 بدل 300: هنا تكسب أكثر.', 'All of them are noticed in the first minute. The canary hurts 15 in place of 300: this is where it helps the most.'),
    P('في `d3.py` ضع `USUAL` من سجل مشروعك، وعدد طلباتك في الدقيقة. كم تحتاج لترى 2%؟', 'In `d3.py` put in the `USUAL` of your own log, and your requests per minute. How long does it take to see 2%?', 'إذا زاد عن ساعة، فالتجربة الصغيرة ليست لك الآن، وهذا جواب جيد أيضاً.', 'If it is more than an hour, a canary is not for you at present, and that is a good answer too.'),
    P('في `d4.py` احذف سطري `silent == 3`. ماذا يحدث للنسخة المعلّقة؟', 'In `d4.py` delete the two lines with `silent == 3`. What happens to the version that hangs?', 'تتوقف فقط لأن الطلبات قليلة، في الدقيقة 20. احذف ذلك السطر أيضاً، فتصل إلى 100% وهي ميتة.', 'It is stopped only as there are few requests, in minute 20. Delete that line as well, and it gets to 100% while it is dead.'),
    P('في `d5.py` استعمل `hash(f"{flag}:{customer}")` بدل `hashlib`، وشغّله مرتين. ماذا تغيّر؟', 'In `d5.py` use `hash(f"{flag}:{customer}")` in place of `hashlib`, and run it twice. What has changed?', 'على حاسوبك يتبدل الناس في كل تشغيل. بعد كل نشر يرى العملاء شيئاً آخر.', 'On your computer the people are others in each run. After each release the customers would see something else.')
  ],
  drills: [
    D(B('اكتب `problems(columns, filled, versions)`. ‏`columns` الأعمدة الموجودة، و`filled` ما مُلئ منها في الصفوف القديمة، و`versions` قاموس من الاسم إلى `{"writes": set, "reads": set}` لنسخ تعمل معاً. أعط قائمة مرتبة: `"v1 needs phone"` لكل عمود تستعمله نسخة ولا يوجد، و`"v3 reads mobile: old rows"` إذا وُجد ولم يُملأ، و`"v3 reads mobile: v1 does not write it"` إذا كتبت نسخة أخرى أو هي نفسها صفوفاً بدونه. ولا تكرر لعمود غير موجود.', 'Write `problems(columns, filled, versions)`. `columns` are the columns that exist, `filled` are those that are filled in the old rows, and `versions` is a dictionary from a name to `{"writes": set, "reads": set}` for versions that work side by side. Give a sorted list: `"v1 needs phone"` for each column that a version uses and that is not there, `"v3 reads mobile: old rows"` if it is there and not filled, and `"v3 reads mobile: v1 does not write it"` if any version, even itself, writes rows without it. For a column that is not there, say only the first.'),
      `def problems(columns, filled, versions):
    return [f"{name} needs {column}" for name, use in versions.items() for column in use["writes"] | use["reads"] if column not in columns]`,
      { test: `V1, V2 = {"writes": {"phone"}, "reads": {"phone"}}, {"writes": {"phone", "mobile"}, "reads": {"phone"}}
V3, V4 = {"writes": {"phone", "mobile"}, "reads": {"mobile"}}, {"writes": {"mobile"}, "reads": {"mobile"}}
both = {"phone", "mobile"}
assert problems({"mobile"}, {"mobile"}, {"v1": V1, "v4": V4}) == ["v1 needs phone", "v4 reads mobile: v1 does not write it"]
assert problems(both, {"phone"}, {"v1": V1, "v2": V2}) == []
assert problems(both, {"phone"}, {"v2": V2, "v3": V3}) == ["v3 reads mobile: old rows"]
assert problems(both, both, {"v2": V2, "v3": V3}) == [] and problems(both, both, {"v3": V3, "v4": V4}) == []
assert problems(both, both, {"v1": V1, "v3": V3}) == ["v3 reads mobile: v1 does not write it"]
assert problems(both, both, {"v2": V2, "v4": V4}) == ["v2 reads phone: v4 does not write it"], "a jump in the other direction"
assert problems({"phone"}, {"phone"}, {"v2": V2, "v4": V4}) == ["v2 needs mobile", "v2 reads phone: v4 does not write it", "v4 needs mobile"]
assert problems({"a"}, {"a"}, {"x": {"writes": set(), "reads": {"a"}}}) == [], "a version that writes nothing writes no row without it"` },
      [B('ثلاث أسئلة لكل نسخة: ما لا يوجد، وما يُقرأ ولم يُملأ، وما يُقرأ ولا يكتبه أحدهم.', 'Three questions for each version: what is not there, what is read and not filled, and what is read and somebody does not write.'), B('نسخة لا تكتب شيئاً (`writes` فارغة) لا تصنع صفوفاً، فتجاوزها.', 'A version that writes nothing (`writes` is empty) makes no rows, so skip it.')],
      `def problems(columns, filled, versions):
    found = []
    for name, use in versions.items():
        found += [f"{name} needs {column}" for column in (use["writes"] | use["reads"]) - columns]
        for column in use["reads"] & columns:
            if column not in filled:
                found.append(f"{name} reads {column}: old rows")
            found += [f"{name} reads {column}: {other} does not write it"
                      for other, its in versions.items() if its["writes"] and column not in its["writes"]]
    return sorted(found)`),
    D(B('اكتب `needed(usual, bad, sizes, alarm=0.01, sure=0.9)`: أصغر عدد طلبات من `sizes` (مرتبة) يكفي لتجربة صغيرة، أو `None`. لكل عدد: رقم التوقف هو أصغر `k` يكون احتمال `k` أخطاء أو أكثر مع نسبة `usual` لا يزيد على `alarm`. ويكفي العدد إذا كان احتمال `k` أو أكثر مع نسبة `bad` هو `sure` على الأقل. أعط `(requests, k)`.', 'Write `needed(usual, bad, sizes, alarm=0.01, sure=0.9)`: the smallest number of requests from `sizes` (in order) that is enough for a canary, or `None`. For each number: the stop number is the smallest `k` for which the chance of `k` errors or more, with the rate `usual`, is no more than `alarm`. And the number is enough if the chance of `k` or more with the rate `bad` is at least `sure`. Give `(requests, k)`.'),
      `from math import comb

def needed(usual, bad, sizes, alarm=0.01, sure=0.9):
    for n in sizes:
        if n * bad >= 1:
            return n, 1`,
      { test: `S = [50, 100, 200, 500, 1000, 2000]
assert needed(0.005, 0.05, S) == (200, 5), needed(0.005, 0.05, S)
assert needed(0.005, 0.02, S) == (1000, 12)
assert needed(0.005, 0.01, S) is None, "twice as bad is hard to see"
assert needed(0.0, 0.05, S) == (50, 1), "if the old one never fails, one error is enough"
assert needed(0.005, 0.5, S) == (50, 3)
assert needed(0.005, 0.02, S, sure=0.5)[0] == 500 and needed(0.005, 0.05, []) is None` },
      [B('دالة `at_least(k, n, p)` كما في المثال: 1 ناقص مجموع احتمالات `0..k-1`.', 'A function `at_least(k, n, p)` as in the example: 1 minus the sum of the chances of `0..k-1`.'), B('ابدأ بـ`k = 1` وارفعها ما دام الاحتمال مع `usual` أكبر من `alarm`.', 'Begin with `k = 1` and raise it as long as the chance with `usual` is above `alarm`.')],
      `from math import comb

def at_least(k, n, p):
    return 1 - sum(comb(n, i) * p ** i * (1 - p) ** (n - i) for i in range(k))

def needed(usual, bad, sizes, alarm=0.01, sure=0.9):
    for n in sizes:
        k = 1
        while at_least(k, n, usual) > alarm:
            k += 1
        if at_least(k, n, bad) >= sure:
            return n, k
    return None`),
    D(B('اكتب الصنف `Setting(value, wait)`: تغيير يرجع وحده. ‏`change(value, now)` يضع القيمة الجديدة **للتجربة**. و`confirm(now)` يثبتها ويعيد `True`، أو `False` إذا لم توجد تجربة أو مر الوقت. و`get(now)` تعطي القيمة الآن: بعد `wait` ثانية بلا تأكيد تعود آخر قيمة **مؤكدة**. وتغيير ثان أثناء التجربة يبدأ الوقت من جديد، لكن الرجوع يبقى إلى المؤكدة.', 'Write the class `Setting(value, wait)`: a change that goes back by itself. `change(value, now)` sets the new value **on trial**. `confirm(now)` makes it firm and gives `True`, or `False` if there is no trial or its time is over. `get(now)` gives the value now: after `wait` seconds without a confirmation the last **confirmed** value is back. A second change during a trial starts the time again, but the way back is still to the confirmed one.'),
      `class Setting:
    def __init__(self, value, wait):
        self.value, self.before, self.wait = value, value, wait

    def change(self, value, now):
        self.before, self.value, self.since = self.value, value, now

    def get(self, now):
        return self.value

    def confirm(self, now):
        return True`,
      { test: `s = Setting("blue", 600)
assert s.get(0) == "blue" and s.confirm(0) is False, "there is nothing to confirm"
s.change("green", 100)
assert s.get(100) == s.get(699) == "green" and s.get(700) == "blue", "exactly after 600 seconds"
assert s.confirm(700) is False and s.get(701) == "blue", "too late"
s.change("green", 1000)
assert s.confirm(1599) is True and s.get(99999) == "green" and s.confirm(99999) is False
s.change("red", 100000); s.change("pink", 100500)
assert s.get(101000) == "pink" and s.get(101100) == "green", "back to what was confirmed, and not to red"
s.change(None, 200000)
assert s.get(200001) is None and s.get(200600) == "green", "None is a value too"` },
      [B('احفظ `firm`، و`trial = (value, end)` أو `None`. لا تحتاج إلى مؤقت: `get` تقارن الوقت.', 'Keep `firm`, and `trial = (value, end)` or `None`. You need no timer: `get` compares the time.'), B('التجربة حية إذا كان `now < end`. دالة واحدة تسأل هذا، وتستعملها الثلاث.', 'A trial is alive if `now < end`. One function asks this, and all three use it.')],
      `class Setting:
    def __init__(self, value, wait):
        self.firm, self.wait, self.trial = value, wait, None

    def alive(self, now):
        return self.trial is not None and now < self.trial[1]

    def change(self, value, now):
        self.trial = (value, now + self.wait)

    def get(self, now):
        return self.trial[0] if self.alive(now) else self.firm

    def confirm(self, now):
        if not self.alive(now):
            return False
        self.firm, self.trial = self.trial[0], None
        return True`),
    D(B('اكتب `variant(flag, customer, shares)`. ‏`shares` قاموس من اسم الشكل إلى نسبته، مثل `{"green": 10, "big": 20}`، والباقي يرى `"old"`. الرقم الثابت هو sha256 لـ`f"{flag}:{customer}"` كعدد ستة عشري، والباقي من قسمته على 100. الأرقام 0 إلى 9 للأول، و10 إلى 29 للثاني، وهكذا بترتيب القاموس. ارفع `ValueError` إذا زاد المجموع على 100 أو كانت نسبة سالبة.', 'Write `variant(flag, customer, shares)`. `shares` is a dictionary from the name of a variant to its per cent, such as `{"green": 10, "big": 20}`, and the rest see `"old"`. The fixed number is the sha256 of `f"{flag}:{customer}"` as a hexadecimal number, and the rest of dividing it by 100. The numbers 0 to 9 are for the first, 10 to 29 for the second, and so on in the order of the dictionary. Raise a `ValueError` if the sum is above 100 or a share is negative.'),
      `import random

def variant(flag, customer, shares):
    for name, percent in shares.items():
        if random.randrange(100) < percent:
            return name
    return "old"`,
      { test: `from collections import Counter
from hashlib import sha256
def number(flag, who): return int(sha256(f"{flag}:{who}".encode()).hexdigest(), 16) % 100
S = {"green": 10, "big": 20}
for who in range(500):
    n = number("button", who)
    assert variant("button", who, S) == ("green" if n < 10 else "big" if n < 30 else "old"), (who, n)
c = Counter(variant("basket", n, S) for n in range(5000))
assert 400 < c["green"] < 600 and 850 < c["big"] < 1150, c
assert all(variant("a", n, {"x": 100}) == "x" and variant("a", n, {"x": 0}) == "old" and variant("a", n, {}) == "old" for n in range(50))
for bad in ({"x": 60, "y": 41}, {"x": -1}):
    try: variant("a", "reem", bad)
    except ValueError: pass
    else: raise SystemExit(f"{bad} is not possible")` },
      [B('احسب الرقم مرة واحدة، وامش على الأشكال مع حد يكبر: `upper += percent`.', 'Count the number once, and walk over the variants with a limit that grows: `upper += percent`.'), B('افحص المجموع والسالب قبل كل شيء، حتى لعميل كان سيجد مكانه.', 'Check the sum and the negative shares before all else, even for a customer who would have found a place.')],
      `from hashlib import sha256

def variant(flag, customer, shares):
    if sum(shares.values()) > 100 or min(shares.values(), default=0) < 0:
        raise ValueError("the shares have to be from 0 to 100, all together")
    number = int(sha256(f"{flag}:{customer}".encode()).hexdigest(), 16) % 100
    upper = 0
    for name, percent in shares.items():
        upper += percent
        if number < upper:
            return name
    return "old"`),
    D(B('اكتب المولّد `door(weights)`: يوزع الطلبات كما يفعل الباب، بالتناوب حسب الوزن، **وبلا تكدس**. لكل اسم نقاط تبدأ من صفر. في كل طلب: أضف وزن كل واحد إلى نقاطه، واختر صاحب أعلى نقاط (وعند التساوي الأول في القاموس)، ثم اطرح من نقاطه مجموع الأوزان. ومن وزنه صفر لا يُختار أبداً. وإذا كانت كل الأوزان صفراً فارفع `ValueError` **عند الاستدعاء**، لا عند أول `next`.', 'Write the generator `door(weights)`: it hands out requests as the door does, in turns by weight, **and without clumps**. Each name has a score that begins at zero. For each request: add to each score its weight, choose the highest score (in a tie, the first in the dictionary), and then take the sum of all weights away from that score. A weight of zero is never chosen. And if all weights are zero, raise a `ValueError` **at the call**, and not at the first `next`.'),
      `def door(weights):
    while True:
        for name, weight in weights.items():
            for _ in range(weight):
                yield name`,
      { test: `from itertools import islice
from collections import Counter
def first(count, **w): return "".join(islice(door(w), count))
assert first(7, a=5, b=1, c=1) == "aabacaa", first(7, a=5, b=1, c=1)
assert first(6, a=1, b=1) == "ababab" and first(4, a=0, b=3) == "bbbb"
text = first(200, o=95, n=5)
assert Counter(text) == {"o": 190, "n": 10} and "nn" not in text
places = [i for i, x in enumerate(text) if x == "n"]
assert all(15 <= b - a <= 25 for a, b in zip(places, places[1:])), "spread over the whole time"
try: door({"a": 0})
except ValueError: pass
else: raise SystemExit("nobody can serve: say so at once")` },
      [B('دالة عادية تفحص، ثم تعيد مولّداً من دالة داخلية فيها `yield`.', 'A usual function that checks, and then gives back a generator from an inner function with `yield`.'), B('`max(score, key=score.get)` يأخذ الأول عند التساوي. واترك من وزنه صفر خارج القاموس من البداية.', '`max(score, key=score.get)` takes the first one in a tie. And leave those with a weight of zero out of the dictionary from the beginning.')],
      `def door(weights):
    weights = {name: weight for name, weight in weights.items() if weight > 0}
    if not weights:
        raise ValueError("nobody can serve")
    total = sum(weights.values())

    def turns():
        score = dict.fromkeys(weights, 0)
        while True:
            for name, weight in weights.items():
                score[name] += weight
            best = max(score, key=score.get)
            score[best] -= total
            yield best
    return turns()`)
  ],
  code: [
    C(B('`rename_column.sql`: أربعة أجزاء لأربعة إصدارات (PostgreSQL)', '`rename_column.sql`: four parts for four releases (PostgreSQL)'), `-- rename_column.sql — from \`phone\` to \`mobile\`, and nobody notices.   psql -v ON_ERROR_STOP=1 -f one_part.sql
-- Four parts in four releases, and not one file. Between two parts there may be a day, and you can go back from each but the last.

-- PART 1, before the code that writes both. Adding an empty column takes a moment, whatever the size of the table.
SET lock_timeout = '2s';                 -- somebody holds the table? Then give up, and try again later. Never let the whole shop wait behind you
ALTER TABLE customers ADD COLUMN IF NOT EXISTS mobile text;

-- PART 2, when every copy writes both columns. In small bites, so that no row is locked for long. Run it until it says UPDATE 0.
UPDATE customers SET mobile = phone
WHERE id IN (SELECT id FROM customers WHERE mobile IS NULL AND phone IS NOT NULL ORDER BY id LIMIT 5000 FOR UPDATE SKIP LOCKED);

-- PART 3, before the code that reads \`mobile\`. Both numbers have to be 0.
SELECT count(*) FILTER (WHERE mobile IS NULL AND phone IS NOT NULL) AS missing,
       count(*) FILTER (WHERE mobile <> phone) AS different
FROM customers;

-- PART 4, days later, when no copy knows \`phone\` any more. There is no way back from here, so make a backup first.
SET lock_timeout = '2s';
ALTER TABLE customers DROP COLUMN phone;`, { show: 1 }),
    C(B('`Caddyfile`: باب واحد ونسختان، برقمين', '`Caddyfile`: one door and two versions, with two numbers'), `# Caddyfile — one door, two versions.   After a change:  docker compose exec caddy caddy reload --config /etc/caddy/Caddyfile
shop.example.com {
	reverse_proxy blue:8000 green:8000 {
		lb_policy weighted_round_robin {$BLUE:100} {$GREEN:0} # 95 5 is a canary, and 0 100 is the new version alone
		health_uri /ready
		health_interval 2s
		health_timeout 1s
		header_down X-Version {http.reverse_proxy.upstream.host} # who answered? It helps you to look for a mistake
	}
}`, { show: 1 }),
    C(B('`flags.toml`: من يرى ماذا، وحتى متى', '`flags.toml`: who sees what, and until when'), `# flags.toml — what is switched on, for whom, and until when. Changed by a pull request, like code
[new-basket]
percent = 30
owner = "Sara"
end = 2027-02-15`, { show: 1 }),
    C(B('`flags.py`: مفتاح بمسؤول وتاريخ نهاية (بلا مكتبات)', '`flags.py`: a switch with an owner and an end date (no libraries)'), `# flags.py — a switch in the program, so that a release and a start are two different days
import hashlib
import logging
import tomllib
from datetime import date
from pathlib import Path

log = logging.getLogger(__name__)
STAFF = {"huda", "sara"}                       # they see everything first


def load(path="flags.toml"):
    flags = tomllib.loads(Path(path).read_text(encoding="utf-8"))
    for name, flag in flags.items():
        if not 0 <= flag["percent"] <= 100 or not flag["owner"] or type(flag["end"]) is not date:
            raise ValueError(f"{name} needs a percent from 0 to 100, an owner and an end date")
    return flags


def on(flags, name, customer):
    """An unknown flag is off: old code that asks for a deleted flag must not fall over."""
    flag = flags.get(name)
    if flag is None:
        log.warning("nobody knows the flag %s", name)
        return False
    if customer in STAFF:
        return flag["percent"] > 0                # at 0 it is off for everybody. That is the emergency switch
    number = int(hashlib.sha256(f"{name}:{customer}".encode()).hexdigest(), 16) % 100
    return number < flag["percent"]


def overdue(flags, today):
    return [f"{name}: ask {flag['owner']}" for name, flag in sorted(flags.items()) if today > flag["end"]]


# tests/test_flags.py — the check turns red when a flag has lived too long
def test_no_flag_is_overdue():
    assert overdue(load(), date.today()) == []`, { show: 1 })
  ],
  words: [
    W('blue-green release', 'نسختان كاملتان، والباب يتحول من واحدة إلى الأخرى', 'two complete versions, and the door turns from one to the other', 'With a blue-green release, going back takes a second.'),
    W('rolling update', 'تبديل النسخ واحدة بعد الأخرى', 'changing the copies one after the other', 'During a rolling update, old and new work side by side.'),
    W('feature flag', 'مفتاح في البرنامج يشغّل جزءاً منه لبعض الناس', 'a switch in the program that turns on a part of it for some people', 'The new basket is behind a feature flag.'),
    W('sample size', 'كم حالة نظرنا إليها قبل أن نحكم', 'how many cases we have looked at before we judge', 'Fifty requests are too small a sample size.'),
    W('expand and contract', 'أضف الجديد أولاً، واحذف القديم في إصدار لاحق', 'add the new first, and delete the old in a later release', 'We renamed the column with expand and contract.'),
    W('side by side', 'معاً في الوقت نفسه', 'together, at the same time', 'For two minutes both versions ran side by side.')
  ],
  read: [
    R('PostgreSQL docs: ALTER TABLE', 'https://www.postgresql.org/docs/current/sql-altertable.html', 'اذهب إلى الملاحظات: ما الذي يعيد كتابة الجدول كله، وما الذي لا يفعل؟', 'Go to the notes: what writes the whole table again, and what does not?'),
    R('Caddy docs: reverse_proxy', 'https://caddyserver.com/docs/caddyfile/directives/reverse_proxy', 'ابحث عن `weighted_round_robin`، وعن الفحص النشط للصحة.', 'Look for `weighted_round_robin`, and for the active health checks.')
  ],
  challenge: B('أضف عموداً جديداً إلى جدول في مشروعك ينقل إليه ما في عمود قديم، بأربعة إصدارات حقيقية: أربعة commits، وأربع صور. بين كل اثنين شغّل النسختين معاً على القاعدة نفسها، وأرسل طلبات إليهما. اكتب عدد الأخطاء بعد كل خطوة. ثم جرّب الرجوع من الخطوة الثالثة إلى الثانية: هل ضاع شيء كُتب بينهما؟ وأخيراً ضع الميزة التي تحتاج إلى العمود خلف مفتاح بـ0%، وارفعه إلى 10.',
        'Add a new column to a table of your project that takes over what is in an old one, in four real releases: four commits, and four images. Between each two, run both versions side by side on the same database, and send requests to both. Write down the number of errors after each step. Then try to go back from step three to step two: did anything get lost that was written in between? And at the end put the feature that needs the column behind a flag at 0%, and raise it to 10.'),
  quiz: [
    Q(B('تريد تغيير اسم عمود، والمتجر لا يقف. ما أول إصدار؟', 'You want to rename a column, and the shop does not stop. What is the first release?'), [
      B('أضف العمود الجديد فارغاً', 'add the new column, empty'),
      B('غيّر الاسم في الليل بسرعة', 'rename it quickly at night'),
      B('انشر الكود الذي يقرأ الجديد', 'release the code that reads the new one'),
      B('انسخ الجدول كله باسم آخر', 'copy the whole table under another name')
    ], B('الكود القديم لا يلاحظ عموداً زائداً. ثم تأتي نسخة تكتب الاثنين، ثم الملء، ثم القراءة، والحذف آخراً.', 'The old code does not notice one more column. Then comes a version that writes both, then the filling, then the reading, and the deleting last.')),
    T(B('كتبت v1 هذا الصف. ماذا ترى v3؟ اكتب ما يطبعه الكود.\n\n```python\nrow = {"name": "Maha", "phone": "0550002222"}     # written by v1\nprint(row.get("mobile"))                        # read by v3\n```', 'v1 wrote this row. What does v3 see? Write what the code prints.\n\n```python\nrow = {"name": "Maha", "phone": "0550002222"}     # written by v1\nprint(row.get("mobile"))                        # read by v3\n```'), ['None'], B('لا خطأ، بل رقم مفقود. لذلك لا تقفز فوق النسخة التي تكتب الاثنين.', 'There is no error, only a number that is missing. So do not jump over the version that writes both.'), { cs: 1 }, `row = {"name": "Maha", "phone": "0550002222"}     # written by v1
print(row.get("mobile"))                        # read by v3`),
    Q(B('خمسون طلباً في النسخة الجديدة بلا أي خطأ. ماذا تعرف؟', 'Fifty requests went to the new version without an error. What do you know?'), [
      B('أنها لا تفشل دائماً فقط', 'only that it does not always fail'),
      B('أنها أفضل من القديمة', 'that it is better than the old one'),
      B('أن نسبة أخطائها أقل من 1%', 'that it fails for less than 1%'),
      B('أنها جاهزة لكل العملاء الآن', 'that it is ready for all customers now')
    ], B('نسخة تفشل في 5% من الطلبات تعطي هذا الرقم كثيراً. احسب العدد من السوء الذي لا تقبله.', 'A version that fails for 5% of the requests gives this result quite often. Count the number from how bad is too bad for you.')),
    T(B('كم دقيقة نحتاج لألف طلب؟ اكتب ما يطبعه الكود.\n\n```python\nneed, per_minute, share = 1000, 200, 5     # share in per cent\nprint(need * 100 // (per_minute * share))\n```', 'How many minutes do we need for a thousand requests? Write what the code prints.\n\n```python\nneed, per_minute, share = 1000, 200, 5     # share in per cent\nprint(need * 100 // (per_minute * share))\n```'), ['100'], B('لهذا تصعد النسبة بعد الخطوة الأولى. مع 25% تكفي عشرون دقيقة.', 'This is why the share goes up after the first step. With 25% it takes twenty minutes.'), {}, `need, per_minute, share = 1000, 200, 5     # share in per cent
print(need * 100 // (per_minute * share))`),
    Q(B('لا تقرير من النسخة الجديدة منذ ثلاث دقائق، وعدّاد أخطائها صفر. ماذا يفعل النشر الآلي؟', 'There has been no report from the new version for three minutes, and its count of errors is zero. What does the automatic release do?'), [
      B('يرجع إلى القديمة', 'it goes back to the old one'),
      B('يتابع إلى الخطوة التالية', 'it goes on to the next step'),
      B('ينتظر حتى يصل تقرير', 'it waits until a report comes'),
      B('يعيد تشغيل الجديدة', 'it restarts the new one')
    ], B('الصمت ليس صفر أخطاء. على النسخة الجديدة أن تثبت أنها بخير.', 'Silence is not zero errors. It is for the new version to prove that it is well.')),
    T(B('عند أي نسبة يرى العميل الجديد؟ اكتب ما يطبعه الكود.\n\n```python\nnumber = 35                 # the fixed number of a customer\nprint([number < percent for percent in (10, 30, 50)])\n```', 'At which share does this customer see the new one? Write what the code prints.\n\n```python\nnumber = 35                 # the fixed number of a customer\nprint([number < percent for percent in (10, 30, 50)])\n```'), ['[False, False, True]'], B('ومن دخل مرة لا يخرج حين تكبر النسبة، لأن رقمه لا يتغير.', 'And once in, nobody drops out when the share grows, as the number stays the same.'), { sp: 0, cs: 1 }, `number = 35                 # the fixed number of a customer
print([number < percent for percent in (10, 30, 50)])`),
    Q(B('لماذا يدخل اسم المفتاح في بصمة العميل؟', 'Why is the name of the flag part of the fingerprint of a customer?'), [
      B('ليتغير أول الناس كل مرة', 'so that others come first each time'),
      B('حتى لا يعرف العميل رقمه', 'so that customers cannot find out their number'),
      B('لأن sha256 تحتاج إلى نص طويل', 'sha256 needs a text of a certain length'),
      B('ليعمل المفتاح بلا إنترنت أيضاً', 'so that the flag also works without a network')
    ], B('بدونه يرى العشرة في المئة أنفسهم كل تجربة، وتختلط نتائج تجربتين تعملان معاً.', 'Without it the same ten per cent see each trial, and the results of two trials at once are mixed.')),
    Q(B('تجربة 5% لعشر دقائق، والفريق ينظر إلى مجموع أخطاء المتجر. ما الذي ينقص؟', 'A trial with 5% for ten minutes, and the team looks at the errors of the whole shop. What is missing?'), [
      B('مقارنة الجديدة بالقديمة', 'a comparison of the new one with the old one'),
      B('نسبة أكبر من البداية، مثل 50%', 'a larger share from the beginning, such as 50%'),
      B('تنبيه عند كل خطأ في المتجر كله', 'an alarm for each single error in the whole shop'),
      B('نسخة ثالثة من البرنامج للمقارنة', 'a third version of the program to compare with')
    ], B('ثمانية أخطاء تختفي بين ألفي طلب. وحدها هي 8 من 100، وهذا يُرى فوراً.', 'Eight errors vanish among two thousand requests. On their own they are 8 of 100, and that is seen at once.')),
    O(B('رتّب تغيير اسم العمود:', 'Put the renaming of a column in order.'), [
      B('أضف `mobile` فارغاً', 'add an empty `mobile`'),
      B('انشر كوداً يكتب الاثنين', 'release code that writes both'),
      B('املأ الصفوف القديمة على دفعات', 'fill the old rows in small bites'),
      B('انشر كوداً يقرأ `mobile`', 'release code that reads `mobile`'),
      B('احذف `phone` بعد أيام', 'delete `phone` some days later')
    ], B('الملء بعد أن يكتب الجميع الاثنين، وإلا ظهرت صفوف فارغة جديدة خلفك.', 'The filling comes after all copies write both, or else new empty rows appear behind you.'))
  ]
};
