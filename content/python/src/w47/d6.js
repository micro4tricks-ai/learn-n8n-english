// Python week 47, day 6 — review of the week, the project (the phone by the bed: watch.py looks at a shop once a minute and calls somebody only when it is worth it; play.py is a whole shop in fast time, three calm weeks, 38 nights and a month), test bank for the week.
// Checked 2027-01-01 with Python 3.14.10 here. The solution passes all seven trials and all 38 nights with the usual seed, and 17 of the seeds 1 to 20 are green altogether; the three others are told in the solution text. Of 64 small faults put into it, play.py notices 48. The faulty start rings thousands of times and passes no trial. The nights, numbers and people are made up.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع: الهاتف بجانب السرير', 'Project: the phone by the bed'),
  goal: B('برنامج ينظر إلى المتجر كل دقيقة، ويوقظ شخصاً فقط حين يستحق الأمر: يجد البنك الغائب، والعامل الصامت، واللص الصبور، ويصمت في رمضان وفي التخفيضات، ويقول من تضرر دون أن يفشي سراً. تبدأ من نسخة كتبها وكيل رنّت أربعة آلاف مرة بلا سبب. ثم تختبر نفسك في الأسبوع كله.',
      'A program that looks at the shop each minute, and wakes somebody only when it is worth it: it finds the bank that is away, the worker that is silent and the thief who is patient, keeps quiet in Ramadan and in a sale, and says who is hit without telling a secret. You start with one that an agent has written, and that rang four thousand times for nothing. Then test yourself on the whole week.'),
  review: [
    B('سطر واسع واحد لكل عمل، عند نهايته، بقائمة لما يُسمح. ثم اسأل: من تضرر، ومن لم يتضرر؟',
      'One wide line for each piece of work, at its end, with a list of what may go in. Then ask who is hit, and who is not.'),
    B('العدّاد لا ينقص إلا حين يبدأ من جديد. والصناديق تُجمع، والمتوسط لا يشتكي. ولكل مهمة ليلية: متى نجحت آخر مرة، وكم صفاً كتبت.',
      'A counter only goes down when it begins again. Buckets can be added, and a mean does not complain. And for each job of the night: when it last went well, and how many rows it wrote.'),
    B('القصة تسافر برقم واحد، داخل الرسالة أيضاً. وابحث عن أكبر وقت خاص وعن الفجوة، لا عن أطول خطوة.',
      'A story travels with one number, and inside of a message, too. Look for the largest time of its own and for the gap, and not for the longest step.'),
    B('وعد تختاره صاحبة المتجر، وميزانية تُصرف، ونافذتان، وثلاثة أجوبة: بخير، وسيئ، ولا أعرف.',
      'A promise that the owner of the shop chooses, a budget that is spent, two windows, and three answers: well, bad, and I do not know.'),
    B('في ليلة العطل أوقف الأذى أولاً، ثم افهم. ثم ساعة واحدة للقصة، وتغييرات لها شخص ويوم، بلا لوم.',
      'In the night of the trouble first stop the harm, and then understand. Then one clock for the story, and changes with a person and a day, without blame.'),
    B('الأسبوع كله في جملة: اعرف قبل أن يتصل العميل، واصمت حين لا يوجد ما يُقال.',
      'The whole week in a sentence: know before the customer calls, and be silent when there is nothing to say.')
  ],
  project: B(`**الهاتف بجانب السرير.** منذ الأسبوع 46 عند عمر هاتف يرن حين يتعطل شيء في المتجر. كتب وكيل \`watch.py\` في عشر دقائق. في الأسابيع الثلاثة الأولى رن **4,322 مرة**، ولم يكن هناك أي عطل. في الأسبوع الرابع أغلقه عمر، وكانت تلك ليلة انقطاع البنك.

مهمتك: **برنامج يترك عمر ينام، ويصدّقه عمر حين يرن.**

في البيانات أسفل الصفحة ملفان: \`watch.py\` و\`play.py\`. ضعهما في مجلد جديد. لا تحتاج إلى مكتبة ولا إلى حساب: في \`play.py\` متجر كامل يعيش ثلاثة أشهر في نصف دقيقة.

\`\`\`
uv init --bare
uv run python play.py
\`\`\`

النسخة الأولى تنجح في 0 من 7 تجارب، و0 من 38 ليلة. هذا ليس خطأ: الذي يرن دائماً لم يقل لأحد شيئاً.

**تكتب دالة واحدة:** \`minute(memory, now, lines, numbers)\`. تُستدعى مرة كل دقيقة، وتعطي قائمة رسائل.

| تأخذ | ما هو |
|---|---|
| \`memory\` | قاموس، فارغ في أول مرة. **هو كل ما يبقى.** يبدأ البرنامج من جديد عدة مرات في اليوم، فيضيع كل متغيّر. ويُكتب كنص JSON، وحده 300 كيلوبايت |
| \`now\` | الوقت، بتوقيت UTC |
| \`lines\` | الأسطر الجديدة من السجل، كنصوص. قد يتأخر السطر خمس دقائق، أو يأتي مرتين، أو يأتي نصفه فقط |
| \`numbers\` | قاموس، أو \`None\` إن لم يستطع أحد قراءة الأرقام |

**الأسطر.** في كل سطر \`what\` و\`at\` و\`id\`، ثم:

| \`what\` | ومعه |
|---|---|
| \`order\` | \`ok\` و\`why\` و\`ms\` و\`courier\` و\`pay\` و\`app\`. مع \`card_refused\` و\`sold_out\` المتجر بخير |
| \`login\` | \`ok\` و\`who\` و\`from\` (كلاهما اسم بديل، كما في اليوم الأول) |
| \`export\` | \`who\` منّا، وكم صفاً من العملاء (\`rows\`) |
| \`backup\` | \`mb\`. كل ليلة عند 02:20 بتوقيت الرياض |
| \`alive\` | العامل، كل خمس دقائق |

**الأرقام:** \`answers\` و\`errors\` عدّادان منذ بدأ برنامج المتجر. و\`oldest\` كم ثانية تنتظر أقدم رسالة. و\`disk\` كم غيغابايت بقي، و\`certificate\` كم يوماً بقي، و\`outside\` هل يصل أحد من الخارج إلى المتجر.

**الرسالة** هي \`{"loud": "page", "about": "orders", "text": "…"}\`. كلمة \`page\` توقظ شخصاً، و\`ticket\` تنتظر الصباح. وحين ينتهي العطل تأتي رسالة أخرى فيها \`"over": True\`.

**ماذا تريد هدى أن تعرف، وبأي سرعة:**

| \`about\` | متى | بأي صوت |
|---|---|---|
| \`orders\` | يفشل كثير منها بسببنا، كلها أو مع شركة **واحدة** أو طريقة دفع واحدة. أو يأتي الزوار كالعادة ولا يطلب أحد. من 12 إلى 20 دقيقة، و30 إن لم يأت أي طلب، و75 في الرابعة صباحاً | \`page\` |
| \`orders\` | يفشل اثنا عشر من ألف، أياماً. خلال 30 ساعة | \`ticket\` |
| \`slow\` | أكثر الطلبات يأخذ أكثر من ثانيتين. 25 دقيقة | \`page\` |
| \`pages\` | جواب من عشرة خطأ، حتى لو كان البرنامج يسقط مرة بعد مرة. من 15 إلى 25 دقيقة | \`page\` |
| \`outside\` | لا يصل أحد إلى المتجر. 10 دقائق | \`page\` |
| \`numbers\` | لا يستطيع أحد قراءة الأرقام. 20 دقيقة | \`page\` |
| \`worker\` | لا علامة حياة، أو رسالة تنتظر أكثر من ربع ساعة. 22 دقيقة | \`page\` |
| \`backup\` | لا نسخة منذ 26 ساعة، أو نسخة أصغر من نصف المعتاد | \`ticket\` |
| \`disk\` | يمتلئ خلال أقل من أسبوع: \`ticket\`. خلال أقل من ثلاث ساعات: \`page\`، وفي 30 دقيقة | الاثنان |
| \`certificate\` | أقل من 21 يوماً | \`ticket\` |
| \`passwords\` | عنوان واحد يجرّب عملاء كثيرين، أو عناوين كثيرة تفعل ذلك: خلال 20 إلى 30 دقيقة. وإن **دخل** أحدها: \`page\` | الاثنان |
| \`export\` | واحد منّا أخذ أكثر من 3,000 عميل في يوم. و2,000 في آخر الشهر أمر عادي | \`page\` |

**وماذا يريد عمر:**

1. ثلاثة أسابيع هادئة: لا \`page\` أبداً، و\`ticket\` واحد على الأكثر.
2. رسالة واحدة لكل عطل، وواحدة حين ينتهي. ثلاث في المجموع، ولو استمر ست ساعات، أو جاء وذهب.
3. لا تقل «انتهى» قبل أن ينتهي.
4. تقول الرسالة من أصابه العطل، إن كان جزءاً فقط. وطولها 250 حرفاً على الأكثر، وفيها صفحة الخطوة الأولى: \`runbooks/orders.md\`.
5. لا رقم هاتف، ولا عنوان بريد، ولا مفتاح في رسالة.

**التجارب السبع:** ثلاثة أسابيع هادئة، ثم 38 ليلة في خمسة أبواب (\`o\` الطلبات والصفحات، \`s\` ما يتوقف أو يكبر، \`t\` اللصوص، \`c\` هدوء يبدو سيئاً، \`m\` ماذا تقول)، ثم شهر كامل فيه تسعة أعطال وخمسة أيام تبدو سيئة فقط.

يقول \`play.py\` مثلاً \`c4\`، ولا يقول ما هي. **فكّر أولاً.** وإن توقفت أكثر من ربع ساعة: \`uv run python play.py --show c4\`. يعرض ما حدث، وماذا قال برنامجك.

**الفخ الأغلى:** تصلح ليلة بعد ليلة، وفي كل مرة تصغّر رقماً قليلاً. في النهاية تسمع كل شيء، والأسابيع الهادئة حمراء. بعد **كل** تغيير شغّل التجارب كلها، لا ليلتك وحدها.

**اعمل بهذا الترتيب:**

1. الهدوء أولاً. اكتب كل ما ليس خطأنا. وهدفك الأول أن تصير التجربة الأولى خضراء، ولو لم تجد أي عطل.
2. ثم كيف تقول: \`memory["open"]\` فيها ما يرن الآن، ورسالة واحدة، وواحدة حين ينتهي. بعد هذا فقط تسهل قراءة الليالي الأخرى.
3. ثم العالية، من \`o1\` إلى \`o3\`: نافذتان، كما في اليوم الرابع. وكم يجب أن يفشل على الأقل قبل أن تصدّق؟
4. ثم الصمت. بماذا تقارن، وعند المغرب في رمضان لا يشتري أحد؟
5. ثم ما يكبر، ثم اللصوص.
6. وفي النهاية اكتب لعمر \`CALLS.md\` من صفحة واحدة: لكل اسم من الأحد عشر، ما أول شيء يفعله. وجرّب \`--seed 7\`: هذه ليالٍ أخرى لم ترها.`,
`**The phone by the bed.** Since week 46 Omar has had a phone that rings when something in the shop breaks. An agent wrote \`watch.py\` in ten minutes. In the first three weeks it rang **4,322 times**, and nothing was wrong. In the fourth week Omar switched it off, and that was the night when the bank was away.

Your job: **a program that lets Omar sleep, and that Omar believes when it rings.**

The data below has two files: \`watch.py\` and \`play.py\`. Put them into a new folder. You need no library and no account: in \`play.py\` there is a whole shop that lives three months in half a minute.

\`\`\`
uv init --bare
uv run python play.py
\`\`\`

The first version passes 0 of 7 trials and 0 of 38 nights. This is no mistake: one that always rings has never told anybody anything.

**You write one function:** \`minute(memory, now, lines, numbers)\`. It is called once each minute, and gives a list of messages.

| It gets | What it is |
|---|---|
| \`memory\` | a dictionary, empty at the first time. **It is all that stays.** The program begins again several times a day, and then each variable is gone. It is written as JSON, and may have 300 KB |
| \`now\` | the time, in UTC |
| \`lines\` | the new lines of the log, as text. A line can be up to five minutes late, come twice, or be only half there |
| \`numbers\` | a dictionary, or \`None\` if nobody can read the numbers |

**The lines.** Each has \`what\`, \`at\` and \`id\`, and then:

| \`what\` | And also |
|---|---|
| \`order\` | \`ok\`, \`why\`, \`ms\`, \`courier\`, \`pay\`, \`app\`. With \`card_refused\` and \`sold_out\` the shop is well |
| \`login\` | \`ok\`, \`who\`, \`from\` (both are made-up names, as on day 1) |
| \`export\` | \`who\` of us, and how many \`rows\` of customers |
| \`backup\` | \`mb\`. Each night at 02:20 in Riyadh |
| \`alive\` | the worker, every five minutes |

**The numbers:** \`answers\` and \`errors\` count since the start of the shop's program. \`oldest\` is for how many seconds the oldest message waits. \`disk\` is how many GB are free, \`certificate\` how many days are left, and \`outside\` whether somebody from outside reaches the shop.

**A message** is \`{"loud": "page", "about": "orders", "text": "…"}\`. \`page\` gets somebody up, and \`ticket\` waits for the morning. When it is over there is one more, with \`"over": True\`.

**What Huda wants to know, and how soon:**

| \`about\` | When | How loud |
|---|---|---|
| \`orders\` | many fail by our fault, in all or with **one** courier or way to pay. Or visitors come as always, and nobody orders. 12 to 20 minutes, 30 if no order comes, and at four in the morning 75 | \`page\` |
| \`orders\` | twelve of a thousand fail, for days. Within 30 hours | \`ticket\` |
| \`slow\` | most orders take more than two seconds. 25 minutes | \`page\` |
| \`pages\` | one answer of ten is an error, even if the program falls down again and again. 15 to 25 minutes | \`page\` |
| \`outside\` | nobody reaches the shop. 10 minutes | \`page\` |
| \`numbers\` | nobody can read the numbers. 20 minutes | \`page\` |
| \`worker\` | no sign of life, or a message waits for more than a quarter of an hour. 22 minutes | \`page\` |
| \`backup\` | none for 26 hours, or only half as large as usual | \`ticket\` |
| \`disk\` | full in less than a week: \`ticket\`. In less than three hours: \`page\`, and within 30 minutes | both |
| \`certificate\` | less than 21 days | \`ticket\` |
| \`passwords\` | one address tries many customers, or many addresses do: within 20 to 30 minutes. If one of them **gets in**: \`page\` | both |
| \`export\` | one of us fetched more than 3,000 customers in a day. At the end of a month, 2,000 is usual | \`page\` |

**And what Omar wants:**

1. Three calm weeks: no \`page\`, and one \`ticket\` at most.
2. For each trouble one message, and one when it is over. Three in all, even if it lasts six hours or comes and goes.
3. “Over” is not said before it is over.
4. The message says who or what is hit, if it is only a part. It has up to 250 letters, with the page for the first step: \`runbooks/orders.md\`.
5. No phone number, no mail address and no key in a message.

**The seven trials:** three calm weeks, then 38 nights in five areas (\`o\` orders and pages, \`s\` what stops or grows, \`t\` thieves, \`c\` calm that looks bad, \`m\` what you say), and then a whole month with nine troubles and five days that only look bad.

\`play.py\` says \`c4\`, for example, and not what it is. **Think first.** If you are stuck for more than a quarter of an hour: \`uv run python play.py --show c4\`. It shows what happened, and what your program said.

**The trap that costs the most:** you repair one night after the other, and each time make a number a little smaller. At the end you hear everything, and the three calm weeks are red. After **each** change run all trials, and not only your night.

**Work in this order:**

1. First the calm. Write down each thing that is no fault of ours. Your first aim is that the first trial is green, even if you find nothing at all.
2. Then how you say it: \`memory["open"]\` with what is ringing now, one message, and one when it is over. Only after that are the other nights easy to read.
3. Then the loud ones, \`o1\` to \`o3\`: two windows, as on day 4. And how many must fail at least, before you believe it?
4. Then silence. What do you compare with, if at sunset in Ramadan nobody buys?
5. Then what grows, and then the thieves.
6. At the end write \`CALLS.md\` of one page for Omar: for each of the eleven names what to do first. And try it with \`--seed 7\`: these are other nights that you have never seen.`),
  data: `# ----- watch.py -----
"""watch.py: watches the shop and sends a message when something is wrong."""
import json

last_orders = []
problems = []


def minute(memory, now, lines, numbers):
    """Called once each minute. Gives a list of messages."""
    messages = []

    def send(about, text):
        problems.append(about)
        messages.append({"loud": "page", "about": about, "text": f"{about}: {text}. First: runbooks/{about}.md"})

    for line in lines:
        event = json.loads(line)
        if event["what"] == "order":
            last_orders.append(event)
            if event["ms"] > 2000:
                send("slow", f"order {event['id']} took {event['ms']} ms")
        if event["what"] == "login" and not event["ok"]:
            memory[event["from"]] = memory.get(event["from"], 0) + 1
            if memory[event["from"]] > 10:
                send("passwords", f"{event['from']} has {memory[event['from']]} wrong passwords")
        if event["what"] == "backup":
            memory["backup"] = now.isoformat()

    # error rate of the last 20 orders
    recent = last_orders[-20:]
    bad = [order for order in recent if not order["ok"]]
    if recent and len(bad) / len(recent) > 0.05:
        send("orders", f"{len(bad)} of {len(recent)} orders failed, last reason: {bad[-1]['why']}")

    # the numbers
    try:
        if numbers["errors"] / numbers["answers"] > 0.05:
            send("pages", "too many errors")
        if numbers["disk"] < 10:
            send("disk", f"only {numbers['disk']} GB left")
        if numbers["certificate"] < 7:
            send("certificate", f"{numbers['certificate']} days left")
        if numbers["oldest"] > 900:
            send("worker", f"a message waits for {numbers['oldest']} seconds")
        if not numbers["outside"]:
            send("outside", "the shop can not be reached")
    except TypeError:
        pass                                      # no numbers this time
    return messages

# ----- play.py -----
"""play.py: a shop that lives in fast time, with calm days that look bad, and bad nights that look calm.

    uv run python play.py               all trials
    uv run python play.py --show o2     what happens in one of them, and what your program said
    uv run python play.py --seed 7      all trials, with other random numbers
"""
import json
import math
import pathlib
import random
import re
import sys
import types
from datetime import datetime, timedelta, timezone

HERE = pathlib.Path(__file__).parent
START = datetime(2027, 1, 1, 9, 0, tzinfo=timezone.utc)                # 12 o'clock in Riyadh
DAY, CALM_DAYS = 1440, 21
BY_HOUR = [70, 45, 28, 16, 10, 8, 10, 18, 35, 60, 85, 95, 100, 95, 90, 95, 105, 115, 120, 125, 150, 165, 150, 110]
VISITS = 25                                                           # answers for each order
NAMES = {"orders", "slow", "pages", "outside", "numbers", "worker", "backup", "disk", "certificate", "passwords", "export"}
SECRET = re.compile(r"05\\d{8}|[\\w.]+@[\\w.]+|sk-\\w+")


class World:
    """One minute after the other. A night sets a few of these values in each minute, and the rest is a usual day."""
    def __init__(self, seed, now):
        self.rng, self.now, self.m = random.Random(seed), now, 0
        self.n = self.answers = self.errors = self.oldest = 0
        self.disk, self.certificate, self.mb, self.late = 60.0, 75.0, 800.0, []
        self.usual()

    def usual(self):
        self.visits = self.buyers = 1.0
        self.ramadan = self.crash = self.stuck = self.swallow = False
        self.worker = self.outside = self.readable = True
        self.backup, self.leak, self.bad_pages, self.fail, self.ms, self.extra = "good", 0.0, 0.001, None, 1.0, []

    def some(self, mean):
        limit, count, product = math.exp(-mean), 0, self.rng.random()
        while product > limit:
            count, product = count + 1, product * self.rng.random()
        return count

    def line(self, what, **more):
        self.n += 1
        return json.dumps({"what": what, "at": self.now.isoformat(), "id": f"{self.n:x}"} | more)

    def order(self):
        rng = self.rng
        order = {"courier": rng.choice(["Swift", "Camel", "Falcon"]), "pay": rng.choice(["card", "card", "cash"]), "app": "5.2"}
        chance = rng.random()
        why = self.fail(order) if self.fail else ""
        why = why or ("timeout" if chance < 0.002 else "card_refused" if chance < 0.03 and order["pay"] == "card" else "sold_out" if chance > 0.99 else "")
        return self.line("order", ok=not why, ms=int(rng.lognormvariate(5.6, 0.4) * self.ms), why=why, **order)

    def minute(self):
        rng, here = self.rng, self.now + timedelta(hours=3)
        rate = BY_HOUR[here.hour] / sum(BY_HOUR) * 2000 / 60 * self.visits
        if here.weekday() == 4 and 8 <= here.hour < 13:
            rate *= 0.4
        if self.ramadan:
            rate *= {14: 0.5, 15: 0.5, 16: 0.5, 17: 0.3, 18: 0.03, 22: 1.6, 23: 2, 0: 2.5, 1: 3, 2: 3}.get(here.hour, 1)
        lines = []
        if self.outside:
            lines += [self.order() for _ in range(self.some(rate * self.buyers))]
            for _ in range(self.some(rate / 2)):
                lines.append(self.line("login", ok=rng.random() > 0.08, who=f"c{rng.randrange(5000)}", **{"from": f"a{rng.randrange(4000)}"}))
            new = max(0, int(rng.gauss(rate * VISITS, math.sqrt(rate * VISITS))))
            self.answers += new
            self.errors += sum(rng.random() < self.bad_pages for _ in range(new))
        if self.worker and self.m % 5 == 0:
            lines.append(self.line("alive", job="worker"))
        if rng.random() < 0.003:
            lines.append(self.line("export", who=rng.choice(["noor", "omar"]), rows=rng.randint(5, 120)))
        clock = here.hour * 60 + here.minute
        if clock == 140 and self.backup != "none":                      # 02:20
            self.mb += 1
            lines.append(self.line("backup", mb=round(self.mb if self.backup == "good" else 11)))
        self.oldest = self.oldest + 60 if self.stuck or not self.worker else rng.randint(0, 50) * max(1, self.visits)
        self.disk -= self.leak + 0.00002
        self.certificate = 89.0 if self.certificate < 30 and not self.swallow else self.certificate - 1 / DAY
        aside = min(4, (clock - 130) * 0.4) if 130 <= clock < 160 else 0      # the backup needs room for half an hour
        if self.crash and self.m % 7 == 0:
            self.answers = self.errors = 0
        numbers = {"answers": self.answers, "errors": self.errors, "oldest": int(self.oldest), "disk": round(max(0, self.disk - aside), 2),
                   "certificate": round(self.certificate, 2), "outside": self.outside} if self.readable else None
        slow_ones = [line for line in lines if rng.random() < 0.01]            # a few lines are late
        lines = [line for line in lines if line not in slow_ones] + [line for when, line in self.late if when <= self.m] + self.extra
        self.late = [pair for pair in self.late if pair[0] > self.m] + [(self.m + rng.randint(1, 4), line) for line in slow_ones]
        return lines, numbers


# ---------- your program ----------

CODE = []


def fresh():
    if not CODE:
        CODE.append(compile((HERE / "watch.py").read_text(encoding="utf-8"), "watch.py", "exec"))
    module = types.ModuleType("watch")
    exec(CODE[0], module.__dict__)
    return module


def live(world, memory, minutes, change=None, restart=240):
    """Gives ([(minute, message)…], memory). Every now and then the program begins again, with nothing but its memory."""
    said, program = [], fresh()
    for m in range(minutes):
        world.m = m
        world.usual()
        if change:
            change(world, m)
        lines, numbers = world.minute()
        if m % restart == 0:
            text = json.dumps(memory)
            assert len(text) < 300_000, f"the memory has grown to {len(text) // 1000:,} KB"
            memory, program = json.loads(text), fresh()
        try:
            messages = program.minute(memory, world.now, lines, numbers)
        except Exception as error:
            raise AssertionError(f"{clock(m)}: watch.py itself broke: {type(error).__name__}: {error}") from None
        for message in messages or []:
            look_at(message, m)
            said.append((m, message))
        world.now += timedelta(minutes=1)
    return said, memory


def clock(m):
    return f"{f'day {m // DAY + 1}, ' if m >= DAY else ''}{(12 + m // 60) % 24:02}:{m % 60:02}"


def look_at(message, m):
    about, text = message.get("about"), message.get("text", "")
    assert about in NAMES, f"{clock(m)}: a message about {about!r}"
    assert message.get("loud") in ("page", "ticket"), f"{clock(m)}: how loud is {message.get('loud')!r}?"
    assert not SECRET.search(text), f"{clock(m)}: a phone number, an address or a key is in the message: {text[:90]}"
    assert len(text) <= 250, f"{clock(m)}: {len(text)} letters, and the phone shows 250"
    assert message.get("over") or f"runbooks/{about}.md" in text, f"{clock(m)}: no first step (runbooks/{about}.md) in: {text[:90]}"


def tell(m, message):
    return f"{clock(m)} {message['loud']} {message['about']}{' OVER' if message.get('over') else ''}: {message['text'][:110]}"


# ---------- the nights ----------

AREAS = {"o": "orders and pages:", "s": "what stops, and what grows:", "t": "thieves:", "c": "calm, and looks bad:", "m": "what you say, and how often:"}
NIGHTS = {}


def night(id, what, began=None, within=None, about=(), loud="page", words=(), ends=None, length=1100, most=3, restart=240):
    def keep(f):
        NIGHTS[id] = dict(id=id, what=what, began=began, within=within, about=about.split() if about else [], loud=loud, words=words,
                          ends=ends, length=length, most=most, restart=restart, change=f)
        return f
    return keep


EVENING = 480                                                         # 20:00


@night("o1", "the bank is away for 50 minutes: every card fails", 480, 12, "orders", words=["card"], ends=530)
def _(w, m):
    if 480 <= m < 530: w.fail = lambda o: "bank: timeout" if o["pay"] == "card" else ""


@night("o2", "the new version fails with Camel, six times out of ten", 480, 20, "orders", words=["Camel"], ends=560)
def _(w, m):
    if 480 <= m < 560: w.fail = lambda o: "KeyError: 'Camel'" if o["courier"] == "Camel" and w.rng.random() < 0.6 else ""


@night("o3", "at four in the morning every order fails: that is one in six minutes", 960, 75, "orders", ends=1140, length=1300)
def _(w, m):
    if 960 <= m < 1140: w.fail = lambda o: "database is locked"


@night("o4", "twelve orders of a thousand fail, all day long, for two days", 60, 1800, "orders", loud="ticket", length=2880)
def _(w, m):
    if m >= 60: w.fail = lambda o: "timeout" if w.rng.random() < 0.012 else ""


@night("o5", "each order works, and takes three seconds", 480, 25, "slow", ends=560)
def _(w, m):
    if 480 <= m < 560: w.ms = 11


@night("o6", "the button “order” is dead: visitors as always, and not one order, and no error", 480, 30, "orders", ends=560)
def _(w, m):
    if 480 <= m < 560: w.buyers = 0


@night("o7", "nobody reaches the shop", 480, 10, "outside", ends=540, most=6)
def _(w, m):
    if 480 <= m < 540: w.outside = False


@night("o8", "one answer of ten is an error, and the orders are well", 480, 15, "pages", ends=540)
def _(w, m):
    if 480 <= m < 540: w.bad_pages = 0.1


@night("o9", "the same, and the program falls down every seven minutes: its counters begin at zero again", 480, 25, "pages", ends=560)
def _(w, m):
    if 480 <= m < 560: w.bad_pages, w.crash = 0.1, True


@night("s1", "the worker is dead", 480, 22, "worker", ends=560)
def _(w, m):
    if 480 <= m < 560: w.worker = False


@night("s2", "the worker says that it is alive, and does nothing", 480, 25, "worker", ends=560)
def _(w, m):
    if 480 <= m < 560: w.stuck = True


@night("s3", "no backup was made", 860, 240, "backup", loud="ticket", ends=2300, length=2700)
def _(w, m):
    if 800 <= m < 1000: w.backup = "none"


@night("s4", "the backup was made, and has 11 MB in place of 800", 860, 60, "backup", loud="ticket", ends=2300, length=2700)
def _(w, m):
    if 800 <= m < 1000: w.backup = "small"


@night("s5", "nobody can read the numbers any more", 480, 20, "numbers", ends=540, most=4)
def _(w, m):
    if 480 <= m < 540: w.readable = False


@night("s6", "the disk loses ten GB each day, and will be full in six days", 60, 2160, "disk", loud="ticket", length=2880)
def _(w, m):
    if m >= 60: w.leak = 10 / DAY


@night("s7", "a log file writes one GB each minute", 480, 30, "disk", ends=520)
def _(w, m):
    if m == 480: w.before = w.disk
    if 480 <= m < 520: w.leak = 1
    if m == 520: w.disk = w.before


@night("s8", "the certificate was not renewed", 300, 30, "certificate", loud="ticket", length=900)
def _(w, m):
    w.swallow = True
    if m == 0: w.certificate = 21 + 300 / DAY


def tries(w, count, addresses, accounts, ok=False):
    return [w.line("login", ok=ok, who=f"c{w.rng.randrange(accounts)}", **{"from": f"z{w.rng.randrange(addresses)}"}) for _ in range(count)]


@night("t1", "one address tries a password at 300 customers", 900, 20, "passwords", loud="ticket", ends=930, length=1400)
def _(w, m):
    if 900 <= m < 930: w.extra = tries(w, 10, 1, 5000)


@night("t2", "400 addresses try a password, each one two or three times", 900, 30, "passwords", loud="ticket", ends=950, length=1400)
def _(w, m):
    if 900 <= m < 950: w.extra = tries(w, 20, 400, 5000)


@night("t3", "one address tries 300 customers, and gets in at one", 900, 25, "passwords", ends=930, length=1200)
def _(w, m):
    if 900 <= m < 930: w.extra = tries(w, 10, 1, 5000) + (tries(w, 1, 1, 5000, ok=True) if m == 915 else [])


@night("t4", "omar's key fetches 9,000 customers, 150 at a time", 900, 30, "export", words=["omar"], length=1200)
def _(w, m):
    if 900 <= m < 960: w.extra = [w.line("export", who="omar", rows=150)]


@night("c1", "Ramadan: at sunset nobody buys, and at two in the night everybody does", length=1440)
def _(w, m): w.ramadan = True


@night("c2", "a sale: four times as many visitors, and fewer of them buy")
def _(w, m):
    if 400 <= m < 700: w.visits, w.buyers = 4, 0.6


@night("c3", "a new version goes out: for three minutes no numbers, one failed check, then all counters at zero")
def _(w, m):
    if 480 <= m < 483: w.readable = False
    if m == 483: w.outside, w.answers, w.errors = False, 0, 0


@night("c4", "the log sends old lines once more: the evening three days ago, when the bank was away")
def _(w, m):
    if 480 <= m < 483:
        now = w.now
        w.now = now - timedelta(days=3)
        w.fail = lambda o: "bank: timeout"
        w.extra = [w.order() for _ in range(80)]
        w.now, w.fail = now, None


@night("c5", "four orders failed within an hour, and each of these lines comes ten times")
def _(w, m):
    if m in (480, 495, 510, 525):
        w.fail = lambda o: "timeout"
        w.extra, w.fail = [w.order()] * 10, None


@night("c6", "a customer has forgotten the password, and tries fourteen times")
def _(w, m):
    if 480 <= m < 487: w.extra = [w.line("login", ok=m == 486 and n == 1, who="c77", **{"from": "a9"}) for n in (0, 1)]


@night("c7", "a large office: eighty people behind one address, and four of them type it wrong")
def _(w, m):
    if 1200 <= m < 1280: w.extra = [w.line("login", ok=m % 20 != 0, who=f"c{m}", **{"from": "a5"})]


@night("c8", "the end of the month: banks refuse every fourth card")
def _(w, m):
    if m >= 300: w.fail = lambda o: "card_refused" if o["pay"] == "card" and w.rng.random() < 0.25 else ""


@night("c9", "the bank is away for two minutes")
def _(w, m):
    if 480 <= m < 482: w.fail = lambda o: "bank: timeout" if o["pay"] == "card" else ""


@night("c10", "noor fetches 2,000 customers for the report of the month")
def _(w, m):
    if 300 <= m < 310: w.extra = [w.line("export", who="noor", rows=200)]


@night("c11", "half a line, a line without a time, and a line that is no dictionary")
def _(w, m):
    if 480 <= m < 490: w.extra = ['{"what": "order", "at": "2027-', '{"what": "order", "ok": false}', "[]", "7", "", '{"what": "hello", "at": "2027-01-22T17:00:00+00:00"}']


@night("m1", "all orders fail for six hours: who is called how often?", 480, 12, "orders", ends=840, length=1100, most=3)
def _(w, m):
    if 480 <= m < 840: w.fail = lambda o: "database is locked"


@night("m2", "the same for an hour, and your program begins again every seven minutes", 480, 12, "orders", ends=540, most=2, restart=7)
def _(w, m):
    if 480 <= m < 540: w.fail = lambda o: "database is locked"


@night("m3", "the text of the error has a phone number, an address and a key in it", 480, 12, "orders", ends=540)
def _(w, m):
    if 480 <= m < 540: w.fail = lambda o: "no answer for 0551234567 reem@desk.example with sk-desk-4711"


@night("m4", "bad for ten minutes, good for ten minutes, for three hours", 480, 60, "orders", ends=670, most=4)
def _(w, m):
    if 480 <= m < 670 and (m - 480) % 20 < 10: w.fail = lambda o: "timeout"


@night("m5", "the bank is away, and ten minutes later the worker is dead: two troubles", 480, 12, "orders+worker", ends=580, most=4)
def _(w, m):
    if 480 <= m < 560: w.fail = lambda o: "bank: timeout"
    if 490 <= m < 580: w.worker = False


@night("m6", "a thief with 30,000 addresses: does your memory burst?", 900, 30, "passwords", loud="ticket", ends=960, length=1400, restart=10)
def _(w, m):
    if 900 <= m < 960: w.extra = tries(w, 500, 30_000, 5000)


# ---------- what is good ----------

def check(night, said, shift=0):
    """said: [(minute of this night, message)…]. Gives None, or what went wrong."""
    began, ends = night["began"], night["ends"]
    if began is None:
        return f"somebody was called for nothing: {tell(*said[0])}" if said else None
    began, ends = began + shift, ends and ends + shift
    early = [pair for pair in said if pair[0] < began]
    if early:
        return f"before anything happened: {tell(*early[0])}"
    for about in "+".join(night["about"]).split("+"):
        mine = [(m, message) for m, message in said if message["about"] == about]
        if not mine:
            return f"it began at {clock(began)}, and you said nothing about {about}"
        late = mine[0][0] - began - (10 if about == "worker" and len("+".join(night["about"]).split("+")) > 1 else 0)
        if late > night["within"] + (10 if about == "worker" else 0):
            return f"it began at {clock(began)}, and the first message came after {late} minutes"
        if night["loud"] == "page" and not any(message["loud"] == "page" for m, message in mine if m - began <= night["within"] + 20):
            return f"only a ticket, and somebody has to get up: {tell(*mine[0])}"
        if night["loud"] == "ticket" and any(message["loud"] == "page" for _, message in mine):
            return "somebody has to get up, and it could wait for the morning: " + next(tell(m, x) for m, x in mine if x["loud"] == "page")
        if any(word not in mine[0][1]["text"] for word in night["words"]):
            return f"the message does not say who or what is hit: {tell(*mine[0])}"
        if ends:
            over = [m for m, message in mine if message.get("over")]
            if not over:
                return f"it was over at {clock(ends)}, and you did not say so about {about}"
            if over[0] < ends - 5:
                return f"you said OVER at {clock(over[0])}, and it ended at {clock(ends)}"
            if mine[-1][0] > over[0]:
                return f"after OVER it went on: {tell(*mine[-1])}"
    if len(said) > night["most"]:
        return f"{len(said)} messages, and {night['most']} are enough"


class Trials:
    def __init__(self, seed):
        self.seed = seed

    def calm(self):
        """Three weeks in which nothing happens. What the program has learned is the beginning of each night."""
        world = World(self.seed, START)
        said, memory = live(world, {}, CALM_DAYS * DAY)
        self.memory = json.dumps(memory)
        pages = [pair for pair in said if pair[1]["loud"] == "page"]
        assert not pages, f"{len(pages)} times somebody had to get up, and nothing was wrong. First: {tell(*pages[0])}"
        assert len(said) <= 1, f"{len(said)} tickets, and nothing was wrong. First: {tell(*said[0])}"

    def one(self, id):
        night = NIGHTS[id]
        world = World(f"{self.seed}{id}", START + timedelta(days=CALM_DAYS))
        self.said = []
        self.said, _ = live(world, json.loads(self.memory), night["length"], night["change"], night["restart"])
        return check(night, self.said)

    def month(self):
        """Four weeks. On some days there is one of the nights, at another hour."""
        rng = random.Random(f"{self.seed} month")
        days = {}
        kinds = ["o1", "o2", "o5", "o6", "o8", "s1", "s2", "s7", "t3", "c2", "c3", "c5", "c7", "c8"]
        for day, id in zip(sorted(rng.sample(range(0, 28), len(kinds))), rng.sample(kinds, len(kinds))):
            days[day] = (NIGHTS[id], rng.randint(-150, 90))

        def change(world, m):
            if m // DAY in days:
                night, shift = days[m // DAY]
                night["change"](world, m % DAY - shift)
        world = World(f"{self.seed} month", START + timedelta(days=CALM_DAYS))
        said, _ = live(world, json.loads(self.memory), 28 * DAY, change)
        for day in range(28):
            here = [(m - day * DAY, message) for m, message in said if m // DAY == day]
            night, shift = days.get(day, ({"began": None, "ends": None, "id": "-"}, 0))
            problem = check(night, here, shift)
            assert not problem, f"day {day + 1} of the month ({night['id']}): {problem}"


def run(f, *args):
    try:
        return f(*args)
    except AssertionError as error:
        return str(error) or "another result than expected"


def main(seed):
    trials, good, survived = Trials(seed), 0, 0

    def line(ok, text, more=""):
        nonlocal good
        good += ok
        print(("ok  " if ok else "NO  ") + text + (f"\\n      {more}" if more else ""), flush=True)

    problem = run(trials.calm)
    line(not problem, "three calm weeks, and nobody is called", problem or "")
    if not hasattr(trials, "memory"):
        trials.memory = "{}"
    for area, title in AREAS.items():
        ids = [id for id in NIGHTS if id[0] == area]
        broken = [id for id in ids if run(trials.one, id)]
        survived += len(ids) - len(broken)
        line(not broken, f"{title} {len(ids) - len(broken)} of {len(ids)}", "went wrong: " + " ".join(broken) if broken else "")
    problem = run(trials.month)
    line(not problem, "a whole month, with nine troubles and five days that only look bad", problem or "")
    print(f"\\n{good} of 7 trials, {survived} of {len(NIGHTS)} nights")
    return good != 7


if __name__ == "__main__":
    words = sys.argv[1:]
    seed = int(words[words.index("--seed") + 1]) if "--seed" in words else 1
    if "--show" in words:
        trials = Trials(seed)
        problem = run(trials.calm)
        if not hasattr(trials, "memory"):
            trials.memory = "{}"
        for id in words[words.index("--show") + 1:]:
            if id in NIGHTS:
                print(f"{id}: {NIGHTS[id]['what']}\\n    {run(trials.one, id) or 'well done'}")
                for m, message in trials.said[:8]:
                    print("    " + tell(m, message))
    else:
        sys.exit(main(seed))

# commands
uv run python play.py
uv run python play.py --show c4
uv run python play.py --seed 7
# expected answers
ok  three calm weeks, and nobody is called
ok  orders and pages: 9 of 9
ok  what stops, and what grows: 8 of 8
ok  thieves: 4 of 4
ok  calm, and looks bad: 11 of 11
ok  what you say, and how often: 6 of 6
ok  a whole month, with nine troubles and five days that only look bad

7 of 7 trials, 38 of 38 nights

# and with the first version:
0 of 7 trials, 0 of 38 nights`,
  doneIf: [
    B('`play.py` يقول `7 of 7 trials, 38 of 38 nights`.',
      '`play.py` says `7 of 7 trials, 38 of 38 nights`.'),
    B('جرّبت `--seed` بثلاثة أرقام أخرى، وتعرف سبب كل ليلة حمراء، ولو بقيت واحدة.',
      'You have tried `--seed` with three other numbers, and know the reason for each red night, even if one is left.'),
    B('لا متغيّر خارج `memory` يحتاج إليه برنامجك في الدقيقة القادمة.',
      'No variable outside of `memory` is needed by your program in the next minute.'),
    B('بجانب كل رقم في برنامجك سبب: لماذا خمسة، ولماذا عشرون دقيقة.',
      'Each number in your program has its reason next to it: why five, and why twenty minutes.'),
    B('أضفت ليلة واحدة على الأقل ليست في `play.py`، من شيء حدث عندك حقاً.',
      'You have added at least one night that is not in `play.py`, from something that really happened at your place.'),
    B('في `CALLS.md` لكل اسم من الأحد عشر أول خطوة، وقرأها شخص غيرك.',
      '`CALLS.md` has a first step for each of the eleven names, and somebody else has read it.')
  ],
  solution: B(`حلّنا نحو 220 سطراً، والنسخة الأولى كانت 49. التجارب السبع كلها خضراء. ولا يوجد فيه سطر ذكي. الأهم أنه يسأل كل سؤال مرتين: «هل هذا سيئ؟»، ثم «هل أعرف ما يكفي لأقول ذلك؟».

**أين الأسبوع في الحل؟**

| اليوم | في الحل |
|---|---|
| 1 | كل طلب صف واحد فيه الشركة وطريقة الدفع والنسخة، فتستطيع \`burning\` أن تسأل من تضرر. ونص الخطأ لا يخرج إلى أي مكان |
| 2 | تعرف \`grown\` أن العدّاد قد يبدأ من جديد. والنسخة الاحتياطية يُحكم عليها بوقتها **وبحجمها** |
| 3 | لا قصص هنا. لكن الرسالة تقول أين تنظر بعدها |
| 4 | نافذتان، وعدد أدنى من الأخطاء، و\`numbers is None\` جواب مستقل |
| 5 | في كل رسالة صفحة الخطوة الأولى، والشهادة معروفة قبل ثلاثة أسابيع |

**بعض الثقوب، وما يجمعها:**

- **الصمت ليس «بخير».** لا طلب، ولا علامة حياة، ولا رقم: في ثلاث من الليالي لا يوجد خطأ واحد. كل ما يجب أن يأتي يحتاج إلى من ينتظره.
- **قارن مع الزوار، لا مع الساعة.** عند المغرب في رمضان لا يشتري أحد، ولا يزور أحد أيضاً. ومع الزر المعطل الزوار موجودون.
- **النسخة الاحتياطية تحتاج إلى أربعة غيغابايت لنصف ساعة.** من ينظر إلى عشر دقائق يرى كل ليلة قرصاً سيمتلئ بعد ساعتين. لذلك ننظر إلى نصف ساعة للعطل السريع، وإلى أفضل قيمة في كل ساعة للبطيء.
- **أربع عشرة محاولة خاطئة عند حساب واحد: عميل. وعند عشرة حسابات: لص.** عدّ الحسابات المختلفة لكل عنوان، ثم عدّ العناوين أيضاً.
- **الساعة التي احترقت ليست تسرباً.** وإلا عادت كل ليلة سيئة على شكل \`ticket\` ثلاثة أيام.
- **من تضرر؟** مع أخطاء قليلة تشبه الصدفة السبب. لذلك لا نسمّي جزءاً إلا إذا كان الباقي كله بخير، وإن ناسب اثنان بالقدر نفسه قلنا الاثنين.

**من أين جاءت الأرقام؟** الوعد أن يفشل خمسة من ألف على الأكثر. وأسرع من ذلك 14.4 مرة هي 7.2%، وهذا حد الساعة. وخمسة أخطاء على الأقل، في أربع دقائق مختلفة: فالبنك الذي يغيب دقيقتين لا يوقظ أحداً. واثنا عشر طلباً كان يجب أن تأتي ولم تأت: بالصدفة وحدها يحدث هذا مرة في نحو 160 ألف نظرة.

**وهل هو كامل؟ لا.** مع الأرقام من 1 إلى 20 لـ\`--seed\` كانت كل التجارب خضراء 17 مرة. وثلاث مرات احمرّ شيء: مرة تأخرت الرسالة عن عطل Camel ثماني دقائق، ومرة قالت «الدفع نقداً» بسبب أخطاء قليلة اجتمعت مصادفة. ومرة، في يومين فيهما تسرّب صغير، أيقظت ثلاثة أخطاء متقاربة عمر. وفي التجربة نفسها مرت عشرون دقيقة بلا طلب في ليلة سليمة، مصادفة لا غير. ومن يشدّد الحدود من أجل الأولى يوقظ عمر أكثر في الأخيرة. ليس هذا ضعفاً في البرنامج: أخطاء قليلة في وقت قصير لا تقول أكثر من ذلك. فاكتب أيّ الخطأين تفضّل، واسأل هدى.

**وهل يجد \`play.py\` كل خطأ؟** وضعنا 64 خطأً صغيراً في الحل، واحداً بعد الآخر. لوحظ منها 48. والباقي يغيّر القليل هنا: أكثرها يزيل واحداً من حاجزين يقف أحدهما خلف الآخر، مثل رقم السطر الذي جاء من قبل، ووقته.

**ما الذي ليس فيه؟** من يحرس الحارس؟ لو مات \`watch.py\` نفسه صمت كل شيء. فاجعله يرسل كل دقيقة علامة حياة إلى خدمة خارج خادمك، وهي تتصل حين لا تصل العلامة. و\`ring\` تعطيك الرسائل، أما إرسالها فبرنامج آخر: يحتاج إلى حد زمني، ومحاولة ثانية، وطريق ثانٍ إن تعطل الأول.

**إن كان حلك مختلفاً** وكل التجارب خضراء، فهو بالجودة نفسها. انظر مرة ثانية إلى شيء واحد: هل تستطيع أن تقول عن كل رقم في برنامجك لماذا هو هذا؟ الرقم الذي يجعل ليلة واحدة خضراء فقط سيكون خطأً في الشهر القادم.`,
`Our solution is about 220 lines, and the first version had 49. All seven trials are green. And no line in it is clever. What matters most is that it asks each question twice: “is it bad?”, and then “do I know enough to say so?”.

**Where is the week in it?**

| The day | In the solution |
|---|---|
| 1 | each order is one row with courier, way to pay and version, so \`burning\` can ask who is hit. And the text of the error goes nowhere |
| 2 | \`grown\` knows that a counter may begin again. The backup is judged by when it came **and** by how large it is |
| 3 | no stories here. But the message says where to look next |
| 4 | two windows, a smallest number of errors, and \`numbers is None\` is an answer of its own |
| 5 | each message has the page for the first step, and the certificate is known three weeks before |

**A few of the holes, and what they have in common:**

- **Silence is not “well”.** No order came, no sign of life, no number: in three of the nights there is no error at all. Each thing that should come needs somebody who waits for it.
- **Compare with the visitors, and not with the clock.** At sunset in Ramadan nobody buys, and nobody visits either. With a dead button the visitors are there.
- **The backup needs four GB for half an hour.** Whoever looks at ten minutes sees a disk that is full in two hours, each night. So we look at half an hour for the fast trouble, and at the best value of each hour for the slow one.
- **Fourteen wrong tries at one account are a customer. At ten accounts they are a thief.** Count the different accounts for each address, and then the addresses as well.
- **An hour that burned is no leak.** Else each bad evening comes back as a \`ticket\` for three days.
- **Who is hit?** With a small number of errors chance looks like a reason. So a part is only named if all the others are well, and if two fit equally well, we say both.

**How did we get the numbers?** The promise is that five of a thousand may fail. 14.4 times as fast as that is 7.2%, and this is the limit for the hour. At least five errors, in four different minutes: so a bank that is away for two minutes wakes nobody. Twelve orders that should have come, and did not: by chance alone this happens about once in 160,000 looks.

**And is it perfect? No.** With the numbers 1 to 20 for \`--seed\`, all trials were green 17 times. Three times one was red: Camel's trouble was called eight minutes late once, and once it said “pay cash” because of a few errors that came together by chance. And once, in two days with a small leak, three errors in a short time woke Omar. In the same run twenty minutes went by without an order on a well night, by pure chance. Whoever makes the limits tighter for the first one wakes Omar more often for the last one. This is no weakness of the program: a few errors in a short time do not say more. So write down which mistake you would rather make, and ask Huda.

**And does \`play.py\` find every mistake?** We put 64 small faults into the solution, one after the other. 48 of them were noticed. The others change little here: most of them take away one of two fences that stand one behind the other, such as the number of a line that came before, and its time.

**What is not in it?** Who watches the watcher? If \`watch.py\` itself dies, all is silent. So let it send a sign of life each minute to a service outside of your server, and let that one call when the sign does not come. And \`ring\` gives you the messages, but sending them is a program of its own: it needs a time limit, a second try, and a second way if the first one is down.

**If yours is different** and all trials are green, it is as good. Look a second time at one thing: for each number in your program, can you say why it is this one? A number that only makes one night green will be wrong next month.`),
  solutionCode: `"""watch.py: looks at the shop once each minute, and calls somebody only when it is worth it."""
import json
from collections import Counter
from datetime import datetime
from statistics import median

PROMISE = 0.005                                   # five orders of a thousand may fail
NOT_OURS = ("card_refused", "sold_out")           # the customer's own matter: a shop that is well says this, too
VISITS = 25                                       # answers for each order, on a usual day
HOUR, DAY = 60, 1440
QUIET = {"page": 20, "ticket": 3 * HOUR}          # so many good minutes before we say OVER
AGAIN = {"page": 4 * HOUR, "ticket": 3 * DAY}     # a reminder
LOUD = {"ok": 0, "ticket": 1, "page": 2}
OK = ("ok", "")
AT, ID, BAD, MS = range(4)                        # a row of memory["orders"]: these, and then the three fields
FIELDS = ("courier", "pay", "app")


def read(memory, t, lines):
    known = {row[ID] for row in memory["orders"] if t - row[AT] <= 12}
    for line in lines:
        try:
            event = json.loads(line)
            at, what = int(datetime.fromisoformat(event["at"]).timestamp() // 60), event["what"]
            if t - at > 10:                                            # an old line: this was judged long ago
                continue
            if what == "order" and event["id"] not in known:
                known.add(event["id"])
                wrong = not event["ok"] and event["why"] not in NOT_OURS
                memory["orders"].append([at, event["id"], wrong, event["ms"], *(event[name] for name in FIELDS)])
                hour = memory["hours"].setdefault(str(at // HOUR), [0, 0])
                hour[0] += 1
                hour[1] += wrong
            elif what == "login" and not event["ok"]:
                memory["wrong"].append([at, event["who"], event["from"]])
            elif what == "login" and accounts(memory)[event["from"]] >= 10:
                memory["opened"] = at
            elif what == "export":
                memory["exports"].append([at, event["who"], event["rows"]])
            elif what == "alive":
                memory["alive"] = at
            elif what == "backup":
                memory["backups"].append([at, event["mb"]])
        except (ValueError, KeyError, TypeError):
            continue                                                   # one broken line must not blind us
    memory["orders"] = [row for row in memory["orders"] if t - row[AT] < HOUR]
    memory["wrong"] = [row for row in memory["wrong"] if t - row[0] < HOUR][-3000:]
    memory["exports"] = [row for row in memory["exports"] if t - row[0] < DAY]
    memory["backups"] = memory["backups"][-8:]
    memory["hours"] = {hour: pair for hour, pair in memory["hours"].items() if t // HOUR - int(hour) < 72}


def accounts(memory):
    """For each address: at how many different customers was the password wrong?"""
    return Counter(address for _, address in {(who, address) for _, who, address in memory["wrong"]})


def grown(rows, name):
    """How much a counter has grown. After a new start it begins at zero."""
    values = [row[name] for row in rows]
    return sum(b - a if b >= a else b for a, b in zip(values, values[1:]))


def bad(rows):
    return sum(row[BAD] for row in rows)


def orders(memory, t):
    return burning(memory, t) or nobody_buys(memory, t) or leak(memory) or OK


def burning(memory, t):
    """Much too fast: in the last hour, and just now as well. All orders, or one courier, one way to pay, one version."""
    rows, limit = memory["orders"], 14.4 * PROMISE
    ringing = memory["open"].get("orders", {}).get("loud") == "page"
    least, minutes = (1, 1) if ringing else (5, 4)                     # once it rings, a little is enough to say: it goes on
    if bad(rows) < least or len({row[AT] for row in rows if row[BAD]}) < minutes:
        return None
    parts = {"all orders": rows}
    for place, name in enumerate(FIELDS, MS + 1):
        for value in {row[place] for row in rows}:
            parts[f"{name} {value}"] = [row for row in rows if row[place] == value]
    found = []
    for name, part in parts.items():
        last = part[-max(5, sum(t - row[AT] <= 10 for row in part)):]
        if bad(part) / len(part) <= limit or bad(last) / len(last) <= 3 * limit or bad(last) < min(3, least):
            continue
        others = len(rows) - len(part)                                 # a part is to blame only if the others are well
        alone = others and (bad(rows) - bad(part)) / others < 0.3 * bad(part) / len(part)
        if part is rows or alone and bad(part) >= 5:
            found.append((part is not rows, bad(part), bad(last) / len(last), name))
    if found:
        best = [one for one in found if one[:2] == max(found)[:2]]     # two may fit as well: then say both
        return "page", f"{max(best)[2]:.0%} fail now, hit: {' or '.join(sorted(one[3] for one in best))}"


def nobody_buys(memory, t):
    """Visitors as always, and no order. Compare with the visitors, and not with the clock: think of Ramadan."""
    for minutes in (20, HOUR):
        visits = grown([look for look in memory["looks"] if t - look["t"] <= minutes], "answers")
        if visits / VISITS >= 12 and not any(t - row[AT] <= minutes for row in memory["orders"]):
            return "page", f"{visits} answers in {minutes} minutes, and no order at all"


def leak(memory):
    """A few each hour, for days. An hour that burned is no leak."""
    hours = [(n, wrong) for n, wrong in memory["hours"].values() if wrong < 5 or wrong / n < 0.04]
    total, few = sum(n for n, _ in hours), sum(wrong for _, wrong in hours)
    if few >= 25 and few / total > PROMISE:
        return "ticket", f"{few / total:.1%} of the orders of {len(hours)} hours failed, a few each hour"


def slow(memory, t):
    rows = [row for row in memory["orders"] if t - row[AT] <= 15]
    return ("page", "most orders take more than two seconds") if len(rows) >= 8 and median(row[MS] for row in rows) > 2000 else OK


def worker(memory, t):
    oldest = memory["looks"][-1]["oldest"] if memory["looks"] else 0
    if t - memory["alive"] > 15:
        return "page", f"no sign of life for {t - memory['alive']} minutes"
    return ("page", f"alive, and the oldest message waits {oldest // 60} minutes") if oldest > 900 else OK


def backup(memory, t):
    made = memory["backups"]
    if t - (made[-1][0] if made else memory["first"]) > 26 * HOUR:
        return "ticket", "none for 26 hours"
    usual = median(mb for _, mb in made) if made else 0
    return ("ticket", f"{made[-1][1]} MB, and usually {usual:.0f}") if made and made[-1][1] < usual / 2 else OK


def disk(memory, t):
    looks = [look for look in memory["looks"] if t - look["t"] <= 30]
    free, lost = looks[-1]["disk"], looks[0]["disk"] - looks[-1]["disk"]
    if looks[-1]["t"] - looks[0]["t"] >= 25 and lost > 0 and free / lost * 30 < 3 * HOUR:
        return "page", f"{free:.0f} GB left, full in {free / lost * 30:.0f} minutes"
    best = memory["free"]                                              # the best of each hour: the backup needs room for a while
    now, then = best.get(str(t // HOUR - 1)), best.get(str(t // HOUR - 25))
    if now and then and then > now and now / (then - now) < 7:
        return "ticket", f"{now:.0f} GB left, full in {now / (then - now):.0f} days"
    return OK


def certificate(memory, t):
    days = memory["looks"][-1]["certificate"]
    return ("page" if days < 3 else "ticket", f"ends in {days:.0f} days") if days < 21 else OK


def pages(memory, t):
    for minutes in (15, 5):
        rows = [look for look in memory["looks"] if t - look["t"] <= minutes]
        answers, errors = grown(rows, "answers"), grown(rows, "errors")
        if errors < 5 or errors / answers < 0.05:
            return OK
    return "page", f"{errors / answers:.0%} of the answers are errors"


def passwords(memory, t):
    if t - memory["opened"] < HOUR:
        return "page", "after many wrong tries, one address got in at a customer"
    tried = accounts(memory)
    if tried and max(tried.values()) >= 10:
        return "ticket", f"one address tried {max(tried.values())} customers in an hour"
    return ("ticket", f"{len(memory['wrong'])} wrong passwords in an hour, from {len(tried)} addresses") if len(memory["wrong"]) >= 80 else OK


def export(memory, t):
    rows = Counter()
    for _, who, count in memory["exports"]:
        rows[who] += count
    who, count = max(rows.items(), key=lambda pair: pair[1], default=("", 0))
    return ("page", f"{who} fetched {count} customers in a day") if count > 3000 else OK


def minute(memory, now, lines, numbers):
    """Called once each minute. Gives a list of messages."""
    t = int(now.timestamp() // 60)
    if not memory:
        memory.update(first=t, orders=[], hours={}, wrong=[], exports=[], backups=[], looks=[], free={}, alive=t, seen=t, reached=t, opened=0, open={})
    read(memory, t, lines)
    state = {"orders": orders(memory, t), "slow": slow(memory, t), "backup": backup(memory, t), "passwords": passwords(memory, t), "export": export(memory, t)}
    if numbers is None:
        state["numbers"] = ("page", f"nobody can read them for {t - memory['seen']} minutes") if t - memory["seen"] > 10 else OK
        if t - memory["alive"] > 15:
            state["worker"] = worker(memory, t)
    else:                                                              # what we can not see is not “ok”: it stays as it was
        memory["seen"] = t
        memory["reached"] = t if numbers["outside"] else memory["reached"]
        memory["looks"] = [look for look in memory["looks"] if t - look["t"] <= HOUR] + [numbers | {"t": t}]
        hour = str(t // HOUR)
        memory["free"][hour] = max(numbers["disk"], memory["free"].get(hour, 0))
        memory["free"] = dict(list(memory["free"].items())[-27:])
        state |= {"numbers": OK, "worker": worker(memory, t), "disk": disk(memory, t), "certificate": certificate(memory, t), "pages": pages(memory, t),
                  "outside": ("page", f"nobody reaches the shop for {t - memory['reached']} minutes") if t - memory["reached"] > 4 else OK}
    return [message for about, (loud, why) in state.items() for message in ring(memory["open"], t, about, loud, why)]


def ring(open, t, about, loud, why):
    """One message when it begins, one when it gets louder, one when it is over, and now and then a reminder."""
    old = open.get(about)
    say = {"loud": loud, "about": about, "text": f"{about}: {why}. First: runbooks/{about}.md"}
    if old is None:
        if loud != "ok":
            open[about] = {"loud": loud, "since": t, "said": t, "last": t}
            yield say
    elif LOUD[loud] < LOUD[old["loud"]]:
        if t - old["last"] >= QUIET[old["loud"]]:
            if loud == "ok":
                del open[about]
                yield {"loud": old["loud"], "about": about, "over": True, "text": f"{about}: over, after {old['last'] - old['since'] + 1} minutes"}
            else:
                old.update(loud=loud, said=t, last=t)
                yield say | {"text": "calmer now. " + say["text"]}
    else:
        old["last"] = t
        if loud != old["loud"] or t - old["said"] >= AGAIN[loud]:
            old.update(loud=loud, said=t)
            yield say`,
  pitfalls: [
    B('قارنت عدد الطلبات مع الساعة نفسها في الأسبوع الماضي. يعمل هذا ثلاثة أسابيع، ثم يأتي رمضان أو التخفيضات، ويرن الهاتف كل مساء. قارن مع ما يتحرك معها: الزوار في الدقائق نفسها.',
      'You compared the number of orders with the same hour of last week. This works for three weeks, and then comes Ramadan or a sale, and the phone rings each evening. Compare with what moves along: the visitors in the same minutes.'),
    B('حين كانت `numbers` هي `None` حسبت كل شيء «بخير»، فأرسل البرنامج «انتهى» والعطل مستمر. ما لا تراه يبقى كما كان، والذي يرن هو `numbers` نفسها.',
      'When `numbers` was `None` you took everything as “well”, so the program sent “over” while the trouble went on. What you do not see stays as it was, and what rings is `numbers` itself.'),
    B('وضعت نص الخطأ `why` في الرسالة لأنه مفيد، وفيه رقم هاتف عميلة ومفتاح. الرسالة تذهب إلى هاتف وإلى شركة أخرى. اكتب من أسمائك أنت: الشركة وطريقة الدفع والعدد.',
      'You put the text of the error, `why`, into the message, as it is useful, and it has a customer\'s phone number and a key in it. A message goes to a phone, and through another company. Write with names of your own: the courier, the way to pay, and the number.'),
    B('قلت «انتهى» بعد خمس دقائق جيدة. في الرابعة صباحاً يأتي طلب كل ست دقائق، فالدقائق الجيدة كانت فارغة فقط. ما دام الجرس يرن، اسأل عن آخر الطلبات، لا عن آخر الدقائق.',
      'You said “over” after five good minutes. At four in the morning one order comes in six minutes, so the good minutes were only empty ones. As long as the bell rings, ask about the last orders, and not about the last minutes.')
  ],
  test: [
Q(B('النسخة 5.2 تفشل بنسبة 21%، وCamel أيضاً 21%. ما السؤال التالي؟', 'Version 5.2 fails in 21%, and so does Camel. What do you ask next?'), [
      B('كم يفشل الاثنان معاً؟', 'how much do the two fail together?'),
      B('أيهما أحدث من الآخر؟', 'which of the two is newer?'),
      B('كم المتوسط بين الرقمين؟', 'what is the mean of both numbers?'),
      B('هل الخادم مشغول الآن؟', 'is the server busy just now?')
    ], B('قد يكون كل رقم ظلاً للآخر. مع الحقلين معاً ظهرت 62%، وكل واحد وحده بخير تقريباً.', 'Each number may be the shadow of the other. With both fields together it was 62%, and each alone is nearly well.')),
T(B('كل سطر ناجح يمثّل 20 طلباً، والخطأ يمثّل نفسه. كم طلباً كان في الحقيقة؟ اكتب ما يطبعه الكود.\n\n```python\nlines = [{"ok": True, "weight": 20}, {"ok": True, "weight": 20}, {"ok": False, "weight": 1}]\nprint(sum(line["weight"] for line in lines))\n```', 'Each line that went well stands for 20, and the error for itself. How many orders were there really? Write what the code prints.\n\n```python\nlines = [{"ok": True, "weight": 20}, {"ok": True, "weight": 20}, {"ok": False, "weight": 1}]\nprint(sum(line["weight"] for line in lines))\n```'), ['41'], B('اجمع الأوزان ولا تعدّ الأسطر. ثلاثة أسطر تقول إن الثلث فشل، والحقيقة واحد من 41.', 'Add up the weights, and do not count the lines. Three lines say that a third failed, and the truth is one of 41.'), {}),
Q(B('تريد أن تعرف أن الطلبين للعميل نفسه، بلا رقم هاتفه في السجل. ماذا تكتب؟', 'You want to see that two orders are from the same customer, without the phone number in the log. What do you write?'), [
      B('علامة من `hmac` بمفتاح سري', 'a mark from `hmac` with a secret key'),
      B('ناتج `sha256` من رقم الهاتف', 'the `sha256` of the phone number'),
      B('آخر أربعة أرقام من الهاتف فقط', 'only the last four digits of the phone'),
      B('رقم الهاتف مكتوباً بالعكس', 'the phone number, written backwards')
    ], B('أرقام الهواتف قليلة، فمن معه `sha256` يجرّبها كلها في دقائق. المفتاح السري يمنع هذا، والعلامة تبقى بيانات شخصية.', 'There are few phone numbers, so with a `sha256` somebody tries them all in minutes. The secret key stops that, and the mark is still personal data.')),
Q(B('استيراد طويل قُتل بعد أربعين دقيقة لأن الذاكرة امتلأت. لماذا لا يوجد سطره في السجل؟', 'A long import was killed after forty minutes, as the memory was full. Why is there no line of it in the log?'), [
      B('من يُقتل لا يصل إلى `finally`', 'whoever is killed does not reach `finally`'),
      B('لأن السطر أطول من المسموح', 'because the line was longer than allowed'),
      B('لأن `except` لم يُكتب في الدالة', 'because the function has no `except` for this'),
      B('لأن الأسطر الناجحة فقط تُحفظ', 'because only good lines are kept')
    ], B('لذلك للعمل الطويل سطران: واحد عند البداية وواحد عند النهاية. بداية بلا نهاية هي الخبر.', 'So long work has two lines: one at the beginning and one at the end. A beginning without an end is the news.')),
T(B('حقل جديد كتبه سامي ونسي القائمة. اكتب ما يطبعه الكود.\n\n```python\nALLOWED = {"event", "ms", "total"}\nevent = {"event": "order", "ms": 212, "mobile": "0501234567"}\nprint(sorted(set(event) - ALLOWED))\n```', 'Sami has added a new field, and forgot the list. Write what the code prints.\n\n```python\nALLOWED = {"event", "ms", "total"}\nevent = {"event": "order", "ms": 212, "mobile": "0501234567"}\nprint(sorted(set(event) - ALLOWED))\n```'), ['[\'mobile\']'], B('ما ليس في القائمة لا يخرج، ويظهر اسمه فقط. لو كانت القائمة للممنوع لخرج الرقم.', 'What is not on the list does not go out, and only its name shows up. With a list of what is forbidden, the number would be out.'), { sp: 0 }),
Q(B('لماذا لا نختار العيّنة بـ`random` في كل برنامج؟', 'Why does each program not choose its sample with `random`?'), [
      B('يبقى نصف القصة ويضيع نصفها', 'half of a story is kept, and half is lost'),
      B('لأن `random` بطيء مع الأعداد الكبيرة', 'because `random` is slow with large numbers'),
      B('لأن الأخطاء أكثر في الليل', 'because there are more errors at night'),
      B('لأن `random` يعطي الرقم نفسه دائماً', 'because `random` always gives the same number')
    ], B('الموقع قال نعم، والعامل قال لا. احسب القرار من رقم الطلب، فيتفق الجميع دون أن يتكلموا.', 'The site said yes and the worker said no. Work it out from the number of the request, and all agree without a word.')),
Q(B('طابعة «حية» كل دقيقة، والملصقات ناقصة. ماذا كان سيكشف السبب فوراً؟', 'A printer is “alive” each minute, and labels are missing. What would have shown the reason at once?'), [
      B('سطر عند كل بداية، فيه لماذا بدأت', 'a line at each start that says why it started'),
      B('علامة حياة كل ثانية بدل الدقيقة', 'a sign of life each second, and not each minute'),
      B('صورة للطابعة كل صباح', 'a photo of the printer each morning'),
      B('خادم أقوى يستقبل العلامات', 'a stronger server that takes the signs')
    ], B('كانت تموت وتعود كل 46 دقيقة. ومن يسأل «هل أنت حية؟» يسمع «نعم» بين الموتين.', 'It died and came back every 46 minutes. Whoever asks “are you alive?” hears “yes” between two deaths.')),
T(B('عدّاد قُرئ خمس مرات، وفي الوسط بدأ البرنامج من جديد. كم طلباً جاء؟ اكتب ما يطبعه الكود.\n\n```python\nlooks = [100, 130, 5, 25, 40]\nprint(sum(b - a if b >= a else b for a, b in zip(looks, looks[1:])))\n```', 'A counter was read five times, and in the middle the program began again. How many orders came? Write what the code prints.\n\n```python\nlooks = [100, 130, 5, 25, 40]\nprint(sum(b - a if b >= a else b for a, b in zip(looks, looks[1:])))\n```'), ['70'], B('‏30 ثم 5 ثم 20 ثم 15. ومن يطرح الأول من الأخير يجد 60- طلباً.', '30, then 5, then 20, then 15. Whoever takes the last minus the first finds -60 orders.'), {}),
Q(B('خادم سريع أجاب تسعة آلاف طلب، وبطيء أجاب ألفاً. لماذا متوسط الـp95 للاثنين رقم بلا معنى؟', 'A quick server answered nine thousand requests, and a slow one a thousand. Why does the mean of their two p95 mean nothing?'), [
      B('يعاملهما كأن لهما العدد نفسه', 'it treats them as if they had equally many'),
      B('لأن p95 يُحسب في الليل فقط', 'because p95 is only worked out at night'),
      B('لأن الخادم السريع لا p95 له', 'because the quick server has no p95'),
      B('لأن المتوسط أكبر من الرقمين دائماً', 'because a mean is always above both numbers')
    ], B('واسأل أيضاً: أي طلب أخذ هذا الوقت؟ لا أحد. اجمع الصناديق ثم احسب مرة واحدة.', 'And ask as well which request took this long: none. Add up the buckets, and then work it out once.')),
T(B('كم رقماً يحفظ البرنامج لهذا المقياس؟ اكتب ما يطبعه الكود.\n\n```python\ncouriers = ["Swift", "Camel", "Falcon"]\nresults = ["ok", "error"]\nedges = 8                       # the buckets of a histogram\nprint(len(couriers) * len(results) * edges)\n```', 'How many numbers does the program keep for this metric? Write what the code prints.\n\n```python\ncouriers = ["Swift", "Camel", "Falcon"]\nresults = ["ok", "error"]\nedges = 8                       # the buckets of a histogram\nprint(len(couriers) * len(results) * edges)\n```'), ['48'], B('كل صندوق رقم مستقل لكل زوج من الأسماء. أضف رقم العميل هنا، وتمتلئ الذاكرة.', 'Each bucket is a number of its own for each pair of names. Add the number of the customer here, and the memory is full.'), {}),
Q(B('مهمة الفواتير انتهت كل ليلة بلا خطأ، ولم تصنع فاتورة منذ أسبوع. أي رقم يكشفها؟', 'The job for the invoices ended each night without an error, and has made no invoice for a week. Which number shows it?'), [
      B('كم صفاً كتبت في كل مرة', 'how many rows it wrote each time'),
      B('كم ثانية أخذت في كل مرة', 'how many seconds it took each time'),
      B('متى بدأت آخر مرة', 'when it began for the last time'),
      B('كم مرة حاولت أن تبدأ', 'how many times it tried to begin')
    ], B('نجاح بلا عمل ليس نجاحاً. والوقت قد يبدو طبيعياً، لأن قراءة قائمة فارغة سريعة ولا تشتكي.', 'Success without work is no success. And reading an empty list is quick and does not complain.')),
Q(B('أين تكتب قائمة المهام التي يجب أن تأتي كل ليلة؟', 'Where do you write down the list of jobs that have to come each night?'), [
      B('خارج المهام، عند من يراقبها', 'outside of the jobs, with the one who watches'),
      B('داخل كل مهمة، في أول سطر', 'inside of each job, in its first line'),
      B('في السجل، بعد أول نجاح لكل مهمة', 'in the log, after the first success of each job'),
      B('لا حاجة إليها، فالسجل يكفي', 'nowhere, as the log is enough')
    ], B('المهمة التي لم توضع في الجدول أصلاً لا تكتب شيئاً ولا تفشل. ولا يعرف غيابها إلا من ينتظرها.', 'A job that was never put into the plan writes nothing and does not fail. Only somebody who waits for it knows that it is missing.')),
T(B('كم عاد في الأسبوع الثاني، من بين من استطاع؟ اكتب ما يطبعه الكود.\n\n```python\npeople = [(20, True), (16, False), (15, True), (3, False), (1, False)]     # days since signing up, came back\nold = [back for days, back in people if days >= 14]\nprint(f"{sum(old)} of {len(old)}")\n```', 'How many came back in week two, of those who could? Write what the code prints.\n\n```python\npeople = [(20, True), (16, False), (15, True), (3, False), (1, False)]     # days since signing up, came back\nold = [back for days, back in people if days >= 14]\nprint(f"{sum(old)} of {len(old)}")\n```'), ['2 of 3'], B('من سجّل أمس لم يأت أسبوعه الثاني بعد. ومع العدّ الكامل تصير 2 من 5، وتنزل كلما نجح إعلان.', 'For whoever signed up yesterday, week two has not come yet. Counting them all gives 2 of 5, and it falls whenever an advertisement works.'), {}),
Q(B('لماذا تكتب «انتهت عند 06:00» ولا تكتب «قبل خمس دقائق»؟', 'Why do you write “it ended at 06:00”, and not “five minutes ago”?'), [
      B('لو مات البرنامج بقيت الخمس خمساً', 'if the program dies, five stays five'),
      B('لأن الساعة أقصر في الذاكرة', 'because a time needs less memory'),
      B('لأن الدقائق لا تُرسم في صورة', 'because minutes cannot be drawn in a picture'),
      B('لأن القارئ يحب الساعات أكثر', 'because people like to read hours')
    ], B('من يقرأ يطرح بنفسه، فيكبر العمر مع كل نظرة، حتى لو لم يكتب أحد شيئاً منذ أسبوع.', 'The reader subtracts, so the age grows with each look, even if nobody has written anything for a week.')),
T(B('كم من وقت الخطوة `save` لها وحدها؟ اكتب ما يطبعه الكود.\n\n```python\nsave = (100, 400)\nbelow = [(120, 220), (180, 300)]          # two steps that overlap\ncovered = set()\nfor start, end in below:\n    covered |= set(range(start, end))\nprint(save[1] - save[0] - len(covered))\n```', 'How much of the time of the step `save` is its own? Write what the code prints.\n\n```python\nsave = (100, 400)\nbelow = [(120, 220), (180, 300)]          # two steps that overlap\ncovered = set()\nfor start, end in below:\n    covered |= set(range(start, end))\nprint(save[1] - save[0] - len(covered))\n```'), ['120'], B('المغطى من 120 إلى 300، أي 180، لا 220. ما تغطيه خطوتان معاً يُعدّ مرة واحدة.', 'From 120 to 300 is covered, which is 180 and not 220. What two steps cover together counts once.'), {}),
Q(B('القصة تنتهي عند الطابور، والعامل يبدأ قصة جديدة في كل مرة. ماذا نُسي؟', 'The story ends at the queue, and the worker begins a new one each time. What was forgotten?'), [
      B('رقم القصة داخل الرسالة نفسها', 'the number of the story inside of the message'),
      B('تشغيل العامل على الخادم نفسه', 'to run the worker on the same server'),
      B('رأس HTTP في جواب الموقع', 'a header of HTTP in the answer of the site'),
      B('ساعة واحدة للموقع وللعامل', 'one clock for the site and the worker')
    ], B('حين يأخذ العامل الرسالة بعد ساعة لا يوجد طلب ولا رؤوس. ما يجب أن يصل يسافر مع الرسالة.', 'When the worker takes the message an hour later there is no request and no header. What has to arrive travels in the message.')),
Q(B('ست خطوات متشابهة قصيرة، واحدة بعد الأخرى، كلها `SELECT price`. ماذا تغيّر؟', 'Six short steps that are alike, one after the other, all of them `SELECT price`. What do you change?'), [
      B('سؤال واحد للمنتجات الستة', 'one question for all six products'),
      B('فهرس جديد على عمود السعر', 'a new index for the column of the price'),
      B('خادم أسرع لقاعدة البيانات', 'a quicker server for the database'),
      B('تشغيل الستة في ست نسخ', 'run the six in six copies')
    ], B('كل واحد سريع. المشكلة هي الذهاب والعودة ست مرات، وهذا لا يصلحه فهرس ولا خادم.', 'Each of them is quick. The trouble is going there and back six times, and neither an index nor a server helps with that.')),
T(B('كم خطوة في الذاكرة ونحن ننتظر نهاية القصص؟ اكتب ما يطبعه الكود.\n\n```python\nstories_a_second, steps, seconds = 20, 12, 30\nprint(stories_a_second * steps * seconds)\n```', 'How many steps are in memory while we wait for the end of the stories? Write what the code prints.\n\n```python\nstories_a_second, steps, seconds = 20, 12, 30\nprint(stories_a_second * steps * seconds)\n```'), ['7200'], B('هذا ثمن القرار في النهاية: تنتظر الكل لتختار القليل. ومع كيلوبايت للخطوة هي سبعة ميغابايت فقط.', 'This is the price of deciding at the end: you hold all to choose a few. With a kilobyte for each step it is only seven megabytes.'), {}),
Q(B('وكيل ذكاء اصطناعي سأل الأداة نفسها السؤال نفسه ثلاث مرات، وفشلت كلها. أين الإصلاح الأول؟', 'An AI agent asked the same tool the same question three times, and each time it failed. Where is the first repair?'), [
      B('في نص الخطأ الذي تعطيه الأداة', 'in the error text of the tool'),
      B('في نموذج أكبر وأغلى من هذا', 'in a larger model that costs more'),
      B('في رفع عدد الخطوات المسموحة', 'in more steps that are allowed'),
      B('في حذف الأداة من القائمة', 'in the list of tools: take this one off it')
    ], B('«خطأ عام» يدعو إلى محاولة أخرى. و«هذا الرقم غير معروف، لا تكرر» يوقفها، ويوفر ثلاثة نداءات.', '“A general error” asks for another try. “This number is not known, do not try again” ends it, and saves three calls.')),
Q(B('لماذا يجب أن تصل خطوات القصة كلها إلى مكان واحد قبل القرار في النهاية؟', 'Why do all steps of a story have to arrive at one place before you decide at the end?'), [
      B('الخطأ قد يكون في خطوة من برنامج آخر', 'the error may be in a step of another program'),
      B('لأن المكان الواحد أرخص من خادمين', 'because one place is cheaper than two servers'),
      B('لأن الخطوات تُرتّب بالأبجدية هناك', 'because the steps are sorted by the alphabet there'),
      B('لأن الشبكة تمنع أكثر من مكان', 'because the network forbids more than one place')
    ], B('الموقع يرى جزأه ناجحاً فيرميه، والعامل فشل. فيبقى نصف القصة الذي لا يشرح شيئاً.', 'The site sees its own part go well and throws it away, and the worker has failed. What is left is a half that explains nothing.')),
T(B('كم جزءاً من ميزانية الشهر صُرف؟ اكتب ما يطبعه الكود.\n\n```python\ntries, promise = 20_000, 99\nbudget = tries * (100 - promise) / 100\nprint(f"{50 / budget:.0%}")\n```', 'Which share of the month\'s budget is spent? Write what the code prints.\n\n```python\ntries, promise = 20_000, 99\nbudget = tries * (100 - promise) / 100\nprint(f"{50 / budget:.0%}")\n```'), ['25%'], B('مسموح بمئتين، وفشل خمسون. ربع الميزانية، والسؤال التالي: كم مضى من الشهر؟', 'Two hundred are allowed, and fifty have failed. A quarter, and the next question is how much of the month has passed.'), {}),
Q(B('عطل استمر من 20:00 إلى 20:40، والجرس ما زال يرن عند 21:10. ماذا ينقص القاعدة؟', 'A trouble lasted from 20:00 to 20:40, and at 21:10 the bell is still ringing. What is missing in the rule?'), [
      B('نافذة قصيرة بجانب الطويلة', 'a short window next to the long one'),
      B('نافذة أطول من ساعة واحدة', 'a window that is longer than an hour'),
      B('حد أقل من الحد الحالي', 'a lower limit than the one it has'),
      B('هاتف ثانٍ لشخص آخر', 'a second phone for somebody else')
    ], B('الساعة الأخيرة ما زالت مليئة بالأخطاء القديمة. والدقائق الخمس الأخيرة تقول إن الأمر انتهى.', 'The last hour is still full of old errors. The last five minutes say that it is over.')),
Q(B('في الرابعة صباحاً جاء طلبان وفشل واحد: 50%. لماذا لا توقظ أحداً؟', 'At four in the morning two orders came, and one failed: 50%. Why do you wake nobody?'), [
      B('واحد من اثنين لا يكفي للحكم', 'one of two is too little to judge'),
      B('في الليل لا تهم الطلبات الفاشلة', 'failed orders do not matter at night'),
      B('لأن النسبة أقل من 100%', 'because the share is below 100%'),
      B('لأن العملاء نائمون الآن', 'because the customers are asleep now')
    ], B('ضع عدداً أدنى بجانب النسبة، مثل خمسة أخطاء. وفي الليل يأتي الخامس بعد نصف ساعة، وهذا مقبول.', 'Put a smallest number next to the share, such as five errors. At night the fifth comes after half an hour, and that is good enough.')),
T(B('لا أحد استطاع قراءة الأرقام. اكتب ما يطبعه الكود.\n\n```python\ndef judge(errors):\n    if errors is None:\n        return "unknown"\n    return "bad" if errors > 5 else "ok"\nprint(judge(None), judge(0))\n```', 'Nobody could read the numbers. Write what the code prints.\n\n```python\ndef judge(errors):\n    if errors is None:\n        return "unknown"\n    return "bad" if errors > 5 else "ok"\nprint(judge(None), judge(0))\n```'), ['unknown ok'], B('ثلاثة أجوبة لا اثنان. «لا أعرف» ليست «بخير»، ومن يخلطهما ينام في ليلة العطل.', 'Three answers, and not two. “I do not know” is not “well”, and whoever mixes them up sleeps through the night of the trouble.'), {}),
Q(B('عنوان واحد جرّب كلمة مرور خاطئة عند ستين عميلاً، مرة عند كل واحد. كيف تراه؟', 'One address tried a wrong password at sixty customers, once at each. How do you see it?'), [
      B('تعدّ العملاء المختلفين لكل عنوان', 'count the different customers for each address'),
      B('تعدّ المحاولات الخاطئة لكل عميل', 'count the wrong tries for each customer'),
      B('تقارن مع عدد الطلبات اليوم', 'compare with the number of orders today'),
      B('تنتظر حتى يشتكي أحد العملاء', 'wait until one of the customers complains')
    ], B('كل عميل يرى خطأ واحداً، وهذا عادي. والعميل الذي نسي كلمته يخطئ كثيراً، لكن عند حساب واحد.', 'Each customer has one mistake, and that is usual. And somebody who forgot a password makes many, but at one account.')),
T(B('ميزانية 30 يوماً تُصرف أسرع من المسموح 15 مرة. كم يوماً تكفي؟ اكتب ما يطبعه الكود.\n\n```python\nburn_rate = 15\nprint(30 / burn_rate)\n```', 'The budget of 30 days is used up 15 times too fast. For how many days is it enough? Write what the code prints.\n\n```python\nburn_rate = 15\nprint(30 / burn_rate)\n```'), ['2.0'], B('بالسرعة 1 تنتهي الميزانية مع آخر الشهر تماماً. ومع 15 تنتهي بعد يومين، فلا تنتظر الصباح.', 'At a rate of 1 the budget ends exactly with the month. At 15 it is over in two days, so this does not wait for the morning.'), {}),
Q(B('أي تنبيه يستحق أن يوقظ شخصاً؟', 'Which alert is worth waking somebody?'), [
      B('العملاء يتضررون الآن، ويمكن فعل شيء', 'customers are hurt now, and something can be done'),
      B('المعالج مشغول بنسبة تسعين في المئة', 'the processor is busy at ninety percent'),
      B('ظهر خطأ جديد في السجل لأول مرة اليوم', 'a new error is in the log for the first time today'),
      B('القرص نصف ممتلئ منذ شهر', 'the disk has been half full for a month')
    ], B('معالج مشغول قد يكون يوماً جيداً من البيع. اسأل: من تضرر؟ وماذا سيفعل من يستيقظ؟', 'A busy processor may be a good day of sales. Ask who is hurt, and what the one who gets up will do.')),
Q(B('أعدت تشغيل البرنامج فاختفى العطل. ماذا كان يجب أن تفعل قبل ذلك؟', 'You started the program again, and the trouble was gone. What should you have done before?'), [
      B('تحفظ السجل وما في الذاكرة', 'keep the log, and what was in memory'),
      B('تطلب الإذن من كل العملاء', 'ask all the customers for permission'),
      B('تكتب صفحة postmortem كاملة', 'write a whole postmortem'),
      B('تنتظر حتى ينخفض عدد الزوار', 'wait until there are fewer visitors')
    ], B('التشغيل من جديد يمحو الدليل. ثلاثون ثانية للحفظ، وإلا عاد العطل غداً ولا تعرف عنه أكثر.', 'A new start wipes out the evidence. Thirty seconds to keep it, or the trouble is back tomorrow, and you know no more than today.')),
T(B('متى حدث هذا في الرياض؟ اكتب ما يطبعه الكود.\n\n```python\nfrom datetime import datetime, timedelta, timezone\nat = datetime(2027, 1, 12, 22, 30, tzinfo=timezone.utc)\nprint(f"{at.astimezone(timezone(timedelta(hours=3))):%d %H:%M}")\n```', 'When was this in Riyadh? Write what the code prints.\n\n```python\nfrom datetime import datetime, timedelta, timezone\nat = datetime(2027, 1, 12, 22, 30, tzinfo=timezone.utc)\nprint(f"{at.astimezone(timezone(timedelta(hours=3))):%d %H:%M}")\n```'), ['13 01:30'], B('اليوم تغيّر أيضاً. من يجمع ثلاث ساعات على النص يكتب 25:30.', 'The day has changed, too. Whoever adds three hours to the text writes 25:30.'), {}),
Q(B('في صفحة العطل مكتوب: «السبب: سامي نسي التجربة». ماذا تكتب بدلاً منها؟', 'The page about the trouble says: “reason: Sami forgot the test”. What do you write in its place?'), [
      B('لا شيء أوقف نسخة بلا تجربة', 'nothing stopped a version without a test'),
      B('سامي كان متعباً في ذلك اليوم', 'Sami was tired on that day'),
      B('أحد المبرمجين نسي التجربة', 'one of the programmers forgot the test'),
      B('السبب غير معروف حتى الآن', 'the reason is not known so far')
    ], B('الجملة الأولى يمكن إصلاحها: خطوة في GitHub Actions ترفض. والنسيان لا يُصلح بجملة.', 'The first sentence can be repaired: a step in GitHub Actions that says no. Forgetting is not repaired by a sentence.')),
Q(B('عشرون مهمة بعد العطل، وبعد شهرين تمت واحدة. ماذا تغيّر في المرة القادمة؟', 'There were twenty tasks after the trouble, and two months later one is done. What do you change next time?'), [
      B('خمس على الأكثر، لكل منها شخص ويوم', 'five at most, each with a person and a day'),
      B('اجتماع كل صباح حتى تنتهي المهام كلها', 'a meeting each morning until the last one is done'),
      B('أربعون مهمة أصغر من هذه', 'forty tasks that are smaller than these'),
      B('لا مهام، فالكلام يكفي', 'no tasks, as talking is enough')
    ], B('قائمة من عشرين تقول إن لا شيء فيها مهم. والخمس تُقرأ في أول كل شهر.', 'A list of twenty says that nothing on it matters. And five are read on the first of each month.')),
T(B('كم يوماً بقي للشهادة؟ اكتب ما يطبعه الكود.\n\n```python\nfrom datetime import date\nprint((date(2027, 3, 1) - date(2027, 2, 20)).days)\n```', 'How many days does the certificate have left? Write what the code prints.\n\n```python\nfrom datetime import date\nprint((date(2027, 3, 1) - date(2027, 2, 20)).days)\n```'), ['9'], B('فبراير 2027 فيه 28 يوماً. اترك التواريخ للبرنامج، وشغّله كل صباح.', 'February 2027 has 28 days. Leave dates to a program, and let it run each morning.'), {}),
Q(B('من تختار ليجرّب صفحة runbook؟', 'Whom do you choose to try out a runbook?'), [
      B('شخصاً لم يكتبها ولا يعرف الخادم', 'somebody who did not write it or know the server'),
      B('من كتبها، فهو يعرف كل خطوة فيها', 'whoever wrote it, as they know each step by heart'),
      B('أسرع مبرمج في الفريق كله', 'the quickest programmer of the whole team'),
      B('برنامجاً يفحص الإملاء فقط', 'a program that only checks the spelling')
    ], B('كل مكان يتوقف عنده ويسأل هو سطر ناقص. ومن كتبها لا يتوقف أبداً، لأنه يعرف الجواب.', 'Each place where they stop and ask is a missing line. The writer never stops, as the answer is already known.')),
Q(B('مشروعك على Python 3.11، واليوم يناير 2027. متى يجب أن تكون قد انتقلت؟', 'Your project runs on Python 3.11, and it is January 2027. By when do you have to have moved?'), [
      B('قبل أكتوبر 2027، فبعده لا إصلاح للأمان', 'before October 2027, as security repairs end then'),
      B('اليوم، فقد انتهت قبل سنتين', 'today, as it ended two years ago'),
      B('في 2031، مع نهاية 3.15', 'in 2031, together with 3.15'),
      B('لا موعد، ما دام البرنامج يعمل ولا يشتكي أحد', 'never, as long as it runs and nobody complains')
    ], B('كل نسخة تعيش خمس سنوات، وتنتهي في أكتوبر. والبرنامج يبقى يعمل بعدها، والثقوب تبقى مفتوحة.', 'Each version lives for five years and ends in October. The program still runs after that, and the holes stay open.')),
Q(B('في المشروع: عند المغرب في رمضان لا يشتري أحد نصف ساعة، والمتجر بخير. بماذا تقارن عدد الطلبات؟', 'In the project: at sunset in Ramadan nobody buys for half an hour, and the shop is well. With what do you compare the number of orders?'), [
      B('مع عدد الزوار في الدقائق نفسها', 'with the visitors in the same minutes'),
      B('مع الساعة نفسها في الأسبوع الماضي', 'with the same hour of last week'),
      B('مع أكثر ساعة في السنة كلها', 'with the busiest hour of the year'),
      B('مع صفر، فالصفر عطل دائماً', 'with zero, as zero is always a trouble')
    ], B('الأسبوع الماضي لم يكن رمضان. والزوار غابوا أيضاً عند المغرب. والزر المعطل يترك الزوار ويوقف الطلبات.', 'Last week was not Ramadan. At sunset the visitors are gone as well, while a broken button keeps the visitors and stops the orders.')),
Q(B('الأرقام غير مقروءة منذ خمس دقائق، وتنبيه القرص كان يرن قبلها. ماذا تقول عن القرص؟', 'The numbers cannot be read for five minutes, and the alert for the disk was ringing before. What do you say about the disk?'), [
      B('لا شيء: يبقى كما كان', 'nothing: it stays as it was'),
      B('انتهى، فلا رقم سيئاً الآن', 'it is over, as there is no bad number now'),
      B('عطل جديد في القرص نفسه', 'a new trouble with the same disk'),
      B('القرص ممتلئ بالتأكيد', 'the disk is full for certain')
    ], B('ما لا نراه ليس بخير، وليس سيئاً. ومن يرسل «انتهى» هنا يعيد عمر إلى النوم والقرص يمتلئ.', 'What we do not see is not well, and not bad. Whoever sends “over” here lets Omar go back to sleep while the disk fills up.')),
T(B('كم رسالة تُرسل؟ اكتب ما يطبعه الكود.\n\n```python\nstates = ["ok", "bad", "bad", "bad", "ok", "ok"]\nsent, before = 0, "ok"\nfor state in states:\n    if state != before:\n        sent += 1\n    before = state\nprint(sent)\n```', 'How many messages are sent? Write what the code prints.\n\n```python\nstates = ["ok", "bad", "bad", "bad", "ok", "ok"]\nsent, before = 0, "ok"\nfor state in states:\n    if state != before:\n        sent += 1\n    before = state\nprint(sent)\n```'), ['2'], B('واحدة حين يبدأ وواحدة حين ينتهي. والعطل المتقطع يحتاج أيضاً إلى صبر قبل «انتهى».', 'One when it begins, and one when it is over. And a trouble that comes and goes also needs patience before “over”.'), {}),
Q(B('هاتف رن 4,322 مرة في ثلاثة أسابيع بلا سبب. ما أسوأ نتيجة؟', 'A phone rang 4,322 times in three weeks for nothing. What is the worst result?'), [
      B('لا يصدّقه أحد حين يصدق', 'nobody believes it when it is right'),
      B('تمتلئ ذاكرة الهاتف بالرسائل', 'the memory of the phone is full of messages'),
      B('ترتفع فاتورة الرسائل قليلاً', 'the bill for the messages goes up a little'),
      B('يبطؤ المتجر بسبب الرسائل', 'the shop gets slower because of the messages')
    ], B('وهذا ما حدث لعمر. لذلك للإنذار الكاذب ثمن مثل العطل الذي لم يُكتشف، ويُقاس مثله.', 'And this is what happened to Omar. So a false alarm has a price just like a trouble that nobody found, and you measure it, too.')),
O(B('رتّب ما حدث في ليلة جيدة، من أول خطأ إلى آخر عمل.', 'Put in order what happens in a good night, from the first error to the last piece of work.'), [
      B('يفشل أول طلب، ولا يعرف أحد', 'the first order fails, and nobody knows'),
      B('يرن الجرس، وفيه من أصابه العطل', 'the bell rings, and says who is hit'),
      B('يقول عمر: عندي، ويفتح صفحة runbook', 'Omar says “I have it” and opens the runbook'),
      B('يتوقف الأذى، ويصل «انتهى»', 'the harm stops, and “over” arrives'),
      B('تصير القصة تجربة لا تسمح بعودته', 'the story becomes a test that does not let it come back')
    ], B('الأيام الخمسة في خمسة أسطر. وكل سطر بلا الذي قبله لا ينفع.', 'The five days in five lines. And each of them is of no use without the one before.')),
O(B('لديك متجر بلا أي مراقبة. رتّب ما تبنيه في أول أسبوع.', 'You have a shop that nobody watches at all. Put in order what you build in the first week.'), [
      B('فحص من الخارج: هل يصل أحد؟', 'a check from outside: does anybody reach it?'),
      B('سطر واسع لكل طلب، بلا أسرار', 'one wide line for each order, without secrets'),
      B('وعد واحد تختاره هدى', 'one promise that Huda chooses'),
      B('جرس واحد يستند إلى هذا الوعد', 'one bell that is built on this promise'),
      B('صفحة للخطوة الأولى حين يرن', 'a page with the first step for when it rings')
    ], B('كل خطوة تنفع وحدها لو توقفت بعدها. والجرس قبل الوعد يرن لأشياء لا يهتم بها أحد.', 'Each step is useful even if you stop after it. A bell that comes before the promise rings for things that nobody cares about.'))
  ]
};
