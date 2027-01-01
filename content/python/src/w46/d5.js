// Python week 46, day 5 — rights, a bill and a plan: no rule means no, the smallest key from what was really used, no keys that live for ever, the costs of each day against a budget, and a plan that you read before it deletes something.
// Checked 2027-01-01 with Python 3.14.10 here and in the page. bill_watch.py ran here with five made-up files. main.tf was NOT run (OpenTofu is not on this computer, and there is no account); its settings and the words about prevent_destroy are from the documents of OpenTofu 1.13 and AWS. Budgets, spend caps and the order of the rules were read in the documents of Google Cloud and AWS on the same day.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('صلاحيات، وفاتورة، وخطة', 'Rights, a bill, and a plan'),
  goal: B('تعطي كل برنامج أصغر مفتاح يكفيه وتثبت ذلك بتجارب، وتنشر بلا مفاتيح دائمة، وتعرف من تكاليف اليوم أين ينتهي الشهر، وتقرأ خطة تغيير السحابة وتوقفها قبل أن تحذف شيئاً.',
        'You give each program the smallest key that is enough and prove it with tests, publish without keys that live for ever, know from the costs of today where the month will end, and read a plan for the cloud and stop it before it deletes something.'),
  learn: [
    L(B('بلا قاعدة يعني لا', 'No rule means no'),
      B('في السحابة لا يسأل أحد «من أنت؟» فقط. كل نداء يُسأل: **من؟ وماذا يفعل؟ وبأي شيء؟** والقواعد قصيرة:\n\n1. لا توجد قاعدة تسمح؟ **لا.**\n2. توجد قاعدة تمنع؟ **لا**، مهما قالت الأخرى.\n3. غير ذلك، وهناك قاعدة تسمح؟ نعم.\n\n```\nfiles:Put          desk-photos/returns/1042/x7.jpg    True a rule says yes\nfiles:Get          desk-photos/invoices/1042.pdf      False no rule says yes\nfiles:Get          desk-backup/returns/1.jpg          False no rule says yes\nqueue:Take         points                             True a rule says yes\nqueue:DeleteQueue  points                             False a rule says no\n```\n\n**النجمة هي التي تؤذي.** ‏`queue:*` كُتبت «للسهولة»، وفيها حذف الطابور كله. و`desk-photos*` بلا شرطة مائلة تفتح أيضاً `desk-photos-private`. اكتب الأفعال بأسمائها، وضع النجمة في آخر المسار فقط.\n\n**وكيف تقسّم المفاتيح؟** مفتاح لكل **برنامج**، لا لكل شخص ولا واحد للمتجر:\n\n| البرنامج | يحتاج | ولا يحتاج أبداً |\n|---|---|---|\n| الموقع | يوقّع رفعاً إلى `returns/` | حذف، قائمة، فواتير |\n| عامل النقاط | يأخذ من طابوره ويحذف منه | إرسال إلى طابور آخر |\n| النسخ الاحتياطي | يكتب في مخزن النسخ | قراءتها أو حذفها |\n| أنت | تقرأ كل شيء، وتغيّر بعد خطوة ثانية | العمل اليومي بحساب المالك |\n\nانظر إلى السطر الثالث: من يسرق مفتاح النسخ الاحتياطي لا يستطيع أن يقرأ نسخة واحدة.\n\n**و«لا» رسالة مفيدة.** حين يأتي `AccessDenied` فيه اسم الفعل والشيء. أضف هذا الفعل وحده. ومن يضع `*` «حتى تعمل أولاً» لا يعود إليها أبداً.',
        'In the cloud nobody only asks “who are you?”. Each call is asked: **who? What does it do? And to which thing?** And the rules are short:\n\n1. Is there no rule that allows it? **No.**\n2. Is there a rule that forbids it? **No**, whatever the others say.\n3. Else, and there is a rule that allows it? Yes.\n\n```\nfiles:Put          desk-photos/returns/1042/x7.jpg    True a rule says yes\nfiles:Get          desk-photos/invoices/1042.pdf      False no rule says yes\nfiles:Get          desk-backup/returns/1.jpg          False no rule says yes\nqueue:Take         points                             True a rule says yes\nqueue:DeleteQueue  points                             False a rule says no\n```\n\n**It is the star that hurts.** `queue:*` was written “to make it easy”, and to delete the whole queue is part of it. And `desk-photos*` without a slash also opens `desk-photos-private`. Write the actions by their names, and put a star only at the end of a path.\n\n**And how do you split the keys?** One for each **program**, not one for each person, and not one for the shop:\n\n| The program | Needs | And never needs |\n|---|---|---|\n| the site | to sign an upload to `returns/` | deleting, lists, invoices |\n| the worker for points | to take from its queue and delete there | sending to another queue |\n| the backup | to write into the store for backups | reading or deleting them |\n| you | to read everything, and to change after a second step | daily work with the account of the owner |\n\nLook at the third line: whoever steals the key of the backup cannot read a single copy.\n\n**And “no” is a useful message.** An `AccessDenied` has the name of the action and of the thing in it. Add only this action. Whoever writes `*` “so that it runs first” never comes back to it.'),
      `from fnmatch import fnmatchcase

def allowed(rules, action, thing):
    """No rule: no. One "deny" that fits: no, whatever the others say. Else one "allow" that fits: yes."""
    fits = [rule for rule in rules
            if any(fnmatchcase(action, one) for one in rule["actions"]) and any(fnmatchcase(thing, one) for one in rule["things"])]
    if any(rule["effect"] == "deny" for rule in fits):
        return False, "a rule says no"
    return (True, "a rule says yes") if fits else (False, "no rule says yes")

SHOP = [
    {"effect": "allow", "actions": ["files:Get", "files:Put"], "things": ["desk-photos/returns/*"]},
    {"effect": "allow", "actions": ["queue:*"], "things": ["points"]},
    {"effect": "deny", "actions": ["*:Delete*"], "things": ["*"]},
]
for action, thing in (("files:Put", "desk-photos/returns/1042/x7.jpg"), ("files:Get", "desk-photos/invoices/1042.pdf"),
                      ("files:Get", "desk-backup/returns/1.jpg"), ("queue:Take", "points"), ("queue:DeleteQueue", "points")):
    print(f"{action:18} {thing:34}", *allowed(SHOP, action, thing))`,
      B('أعطيت برنامج النسخ الاحتياطي صلاحية المدير «لأنه مهم». ثم دخل أحدهم من مكتبة قديمة فيه، فحذف المتجر والنسخ بالمفتاح نفسه. الأهم يأخذ الأقل.', 'You gave the backup program the rights of an administrator, “as it is important”. Then somebody came in through an old library in it, and deleted the shop and the backups with the same key. What is most important gets the least.'), { run: 1 }),
    L(B('أصغر مفتاح، من السجل', 'The smallest key, from the log'),
      B('لا أحد يعرف من رأسه ماذا يحتاج برنامج عمره سنة. لكن **السجل يعرف**. السحابة تكتب كل نداء: من، وماذا، وبأي شيء.\n\n```\nkeep   files:Get [\'desk-photos/returns/*\']\nkeep   files:Put [\'desk-photos/returns/*\']\nkeep   queue:Done [\'points\']\nkeep   queue:Take [\'points\']\nremove users:* <- not used in 90 days\nremove bill:Read <- not used in 90 days\nonly once a year, so not in this log: files:Get desk-backup/*   ask before you remove it\n```\n\n`users:*` كانت هناك منذ اليوم الأول، ولم تُستعمل مرة. لا تفعل شيئاً، إلا لمن يسرق المفتاح: يصنع لنفسه مستخدماً جديداً ويبقى.\n\n**الطريقة بأربع خطوات:**\n\n1. ابدأ بقاعدة ضيقة، وأضف من رسائل الرفض في بيئة **التجربة**.\n2. بعد تسعين يوماً قارن المكتوب بالمستعمل. عند Amazon و Google صفحة تقول متى استُعمل كل حق آخر مرة.\n3. اسأل عن النادر قبل أن تحذفه: استعادة النسخة الاحتياطية، وإقفال السنة، وتجديد الشهادة.\n4. احذف في يوم هادئ، وراقب الرفض أسبوعاً.\n\n**الخطوة الثالثة هي التي تُنسى.** أداة «ذكية» حذفت حق الاستعادة لأنه لم يُستعمل. ويوم احترق القرص كان هو الحق الوحيد المهم. لذلك جرّب الاستعادة كل ثلاثة أشهر: فتعرف أنها تعمل، ويظهر الحق في السجل.\n\n**واكتب القواعد في ملف مع الكود،** لا في صفحة السحابة. فمن يوسّعها يفتح طلب دمج، ويراه غيره. واجعل لها تجارب: «الموقع **لا** يستطيع أن يقرأ الفواتير» سطر واحد، ويفشل يوم يضيف أحد نجمة.',
        'Nobody knows from memory what a program needs when it is a year old. But **the log knows**. The cloud writes each call down: who, what, and to which thing.\n\n```\nkeep   files:Get [\'desk-photos/returns/*\']\nkeep   files:Put [\'desk-photos/returns/*\']\nkeep   queue:Done [\'points\']\nkeep   queue:Take [\'points\']\nremove users:* <- not used in 90 days\nremove bill:Read <- not used in 90 days\nonly once a year, so not in this log: files:Get desk-backup/*   ask before you remove it\n```\n\n`users:*` was there since the first day, and was never used. It does nothing, except for a thief of the key, who makes a new user and stays.\n\n**The way, in four steps:**\n\n1. Begin with a narrow rule, and add from the refusals in the environment for **trials**.\n2. After ninety days compare what is written with what was used. At Amazon and Google there is a page that says when each right was used last.\n3. Ask about what is rare before you remove it: bringing back a backup, the end of the year, a new certificate.\n4. Remove on a quiet day, and watch the refusals for a week.\n\n**Step three is the one that is forgotten.** A “clever” tool removed the right to bring back a backup, as it was not used. On the day when the disk burned, it was the only right that counted. So try to bring back a backup every three months: you know that it works, and the right is in the log.\n\n**And write the rules into a file next to the code,** and not in the page of the cloud. Whoever makes them wider opens a pull request, and somebody else sees it. And give them tests: “the site can **not** read the invoices” is one line, and it fails on the day when somebody adds a star.'),
      `import re
from collections import defaultdict
from fnmatch import fnmatchcase

WRITTEN = ["files:*", "queue:*", "users:*", "bill:Read"]                     # what the key may do today
LOG = [("files:Put", "desk-photos/returns/1042/x7.jpg"), ("files:Put", "desk-photos/returns/1050/q2.png"),
       ("files:Get", "desk-photos/returns/1042/x7.jpg"), ("queue:Take", "points"), ("queue:Done", "points")] * 300

def smallest(log):
    used = defaultdict(set)
    for action, thing in log:
        used[action].add(re.sub(r"/\\d+/[^/]+$", "/*", thing))                # numbers and names of files become a star
    return {action: sorted(things) for action, things in sorted(used.items())}

need = smallest(LOG)
for action, things in need.items():
    print("keep  ", action, things)
for pattern in WRITTEN:
    if not any(fnmatchcase(action, pattern) for action in need):
        print("remove", pattern, "<- not used in 90 days")
print("only once a year, so not in this log: files:Get desk-backup/*   ask before you remove it")`,
      B('راجعت الحقوق مرة واحدة يوم الإطلاق. بعد سنة فيها عشرون سطراً أُضيفت «مؤقتاً». ضع موعداً كل ثلاثة أشهر، مع تجربة الاستعادة في اليوم نفسه.', 'You looked at the rights once, on the day of the opening. A year later there were twenty lines that had been added “for now”. Make a date every three months, with the trial of the backup on the same day.'), { run: 1 }),
    L(B('لا مفاتيح تعيش إلى الأبد', 'No keys that live for ever'),
      B('عند GitHub سر اسمه `CLOUD_KEY`. صنعه سامي قبل سنتين، ولا ينتهي. هو في GitHub، وفي حاسوب سامي، وربما في رسالة قديمة. لا أحد يجرؤ على تغييره.\n\n**الطريق الجديد بلا مفتاح.** ‏GitHub يكتب ورقة موقّعة: «أنا مستودع `desk/shop`، فرع `main`». والسحابة تفحص التوقيع، وتعطي مفتاحاً **لساعة**. اسم هذا OIDC، ورأيته في نشر الحزمة (الأسبوع 28).\n\n```yaml\npermissions:\n  contents: read\n  id-token: write        # ask GitHub for the signed paper. It gives no right to write anything\n```\n\nوكل الأمان الآن في سؤال واحد: **أي ورقة تقبل؟**\n\n```\nanybody from GitHub            [\'our release\', \'a branch of ours\', \'a stranger with GitHub\', \'a shop with a similar name\']\nrepository begins with ours    [\'our release\', \'a branch of ours\', \'a shop with a similar name\']\nthis repository                [\'our release\', \'a branch of ours\']\nthis repository, only main     [\'our release\']\n```\n\nالسطر الأول خطأ سهل: تفحص أن GitHub هو من وقّع، وتنسى أن **كل الناس** عند GitHub. والورقة صحيحة، لكنها ورقة شخص آخر.\n\nوالنجمة في السطر الثاني فخ: `desk/shop*` تقبل `desk/shop-copy`. اكتب الاسم كاملاً.\n\n**وداخل السحابة أسهل:** البرنامج الذي يعمل هناك له **هوية** (role، أو service account). المكتبة تأخذ مفتاحاً قصيراً وتجدده وحدها. إن وجدت `AWS_SECRET_ACCESS_KEY` في إعدادات برنامج يعمل داخل السحابة نفسها، فهذا سطر زائد: احذفه.\n\n**وأنت على حاسوبك:** تدخل بالمتصفح وبخطوة ثانية، فتأخذ مفتاحاً ليوم واحد.\n\n**وماذا إن تسرّب مفتاح؟** الترتيب: أوقفه أولاً، ثم انظر في السجل ماذا فعل، ثم اسأل كيف خرج. لا تبدأ بحذفه من Git: من نسخه قد نسخه.',
        'At GitHub there is a secret called `CLOUD_KEY`. Sami made it two years ago, and it never ends. It is at GitHub, on Sami\'s computer, and perhaps in an old mail. Nobody dares to change it.\n\n**The new way has no key.** GitHub writes a signed paper: “I am the repository `desk/shop`, branch `main`”. The cloud checks the signature, and gives a key **for an hour**. This is called OIDC, and you saw it when you published a package (week 28).\n\n```yaml\npermissions:\n  contents: read\n  id-token: write        # ask GitHub for the signed paper. It gives no right to write anything\n```\n\nNow all of the safety is in one question: **which paper do you accept?**\n\n```\nanybody from GitHub            [\'our release\', \'a branch of ours\', \'a stranger with GitHub\', \'a shop with a similar name\']\nrepository begins with ours    [\'our release\', \'a branch of ours\', \'a shop with a similar name\']\nthis repository                [\'our release\', \'a branch of ours\']\nthis repository, only main     [\'our release\']\n```\n\nThe first line is an easy mistake: you check that GitHub has signed it, and forget that **everybody** is at GitHub. The paper is real, but it is the paper of somebody else.\n\nAnd the star in the second line is a trap: `desk/shop*` takes `desk/shop-copy` too. Write the whole name.\n\n**Inside of the cloud it is easier:** a program that runs there has an **identity** (a role, or a service account). The library fetches a short key, and renews it by itself. If you find `AWS_SECRET_ACCESS_KEY` in the settings of a program that runs inside of the same cloud, this line is not needed: delete it.\n\n**And you, at your computer:** you sign in with the browser and a second step, and get a key for one day.\n\n**And if a key got out?** The order is: first switch it off, then look in the log at what it did, and then ask how it got out. Do not begin by deleting it from Git: whoever copied it has copied it.'),
      `from fnmatch import fnmatchcase

# what GitHub says about the program that asks for a key. GitHub signs it, so nobody can write another name
OURS = {"repository": "desk/shop", "ref": "refs/heads/main", "event": "push"}
ASKS = {
    "our release":                  OURS,
    "a branch of ours":             OURS | {"ref": "refs/heads/try-something"},
    "a stranger with GitHub":       {"repository": "someone/else", "ref": "refs/heads/main", "event": "push"},
    "a shop with a similar name":   {"repository": "desk/shop-copy", "ref": "refs/heads/main", "event": "push"},
}
TRUST = {
    "anybody from GitHub":          {},
    "repository begins with ours":  {"repository": "desk/shop*"},
    "this repository":              {"repository": "desk/shop"},
    "this repository, only main":   {"repository": "desk/shop", "ref": "refs/heads/main"},
}
for name, wanted in TRUST.items():
    gets = [who for who, says in ASKS.items() if all(fnmatchcase(says[key], value) for key, value in wanted.items())]
    print(f"{name:30}", gets)`,
      B('قبلت «هذا المستودع» بلا فرع. فتح أحدهم فرعاً وغيّر ملف الـworkflow فيه، فنشر إلى المتجر الحقيقي بلا مراجعة. اكتب الفرع أو اسم البيئة أيضاً.', 'You accepted “this repository” without a branch. Somebody opened a branch, changed the workflow file in it, and published to the real shop without a review. Write the branch too, or the name of the environment.'), { run: 1 }),
    L(B('الفاتورة كل يوم', 'The bill, each day'),
      B('فاتورة السحابة تأتي بعد شهر. عندها تعرف أن شيئاً بدأ يوم الخامس. وضعت هدى ميزانية مئة دولار، واليوم هو السادس:\n\n```\nspent so far:               28.15 of 100: 28%, all is well?\nas the whole month so far: 145.44\nas the last two days:      303.77\n   run    usually  1.12 a day, now  1.08 \n   files  usually  0.40 a day, now  9.95 <- look here\n```\n\n**28%، فكل شيء بخير؟** لا. بسرعة اليومين الأخيرين ينتهي الشهر عند 304. ثلاثة أسئلة أفضل من «كم صرفنا»:\n\n1. **أين ننتهي** إن بقي الأمر كما هو اليوم؟\n2. **أي خدمة** تغيّرت؟ المجموع يخفيها، والسطر يكشفها.\n3. **من أين؟** ضع وسماً على كل شيء (`shop=desk`، `env=try`). بلا وسوم ترى «الملفات 9.95» ولا تعرف ملفات من.\n\n**التنبيه لا يوقف شيئاً.** هذه أكثر مفاجأة مكتوبة في الوثائق نفسها: الميزانية العادية **ترسل بريداً**، والمال يستمر. والأرقام نفسها متأخرة ساعات: عند Amazon تُحدَّث كل 8 إلى 12 ساعة.\n\n**وهل أوقف كل شيء عند المئة؟** عند Google ميزانية من هذا النوع (spend cap): تقف الخدمات حتى ترفع أنت الحد. ممتازة لمشروع **تجربة**. أما المتجر الحقيقي فمعناها أن ليلة العيد الناجحة تغلقه. للمتجر ضع **سقفاً لكل شيء وحده**: أكبر عدد نسخ، وأكبر عدد محاولات، وحداً للرفع لكل عميل.\n\n| | التجربة | المتجر |\n|---|---|---|\n| تنبيه عند 50% وعند التوقع | نعم | نعم |\n| إيقاف عند الحد | **نعم** | لا |\n| سقف للنسخ والمحاولات | نعم | **نعم** |\n| من يقرأ البريد | أنت | اثنان |\n\n**وأرخص شيء هو الذي أُطفئ.** قاعدة بيانات للتجربة نسيها سامي تعمل ليلاً ونهاراً. اكتب على كل تجربة تاريخ نهايتها.',
        'The bill of the cloud comes after a month. Only then do you learn that something began on the fifth. Huda set a budget of a hundred dollars, and today is the sixth:\n\n```\nspent so far:               28.15 of 100: 28%, all is well?\nas the whole month so far: 145.44\nas the last two days:      303.77\n   run    usually  1.12 a day, now  1.08 \n   files  usually  0.40 a day, now  9.95 <- look here\n```\n\n**28%, so all is well?** No. At the speed of the last two days the month ends at 304. Three questions are better than “how much have we spent”:\n\n1. **Where do we end**, if it stays as it is today?\n2. **Which service** has changed? The sum hides it, and the line shows it.\n3. **Where from?** Put a label on everything (`shop=desk`, `env=try`). Without labels you see “files 9.95”, and do not know whose files.\n\n**An alert stops nothing.** This surprise is written in the documents themselves: a usual budget **sends a mail**, and the money goes on. And the numbers are hours late: at Amazon they are renewed every 8 to 12 hours.\n\n**And shall everything stop at a hundred?** Google has a budget of this kind (a spend cap): the services stop until you lift the cap. Very good for a project for **trials**. But for the real shop it means that a successful night before Eid closes it. For the shop, set **a limit for each thing by itself**: the most copies, the most tries, and a limit of uploads for each customer.\n\n| | Trials | The shop |\n|---|---|---|\n| an alert at 50%, and when it will go over | yes | yes |\n| stop at the limit | **yes** | no |\n| a limit for copies and tries | yes | **yes** |\n| who reads the mail | you | two people |\n\n**And the cheapest thing is the one that is switched off.** A database for trials that Sami forgot runs day and night. Write on each trial the date when it ends.'),
      `import csv, io, statistics

DAYS = """day,what,dollars
1,run,1.10
1,files,0.40
2,run,1.20
2,files,0.40
3,run,1.00
3,files,0.45
4,run,1.15
4,files,0.40
5,run,1.10
5,files,9.80
6,run,1.05
6,files,10.10
"""
rows = [(int(r["day"]), r["what"], float(r["dollars"])) for r in csv.DictReader(io.StringIO(DAYS))]
today, month, budget = 6, 31, 100
spent = sum(dollars for *_, dollars in rows)
by_day = [sum(d for day, _, d in rows if day == n) for n in range(1, today + 1)]

print(f"spent so far:             {spent:7.2f} of {budget}: {spent / budget:.0%}, all is well?")
print(f"as the whole month so far: {spent / today * month:6.2f}")
print(f"as the last two days:     {spent + statistics.mean(by_day[-2:]) * (month - today):7.2f}")
for what in ("run", "files"):
    usual = statistics.median(d for day, w, d in rows if w == what and day <= today - 2)
    now = statistics.mean(d for day, w, d in rows if w == what and day > today - 2)
    print(f"   {what:6} usually {usual:5.2f} a day, now {now:5.2f}", "<- look here" if now > 3 * usual and now - usual > 1 else "")`,
      B('التنبيهات تذهب إلى بريد فتحت به الحساب قبل سنتين، ولا يقرؤه أحد. أرسل تنبيهاً واحداً للتجربة اليوم: ضع ميزانية من دولار واحد، وانتظر.', 'The alerts go to the mail address that opened the account two years ago, and nobody reads it. Send yourself one alert as a trial today: make a budget of one dollar, and wait.'), { run: 1 }),
    L(B('خطة تقرؤها قبل أن تحذف', 'A plan to read before it deletes'),
      B('نقر سامي في صفحة السحابة أربعين نقرة، والمتجر يعمل. ثم تريد هدى متجراً ثانياً، ولا يتذكر أحد النقرات. لذلك نكتب ما نريد **في ملف**، وتقارنه أداة بما هو موجود: **infrastructure as code**. أشهرها OpenTofu و Terraform.\n\nوالأداة كلها هي طرح: **ما تريد، ناقص ما هو موجود.**\n\n```\nthe same as before: nothing to do\nmore memory, and a queue:\n   +   points     make\n   ~   shop       memory: 512 -> 1024\nthe next morning:\n   ~   photos     public: True -> False\none word changed:\n   -/+ photos     DELETE and make again; public: True -> False, region: me-central2 -> europe-west1\n```\n\n- **شغّلها مرتين، فلا شيء في المرة الثانية.** هذه علامة أن الملف يقول الحقيقة.\n- **صباح اليوم التالي** فتح أحدهم المخزن من الصفحة. الملف يعرف، والخطة تعيده. شغّل الخطة كل ليلة، ولو لم تغيّر شيئاً.\n- **السطر الأخير هو الخطير.** كلمة واحدة في ملف، والمنطقة لا تُغيَّر، فالخطة: **احذف المخزن بكل الصور** واصنع واحداً جديداً. وهي تقول ذلك بوضوح، بثلاث علامات: `-/+`.\n\n**ثلاث عادات:**\n\n1. اقرأ الخطة بحثاً عن `-` قبل أي شيء آخر. ثم نفّذ **الخطة المحفوظة نفسها** (`plan -out`)، لا خطة جديدة.\n2. على القاعدة والمخزن: `prevent_destroy = true`. وانتبه: هي تحمي ما دام السطر موجوداً. من حذف القطعة كلها من الملف حذف الحماية معها!\n3. الذي ينفّذ هو GitHub Actions بعد المراجعة، لا حاسوب سامي.\n\n**وملف الحالة (state) سر.** الأداة تحفظ فيه ما صنعته، وفيه كلمة مرور القاعدة **بنص واضح**. لا يدخل Git أبداً. مكانه مخزن مغلق، بإصدارات، وبقفل يمنع اثنين معاً.\n\n**ومتى تبدأ؟** خادم واحد ومخزن: ملف `deploy.sh` وقائمة مكتوبة تكفي. وحين تصير القطع عشراً، أو بيئتين، فهذا وقتها.',
        'Sami clicked forty times in the page of the cloud, and the shop runs. Then Huda wants a second shop, and nobody remembers the clicks. So we write what we want **into a file**, and a tool compares it with what is there: **infrastructure as code**. The best known are OpenTofu and Terraform.\n\nAnd the whole tool is a subtraction: **what you want, minus what is there.**\n\n```\nthe same as before: nothing to do\nmore memory, and a queue:\n   +   points     make\n   ~   shop       memory: 512 -> 1024\nthe next morning:\n   ~   photos     public: True -> False\none word changed:\n   -/+ photos     DELETE and make again; public: True -> False, region: me-central2 -> europe-west1\n```\n\n- **Run it twice, and the second time there is nothing to do.** This is the sign that the file tells the truth.\n- **The next morning** somebody had opened the store in the page. The file knows, and the plan puts it back. Run the plan each night, even if you changed nothing.\n- **The last line is the dangerous one.** One word in a file, and a region cannot be changed, so the plan is: **delete the store with all photos**, and make a new one. It says so clearly, with three signs: `-/+`.\n\n**Three habits:**\n\n1. Look for a `-` in the plan before anything else. Then carry out **the very plan that you saved** (`plan -out`), and not a new one.\n2. For the database and the store: `prevent_destroy = true`. And take care: it protects for as long as the line is there. Whoever deletes the whole block from the file deletes the protection with it!\n3. GitHub Actions carries it out after a review, and not Sami\'s computer.\n\n**And the state file is a secret.** The tool keeps in it what it has made, and the password of the database is there too, **as plain text**. It never goes into Git. Its place is a closed store, with versions, and with a lock that keeps two from working at once.\n\n**And when do you begin?** For one server and one store, a file `deploy.sh` and a written list are enough. When there are ten parts, or two environments, it is time.'),
      `FIXED = {"region", "name"}                       # these cannot be changed on a thing that is there: a new one is made

def plan(wanted, real):
    steps = []
    for name in sorted(wanted.keys() | real.keys()):
        new, old = wanted.get(name), real.get(name)
        if old is None:
            steps.append(("+", name, "make"))
        elif new is None:
            steps.append(("-", name, "DELETE"))
        elif changed := {key for key in new.keys() | old.keys() if new.get(key) != old.get(key)}:
            text = ", ".join(f"{key}: {old.get(key)} -> {new.get(key)}" for key in sorted(changed))
            steps.append(("-/+", name, "DELETE and make again; " + text) if changed & FIXED else ("~", name, text))
    return steps

def show(title, steps):
    print(title, "" if steps else "nothing to do")
    for sign, name, text in steps:
        print(f"   {sign:3} {name:10} {text}")

real = {"photos": {"region": "me-central2", "public": False, "keep_old_days": 30},
        "shop":   {"copies": 3, "memory": 512}}
wanted = {name: dict(settings) for name, settings in real.items()}
show("the same as before:", plan(wanted, real))

wanted["shop"]["memory"] = 1024
wanted["points"] = {"hidden": 60}
show("more memory, and a queue:", plan(wanted, real))

real = {name: dict(settings) for name, settings in wanted.items()}         # it was done
real["photos"]["public"] = True                  # somebody has clicked in the page of the cloud
show("the next morning:", plan(wanted, real))

wanted["photos"]["region"] = "europe-west1"      # one word in a file
show("one word changed:", [step for step in plan(wanted, real) if step[1] == "photos"])`,
      B('طلبت من مساعد ذكي أن «يرتّب الملفات»، فغيّر اسم القطعة من `photos` إلى `return_photos`. للأداة هذا حذف وصنع، لا تغيير اسم. اقرأ الخطة مهما كان التغيير صغيراً.', 'You asked an AI helper to “tidy the files”, and it changed the name of a block from `photos` to `return_photos`. For the tool this is deleting and making, and not a new name. Read the plan, however small the change is.'), { run: 1 })
  ],
  practice: [
    P('في `e1.py` أضف قاعدة تسمح `files:Delete` في `desk-photos/returns/*`. هل يستطيع البرنامج الآن أن يحذف صورة؟ لماذا؟', 'In `e1.py` add a rule that allows `files:Delete` in `desk-photos/returns/*`. Can the program delete a photo now? Why?', 'لا. المنع الصريح يفوز دائماً. هذا ما يجعله مفيداً: لا تفتحه قاعدة تُضاف بعده.', 'No. A rule that says no always wins. This is why it is useful: no rule that is added later opens it.'),
    P('في `e1.py` اكتب `desk-photos*` بلا شرطة، وجرّب `desk-photos-private/id.jpg`.', 'In `e1.py` write `desk-photos*` without the slash, and try `desk-photos-private/id.jpg`.', 'يُفتح. حرف واحد ناقص، ومخزن لم يقصده أحد صار مقروءاً.', 'It opens. One sign is missing, and a store that nobody had in mind can be read.'),
    P('في `e3.py` أضف سائلاً خامساً: طلب دمج من نسخة شخص غريب (`"event": "pull_request"`، والفرع `refs/pull/7/merge`). أي الأسطر الأربعة تعطيه مفتاحاً؟', 'In `e3.py` add a fifth one who asks: a pull request from a stranger\'s copy (`"event": "pull_request"`, and the branch `refs/pull/7/merge`). Which of the four lines give it a key?', 'الثلاثة الأولى في هذا النموذج. ووحده السطر الأخير يقول لا.', 'The first three, in this model. Only the last line says no.'),
    P('صدّر تكاليف شهر من أي خدمة تستعملها (أو اكتب ملفاً بثلاثين سطراً)، وشغّل عليه `bill_watch.py`. ماذا يقول لو ضاعفت خدمة واحدة أربع مرات في آخر ثلاثة أيام؟', 'Export the costs of one month from any service that you use (or write a file with thirty lines), and run `bill_watch.py` on it. What does it say if one service costs four times as much in the last three days?', 'يسمّيها، ويقول أين ينتهي الشهر. ولا ينظر إلى آخر يوم، لأنه غالباً ناقص.', 'It names it, and says where the month will end. It leaves the last day out, as that one is mostly not complete.'),
    P('في `e5.py` غيّر اسم `photos` في `wanted` إلى `return_photos`. ماذا تقول الخطة؟', 'In `e5.py` change the name `photos` in `wanted` to `return_photos`. What does the plan say?', '‏`-` ثم `+`: حذف المخزن القديم بصوره، وصنع واحد فارغ. الأدوات الحقيقية عندها طريقة تقول «هذا هو نفسه باسم جديد» (`moved`).', '`-` and then `+`: the old store is deleted with its photos, and an empty one is made. Real tools have a way to say “this is the same one with a new name” (`moved`).'),
    P('اكتب جدول المفاتيح لمشروعك: كل برنامج، وما يحتاج، وما لا يحتاج أبداً.', 'Write the table of keys for your own project: each program, what it needs, and what it never needs.', 'إن كان في العمود الثالث «لا أعرف» فابدأ من السجل.', 'If there is an “I do not know” in the third column, begin with the log.')
  ],
  drills: [
    D(B('اكتب `can(rules, action, thing, ceiling=None)`. القواعد كما في الدرس (`effect` و`actions` و`things`، مع `*`). و`ceiling` قائمة قواعد ثانية: إن وُجدت فيجب أن تسمح **القائمتان**، والمنع في أي منهما يكفي. أعط `True` أو `False`. الأحرف الكبيرة مهمة.', 'Write `can(rules, action, thing, ceiling=None)`. The rules are like in the lesson (`effect`, `actions` and `things`, with `*`). `ceiling` is a second list of rules: if it is there, **both** lists have to allow it, and a no in either of them is enough. Give `True` or `False`. Capital letters count.'),
      `from fnmatch import fnmatchcase

def can(rules, action, thing, ceiling=None):
    for rule in rules + (ceiling or []):
        if any(fnmatchcase(action, a) for a in rule["actions"]) and any(fnmatchcase(thing, t) for t in rule["things"]):
            return rule["effect"] == "allow"
    return False`,
      { test: `def R(effect, actions, things): return {"effect": effect, "actions": actions.split(), "things": things.split()}
app = [R("allow", "files:*", "photos/*"), R("deny", "files:Delete*", "*")]
assert can(app, "files:Get", "photos/1.jpg") and not can(app, "files:Get", "other/1.jpg")
assert not can(app, "files:Delete", "photos/1.jpg"), "a no wins, wherever it stands"
assert not can(app[::-1], "files:DeleteAll", "photos/1.jpg")
assert not can([], "files:Get", "photos/1.jpg") and not can(app, "Files:Get", "photos/1.jpg")
top = [R("allow", "files:Get queue:*", "*")]
assert can(app, "files:Get", "photos/1.jpg", top) and not can(app, "files:Put", "photos/1.jpg", top), "the ceiling does not allow it"
assert not can(app, "queue:Take", "points", top), "a ceiling gives no rights, it only limits"
assert not can(app, "files:Get", "photos/1.jpg", []), "an empty ceiling allows nothing"
assert not can(app, "files:Get", "photos/1.jpg", top + [R("deny", "*", "photos/*")])` },
      [B('دالة داخلية تعطي أثر قائمة واحدة: اجمع `effect` لما ينطبق، ثم اسأل عن `deny` أولاً.', 'An inner function for one list: collect the `effect` of all that fit, and then ask for `deny` first.'), B('‏`ceiling is None` ليست مثل قائمة فارغة.', '`ceiling is None` is not the same as an empty list.')],
      `from fnmatch import fnmatchcase

def can(rules, action, thing, ceiling=None):
    def says(rules):
        effects = {rule["effect"] for rule in rules
                   if any(fnmatchcase(action, a) for a in rule["actions"]) and any(fnmatchcase(thing, t) for t in rule["things"])}
        return "allow" in effects and "deny" not in effects
    return says(rules) and (ceiling is None or says(ceiling))`),
    D(B('اكتب `review(written, log, rare=())`. ‏`written` أنماط أفعال مثل `"files:*"`، و`log` الأفعال التي استُعملت. أعط قاموساً من النمط إلى: `"keep"` إن كان اسماً كاملاً واستُعمل، أو قائمة الأفعال المستعملة مرتبة بلا تكرار إن كان فيه `*` واستُعمل، أو `"ask"` إن لم يُستعمل وهو في `rare`، أو `"remove"`.', 'Write `review(written, log, rare=())`. `written` has patterns of actions such as `"files:*"`, and `log` the actions that were used. Give a dictionary from the pattern to: `"keep"` if it is a full name and was used, or the list of the used actions in order and without repeats if it has a `*` and was used, or `"ask"` if it was not used and is in `rare`, or `"remove"`.'),
      `from fnmatch import fnmatchcase

def review(written, log, rare=()):
    return {pattern: "keep" if pattern in log else "remove" for pattern in written}`,
      { test: `log = ["files:Put", "files:Get", "files:Put", "queue:Take"]
assert review(["files:*", "queue:Take", "users:*", "backup:Restore"], log, rare=["backup:Restore"]) == {
    "files:*": ["files:Get", "files:Put"], "queue:Take": "keep", "users:*": "remove", "backup:Restore": "ask"}
assert review(["*"], log) == {"*": ["files:Get", "files:Put", "queue:Take"]}
assert review(["files:Put"], log, rare=["files:Put"]) == {"files:Put": "keep"}, "used, so there is nothing to ask"
assert review(["users:*"], [], rare=["users:*"]) == {"users:*": "ask"}
assert review([], log) == {}` },
      [B('‏`used = sorted({action for action in log if fnmatchcase(action, pattern)})`.', '`used = sorted({action for action in log if fnmatchcase(action, pattern)})`.'), B('قائمة فارغة تعني «لم يُستعمل».', 'An empty list means “not used”.')],
      `from fnmatch import fnmatchcase

def review(written, log, rare=()):
    answer = {}
    for pattern in written:
        used = sorted({action for action in log if fnmatchcase(action, pattern)})
        if used:
            answer[pattern] = used if "*" in pattern else "keep"
        else:
            answer[pattern] = "ask" if pattern in rare else "remove"
    return answer`),
    D(B('اكتب `trusts(wanted, paper)`. ‏`wanted` قاموس من الحقل إلى قيمة أو قائمة قيم مسموحة، بلا نجوم. أعط `True` فقط إن طابقت الورقة كل حقل. وارمِ `ValueError` إن لم يكن في `wanted` الحقل `repository`، أو كانت فيه قيمة تحتوي على `*`.', 'Write `trusts(wanted, paper)`. `wanted` is a dictionary from a field to one value or to a list of allowed values, without stars. Give `True` only if the paper fits each field. Raise `ValueError` if the field `repository` is not in `wanted`, or if one of its values has a `*` in it.'),
      `def trusts(wanted, paper):
    return all(paper[key] in value for key, value in wanted.items())`,
      { test: `ours = {"repository": "desk/shop", "ref": "refs/heads/main", "environment": "shop"}
only = {"repository": "desk/shop", "ref": ["refs/heads/main", "refs/heads/release"]}
assert trusts(only, ours) is True and trusts(only, ours | {"ref": "refs/heads/release"}) is True
assert trusts(only, ours | {"ref": "refs/heads/x"}) is False
assert trusts(only, ours | {"repository": "desk/sho"}) is False, "a part of the name is not the name"
assert trusts(only, ours | {"repository": "desk/shop-copy"}) is False
assert trusts({"repository": "desk/shop", "environment": "shop"}, {"repository": "desk/shop"}) is False, "a field that is not on the paper"
for bad in ({}, {"ref": "refs/heads/main"}, {"repository": "desk/*"}, {"repository": "desk/shop", "ref": ["refs/heads/*"]}):
    try:
        trusts(bad, ours)
        assert False, bad
    except ValueError:
        pass` },
      [B('حوّل القيمة الواحدة إلى قائمة أولاً: `[value] if isinstance(value, str) else value`.', 'First make a list of a single value: `[value] if isinstance(value, str) else value`.'), B('‏`"desk/sho" in "desk/shop"` صواب في Python! لذلك القائمة.', '`"desk/sho" in "desk/shop"` is true in Python! This is why you need the list.')],
      `def trusts(wanted, paper):
    wanted = {key: [value] if isinstance(value, str) else list(value) for key, value in wanted.items()}
    if "repository" not in wanted:
        raise ValueError("say which repository")
    if any("*" in value for values in wanted.values() for value in values):
        raise ValueError("no stars")
    return all(paper.get(key) in values for key, values in wanted.items())`),
    D(B('اكتب `month_end(costs, days_in_month, budget)`. ‏`costs` قائمة تكلفة كل يوم من أول الشهر، والأخير يوم **ناقص** لا تحسبه. السرعة متوسط آخر يومين كاملين. أعط `(end, over_on)`: توقع نهاية الشهر بمنزلتين، ورقم أول يوم يتجاوز فيه المجموع الميزانية (أو `None`).', 'Write `month_end(costs, days_in_month, budget)`. `costs` is a list with the cost of each day from the first of the month, and the last one is **not complete**, so leave it out. The speed is the mean of the last two full days. Give `(end, over_on)`: what the month will end at, with two places, and the number of the first day on which the sum goes over the budget (or `None`).'),
      `def month_end(costs, days_in_month, budget):
    speed = sum(costs) / len(costs)
    end = speed * days_in_month
    return round(end, 2), None if end <= budget else days_in_month`,
      { test: `assert month_end([1, 1, 1, 1, 0.2], 30, 100) == (30.0, None), month_end([1, 1, 1, 1, 0.2], 30, 100)
assert month_end([1, 1, 10, 10, 3], 31, 100) == (292.0, 12), month_end([1, 1, 10, 10, 3], 31, 100)
assert month_end([60, 60, 0, 0, 0], 30, 100) == (120.0, 2), "it was over already on day 2"
assert month_end([10] * 10 + [4], 10, 100) == (100.0, None), "exactly the budget is not over"
assert month_end([4, 1], 30, 100) == (120.0, 26), "only one full day"` },
      [B('‏`full = costs[:-1]` و`speed = mean(full[-2:])`.', '`full = costs[:-1]` and `speed = mean(full[-2:])`.'), B('امش على الأيام كلها: الماضي بقيمته، والقادم بالسرعة، واجمع.', 'Walk over all days: the past with its cost, what comes with the speed, and add up.')],
      `from statistics import mean

def month_end(costs, days_in_month, budget):
    full = costs[:-1]
    speed = mean(full[-2:])
    total, over_on = 0, None
    for day in range(1, days_in_month + 1):
        total += full[day - 1] if day <= len(full) else speed
        if over_on is None and total > budget:
            over_on = day
    return round(total, 2), over_on`),
    D(B('اكتب `dangerous(plan, keep)`. ‏`plan` كما تعطيه `tofu show -json`: في `"resource_changes"` قائمة، لكل عنصر `"address"` و`"type"` و`["change"]["actions"]` (مثل `["update"]` أو `["delete", "create"]`). أعط قائمة مرتبة من `(address, "replace")` أو `(address, "delete")` لما يُحذف من الأنواع التي في `keep`. المفتاح قد يغيب إن لم يكن هناك تغيير.', 'Write `dangerous(plan, keep)`. `plan` is what `tofu show -json` gives: in `"resource_changes"` there is a list, and each part has an `"address"`, a `"type"` and `["change"]["actions"]` (such as `["update"]` or `["delete", "create"]`). Give an ordered list of `(address, "replace")` or `(address, "delete")` for all that is deleted, of the types in `keep`. The key may be missing if nothing changes.'),
      `def dangerous(plan, keep):
    return [(one["address"], "delete") for one in plan["resource_changes"] if one["change"]["actions"] == ["delete"]]`,
      { test: `def C(address, *actions): return {"address": address, "type": address.split(".")[0], "change": {"actions": list(actions)}}
plan = {"resource_changes": [C("sql.shop", "create", "delete"), C("store.photos", "delete", "create"), C("store.old", "delete"),
                             C("queue.points", "delete"), C("store.new", "create"), C("sql.test", "update"), C("sql.same", "no-op"), C("store.kept", "forget")]}
assert dangerous(plan, {"store", "sql"}) == [("sql.shop", "replace"), ("store.old", "delete"), ("store.photos", "replace")], dangerous(plan, {"store", "sql"})
assert dangerous(plan, {"queue"}) == [("queue.points", "delete")]
assert dangerous({}, {"store"}) == [] and dangerous(plan, set()) == []` },
      [B('الترتيب قد يكون `create` ثم `delete`: اسأل `"delete" in actions`.', 'The order may be `create` and then `delete`: ask `"delete" in actions`.'), B('‏`plan.get("resource_changes", [])`.', '`plan.get("resource_changes", [])`.')],
      `def dangerous(plan, keep):
    found = []
    for one in plan.get("resource_changes", []):
        actions = one["change"]["actions"]
        if one["type"] in keep and "delete" in actions:
            found.append((one["address"], "replace" if "create" in actions else "delete"))
    return sorted(found)`)
  ],
  code: [
    C(B('`bill_watch.py`: يقرأ تكاليف كل يوم ويقول ما الغريب', '`bill_watch.py`: reads the costs of each day, and says what is strange'), `"""bill_watch.py: reads the costs of each day and says when something is wrong. Run it once a day.

    uv run python bill_watch.py costs.csv --budget 100        (columns: date, service, cost)
Ends with 1 if there is something to look at, so a timer or GitHub Actions can send you a mail.
"""
import argparse
import calendar
import csv
import datetime
import statistics
import sys
from collections import defaultdict


def read(path):
    costs = defaultdict(lambda: defaultdict(float))                # service -> day -> dollars
    with open(path, encoding="utf-8-sig", newline="") as file:
        for row in csv.DictReader(file):
            costs[row["service"]][datetime.date.fromisoformat(row["date"])] += float(row["cost"])
    return costs


def look(costs, budget):
    """Gives a list of sentences. An empty list means: all is well."""
    last = max(day for days in costs.values() for day in days)     # the newest day is often not complete, so leave it out
    full = last - datetime.timedelta(days=1)
    usual_days = [full - datetime.timedelta(days=n) for n in range(2, 16)]
    found, per_day = [], 0.0
    for service, days in sorted(costs.items()):
        now = statistics.mean(days.get(full - datetime.timedelta(days=n), 0.0) for n in (0, 1))
        per_day += now
        known = [days.get(day, 0.0) for day in usual_days if day >= min(min(d) for d in costs.values() if d)]
        usual = statistics.median(known) if known else 0.0
        if now > 3 * usual and now - usual > 1:
            found.append(f"{service}: usually {usual:.2f} a day, now {now:.2f}")
    spent = sum(cost for days in costs.values() for day, cost in days.items() if (day.year, day.month) == (full.year, full.month) and day <= full)
    left = calendar.monthrange(full.year, full.month)[1] - full.day
    if (end := spent + per_day * left) > budget:
        found.append(f"at this speed the month ends at {end:.0f}, and the budget is {budget:.0f} (spent: {spent:.2f})")
    return found


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("file")
    parser.add_argument("--budget", type=float, required=True)
    options = parser.parse_args()
    found = look(read(options.file), options.budget)
    print("\\n".join(found) or "all is well")
    return 1 if found else 0


if __name__ == "__main__":
    sys.exit(main())`, { show: 1 }),
    C(B('`main.tf`: مثال للقراءة، لم نشغّله', '`main.tf`: an example to read, which we did not run'), `# main.tf: the photos and the queue of the shop. An example to read: it was not run for this lesson.
terraform {
  required_providers {
    aws = { source = "hashicorp/aws" }
  }
}

resource "aws_s3_bucket" "photos" {
  bucket = "desk-photos-7f3a"
  lifecycle {
    prevent_destroy = true        # a plan that would delete it ends with an error, for as long as this line is here
  }
}

resource "aws_s3_bucket_public_access_block" "photos" {
  bucket                  = aws_s3_bucket.photos.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_sqs_queue" "aside" {
  name                      = "points-aside"
  message_retention_seconds = 1209600        # 14 days
}

resource "aws_sqs_queue" "points" {
  name                       = "points"
  visibility_timeout_seconds = 60
  redrive_policy = jsonencode({
    deadLetterTargetArn = aws_sqs_queue.aside.arn
    maxReceiveCount     = 5
  })
}`, { show: 1 })
  ],
  words: [
    W('least privilege', 'أقل صلاحية تكفي للعمل', 'the smallest rights that are enough for the work', 'Least privilege: the backup may write, and not read.'),
    W('explicit deny', 'قاعدة تمنع، وتفوز على كل سماح', 'a rule that says no, and wins over each yes', 'An explicit deny protects the backups.'),
    W('run rate', 'أين ننتهي إن بقيت السرعة كما هي', 'where we end if the speed stays as it is', 'At this run rate the month ends at 300 dollars.'),
    W('spend cap', 'حد مال تقف عنده الخدمات', 'a limit of money at which the services stop', 'Set a spend cap on the project for trials.'),
    W('infrastructure as code', 'السحابة مكتوبة في ملفات، وأداة تنفّذها', 'the cloud written in files, and a tool that builds it', 'With infrastructure as code the second shop took an hour.'),
    W('state file', 'ملف يحفظ ما صنعته الأداة، وفيه أسرار', 'the file where the tool keeps what it has made, secrets included', 'The state file never goes into Git.')
  ],
  read: [
    R('AWS IAM: security best practices', 'https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html', 'قائمة واحدة، وتصلح لكل سحابة. اقرأ العناوين، وافتح ما لم تفعله بعد.', 'One list, and it is good for every cloud. Read the titles, and open what you have not done yet.'),
    R('OpenTofu: the plan command', 'https://opentofu.org/docs/cli/commands/plan/', 'ابحث عن `-out` وعن التحذير من الأسرار في ملف الخطة.', 'Look for `-out`, and for the warning about secrets in the file of the plan.')
  ],
  challenge: B('اكتب ثلاثة ملفات لمشروعك، بلا أي حساب: `rights.json` فيه قواعد كل برنامج، و`test_rights.py` فيه عشر تجارب على الأقل، ونصفها **«لا يستطيع»**، و`limits.md` فيه سطر لكل سقف: أكبر عدد نسخ، وأكبر وقت، وأكبر عدد محاولات، والميزانية، ومن يقرأ التنبيه. ثم أضف نجمة واحدة في قاعدة. كم تجربة فشلت؟ إن كان الجواب صفراً فالتجارب ناقصة.',
        'Write three files for your project, without any account: `rights.json` with the rules of each program, `test_rights.py` with at least ten tests, half of them **“can not”**, and `limits.md` with one line for each limit: the most copies, the longest time, the most tries, the budget, and who reads the alert. Then add one star to a rule. How many tests fail? If the answer is zero, tests are missing.'),
  quiz: [
    T(B('قاعدة تسمح وقاعدة تمنع، والاثنتان تنطبقان. اكتب ما يطبعه الكود.\n\n```python\nsays = {"allow", "deny"}          # two rules fit this call\nprint("yes" if "allow" in says and "deny" not in says else "no")\n```', 'One rule allows it, one forbids it, and both fit. Write what the code prints.\n\n```python\nsays = {"allow", "deny"}          # two rules fit this call\nprint("yes" if "allow" in says and "deny" not in says else "no")\n```'), ['no'], B('المنع يفوز دائماً، ولا يهم أيهما كُتب أولاً. وبلا أي قاعدة الجواب أيضاً لا.', 'The one that forbids always wins, and it does not matter which was written first. With no rule at all the answer is no, too.'), {}, `says = {"allow", "deny"}          # two rules fit this call
print("yes" if "allow" in says and "deny" not in says else "no")`),
    Q(B('أي حق يأخذ برنامج النسخ الاحتياطي؟', 'Which right does the backup program get?'), [
      B('الكتابة في مخزن النسخ فقط', 'only to write into the store for backups'),
      B('كل الحقوق، لأن عمله أهم من غيره', 'all rights, as its work is the most important'),
      B('القراءة والكتابة والحذف في مخزن النسخ', 'to read, write and delete in that store'),
      B('حقوق مدير، لكن في الليل فقط', 'the rights of an administrator, but only at night')
    ], B('من يسرق مفتاحه لا يقرأ نسخة ولا يحذفها. وترمي القديم قاعدة العمر، لا البرنامج.', 'Whoever steals its key can read no copy and delete none. Old ones are thrown away by the rule about age, and not by the program.')),
    T(B('الشرط فيه نجمة. اكتب ما يطبعه الكود.\n\n```python\nfrom fnmatch import fnmatchcase\nprint(fnmatchcase("desk/shop-copy", "desk/shop*"))\n```', 'There is a star in the condition. Write what the code prints.\n\n```python\nfrom fnmatch import fnmatchcase\nprint(fnmatchcase("desk/shop-copy", "desk/shop*"))\n```'), ['True'], B('مستودع شخص آخر يبدأ بالاسم نفسه، فيأخذ مفتاحك. اكتب الاسم كاملاً بلا نجمة.', 'A repository of somebody else begins with the same name, and gets your key. Write the whole name without a star.'), {}, `from fnmatch import fnmatchcase
print(fnmatchcase("desk/shop-copy", "desk/shop*"))`),
    Q(B('حق الاستعادة من النسخة الاحتياطية لم يُستعمل منذ سنة. ماذا تفعل؟', 'The right to bring back a backup was not used for a year. What do you do?'), [
      B('تجرّب الاستعادة، وتبقي الحق', 'try to bring one back, and keep the right'),
      B('تحذفه، لأن السجل يقول إنه غير مستعمل', 'remove it, as the log says that nobody uses it'),
      B('تعطيه لكل البرامج احتياطاً', 'give it to all programs, to be safe'),
      B('تنتظر سنة أخرى ثم تقرر', 'wait for another year, and then decide')
    ], B('السجل يعرف ما حدث، ولا يعرف ما سيحتاج إليه يوم الحريق. والتجربة تجيب عن السؤالين.', 'The log knows what happened, and not what you will need on the day of the fire. The trial answers both questions.')),
    T(B('صُرف ثلاثون دولاراً في ستة أيام. اكتب ما يطبعه الكود.\n\n```python\nspent, days, month = 30, 6, 30\nprint(spent / days * month)\n```', 'Thirty dollars were spent in six days. Write what the code prints.\n\n```python\nspent, days, month = 30, 6, 30\nprint(spent / days * month)\n```'), ['150.0', '150'], B('‏30% من ميزانية مئة تبدو قليلة، والشهر ينتهي عند 150. اسأل عن السرعة.', '30% of a budget of a hundred looks like little, and the month ends at 150. Ask for the speed.'), {}, `spent, days, month = 30, 6, 30
print(spent / days * month)`),
    Q(B('وضعت ميزانية عادية بمئة دولار مع تنبيه. وصل الصرف إلى مئة. ماذا يحدث؟', 'You set a usual budget of a hundred dollars with an alert. The costs reach a hundred. What happens?'), [
      B('يصل بريد، ويستمر الصرف', 'a mail arrives, and the spending goes on'),
      B('تقف كل الخدمات حتى أول الشهر القادم', 'all services stop until the next month begins'),
      B('تُرفض الطلبات الجديدة من العملاء', 'new requests of customers are refused'),
      B('تصبح الخدمات مجانية حتى نهاية الشهر', 'the services are free until the month ends')
    ], B('الميزانية العادية خبر، لا حاجز. والحاجز سقف لكل شيء: النسخ، والوقت، والمحاولات.', 'A usual budget is news, and not a fence. The fence is a limit for each thing: copies, time and tries.')),
    Q(B('في الخطة سطر `-/+` أمام قاعدة البيانات. ما معناه؟', 'In the plan there is a line with `-/+` next to the database. What does it mean?'), [
      B('تُحذف بما فيها وتُصنع من جديد', 'it is deleted with all in it, and made again'),
      B('تُضاف إليها ذاكرة وتُنقص نسخة', 'it gets more memory, and one copy less'),
      B('تُغيَّر في مكانها بلا توقف', 'it is changed in its place without a break'),
      B('لا تغيير، بل تحذير فقط', 'there is no change, only a warning')
    ], B('تغيّر شيء لا يمكن تغييره في مكانه. قف هنا، وانقل البيانات أولاً، أو ارجع عن التغيير.', 'Something has changed that cannot be changed in its place. Stop here, and move the data first, or take the change back.')),
    Q(B('على مخزن الصور `prevent_destroy = true`. متى لا تحميه؟', 'The store of photos has `prevent_destroy = true`. When does it not protect it?'), [
      B('حين تُحذف القطعة كلها من الملف', 'when the whole block is deleted from the file'),
      B('حين تتغيّر المنطقة في الملف', 'when the region is changed in the file'),
      B('حين يكتب أحد `tofu destroy`', 'when somebody types `tofu destroy`'),
      B('حين تُشغّل الخطة مرتين', 'when the plan is run twice')
    ], B('السطر ذهب مع القطعة، فلا شيء يقول لا. ولهذا تقرأ الخطة وتبقي للنسخ حساباً آخر.', 'The line is gone with the block, so nothing says no. This is why you read the plan, and keep backups in another account.')),
    O(B('تسرّب مفتاح. رتّب ما تفعل:', 'A key got out. Put in order what you do.'), [
      B('توقف المفتاح', 'switch the key off'),
      B('تعطي البرنامج مفتاحاً جديداً', 'give the program a new one'),
      B('تقرأ في السجل ماذا فعل المفتاح القديم', 'read in the log what the old key did'),
      B('تبحث كيف خرج', 'find out how it got out'),
      B('تكتب ما تغيّر حتى لا يتكرر', 'write down what you changed so that it does not happen again')
    ], B('كل دقيقة يعمل فيها المفتاح أهم من معرفة السبب. والسجل لن يهرب.', 'Each minute in which the key works counts more than knowing the reason. The log will not run away.'))
  ]
};
