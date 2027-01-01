// Python week 45, day 5 — a release with a story: what really runs, five numbers about the way a team releases, back or forward, an image that grows old by itself, and a paper that says who built it.
// Checked 2027-01-01 with Python 3.14.10 here and in the page. what_runs.py asked a real container and a silent address; weekly.yml was checked with the schema of GitHub workflows and zizmor 1.34.0, and did not run at GitHub. The five measures are those of dora.dev (guide of 2026-01-05), and the limits of scheduled workflows and attestations come from docs.github.com.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('نشر له قصة', 'A release with a story'),
  goal: B('تعرف ماذا يعمل على كل خادم فعلاً، وتقيس نشرك بخمسة أرقام، وتختار بين الرجوع والإصلاح بعدد من يتضرر، وتفحص صورة لم يلمسها أحد، ولا تشغّل صورة لا تعرف من بناها.',
        'You know what is really running on each server, measure your releases with five numbers, choose between going back and repairing by how many are hurt, check an image that nobody has touched, and start no image of which you do not know who built it.'),
  learn: [
    L(B('ماذا يعمل الآن فعلاً؟', 'What is really running now?'),
      B('«العميل يرى سعراً قديماً.» أول سؤال ليس «أين الخطأ؟» بل **«أي نسخة يرى؟»**. الجميع يجيب من الذاكرة: «1.4.0، نشرناها أمس». فلنسأل النسخ نفسها:\n\n```\nweb 1    1.4.0 sha256:58d7  as released\nweb 2    1.3.2 sha256:77aa  the release never got here\nweb 3    1.4.0 sha256:c0de  THE SAME NUMBER, AND ANOTHER IMAGE: who built it?\nweb 4    1.4.0 sha256:58d7  somebody changed a setting by hand\nworker   no answer: you do not know what runs there\n```\n\nخمس نسخ، وواحدة فقط كما نظن. اسم هذا **انحراف** (drift): الخادم يبتعد قليلاً قليلاً عما هو مكتوب.\n\n- **web 2** لم يصلها النشر. ربع العملاء يرون القديم، فيبدو الخطأ عشوائياً.\n- **web 3** أخطرها. الرقم صحيح والصورة أخرى. أحدهم بنى على الخادم «بسرعة».\n- **web 4**: الكود صحيح، وأحدهم عدّل `.env` بيده ليلة عطل، ولم يكتبها.\n- **worker** صامت. وهو الذي يحسب الأسعار.\n\n**لذلك ثلاثة أشياء في كل برنامج:**\n\n1. `/version` يعطي الرقم والـ commit، وتضعهما الصورة عند البناء (اليوم الأول).\n2. السجل نفسه يحمل `version` في كل سطر (اليوم الثاني).\n3. القالب `what_runs.py` يسأل كل نسخة ويقارنها بما نُشر. شغّله بعد كل نشر، **وكل صباح**: الخادم يتغير دون أن ينشر أحد.\n\n**ومن الـ commit إلى القصة.** آخر سطر في المثال: ما الذي يوجد في web 1 ولا يوجد في web 2؟ «ورق الهدايا، والضريبة على التوصيل». الآن تعرف لماذا يرى بعض العملاء سعراً بلا ضريبة، قبل أن تقرأ سطراً من الكود.\n\n```\ngit log --oneline 9be044..3fa1c2\n```\n\n**والعلاج من الانحراف** ليس أن تصلح web 4 بيدك. انشر من جديد فوقها: ما في المستودع هو الحقيقة، والخادم نسخة منه.',
        '“A customer sees an old price.” The first question is not “where is the mistake?”, but **“which version do they see?”**. Everybody answers from memory: “1.4.0, we released it yesterday”. Let us ask the copies themselves:\n\n```\nweb 1    1.4.0 sha256:58d7  as released\nweb 2    1.3.2 sha256:77aa  the release never got here\nweb 3    1.4.0 sha256:c0de  THE SAME NUMBER, AND ANOTHER IMAGE: who built it?\nweb 4    1.4.0 sha256:58d7  somebody changed a setting by hand\nworker   no answer: you do not know what runs there\n```\n\nFive copies, and only one of them is as we think. This is named **drift**: bit by bit, a server moves away from what is written down.\n\n- **web 2** was not reached by the release. A quarter of the customers see the old one, so the mistake looks like chance.\n- **web 3** is the most dangerous. The number is right and the image is another one. Somebody built on the server, “quickly”.\n- **web 4**: the code is right, and somebody changed the `.env` by hand on the night of a failure, and did not write it down.\n- **worker** is silent. And that is the one that works out the prices.\n\n**So there are three things in each program:**\n\n1. `/version` gives the number and the commit, and the image gets both when it is built (day one).\n2. The log carries the `version` in each line (day two).\n3. The template `what_runs.py` asks each copy, and compares it with what was released. Run it after each release, **and each morning**: a server changes without anybody releasing.\n\n**And from the commit to the story.** See the last line of the example: what is in web 1 and not in web 2? “Gift paper, and VAT on the delivery”. Now you know why some customers see a price without VAT, before you have read one line of the code.\n\n```\ngit log --oneline 9be044..3fa1c2\n```\n\n**And the cure for drift** is not that you repair web 4 by hand. Release again on top of it: what is in the repository is the truth, and the server is a copy of it.'),
      `RELEASED = {"version": "1.4.0", "commit": "3fa1c2", "digest": "sha256:58d7", "settings": "a91c"}      # what the record of the release says
ANSWERS = {                                             # what each copy says at /version, and Docker about its image
    "web 1": {"version": "1.4.0", "commit": "3fa1c2", "digest": "sha256:58d7", "settings": "a91c"},
    "web 2": {"version": "1.3.2", "commit": "9be044", "digest": "sha256:77aa", "settings": "a91c"},
    "web 3": {"version": "1.4.0", "commit": "3fa1c2", "digest": "sha256:c0de", "settings": "a91c"},
    "web 4": {"version": "1.4.0", "commit": "3fa1c2", "digest": "sha256:58d7", "settings": "07ee"},
    "worker": None,
}
MEANING = {"version": "the release never got here", "digest": "THE SAME NUMBER, AND ANOTHER IMAGE: who built it?", "settings": "somebody changed a setting by hand"}

for name, answer in ANSWERS.items():
    if answer is None:
        print(f"{name:8} no answer: you do not know what runs there")
        continue
    other = next((key for key in MEANING if answer[key] != RELEASED[key]), None)
    print(f"{name:8} {answer['version']} {answer['digest']}  {'as released' if other is None else MEANING[other]}")

LOG = [("3fa1c2", "gift paper in the basket"), ("81d0aa", "VAT on the delivery"), ("9be044", "release 1.3.2"), ("40c1f7", "a faster search")]
ids = [commit for commit, _ in LOG]
print("\\nwhat is in web 1 and not in web 2:", ", ".join(text for _, text in LOG[:ids.index(ANSWERS["web 2"]["commit"])]))`,
      B('بحث ثلاثة أشخاص يومين في كود الأسعار عن خطأ يظهر عند عميل من كل أربعة. لم يكن في الكود شيء. نسخة من أربع بقيت على الإصدار القديم منذ شهر، لأن القرص كان ممتلئاً لحظة النشر، وكتب النص «تم» على أي حال.', 'For two days three people looked in the code of the prices for a mistake that one customer in four saw. There was nothing in the code. One copy of four had stayed at the old version for a month, as the disk was full at the moment of the release, and the script wrote “done” all the same.'), { run: 1 }),
    L(B('خمسة أرقام عن النشر', 'Five numbers about releases'),
      B('«هل ننشر جيداً؟» سؤال له جواب. مشروع أبحاث كبير اسمه DORA يدرس فرق البرمجة منذ سنوات، ووصل إلى خمسة أرقام. كلها تخرج من سجل صغير: متى كُتب التغيير، ومتى نُشر، وهل احتاج إلى إصلاح فوري.\n\n```\n           wait for a change  releases  bad ones  until repaired  not planned\noctober                169 h         4       50%          12.8 h          50%\ndecember                24 h         8       12%           0.2 h          12%\n```\n\n1. **انتظار التغيير** (change lead time): من الـ commit إلى العميل.\n2. **عدد مرات النشر.**\n3. **وقت الإصلاح** بعد نشر فاشل.\n4. **نسبة النشر الفاشل**: ما احتاج إلى تدخل فوري.\n5. **نسبة غير المخطط**: نشر حدث فقط لأن شيئاً انكسر.\n\nالثلاثة الأولى تقيس السرعة، والأخيران يقيسان الهدوء. والمهم أن **تنظر إلى الاثنين معاً**.\n\n**ماذا فعل الفريق بين أكتوبر وديسمبر؟** لم يكتب كوداً أفضل. صغّر الدفعات. في أكتوبر كان النشر يحمل أسبوعين من العمل: إذا فشل، فالسبب واحد من أربعين تغييراً، ولا يمكن الرجوع دون أن تخسر الباقي. في ديسمبر كان يحمل يوماً واحداً. فشل مرة أيضاً، ورجع في 12 دقيقة.\n\nلذلك يقول الباحثون منذ سنوات ما يفاجئ كل مدير: **السرعة والهدوء يأتيان معاً**، ولا يُشترى أحدهما بالآخر.\n\n**لماذا الوسيط (median) لا المتوسط؟** تغيير واحد بقي شهراً في فرع منسي يجعل المتوسط بلا معنى.\n\n**وكيف تفسد هذه الأرقام؟** حين تصير هدفاً. «انشروا كل يوم!» فيقسم الفريق كل تغيير إلى ثلاثة فارغة. أو تقارن بها فريقين مختلفين. هي مرآة لفريق واحد، ولعملك هذا الشهر مقابل الشهر الماضي.\n\n**وإذا كنت وحدك؟** أربعة أعمدة في ملف CSV يكتبها نص النشر بنفسه. بعد ثلاثة أشهر ستعرف عن عملك شيئاً لا تعرفه الآن.',
        '“Do we release well?” is a question with an answer. A large research project named DORA has studied teams of programmers for years, and it arrived at five numbers. All of them come from a small log: when was the change written, when did it go out, and did it need a repair at once.\n\n```\n           wait for a change  releases  bad ones  until repaired  not planned\noctober                169 h         4       50%          12.8 h          50%\ndecember                24 h         8       12%           0.2 h          12%\n```\n\n1. **The wait for a change** (change lead time): from the commit to the customer.\n2. **How often you release.**\n3. **The time until all is well** after a release that failed.\n4. **The share of bad releases**: those that needed somebody at once.\n5. **The share that was not planned**: a release that only happened because something had broken.\n\nThe first three measure speed, and the last two measure calm. And what matters is that you **look at both together**.\n\n**What did the team do between October and December?** It did not write better code. It made the parcels smaller. In October a release carried two weeks of work: if it fails, the cause is one of forty changes, and you cannot go back without losing all the rest. In December it carried one day. It failed once as well, and was back in 12 minutes.\n\nSo for years the researchers have been saying what surprises each manager: **speed and calm come together**, and you do not buy one with the other.\n\n**Why the median, and not the mean?** One change that lay in a forgotten branch for a month makes the mean useless.\n\n**And how do these numbers go bad?** When they become a goal. “Release each day!”, and the team splits each change into three empty ones. Or when you compare two different teams with them. They are a mirror for one team, and for your work of this month against the last one.\n\n**And if you work alone?** Four columns in a CSV file that the release script writes by itself. In three months you will know something about your work that you do not know now.'),
      `from datetime import datetime
from statistics import median

# written by the release itself: first commit, when it went out, did it need a repair at once, when all was well again, was it such a repair?
LOG = """
october  | 10-01 09:00 | 10-14 16:00 | bad | 10-14 21:30 | planned
october  | 10-14 17:00 | 10-14 21:30 | ok  |             | repair
october  | 10-12 10:00 | 10-28 15:00 | bad | 10-29 11:00 | planned
october  | 10-28 16:00 | 10-29 11:00 | ok  |             | repair
december | 12-01 10:00 | 12-01 15:00 | ok  |             | planned
december | 12-02 09:00 | 12-03 11:00 | ok  |             | planned
december | 12-07 09:00 | 12-07 16:00 | bad | 12-07 16:12 | planned
december | 12-07 17:00 | 12-08 10:00 | ok  |             | repair
december | 12-09 10:00 | 12-10 12:00 | ok  |             | planned
december | 12-14 09:00 | 12-15 10:00 | ok  |             | planned
december | 12-16 11:00 | 12-17 10:00 | ok  |             | planned
december | 12-21 09:00 | 12-22 09:30 | ok  |             | planned
"""
def time(text): return datetime.strptime("2026-" + text, "%Y-%m-%d %H:%M")
def hours(a, b): return (time(b) - time(a)).total_seconds() / 3600

rows = [[part.strip() for part in line.split("|")] for line in LOG.strip().splitlines()]
print(f"{'':10}{'wait for a change':>18}{'releases':>10}{'bad ones':>10}{'until repaired':>16}{'not planned':>13}")
for month in ("october", "december"):
    its = [row for row in rows if row[0] == month]
    bad = [row for row in its if row[3] == "bad"]
    print(f"{month:10}{median(hours(r[1], r[2]) for r in its):16.0f} h{len(its):10}{len(bad) / len(its):10.0%}{median(hours(r[2], r[4]) for r in bad):14.1f} h{sum(r[5] == 'repair' for r in its) / len(its):13.0%}")`,
      B('قرر المدير أن النشر خطر، فسمح به مرة في الشهر. صار كل نشر يحمل 60 تغييراً، ويفشل أكثر، فصار مرة كل شهرين. العلاج كان يصنع المرض: ما تفعله نادراً تفعله بشكل سيئ.', 'A manager decided that releases are dangerous, and allowed one each month. Now each one carried 60 changes and failed more often, and so it became one in two months. The medicine was making the illness: what you do rarely, you do badly.'), { run: 1 }),
    L(B('ارجع أم أصلح؟', 'Back or forward?'),
      B('خطأ في الإنتاج. نصف الفريق يصيح «ارجعوا!»، والنصف الآخر «عندي الإصلاح، خمس دقائق!». القرار لا يُتخذ بالصوت، بل بسؤال واحد: **كم عميلاً يتضرر حتى ينتهي كل طريق؟**\n\n```\n                                        way       hurt\nthe basket is empty for 1 of 10         BACK        20\nthe same, and the old one was deleted   BACK       120\nthe same, and `phone` was dropped       FORWARD    460\n```\n\nالخطأ نفسه ثلاث مرات. ما الذي غيّر الرقم من 20 إلى 460؟ **قرارات اتُّخذت قبل الخطأ بأيام**: هل القديمة ما زالت تعمل؟ هل يفهمها الجدول؟\n\n**القاعدة: ارجع أولاً، وابحث بعدها.** الرجوع لا يحتاج إلى أن تفهم الخطأ. والإصلاح تحت الضغط هو المكان الذي يولد فيه الخطأ الثاني.\n\n- «خمس دقائق» تعني خمس عشرة، ثم ثماني دقائق للفحص. والفحص **لا يُقفز فوقه** حتى اليوم. بل اليوم خصوصاً.\n- أصلح إلى الأمام فقط حين لا يوجد طريق إلى الخلف، أو لا أحد يتضرر. الخطأ الإملائي ينتظر النشر القادم.\n\n**وما الذي لا يرجع أبداً؟** انظر إلى السطر الرابع:\n\n```\nwrong amount in the message             BACK         5   write to those who got one of the 240 messages\n```\n\nرجع الكود في دقيقة، و240 شخصاً عندهم رسالة بمبلغ خطأ. الباب إلى الخلف يعيد الكود، ولا يعيد العالم. رسالة، ومبلغ خُصم، وطلب إلى شركة التوصيل. فاكتب **قبل** النشر: ما الذي يخرج من هذه النسخة ولا يعود؟ واجعله مطفأً في أول نصف ساعة.\n\n**والقالب `RELEASE.md`** هو هذه الأسئلة على صفحة واحدة، تُجاب قبل أن تبدأ: من، وماذا قد يقع، ورقم التوقف، وطريق الرجوع (**ومتى جُرّب آخر مرة**)، وما لا يعود.\n\n**وبعد الرجوع؟** المتجر يعمل، فلا أحد يصيح. الآن ابحث عن السبب بهدوء، واكتب اختباراً يمسكه، ثم انشر من جديد.',
        'There is a mistake in production. Half of the team shouts “go back!”, and the other half “I have the repair, five minutes!”. This is not decided by the louder voice, but by one question: **how many customers are hurt until each way is done?**\n\n```\n                                        way       hurt\nthe basket is empty for 1 of 10         BACK        20\nthe same, and the old one was deleted   BACK       120\nthe same, and `phone` was dropped       FORWARD    460\n```\n\nIt is the same mistake three times. What changed the number from 20 to 460? **Decisions that were made days before the mistake**: is the old version still running? Does it understand the table?\n\n**The rule: first go back, and then look for it.** To go back you do not have to understand the mistake. And a repair under pressure is the place where the second mistake is born.\n\n- “Five minutes” means fifteen, and then eight minutes for the pipeline. And nobody **jumps over** the pipeline, not even today. Above all not today.\n- Repair forward only if there is no way back, or if nobody is hurt. A typing mistake waits for the next release.\n\n**And what never goes back?** See the fourth line:\n\n```\nwrong amount in the message             BACK         5   write to those who got one of the 240 messages\n```\n\nThe code was back within a minute, and 240 people have a message with a wrong amount. The way back brings back the code, and not the world. A message, money that was taken, an order to the courier. So write down **before** the release: what leaves this version and does not come back? And leave it switched off for the first half hour.\n\n**And the template `RELEASE.md`** is these questions on one page, answered before you begin: who, what may go wrong, the stop number, the way back (**and when it was last tried**), and what does not come back.\n\n**And after you have gone back?** The shop works, so nobody is shouting. Now look for the cause in peace, write a test that catches it, and release again.'),
      `def decide(hurt_per_minute, old_runs, table_fits, went_out, repair_minutes):
    """Gives the way, and how many customers are hurt until it is done. went_out: what has left the house and does not come back."""
    back = 1 if old_runs else 6                         # minutes: turn the door, or start the old version first
    ways = {"BACK": back * hurt_per_minute} if table_fits else {}
    ways["FORWARD"] = (repair_minutes + 8) * hurt_per_minute      # 8 minutes for the whole pipeline. Nobody jumps over it
    way = min(ways, key=ways.get)
    return way if hurt_per_minute else "LATER", ways[way], went_out     # nobody is hurt? Then it goes out with the next release

CASES = {
    "the basket is empty for 1 of 10": (20, True, True, "", 15),
    "the same, and the old one was deleted": (20, False, True, "", 15),
    "the same, and \`phone\` was dropped": (20, True, False, "", 15),
    "wrong amount in the message": (5, True, True, "240 messages", 10),
    "a typing mistake in the footer": (0, True, True, "", 2),
}
print(f"{'':40}{'way':9}{'hurt':>5}   and after it")
for name, case in CASES.items():
    way, hurt, rest = decide(*case)
    print(f"{name:40}{way:9}{hurt:5}   {f'write to those who got one of the {rest}' if rest else 'look for the cause, in peace' if hurt else 'nothing'}")`,
      B('قال المبرمج «دقيقتان وأصلحه»، ودفع مباشرة إلى الخادم بلا فحص. كان في الإصلاح قوس ناقص، فوقع المتجر كله بدل السلة وحدها. ثم نسي أحدهم أن الإصلاح ليس في Git، وأعاده النشر التالي إلى الخطأ الأول.', 'A programmer said “two minutes, and it is repaired”, and put it straight onto the server without a check. A bracket was missing in the repair, so that the whole shop fell over in place of the basket alone. Then nobody remembered that the repair was not in Git, and the next release brought the first mistake back.'), { run: 1 }),
    L(B('صورة تكبر وحدها', 'An image that grows old by itself'),
      B('بنيت الصورة في الرابع من أكتوبر. كل الفحوص خضراء، ولا ثغرة واحدة. لم يلمس أحد الكود منذ ذلك اليوم. فهل هي آمنة في يناير؟\n\n```\nchecked only when it is built                 open for 89 + 49 + 6   = 144 days\nthe running image is checked each week        open for 6 + 8 + 6     =  20 days\n... each night                                open for 2 + 2 + 2     =   6 days\nbuilt new each week, with nobody in between   open for 4 + 6 + 5     =  15 days\n```\n\n**الصورة لم تتغير. العالم تغير.** الثغرة كانت فيها من اليوم الأول، وعُرفت بعد 17 يوماً. والفحص الذي يعمل عند كل push لا يعمل أبداً في مشروع هادئ. والمشاريع الهادئة هي التي تُنسى.\n\n**عملان مختلفان:**\n\n1. **اسأل كل ليلة** عما يعمل الآن: هل في مكتباتنا ثغرة معروفة **اليوم**؟ `uv audit --locked` لمكتبات Python.\n2. **ابنِ كل أسبوع** من جديد، مع `--pull --no-cache`. يأتي هذا بإصلاحات الصورة الأساس، وهي التي لا يراها `uv audit`: OpenSSL وlibexpat وأخواتهما.\n\nولماذا `--no-cache`؟ لأن سلسلة المفاتيح من اليوم الأول تقول «لم يتغير شيء»، فيعيد Docker طبقة أكتوبر نفسها.\n\nالقالب `weekly.yml` يفعل الاثنين، ويشغّل `smoke.py` على النتيجة. لا ينشر وحده: يقول لك إن الطريق مفتوح. وحين تثق به أشهراً، دعه ينشر، بالخطوات نفسها التي في اليوم الرابع.\n\n**وثلاثة أشياء عن العمل المجدول في GitHub** قد تفاجئك:\n\n- لا تضعه على رأس الساعة. في الزحام يتأخر، وقد يُلغى. لذلك 6:17.\n- يعمل على آخر commit في الفرع الرئيسي، لا على ما يعمل عندك.\n- **في مستودع عام يتوقف وحده بعد 60 يوماً بلا نشاط.** أي في المشروع الهادئ بالضبط. ضع لنفسك موعداً يسأل: متى عمل آخر مرة؟\n\n**والصور القديمة؟** نظّف السجل، لكن لا تحذف أبداً ما يعمل الآن، ولا ما سترجع إليه. التمرين الرابع يكتب هذه القاعدة.',
        'You built the image on the fourth of October. All checks were green, and there was not one hole. Nobody has touched the code since that day. So is it safe in January?\n\n```\nchecked only when it is built                 open for 89 + 49 + 6   = 144 days\nthe running image is checked each week        open for 6 + 8 + 6     =  20 days\n... each night                                open for 2 + 2 + 2     =   6 days\nbuilt new each week, with nobody in between   open for 4 + 6 + 5     =  15 days\n```\n\n**The image has not changed. The world has.** The hole was in it from the first day, and became known 17 days later. And a check that runs at each push never runs in a quiet project. And it is the quiet projects that are forgotten.\n\n**These are two different jobs:**\n\n1. **Ask each night** about what is running now: is there a hole in our libraries that is known **today**? `uv audit --locked` for the libraries of Python.\n2. **Build each week** again, with `--pull --no-cache`. That brings the repairs of the base image, and `uv audit` does not see those: OpenSSL, libexpat and their sisters.\n\nAnd why `--no-cache`? Because the chain of keys from day one says “nothing has changed”, and Docker takes the very layer of October again.\n\nThe template `weekly.yml` does both, and runs `smoke.py` on the result. It does not release by itself: it tells you that the way is clear. And when you have trusted it for some months, let it release, with the same steps as on day four.\n\n**And three things about scheduled jobs at GitHub** may surprise you:\n\n- Do not put it at a full hour. In the crowd it is late, and may be dropped. That is why it says 6:17.\n- It runs on the last commit of the main branch, and not on what is running at your place.\n- **In a public repository it stops by itself after 60 days without activity.** And that is just in a quiet project. Give yourself a date that asks: when did it last run?\n\n**And the old images?** Tidy up the registry, but never delete what is running now, nor what you would go back to. The fourth drill writes this rule.'),
      `from datetime import date, timedelta

BUILT, TODAY = date(2026, 10, 4), date(2027, 1, 18)
# a hole becomes known: on which day, where, and how many days later there is a repaired version
KNOWN = [(date(2026, 10, 21), "openssl, in the base image", 1), (date(2026, 11, 30), "starlette, in uv.lock", 0), (date(2027, 1, 12), "libexpat, in the base image", 2)]

def open_days(check_every=None, build_every=None):
    """For each hole: how many days was it open in the image that runs? Somebody who is told needs 2 days to act."""
    days = []
    for known, _, repaired_after in KNOWN:
        fixed_on = []
        if check_every:
            told = next(day for day in (BUILT + timedelta(check_every * n) for n in range(999)) if day >= known)
            fixed_on.append(max(told + timedelta(2), known + timedelta(repaired_after)))
        if build_every:
            fixed_on.append(next(day for day in (BUILT + timedelta(build_every * n) for n in range(999)) if day >= known + timedelta(repaired_after)))
        days.append((min([TODAY, *fixed_on]) - known).days)
    return days

print(f"the image was built on {BUILT}, all checks were green, and nobody has touched the code since\\n")
for title, plan in (("checked only when it is built", {}), ("the running image is checked each week", {"check_every": 7}), ("... each night", {"check_every": 1}), ("built new each week, with nobody in between", {"build_every": 7})):
    days = open_days(**plan)
    print(f"{title:45} open for {' + '.join(map(str, days)):13} = {sum(days):3} days")`,
      B('برنامج صغير للفواتير عمل ثلاث سنوات بلا لمسة، وكان الجميع فخوراً به. حين سأل عميل كبير عن أمانه، وُجدت في الصورة 41 ثغرة معروفة. لم يفعل أحد شيئاً خطأ. لم يفعل أحد شيئاً.', 'A small program for invoices worked for three years without a touch, and everybody was proud of it. When a large customer asked about its security, there were 41 known holes in the image. Nobody had done anything wrong. Nobody had done anything.'), { run: 1 }),
    L(B('من بنى هذه الصورة؟', 'Who built this image?'),
      B('البصمة تقول إن الصورة لم تتغير **منذ أن دُفعت**. لكنها لا تقول من دفعها. من يسرق رمز السجل يدفع صورته، ولها بصمة صحيحة تماماً.\n\n**شهادة البناء** (attestation) جملة موقّعة: «هذه البصمة بناها ملف `release.yml`، في المستودع `shop/desk`، من الفرع `main`، من هذا الـ commit». يوقّعها GitHub أثناء البناء بمفتاح يعيش دقائق، فلا يوجد مفتاح عندك يُسرق.\n\n```\nbuilt by release.yml from main    yes\nbuilt on the laptop of Omar       no: nobody says where it comes from\nanother image, with a good paper  no: the paper is for another image\nbuilt from a branch with a trial  no: ref is refs/heads/trial\nbuilt by a stranger, in a copy    no: repo is stranger/desk\n```\n\nانظر إلى السطرين الأخيرين: التوقيع صحيح في الاثنين! الغريب أيضاً يستطيع أن يبني عند GitHub، ويحصل على شهادة صحيحة **عن مستودعه هو**. فالتوقيع وحده لا يكفي. يجب أن تقارن ما تقوله الشهادة **بقاعدتك أنت**.\n\nفي الحقيقة خطوة واحدة عند البناء:\n\n```\n- uses: actions/attest@v4\n  with:\n    subject-name: ghcr.io/shop/desk\n    subject-digest: ${{ steps.build.outputs.digest }}\n    push-to-registry: true\n```\n\nوأمر واحد على الخادم، **قبل** التشغيل:\n\n```\ngh attestation verify oci://ghcr.io/shop/desk@sha256:58d7... \\\n  --repo shop/desk --signer-workflow shop/desk/.github/workflows/release.yml \\\n  --source-ref refs/tags/v1.4.0\n```\n\n**شهادة لا يقرؤها أحد لا تحمي أحداً.** هذا مكتوب في وثائق GitHub نفسها. كثير من المشاريع تصنعها وتضع الشعار في README، وخادمها يشغّل أي شيء.\n\n**وآخر سطر في المثال هو حدها:**\n\n```\na real hole, built as it should   yes\n```\n\nالشهادة تقول **من أين**، لا **هل هو جيد**. كود سيئ بُني بطريقة صحيحة يحصل على شهادة صحيحة. لذلك تبقى الاختبارات، وتبقى مراجعة الكود، ويبقى الفحص الأسبوعي.\n\n**متى تبدأ؟** حين ينشر أكثر من شخص، أو حين يشغّل غيرك ما تبنيه. لمتجر على خادم واحد ابدأ بالبصمة، وبـ`what_runs.py`.',
        'A digest says that an image has not changed **since it was pushed**. But it does not say who pushed it. Whoever steals the token of the registry pushes an image of their own, and its digest is perfectly right.\n\n**An attestation** is a signed sentence: “this digest was built by the file `release.yml`, in the repository `shop/desk`, from the branch `main`, from this commit”. GitHub signs it during the build with a key that lives for some minutes, so there is no key of yours that could be stolen.\n\n```\nbuilt by release.yml from main    yes\nbuilt on the laptop of Omar       no: nobody says where it comes from\nanother image, with a good paper  no: the paper is for another image\nbuilt from a branch with a trial  no: ref is refs/heads/trial\nbuilt by a stranger, in a copy    no: repo is stranger/desk\n```\n\nSee the last two lines: in both of them the signature is right! A stranger can build at GitHub as well, and gets a correct attestation **about their own repository**. So the signature alone is not enough. You have to compare what it says **with a rule of your own**.\n\nIn real life it is one step in the build:\n\n```\n- uses: actions/attest@v4\n  with:\n    subject-name: ghcr.io/shop/desk\n    subject-digest: ${{ steps.build.outputs.digest }}\n    push-to-registry: true\n```\n\nAnd one command on the server, **before** it starts:\n\n```\ngh attestation verify oci://ghcr.io/shop/desk@sha256:58d7... \\\n  --repo shop/desk --signer-workflow shop/desk/.github/workflows/release.yml \\\n  --source-ref refs/tags/v1.4.0\n```\n\n**An attestation that nobody reads protects nobody.** The documentation of GitHub says so itself. Many projects make them and put the badge into the README, and their server starts just anything.\n\n**And the last line of the example is its limit:**\n\n```\na real hole, built as it should   yes\n```\n\nIt says **where from**, and not **whether it is good**. Bad code that was built in the right way gets a correct attestation. So the tests stay, the review of the code stays, and the weekly check stays.\n\n**When do you begin?** When more than one person releases, or when others run what you build. For a shop on one server, begin with the digest and with `what_runs.py`.'),
      `import hashlib
import hmac
import json

KEY_OF_THE_BUILDER = b"only the machines of GitHub have it"       # in life: Sigstore, with a key that lives for some minutes

def digest(image): return "sha256:" + hashlib.sha256(image).hexdigest()[:10]

def attest(image, **where):
    """The builder says: I have built this, from there. It signs the sentence, and not the quality of the code."""
    sentence = json.dumps({"digest": digest(image), **where}, sort_keys=True)
    return sentence, hmac.new(KEY_OF_THE_BUILDER, sentence.encode(), "sha256").hexdigest()

RULE = {"repo": "shop/desk", "workflow": "release.yml", "ref": "refs/heads/main"}

def may_start(image, paper):
    if paper is None: return "no: nobody says where it comes from"
    sentence, signature = paper
    if not hmac.compare_digest(signature, hmac.new(KEY_OF_THE_BUILDER, sentence.encode(), "sha256").hexdigest()): return "no: the signature is wrong"
    said = json.loads(sentence)
    if said["digest"] != digest(image): return "no: the paper is for another image"
    wrong = [f"{key} is {said[key]}" for key, value in RULE.items() if said[key] != value]
    return "no: " + ", ".join(wrong) if wrong else "yes"

good, bad = b"desk 1.4.0", b"desk 1.4.0 and a little more"
paper = attest(good, **RULE)
print("built by release.yml from main   ", may_start(good, paper))
print("built on the laptop of Omar      ", may_start(b"desk, in a hurry", None))
print("another image, with a good paper ", may_start(bad, paper))
print("the paper was changed            ", may_start(good, (paper[0].replace("main", "test"), paper[1])))
print("built from a branch with a trial ", may_start(bad, attest(bad, **RULE | {"ref": "refs/heads/trial"})))
print("built by a stranger, in a copy   ", may_start(bad, attest(bad, **RULE | {"repo": "stranger/desk"})))
print("a real hole, built as it should  ", may_start(b"desk, and anybody can read orders", attest(b"desk, and anybody can read orders", **RULE)))`,
      B('تحقق الخادم من أن للصورة «توقيعاً صحيحاً من GitHub»، ونسي أن يسأل أي مستودع. نسخ أحدهم المستودع، وبنى صورته، وحصل على توقيع صحيح. قال الفحص نعم، لأن السؤال كان ناقصاً.', 'A server checked that the image had “a correct signature of GitHub”, and forgot to ask of which repository. Somebody copied the repository, built an image of their own, and got a correct signature. The check said yes, as there was something missing in the question.'), { run: 1 })
  ],
  practice: [
    P('في `e1.py` أضف `web 5` بالرقم 1.4.0 والبصمة الصحيحة وcommit آخر. ماذا يطبع؟', 'In `e1.py` add a `web 5` with 1.4.0, the right digest and another commit. What is printed?', '‏`as released`: لا أحد يقارن الـ commit. أضفه إلى `MEANING`.', '`as released`: nobody compares the commit. Add it to `MEANING`.'),
    P('شغّل `what_runs.py` على مشروعك المنشور. كم نسخة أجابت؟', 'Run `what_runs.py` on your released project. How many copies answered?', 'عد الحاويات أيضاً: العامل لا باب له، فاقرأ نسخته من أول سطر في سجله.', 'Count the containers too: a worker has no door, so read its version from the first line of its log.'),
    P('في `e2.py` احذف السطر الثاني والرابع من أكتوبر (repair). أي الأرقام الخمسة صار أجمل بلا سبب؟', 'In `e2.py` delete the second and the fourth line of October (repair). Which of the five numbers became nicer for no reason?', '‏`not planned` صار 0%، والنشر الفاشل 100%. لا تحذف الإصلاحات من السجل: هي نصف القصة.', '`not planned` is 0% now, and the bad ones are 100%. Do not leave repairs out of the log: they are half of the story.'),
    P('اكتب من `git log` آخر خمسة تغييرات في مشروعك: متى كُتب كل منها، ومتى وصل إلى عميل؟ ما الوسيط؟', 'From `git log`, write down the last five changes of your project: when was each written, and when did it get to a customer? What is the median?', 'إذا كان أكثر من أسبوع، فاسأل أين ينتظر: المراجعة، أم الاختبار، أم يوم النشر؟', 'If it is more than a week, ask where it waits: the review, the test, or the day of the release?'),
    P('في `e3.py` اجعل وقت الإصلاح دقيقة واحدة في الحالة الأولى. هل يتغير القرار؟', 'In `e3.py` let the repair take one minute in the first case. Does the decision change?', 'لا: تسع دقائق مع الفحص مقابل دقيقة. السرعة في الكتابة لا تهزم باباً يتحول.', 'No: nine minutes with the pipeline against one. Fast typing does not beat a door that turns.'),
    P('املأ `RELEASE.md` لآخر نشر لك، كأنه غداً. أي سؤال لم تستطع أن تجيب عنه؟', 'Fill in `RELEASE.md` for your last release, as if it were tomorrow. Which question could you not answer?', 'غالباً «متى جُرّب الرجوع آخر مرة؟». جرّبه هذا الأسبوع، في وقت هادئ.', 'Mostly “when was the way back last tried?”. Try it this week, at a quiet hour.')
  ],
  drills: [
    D(B('اكتب `between(log, runs, released)`. ‏`log` قائمة من `(commit, text)` من الأحدث إلى الأقدم، و`runs` ما يعمل، و`released` ما نظنه. أعط `("same", [])`، أو `("behind", texts)` بما ينقصه من الأحدث إلى الأقدم، أو `("ahead", texts)` إذا كان يعمل ما هو أحدث مما نُشر، أو `("unknown", [commit])` لأول commit غير موجود في السجل (افحص `runs` أولاً). والـ commit قد يأتي مختصراً: سبعة أحرف أو أكثر من بدايته.', 'Write `between(log, runs, released)`. `log` is a list of `(commit, text)` from the newest to the oldest, `runs` is what is running, and `released` is what we think. Give `("same", [])`, or `("behind", texts)` with what is missing from the newest to the oldest, or `("ahead", texts)` if something newer than the release is running, or `("unknown", [commit])` for the first commit that is not in the log (check `runs` first). A commit may come in its short form: seven letters or more from its beginning.'),
      `def between(log, runs, released):
    ids = [commit for commit, _ in log]
    a, b = ids.index(runs), ids.index(released)
    return "behind", [text for _, text in log[b:a]]`,
      { test: `L = [("e5e5e5e5e5", "newest"), ("d4d4d4d4d4", "gift paper"), ("c3c3c3c3c3", "VAT"), ("b2b2b2b2b2", "search"), ("a1a1a1a1a1", "first")]
assert between(L, "d4d4d4d4d4", "d4d4d4d4d4") == ("same", [])
assert between(L, "b2b2b2b2b2", "d4d4d4d4d4") == ("behind", ["gift paper", "VAT"])
assert between(L, "e5e5e5e5e5", "c3c3c3c3c3") == ("ahead", ["newest", "gift paper"])
assert between(L, "b2b2b2b", "d4d4d4d4") == ("behind", ["gift paper", "VAT"]) and between(L, "d4d4d4d", "d4d4d4d4d4") == ("same", [])
assert between(L, "unknown", "d4d4d4d4d4") == ("unknown", ["unknown"]) and between(L, "xxxxxxx", "yyyyyyy") == ("unknown", ["xxxxxxx"])
assert between(L, "a1a1a1a1a1", "zzzzzzz") == ("unknown", ["zzzzzzz"])
assert between(L, "d4", "d4d4d4d4d4") == ("unknown", ["d4"]) and between(L, "", "d4d4d4d4d4") == ("unknown", [""]), "too short to be sure"` },
      [B('دالة `place(commit)` تعطي المكان أو `None`. أقل من سبعة أحرف: `None`.', 'A function `place(commit)` gives the place or `None`. Less than seven letters: `None`.'), B('المكان الأصغر أحدث. إذا كان ما يعمل أبعد في القائمة، فهو متأخر بـ`log[released:runs]`.', 'A smaller place is newer. If what runs is further down the list, it is behind by `log[released:runs]`.')],
      `def between(log, runs, released):
    def place(commit):
        if len(commit) < 7:
            return None
        return next((n for n, (full, _) in enumerate(log) if full.startswith(commit)), None)

    for commit in (runs, released):
        if place(commit) is None:
            return "unknown", [commit]
    here, there = place(runs), place(released)
    if here == there:
        return "same", []
    first, last = sorted((here, there))
    return "behind" if here > there else "ahead", [text for _, text in log[first:last]]`),
    D(B('اكتب `measures(rows)`. كل صف قاموس فيه `written` و`released` (نصوص ISO مثل `"2026-12-07T09:00"`)، و`failed` (صح أو خطأ)، و`well` (وقت الإصلاح أو `None`)، و`planned`. أعط قاموساً: `lead` وسيط الساعات من الكتابة إلى النشر، و`per_week` النشر في الأسبوع (العدد مقسوماً على الأيام من أول نشر إلى آخره مضافاً إليها يوم، في 7)، و`failed` النسبة، و`recovery` وسيط ساعات الإصلاح للنشر الفاشل **الذي أُصلح**، و`rework` نسبة غير المخطط. والأيام هنا فرق التاريخين بلا ساعات. قرّب كل رقم إلى منزلتين. و`recovery` هو `None` إذا لم يوجد. ولا صفوف: `None`.', 'Write `measures(rows)`. Each row is a dictionary with `written` and `released` (ISO texts such as `"2026-12-07T09:00"`), `failed` (true or false), `well` (when it was repaired, or `None`), and `planned`. Give a dictionary: `lead`, the median hours from writing to release; `per_week`, releases in a week (their number divided by the days from the first release to the last plus one, times 7); `failed`, the share; `recovery`, the median hours until repaired for the failed ones **that were repaired**; and `rework`, the share that was not planned. The days are the difference of the two dates, without the hours. Round each number to two places. `recovery` is `None` if there is none. And no rows: `None`.'),
      `from datetime import datetime

def measures(rows):
    hours = [(datetime.fromisoformat(r["released"]) - datetime.fromisoformat(r["written"])).seconds / 3600 for r in rows]
    return {"lead": sum(hours) / len(hours)}`,
      { test: `def row(written, released, well=None, failed=False, planned=True):
    return {"written": "2026-12-" + written, "released": "2026-12-" + released, "failed": failed or well is not None, "well": well and "2026-12-" + well, "planned": planned}
R = [row("01T10:00", "01T15:00"), row("02T09:00", "04T09:00"), row("07T09:00", "07T16:00", "07T16:12"), row("07T17:00", "14T10:00", planned=False)]
assert measures(R) == {"lead": 27.5, "per_week": 2.0, "failed": 0.25, "recovery": 0.2, "rework": 0.25}, measures(R)
one = measures([row("01T10:00", "01T10:30")])
assert one == {"lead": 0.5, "per_week": 7.0, "failed": 0.0, "recovery": None, "rework": 0.0}, one
open_one = measures([row("01T00:00", "02T00:00", failed=True), row("01T00:00", "03T23:00", "04T01:00")])
assert open_one["failed"] == 1.0 and open_one["recovery"] == 2.0 and open_one["per_week"] == 7.0, open_one
assert measures([]) is None
assert measures(list(reversed(R))) == measures(R), "the order of the rows does not matter"` },
      [B('‏`total_seconds()`، لا `seconds`: الثانية تنسى الأيام.', '`total_seconds()`, and not `seconds`: the second one forgets the days.'), B('للأيام: `(max(released).date() - min(released).date()).days + 1`.', 'For the days: `(max(released).date() - min(released).date()).days + 1`.')],
      `from datetime import datetime
from statistics import median

def measures(rows):
    if not rows:
        return None
    time = datetime.fromisoformat
    def hours(a, b):
        return (time(b) - time(a)).total_seconds() / 3600
    days = [time(r["released"]).date() for r in rows]
    repaired = [hours(r["released"], r["well"]) for r in rows if r["failed"] and r["well"]]
    return {
        "lead": round(median(hours(r["written"], r["released"]) for r in rows), 2),
        "per_week": round(len(rows) / ((max(days) - min(days)).days + 1) * 7, 2),
        "failed": round(sum(r["failed"] for r in rows) / len(rows), 2),
        "recovery": round(median(repaired), 2) if repaired else None,
        "rework": round(sum(not r["planned"] for r in rows) / len(rows), 2),
    }`),
    D(B('اكتب `way_back(releases, table)`: إلى أي إصدار نرجع؟ ‏`releases` من الأحدث إلى الأقدم، وأولها ما يعمل الآن وفيه الخطأ. كل واحد قاموس: `version`، و`needs` أقل رقم للجدول يعمل معه، و`until` آخر رقم يعمل معه (أو `None` إذا لا نهاية معروفة)، و`bad` إذا كان قد رُجع عنه سابقاً. و`table` رقم الجدول الآن. أعط رقم **أحدث** إصدار سابق يناسب الجدول وليس `bad`، أو `None`.', 'Write `way_back(releases, table)`: to which release do we go back? `releases` goes from the newest to the oldest, and the first is the one that runs now, with the mistake in it. Each is a dictionary: `version`, `needs` for the lowest number of the table that it works with, `until` for the last one that it works with (or `None` if no end is known), and `bad` if somebody went back from it before. `table` is the number of the table now. Give the **newest** earlier release that fits the table and is not `bad`, or `None`.'),
      `def way_back(releases, table):
    return releases[1]["version"]`,
      { test: `def r(version, needs, until=None, bad=False): return {"version": version, "needs": needs, "until": until, "bad": bad}
A = [r("1.4.0", 7), r("1.3.2", 6, 8), r("1.3.1", 6, 6, True), r("1.3.0", 5, 6), r("1.2.0", 4, None)]
assert way_back(A, 7) == "1.3.2"
assert way_back(A, 6) == "1.3.2" and way_back(A, 8) == "1.3.2"
assert way_back(A, 9) == "1.2.0", "1.3.2 stops at 8, and 1.2.0 has no known end"
assert way_back([r("2.0", 9), r("1.9", 8, 8), r("1.8", 7, 8, True)], 9) is None, "the table has gone on: there is only the way forward"
assert way_back([r("2.0", 9), r("1.9", 9, 9, True), r("1.8", 8, 9)], 9) == "1.8", "do not go back to a bad one"
assert way_back([r("3.0", 1), r("2.9", 0, 0), r("2.8", 0)], 0) == "2.8" or way_back([r("3.0", 1), r("2.9", 0, 0)], 0) == "2.9"
assert way_back([r("3.0", 1), r("2.9", 0, 0)], 0) == "2.9", "0 is an end too, and not “no end”"
assert way_back([r("1.0", 1)], 1) is None and way_back([r("2.0", 2), r("1.0", 3)], 2) is None` },
      [B('ابدأ من `releases[1:]`، فالأول هو المريض.', 'Begin with `releases[1:]`, as the first one is the sick one.'), B('‏`until is None`، لا `not until`: الصفر رقم أيضاً.', '`until is None`, and not `not until`: zero is a number too.')],
      `def way_back(releases, table):
    for one in releases[1:]:
        fits = one["needs"] <= table and (one["until"] is None or table <= one["until"])
        if fits and not one["bad"]:
            return one["version"]
    return None`),
    D(B('اكتب `to_delete(images, running, today, keep=3, days=30)`: أي صور نحذف من السجل؟ ‏`images` قاموس من البصمة إلى `{"tags": [...], "pushed": date}`. لا تحذف أبداً: ما يعمل الآن (`running` مجموعة بصمات)، وأحدث `keep` صور لها اسم إصدار مثل `1.4.0` (ثلاثة أرقام)، وما عمره `days` يوماً أو أقل. أعط البصمات مرتبة من الأقدم. وإذا وُجدت في `running` بصمة لا نعرفها فارفع `ValueError`: شيء غير مفهوم، فلا تحذف شيئاً. و`running` فارغة كذلك.', 'Write `to_delete(images, running, today, keep=3, days=30)`: which images do we delete from the registry? `images` is a dictionary from a digest to `{"tags": [...], "pushed": date}`. Never delete: what is running now (`running` is a set of digests), the newest `keep` images with the name of a release such as `1.4.0` (three numbers), and what is `days` days old or less. Give the digests, the oldest first. If `running` has a digest that we do not know, raise a `ValueError`: something is not understood, so delete nothing. The same if `running` is empty.'),
      `def to_delete(images, running, today, keep=3, days=30):
    old = [digest for digest, image in images.items() if (today - image["pushed"]).days > days]
    return [digest for digest in old if digest not in running]`,
      { test: `from datetime import date, timedelta
NOW = date(2027, 1, 18)
def image(age, *tags): return {"tags": list(tags), "pushed": NOW - timedelta(age)}
I = {"a": image(5, "commit-1"), "b": image(40, "1.4.0", "commit-2"), "c": image(60, "1.3.2"), "d": image(70, "commit-3"), "e": image(90, "1.3.1"), "f": image(100, "1.3.0"), "g": image(300, "1.0.0"), "h": image(30, "x"), "i": image(200)}
assert to_delete(I, {"b"}, NOW) == ["g", "i", "f", "d"], to_delete(I, {"b"}, NOW)
assert to_delete(I, {"g"}, NOW) == ["i", "f", "d"], "an old image that is still running"
assert to_delete(I, {"b"}, NOW, keep=0) == ["g", "i", "f", "e", "d", "c"]
assert to_delete(I, {"b"}, NOW, days=80) == ["g", "i", "f"]
assert to_delete({"a": image(99, "1.4"), "b": image(99, "1.4.0-beta"), "c": image(50, "2.0.0")}, {"c"}, NOW, keep=1) == ["a", "b"], "these are no names of releases"
for running in (set(), {"b", "zz"}):
    try: to_delete(I, running, NOW)
    except ValueError: pass
    else: raise SystemExit(f"{running}: stop, and delete nothing")` },
      [B('اسم إصدار: `re.fullmatch(r"\\d+\\.\\d+\\.\\d+", tag)`.', 'The name of a release: `re.fullmatch(r"\\d+\\.\\d+\\.\\d+", tag)`.'), B('اجمع ما يُحفظ في مجموعة واحدة `safe`، واحذف الباقي. ومن الأقدم: رتّب حسب `pushed`. و`releases[:0]` فارغة كما يجب.', 'Collect what is kept in one set `safe`, and delete the rest. The oldest first: sort by `pushed`. And `releases[:0]` is empty, as it should be.')],
      `import re

def to_delete(images, running, today, keep=3, days=30):
    if not running or not running <= images.keys():
        raise ValueError("I do not know what is running, so I delete nothing")
    by_age = sorted(images, key=lambda digest: images[digest]["pushed"])
    releases = [d for d in reversed(by_age) if any(re.fullmatch(r"\\d+\\.\\d+\\.\\d+", tag) for tag in images[d]["tags"])]
    safe = running | set(releases[:keep])
    return [d for d in by_age if d not in safe and (today - images[d]["pushed"]).days > days]`),
    D(B('اكتب `may_start(digest, papers, rule)`. ‏`papers` قائمة قواميس موقّعة (تم التحقق من التوقيع)، وفيها `digest` و`repo` و`workflow` و`ref`. و`rule` قاموس بالقيم المسموحة لـ`repo` و`workflow` و`ref`: قائمة لكل منها. قيمة تنتهي بـ`*` تقبل أي تتمة **غير فارغة وبلا `/`**. أعط `True` إذا وافقت **ورقة واحدة** على كل شيء معاً. ومفتاح ناقص في الورقة رفض. وقاعدة ينقصها أحد الثلاثة: `ValueError`.', 'Write `may_start(digest, papers, rule)`. `papers` is a list of signed dictionaries (the signature has been checked), with `digest`, `repo`, `workflow` and `ref`. `rule` is a dictionary with the allowed values for `repo`, `workflow` and `ref`: a list for each. A value that ends with `*` takes any ending that is **not empty and has no `/`**. Give `True` if **one single paper** agrees with everything at once. A key that is missing in the paper is a no. And a rule without one of the three is a `ValueError`.'),
      `def may_start(digest, papers, rule):
    return all(any(paper[key] in values for paper in papers) for key, values in rule.items())`,
      { test: `R = {"repo": ["shop/desk"], "workflow": ["release.yml", "weekly.yml"], "ref": ["refs/heads/main", "refs/tags/v*"]}
def paper(digest="aa", repo="shop/desk", workflow="release.yml", ref="refs/heads/main"): return {"digest": digest, "repo": repo, "workflow": workflow, "ref": ref}
assert may_start("aa", [paper()], R) is True and may_start("aa", [], R) is False
assert may_start("aa", [paper("bb")], R) is False and may_start("aa", [paper("bb"), paper()], R) is True
assert may_start("aa", [paper(repo="shop/desk-evil")], R) is False and may_start("aa", [paper(repo="Shop/desk")], R) is False
assert may_start("aa", [paper(ref="refs/tags/v1.4.0", workflow="weekly.yml")], R) is True
assert may_start("aa", [paper(ref="refs/tags/v")], R) is False and may_start("aa", [paper(ref="refs/tags/v/../heads/trial")], R) is False
assert may_start("aa", [paper(ref="refs/heads/trial"), paper(repo="stranger/desk")], R) is False, "two halves do not make one good paper"
assert may_start("aa", [{"digest": "aa", "repo": "shop/desk", "workflow": "release.yml"}], R) is False
for key in R:
    try: may_start("aa", [paper()], {k: v for k, v in R.items() if k != key})
    except ValueError: pass
    else: raise SystemExit(f"a rule without {key} lets too much in")` },
      [B('‏`any` على الأوراق من الخارج، و`all` على المفاتيح من الداخل. العكس يجمع نصفين.', '`any` over the papers on the outside, and `all` over the keys on the inside. The other way round puts two halves together.'), B('للنجمة: `value.startswith(allowed[:-1])`، ثم افحص ما بقي.', 'For the star: `value.startswith(allowed[:-1])`, and then check what is left.')],
      `def fits(value, allowed):
    if allowed.endswith("*"):
        rest = value.removeprefix(allowed[:-1])
        return value.startswith(allowed[:-1]) and rest != "" and "/" not in rest
    return value == allowed

def may_start(digest, papers, rule):
    keys = ("repo", "workflow", "ref")
    if any(not rule.get(key) for key in keys):
        raise ValueError("the rule has to name a repo, a workflow and a ref")
    return any(paper.get("digest") == digest and all(any(fits(paper.get(key, ""), allowed) for allowed in rule[key]) for key in keys)
               for paper in papers)`)
  ],
  code: [
    C(B('`what_runs.py`: هل تعمل كل نسخة بما نشرناه؟ (بلا مكتبات)', '`what_runs.py`: does each copy run what we have released? (no libraries)'), `# what_runs.py — does each copy run what we have released?   python what_runs.py 1.4.0 3fa1c2 https://shop.example.com http://10.0.0.5:8001
"""Ends with 1 if a copy is different or silent. Run it after each release, and each morning: a server can change while nobody releases."""
import json
import sys
from concurrent.futures import ThreadPoolExecutor
from urllib.request import urlopen


def ask(address):
    try:
        with urlopen(address.rstrip("/") + "/version", timeout=5) as answer:
            said = json.load(answer)
            return said["version"], said["commit"]
    except (OSError, ValueError, KeyError, TypeError) as error:
        return None, type(error).__name__


def main(version, commit, *addresses):
    with ThreadPoolExecutor(8) as pool:
        answers = list(pool.map(ask, addresses))
    for address, (its_version, its_commit) in zip(addresses, answers):
        what = "as released" if (its_version, its_commit) == (version, commit) else "SILENT" if its_version is None else "DIFFERENT"
        print(f"{what:12} {address}  {its_version or ''} {its_commit}")
    return 0 if addresses and set(answers) == {(version, commit)} else 1


if __name__ == "__main__":
    sys.exit(main(*sys.argv[1:]))`, { show: 1 }),
    C(B('`.github/workflows/weekly.yml`: الكود لم يتغير، والعالم تغير', '`.github/workflows/weekly.yml`: the code has not changed, and the world has'), `# .github/workflows/weekly.yml — the code has not changed, and the world has
name: weekly
on:
  schedule:
    - cron: "17 6 * * 0"              # Sundays at 6:17. Not at a full hour: many others are in the queue then
      timezone: "Asia/Riyadh"
  workflow_dispatch:                  # and by hand, for the day when everybody writes about a new hole

permissions: {}

jobs:
  look:
    runs-on: ubuntu-24.04
    timeout-minutes: 20
    permissions:
      contents: read
    steps:
      - uses: actions/checkout@v7
        with:
          persist-credentials: false
      - uses: astral-sh/setup-uv@v10
        with:
          enable-cache: false
      - name: Does one of our libraries have a known hole today?
        run: uv audit --locked
      - name: Is the image still good on the newest base?
        if: always()
        run: |
          docker build --pull --no-cache -t desk:weekly .
          python3 smoke.py desk:weekly`, { show: 1 }),
    C(B('`RELEASE.md`: صفحة تُكتب قبل النشر', '`RELEASE.md`: a page that is written before the release'), `# 1.4.0, Sunday 17 January 2027

**What is new, for those who use it:** gift paper in the basket. VAT is shown for the delivery too.
**Image:** ghcr.io/shop/desk@sha256:58d7…  **Commit:** 3fa1c2  **Before it:** 1.3.2, sha256:77aa…

| Question | Answer, written before the release |
|---|---|
| Who releases, and who is next to them? | Sara, and Omar on the telephone until 18:00 |
| What can go wrong, and how would we see it? | a wrong sum: finished orders for each 100 baskets fall below 30 |
| Stop number | 12 errors in the first 1,000 requests, or three minutes without a report |
| The way back | the door to 1.3.2, one minute. Tried on Thursday on the test server |
| What does not come back? | messages to customers. So they are switched off until 25% |
| What is behind a flag? | gift paper, at 0%. Huda switches it on on Tuesday |

**What happened:** (filled in on the same day, also if all went well)`, { show: 1 })
  ],
  words: [
    W('configuration drift', 'ابتعاد الخادم قليلاً قليلاً عما هو مكتوب', 'when a server moves away, bit by bit, from what is written down', 'A setting changed by hand was the first configuration drift.'),
    W('change lead time', 'الوقت من كتابة التغيير إلى وصوله للعميل', 'the time from writing a change until it gets to the customer', 'Our change lead time went from a week to a day.'),
    W('hotfix', 'إصلاح عاجل يُنشر خارج الموعد', 'an urgent repair that is released outside of the plan', 'Even a hotfix goes through the whole pipeline.'),
    W('attestation', 'جملة موقّعة تقول من بنى الصورة ومن أين', 'a signed sentence that says who built an image, and from where', 'The server checks the attestation before it starts the image.'),
    W('registry cleanup', 'حذف الصور القديمة التي لا يحتاج إليها أحد', 'deleting old images that nobody needs', 'The registry cleanup never touches a running image.'),
    W('release record', 'صفحة تقول ما نُشر، ومن نشره، وكيف نرجع', 'a page that says what was released, by whom, and how to go back', 'The release record was written before the release.')
  ],
  read: [
    R('DORA: software delivery performance metrics', 'https://dora.dev/guides/dora-metrics/', 'اقرأ الأخطاء الشائعة في القياس، واختر واحداً رأيته بنفسك.', 'Read the common pitfalls, and choose one that you have seen yourself.'),
    R('GitHub Docs: Artifact attestations', 'https://docs.github.com/en/actions/concepts/security/artifact-attestations', 'ابحث عن الجملة التي تقول ماذا لا تضمنه الشهادة.', 'Look for the sentence about what an attestation does not guarantee.')
  ],
  challenge: B('انشر تغييراً صغيراً حقيقياً، ومعه قصته كاملة. املأ `RELEASE.md` قبل أن تبدأ. انشر، ثم شغّل `what_runs.py`. بعد عشر دقائق ارجع إلى النسخة السابقة **رغم أن كل شيء بخير**، وقس كم استغرق ذلك. ثم انشر من جديد. اكتب صفاً في `releases.csv` لكل نشر من الثلاثة، واحسب الأرقام الخمسة. وأخيراً اكتب سطراً واحداً: ما الذي كنت ستخاف منه لو حدث هذا في زحام يوم خميس؟',
        'Release a small, real change, with its whole story. Fill in `RELEASE.md` before you begin. Release it, and then run `what_runs.py`. After ten minutes go back to the version before, **although all is well**, and measure how long that takes. Then release again. Write one row into `releases.csv` for each of the three, and work out the five numbers. And at the end write one line: what would you have been afraid of, if this had happened in the crowd of a Thursday evening?'),
  quiz: [
    Q(B('نسختان تقولان 1.4.0، ولكل منهما بصمة أخرى. ماذا حدث؟', 'Two copies say 1.4.0, and each has another digest. What has happened?'), [
      B('بُنيت الصورة أكثر من مرة', 'the image was built more than once'),
      B('تغيّر إعداد في ملف `.env`', 'a setting in the `.env` was changed'),
      B('أُعيد تشغيل إحداهما حديثاً', 'one of them was restarted lately'),
      B('لكل خادم بصمة خاصة به', 'each server has a digest of its own')
    ], B('البصمة هي المحتوى. الرقم نفسه ببصمتين يعني أن إحداهما لم يختبرها أحد.', 'The digest is what is inside. One number with two digests means that nobody has tested one of them.')),
    T(B('ما انتظار التغيير؟ اكتب ما يطبعه الكود.\n\n```python\nfrom statistics import median\nhours = [3, 5, 300]        # from the commit to the customer\nprint(median(hours))\n```', 'How long does a change wait? Write what the code prints.\n\n```python\nfrom statistics import median\nhours = [3, 5, 300]        # from the commit to the customer\nprint(median(hours))\n```'), ['5'], B('المتوسط كان سيقول 102 ساعة، بسبب فرع واحد منسي.', 'The mean would have said 102 hours, because of a single forgotten branch.'), {}, `from statistics import median
hours = [3, 5, 300]        # from the commit to the customer
print(median(hours))`),
    Q(B('نصف النشر يفشل، فيريد المدير أن ينشر مرة في الشهر بدل الأسبوع. ماذا تقول؟', 'Half of the releases fail, so the manager wants one each month in place of each week. What do you say?'), [
      B('دفعات أصغر، لا أقل عدداً', 'smaller parcels, and not fewer of them'),
      B('فكرة جيدة، فالفشل سيقل للنصف', 'a good idea, as half as many will fail'),
      B('نعم، مع اختبار يدوي لأسبوع كامل', 'yes, with a whole week of testing by hand'),
      B('لا، بل يُمنع النشر يوم الخميس فقط', 'no, only forbid releases on Thursdays')
    ], B('كل نشر سيحمل أربعة أضعاف التغييرات، فيفشل أكثر ويصعب الرجوع. الصغير يُفهم ويُرجع عنه.', 'Each release would carry four times as many changes, fail more often, and be harder to take back. A small one can be understood and undone.')),
    T(B('كم عميلاً يتضرر؟ اكتب ما يطبعه الكود.\n\n```python\nold_version_runs = True\nhurt_per_minute = 20\nback = 1 if old_version_runs else 6          # minutes\nforward = 15 + 8                             # the repair, and the pipeline\nprint(min(back, forward) * hurt_per_minute)\n```', 'How many customers are hurt? Write what the code prints.\n\n```python\nold_version_runs = True\nhurt_per_minute = 20\nback = 1 if old_version_runs else 6          # minutes\nforward = 15 + 8                             # the repair, and the pipeline\nprint(min(back, forward) * hurt_per_minute)\n```'), ['20'], B('لو لم تعد القديمة تعمل لكان 120. اتركها حتى تتأكد.', 'If the old one were not running any more, it would be 120. Leave it until you are sure.'), {}, `old_version_runs = True
hurt_per_minute = 20
back = 1 if old_version_runs else 6          # minutes
forward = 15 + 8                             # the repair, and the pipeline
print(min(back, forward) * hurt_per_minute)`),
    Q(B('رجعت إلى النسخة السابقة في دقيقة. ما الذي لم يرجع؟', 'You went back to the version before within a minute. What did not go back?'), [
      B('الرسائل التي وصلت إلى العملاء', 'the messages that customers have got'),
      B('الكود الذي يقرؤه الخادم الآن', 'the code that the server runs now'),
      B('إعداد الباب في Caddy', 'the setting of the door in Caddy'),
      B('رقم الإصدار في `/version`', 'the number of the version in `/version`')
    ], B('الرجوع يعيد الكود، لا العالم. اكتب قبل النشر ما الذي يخرج ولا يعود، واتركه مطفأً أول نصف ساعة.', 'The way back brings back the code, and not the world. Before a release, write down what leaves and does not return, and leave it switched off for the first half hour.')),
    T(B('كم يوماً الثغرة معروفة ومفتوحة؟ اكتب ما يطبعه الكود.\n\n```python\nfrom datetime import date\nbuilt, known, today = date(2026, 10, 4), date(2026, 10, 21), date(2026, 12, 1)\nprint((today - known).days)      # nobody has touched the code\n```', 'For how many days has the hole been known and open? Write what the code prints.\n\n```python\nfrom datetime import date\nbuilt, known, today = date(2026, 10, 4), date(2026, 10, 21), date(2026, 12, 1)\nprint((today - known).days)      # nobody has touched the code\n```'), ['41'], B('لم يفعل أحد شيئاً خطأ. لكن لم يسأل أحد من جديد. اسأل كل ليلة عما يعمل الآن.', 'Nobody has done anything wrong. But nobody has asked again either. Ask each night about what is running now.'), {}, `from datetime import date
built, known, today = date(2026, 10, 4), date(2026, 10, 21), date(2026, 12, 1)
print((today - known).days)      # nobody has touched the code`),
    Q(B('‏`weekly.yml` في مستودع عام لم يعمل منذ شهرين، ولا خطأ. لماذا؟', '`weekly.yml` in a public repository has not run for two months, and there is no error. Why?'), [
      B('يتوقف بعد 60 يوماً بلا نشاط', 'it stops after 60 days without activity'),
      B('العمل المجدول يحتاج إلى خطة مدفوعة', 'scheduled jobs need a paid plan'),
      B('تغيّر التوقيت الصيفي فاختلط الموعد', 'the clocks were changed, which mixed up the time'),
      B('لم يجد تغييراً في الكود ليفحصه', 'it found no change in the code to check')
    ], B('يصيب هذا المشروع الهادئ بالضبط، وهو الذي وُضع له. ضع تنبيهاً يسأل متى عمل آخر مرة.', 'This hits just the quiet project for which it was made. Set a reminder that asks when it last ran.')),
    Q(B('للصورة شهادة بتوقيع صحيح من GitHub. ماذا بقي عليك؟', 'An image has an attestation with a correct signature of GitHub. What is left for you to do?'), [
      B('أن تقارن المستودع والفرع بقاعدتك', 'compare the repository and the branch with your rule'),
      B('لا شيء، فالصورة آمنة الآن وموثوقة', 'nothing, as the image is safe and can be trusted now'),
      B('أن توقّعها مرة ثانية بمفتاحك أنت', 'sign it a second time, with a key of your own'),
      B('أن تبنيها من جديد على خادمك للتأكد', 'build it again on your own server to make sure')
    ], B('الغريب أيضاً يحصل على توقيع صحيح عن مستودعه. وحتى الشهادة الصحيحة لا تقول إن الكود جيد.', 'A stranger gets a correct signature too, for their own repository. And even the right attestation does not say that the code is good.')),
    O(B('ظهر خطأ بعد النشر بعشر دقائق. رتّب:', 'Ten minutes after the release there is a mistake. Put the steps in order.'), [
      B('وجّه الباب إلى النسخة السابقة', 'turn the door to the version before'),
      B('تأكد أن العملاء بخير', 'make sure that the customers are fine'),
      B('ابحث عن السبب بهدوء', 'look for the cause in peace'),
      B('اكتب اختباراً يمسكه', 'write a test that catches it'),
      B('انشر الإصلاح من الطريق المعتاد', 'release the repair in the usual way')
    ], B('الرجوع لا يحتاج إلى أن تفهم الخطأ. الفهم يأتي حين لا يتضرر أحد.', 'To go back you do not have to understand the mistake. The understanding comes when nobody is being hurt.'))
  ]
};
