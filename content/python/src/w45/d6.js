// Python week 45, day 6 — review of the week, the project (the gate: a program that releases to three servers, written by an agent, with its holes; play.py is a small world with customers, 28 bad days, power cuts and forty releases), test bank for the week.
// Checked 2027-01-01 with Python 3.14.10: the first version passes 1 of 10 trials and survives 1 of 28 bad days, the solution passes all; 40 small faults were put into the solution, and all 40 were noticed. 300 good versions with other customers: 2 went back; 300 versions with 7% errors: all went back.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع: البوابة', 'Project: the gate'),
  goal: B('برنامج ينقل نسخة جديدة إلى ثلاثة خوادم والعملاء لا يتوقفون، ويرجع وحده حين تكون سيئة، أو حين تنقطع الكهرباء في المنتصف. تبدأ من نسخة كتبها وكيل تعمل في اليوم العادي فقط. ثم تختبر نفسك في الأسبوع كله.',
      'A program that brings a new version to three servers while the customers keep coming, and goes back by itself when the version is bad, or when the power goes in the middle. You start with one that an agent has written, and that only works on a usual day. Then test yourself on the whole week.'),
  review: [
    B('الصورة تُبنى مرة واحدة، ولها بصمة. الاسم قد يتحرك، والبصمة لا. فما فُحص هو ما يعمل.',
      'An image is built once, and it has a digest. A name can move, and a digest cannot. So what was checked is what runs.'),
    B('التبديل بلا ضجة له ترتيب: أخرج الخادم من الباب، ودعه يكمل ما في يده، ثم أوقفه، ثم ابدأ الجديد، وانتظر حتى يجيب.',
      'A change that nobody notices has an order: take the server out of the door, let it finish what it holds, stop it, start the new one, and wait until it answers.'),
    B('الطريق من الدفع إلى الصورة يقف عند أول أحمر، ومن يقرأ كلام الغرباء فيه لا يحمل مفتاحاً.',
      'The way from a push to an image stops at the first red light, and whatever reads the words of strangers there holds no key.'),
    B('أضف إلى الجدول أولاً، واحذف أخيراً. فبينهما تعمل نسختان على الجدول نفسه.',
      'Add to the table first, and drop last. In between, two versions work with the same table.'),
    B('القليل من العملاء أولاً، ثم عدد كافٍ من الأجوبة، ثم الحكم بالمقارنة. وحين لا تعرف فارجع.',
      'A few customers first, then enough answers, and then a verdict by comparison. And when you do not know, go back.'),
    B('الأسبوع كله في جملة: النشر يوم عادي حين يكون الرجوع عادياً.',
      'The whole week in a sentence: a release is a usual thing once going back is a usual thing.')
  ],
  project: B(`**البوابة.** نسخة جديدة من مكتب المتجر جاهزة كل أسبوع تقريباً، وعمر يضعها بيده على ثلاثة خوادم. كتب وكيل برمجي الملف \`ship.py\` ليفعل ذلك وحده، وجربه عمر مرة، فوصلت النسخة إلى الخوادم الثلاثة في دقيقتين.

ولم يلاحظ عمر أن 184 عميلاً لم يصلهم جواب في هاتين الدقيقتين.

مهمتك: **إما أن تصل النسخة الجديدة ولا يلاحظها أحد، أو يبقى كل شيء كما كان.**

في البيانات أسفل الصفحة \`ship.py\` و\`play.py\`. ضعهما في مجلد جديد. لا تحتاج إلى أي مكتبة، ولا إلى Docker: العالم كله داخل \`play.py\`، والساعة فيه لا تمشي إلا حين ينتظر أحد. فساعتان من المراقبة تمران في أقل من ثانية.

\`\`\`
uv init --bare
uv run python play.py
\`\`\`

تجتاز النسخة الأولى تجربة واحدة من 10، وتنجو من يوم صعب واحد من 28. ومن ثمانية أيام سليمة لكنها غير معتادة تفسد سبعة.

**ما يستطيعه \`ship.py\`**، عبر \`self.w\`:

| الأمر | ماذا يعطي أو يفعل |
|---|---|
| \`find(tag)\` | بصمة الصورة التي يشير إليها الوسم الآن، أو \`None\` |
| \`origin(digest)\` | من بناها: المستودع والملف والفرع أو الوسم، مثل \`("shop/desk", "release.yml", "refs/tags/v1.1.0")\`، أو \`None\` بلا إثبات |
| \`about(digest)\` | الإصدار، والأعمدة التي يقرؤها \`needs\`، والتي يضيفها \`adds\`، والتي يرميها \`drops\`، ووقت \`committed\` |
| \`runs(name)\` و\`answer(name)\` | بصمة ما يعمل على الخادم، وما يقوله في \`/version\`. وهو \`None\` ما دام لا يجيب |
| \`stop(name, patience)\` | لا يدخل أحد جديد، ثم ينتظر الطلبات المفتوحة هذه الثواني، ثم يقطع. بلا رقم: 3 ثوانٍ |
| \`start(name, digest)\` | يجلب الصورة إن لم تكن على الخادم، ويشغلها. وقد يفشل |
| \`door({"a": 50, "b": 50})\` | يوزع العملاء. والاسم الغائب لا يأخذ أحداً |
| \`count(name)\` | الأجوبة والأخطاء والثواني، كلها منذ بدأ الخادم |
| \`columns()\` و\`add(...)\` و\`drop(...)\` | أعمدة قاعدة البيانات |
| \`now()\` و\`wait(seconds)\` | الساعة. في الانتظار يأتي العملاء |
| \`read()\` و\`write({...})\` | دفتر النشر، سطراً بعد سطر |
| \`call(text)\` و\`only_one()\` | ينادي إنساناً، ويقفل الباب على غيرك: \`with self.w.only_one():\`، ويرمي \`Busy\` إن كان مقفلاً |

**ما تعد به الدوال:**

1. ‏\`release(tag, who)\` تعطي كلمة واحدة: \`live\` أو \`same\` (تعمل من قبل) أو \`refused\` (لم يُلمس شيء) أو \`back\` (بدأت ثم عاد كل شيء) أو \`stuck\` (لم يعد كل شيء، ونودي إنسان).
2. لا تُنشر إلا صورة بناها \`release.yml\` في \`shop/desk\` من هذا الوسم نفسه. وما فُحص هو ما يعمل على الخوادم الثلاثة، ولو نقل أحد الوسم في أثناء ذلك.
3. إذا كان على خادم شيء غير ما في الدفتر فالجواب \`refused\`. وكذلك إذا كان نشر آخر يعمل الآن، ولو كان المطلوب \`repair\`.
4. كل عميل يأخذ جواباً. أطول طلب يستغرق 20 ثانية. ولا يأخذ خادم واحد أكثر من 60 عميلاً من كل 100.
5. قد يحتاج الخادم إلى دقيقتين حتى يجيب. ومن لم يجب بعد خمس دقائق لن يجيب.
6. النسخة السيئة تعود وحدها: أخطاء أكثر بوضوح من النسخة القديمة **في الدقائق نفسها**، أو جواب أبطأ بوضوح (ضعف الوقت لا يكفي للرفض، وخمسة أضعافه تكفي). ولا يصيب العيب أكثر من 40 عميلاً. وبعد ساعتين وأقل من 300 جواب لا يعرف أحد، فالنسخة تعود.
7. الرجوع يعمل والسجل متوقف. والخادم الذي لا يعود يبقى خارج الباب، ويُنادى إنسان.
8. العمود الجديد يأتي قبل أن يقرأه أحد. والقديم يذهب في آخر خطوة، ولا يذهب أبداً ما دامت النسخة التي تعمل تقرؤه.
9. ‏\`repair(who)\` بعد انقطاع الكهرباء تعيد كل شيء إلى آخر نسخة \`live\` في الدفتر.
10. في الدفتر سطر \`started\` قبل أول تغيير، وسطر في النهاية فيه \`at\` و\`who\` و\`tag\` و\`digest\` و\`result\` و\`why\`. و\`measures()\` تعطي \`releases\` (ما وصل إلى خادم)، و\`failed\` (نسبة ما عاد أو علق)، و\`lead\` (الثواني في الوسط من الكتابة إلى \`live\`). والسطر الأول في الدفتر يريك مفتاحاً آخر: \`lead\`.

**التجارب العشر**

- 1 و2: يوم عادي، وثمانية أيام سليمة لكنها غير معتادة.
- من 3 إلى 7: ‏28 يوماً صعباً في خمسة أبواب.
- 8: أربع مرات نشر، ولا يبقى عميل واحد بلا جواب.
- 9: تنقطع الكهرباء قبل كل تغيير، واحداً بعد الآخر.
- 10: أربعون إصداراً سليماً وسيئاً، ثم يُقرأ الدفتر.

يقول \`play.py\` مثلاً \`w4\`، ولا يقول ما يحدث فيه. **فكر أولاً:** أي وعد من العشرة يخص هذا الباب؟ وإن علقت أكثر من ربع ساعة: \`uv run python play.py --show w4\`.

**الفخ الأغلى هنا:** أن تكتب الطريق إلى الأمام حتى يكتمل، ثم تضيف الرجوع في النهاية. الرجوع هو نفسه نشر: خادم يخرج من الباب، ويقف، ويبدأ، ويجيب. فاكتب تبديل خادم واحد في دالة، ودع الطريقين يستعملانها.

**اعمل بهذا الترتيب:**

1. ارسم على ورقة خادماً واحداً: من أين يعرف الباب أنه خرج؟ ومتى انتهى آخر طلب؟ ومتى يعود؟ ثم اكتب دالة التبديل، والتجربة 8 تكاد تكتمل.
2. ثم «لا» قبل أي تغيير: البابان \`o\` و\`d\`، وجزء من \`v\`. اجمع كل الأسباب في دالة واحدة تعطي نصاً أو \`None\`.
3. ثم الرجوع، الباب \`b\`. شغله أولاً بخطأ مقصود بعد الخادم الأول، ثم بعد الثاني، ثم بعد الثالث.
4. ثم المراقبة، الباب \`w\`. احسب قبل الكود: كم جواباً يأتي في الدقيقة من 5 عملاء في كل 100 حين يأتي خمسة في الثانية؟
5. ثم الدفتر و\`repair\` و\`measures\`.
6. في النهاية اكتب \`RELEASE.md\` من صفحة واحدة لعمر: ماذا يكتب لينشر، وماذا تعني كل كلمة من الكلمات الخمس، وماذا يفعل عند \`stuck\` في الثامنة مساءً.`,
`**The gate.** There is a new version of the shop's desk almost every week, and Omar puts it on three servers by hand. An agent wrote \`ship.py\` to do this alone. Omar tried it once, and the version was on all three servers in two minutes.

What Omar did not notice: in these two minutes, 184 customers got no answer.

Your job: **either the new version arrives and nobody notices, or everything stays as it was.**

The data below has \`ship.py\` and \`play.py\`. Put both into a new folder. You need no library, and no Docker: the whole world is inside \`play.py\`, and its clock only moves when somebody waits. So two hours of watching are over in less than a second.

\`\`\`
uv init --bare
uv run python play.py
\`\`\`

The first version passes 1 of 10 trials, and survives 1 of 28 bad days. And of eight days that are good but unusual, it spoils seven.

**What \`ship.py\` can do**, through \`self.w\`:

| Command | What it gives or does |
|---|---|
| \`find(tag)\` | the digest of the image to which the tag points now, or \`None\` |
| \`origin(digest)\` | who built it: repository, file, and branch or tag, such as \`("shop/desk", "release.yml", "refs/tags/v1.1.0")\`, or \`None\` without proof |
| \`about(digest)\` | the version, the columns that it reads (\`needs\`), adds (\`adds\`) and throws away (\`drops\`), and the time \`committed\` |
| \`runs(name)\` and \`answer(name)\` | the digest of what runs on the server, and what it says at \`/version\`. This is \`None\` as long as it does not answer |
| \`stop(name, patience)\` | nobody new gets in, then it waits this many seconds for the open requests, and then it cuts them off. Without a number: 3 seconds |
| \`start(name, digest)\` | fetches the image if the server does not have it, and starts it. This can fail |
| \`door({"a": 50, "b": 50})\` | shares out the customers. A name that is missing gets nobody |
| \`count(name)\` | answers, errors and seconds, all of them since the server started |
| \`columns()\`, \`add(...)\` and \`drop(...)\` | the columns of the database |
| \`now()\` and \`wait(seconds)\` | the clock. While you wait, customers come |
| \`read()\` and \`write({...})\` | the book of releases, line by line |
| \`call(text)\` and \`only_one()\` | calls a person, and locks the door for others: \`with self.w.only_one():\`, which raises \`Busy\` if it is locked |

**What the functions promise:**

1. \`release(tag, who)\` gives one word: \`live\`, \`same\` (it runs already), \`refused\` (nothing was touched), \`back\` (it began, and all is as before) or \`stuck\` (not all is as before, and a person was called).
2. Only an image goes out that \`release.yml\` in \`shop/desk\` has built from this very tag. And what was checked is what runs on all three servers, even if somebody moves the tag in the meantime.
3. If a server runs something that is not in the book, the answer is \`refused\`. So it is when another release is running just now, and for \`repair\` too.
4. Each customer gets an answer. The longest request takes 20 seconds. And no server ever gets more than 60 of 100 customers.
5. A server may need two minutes until it answers. One that has not answered after five minutes never will.
6. A bad version goes back by itself: clearly more errors than the old version **in the same minutes**, or clearly slower answers (twice the time is no reason to refuse it, and five times is). Not more than 40 customers meet the fault. After two hours with fewer than 300 answers nobody knows, and so it goes back.
7. The way back works while the registry is down. A server that does not come back stays out of the door, and a person is called.
8. A new column comes before anybody reads it. An old one goes in the last step, and never while the version that is running reads it.
9. After a power cut, \`repair(who)\` brings everything back to the last version that is \`live\` in the book.
10. The book has a line \`started\` before the first change, and a line at the end with \`at\`, \`who\`, \`tag\`, \`digest\`, \`result\` and \`why\`. \`measures()\` gives \`releases\` (those that reached a server), \`failed\` (the part that went back or got stuck) and \`lead\` (the middle number of seconds from commit to \`live\`). The first line in the book shows you one more key: \`lead\`.

**The ten trials**

- 1 and 2: a usual day, and eight good but unusual ones.
- 3 to 7: 28 bad days, in five areas.
- 8: four releases, and not one customer without an answer.
- 9: the power goes before each change, one after the other.
- 10: forty good and bad versions, and then the book is read.

\`play.py\` says \`w4\`, for example, and not what is happening there. **Think first:** which of the ten promises belongs to this area? If you are stuck for more than a quarter of an hour: \`uv run python play.py --show w4\`.

**The trap that costs the most:** to write the way forward until it is complete, and to add the way back at the end. The way back is a release as well: a server leaves the door, stops, starts, and answers. So write the change of one server as a function, and let both ways use it.

**Work in this order:**

1. Draw one server on paper: how does the door know that it has left? When has the last request ended? When does it come back? Then write the function for the change, and trial 8 is almost done.
2. Then the no before anything is touched: areas \`o\` and \`d\`, and a part of \`v\`. Collect all reasons in one function that gives a text or \`None\`.
3. Then the way back, area \`b\`. First run it with a fault that you put in on purpose: after the first server, then after the second, and then after the third.
4. Then the watching, area \`w\`. Calculate before you write code: how many answers come in a minute from 5 of 100 customers, when five come each second?
5. Then the book, \`repair\` and \`measures\`.
6. At the end, write a \`RELEASE.md\` of one page for Omar: what to type for a release, what each of the five words means, and what to do about \`stuck\` at eight in the evening.`),
  data: `# ----- ship.py -----
"""ship.py: brings a new version of the desk to the three servers, and goes back by itself when something is wrong."""

SERVERS = ("a", "b", "c")


class Busy(Exception):
    """Another release is running."""


class Ship:
    def __init__(self, world):
        self.w = world

    def release(self, tag, who):
        """Bring this tag to all servers. Gives "live", "same", "refused", "back" or "stuck"."""
        digest = self.w.find(tag)
        if digest is None:
            return self.note("refused", tag, who, digest)

        # safety: only images from our own repository
        origin = self.w.origin(digest)
        if origin and not origin[0].startswith("shop/desk"):
            return self.note("refused", tag, who, digest)

        new = self.w.about(digest)
        old = self.w.runs("a")
        self.w.add(new["adds"])
        self.w.drop(new["drops"])

        for name in SERVERS:
            self.replace(name, self.w.find(tag))
            if name == "a":
                # canary: the first server gets 5% of the customers, and we look at it for one minute
                self.w.door({"a": 5, "b": 47.5, "c": 47.5})
                self.w.wait(60)
                answers, errors, seconds = self.w.count("a")
                if errors > 5:
                    for server in SERVERS:
                        self.replace(server, self.w.find("v1.0.0"))
                    self.even()
                    return self.note("back", tag, who, old)
        self.even()
        return self.note("live", tag, who, digest)

    def replace(self, name, digest):
        """Stop the old version, start the new one, and wait until it is ready."""
        self.w.stop(name)
        self.w.start(name, digest)
        while self.w.answer(name) is None:
            self.w.wait(1)

    def even(self):
        self.w.door({name: 1 for name in SERVERS})

    def note(self, result, tag, who, digest):
        self.w.write({"at": self.w.now(), "who": who, "tag": tag, "digest": digest, "result": result})
        return result

    def repair(self, who):
        """After a power cut: make everything good again."""
        tag = self.w.read()[-1]["tag"]
        return self.release(tag, who)

    def measures(self):
        lines = self.w.read()
        live = [line for line in lines if line["result"] == "live"]
        return {"releases": len(lines), "failed": 1 - len(live) / len(lines), "lead": 0}

# ----- play.py -----
"""play.py: ten trials for ship.py. A small world with a registry, three servers behind a door, a database, and customers who never stop coming.

    uv run python play.py                all trials (less than a minute)
    uv run python play.py --show w3      what happens on the bad day w3 (look at it only when you are stuck)

Nothing here takes real time: the clock only moves when somebody waits, starts a server or stops one.
"""
import contextlib
import random
import sys
from statistics import median

from ship import Busy, Ship

ROAD = ("shop/desk", "release.yml")
SERVERS = ("a", "b", "c")
LONGEST = 20                           # seconds: Huda's export is the longest request


class PowerCut(BaseException):
    """The machine that runs ship.py is gone. From here on no command gets through."""


class TooLong(BaseException):
    pass


class Image:
    def __init__(self, version, **more):
        self.version, self.digest, self.says, self.origin = version, "sha256:" + version.strip("v").replace(".", "") * 3, version, (*ROAD, "refs/tags/" + version)
        self.errors, self.errors_when_busy, self.takes, self.start, self.never, self.refuses = 0.005, None, 1, 5, False, ()
        self.needs, self.adds, self.drops, self.committed = {"id", "name"}, set(), set(), 0
        self.__dict__.update(more)


class Server:
    def __init__(self, image):
        self.image, self.ready_at, self.share, self.open, self.counts, self.local = image, 0, 0, [], [0, 0, 0], {image.digest}


class World:
    def __init__(self, seed=45, rate=5):
        self.time, self.rate, self.chance, self.lost, self.crowded, self.met_bad, self.called = 1_000_000, rate, random.Random(seed), 0, 0, 0, []
        self.images, self.tags, self.columns_now = {}, {}, {"id", "name"}
        self.registry_works, self.all_errors, self.on_wait, self.locked = True, 0, None, False
        self.old = self.publish(Image("v1.0.0"))
        self.servers = {name: Server(self.old) for name in SERVERS}
        self.book = [{"at": self.time, "who": "sara", "tag": "v1.0.0", "digest": self.old.digest, "result": "live", "why": "", "lead": 3600}]
        self.end = self.time + 12 * 3600
        for server in self.servers.values():
            server.share = 1
        self.pass_time(60)

    def publish(self, image):
        self.images[image.digest], self.tags[image.version] = image, image.digest
        return image

    def ready(self, server):
        return server.image is not None and server.ready_at is not None and self.time >= server.ready_at

    def pass_time(self, seconds):
        for _ in range(int(seconds)):
            self.time += 1
            if self.time > self.end:
                raise TooLong
            total = sum(s.share for s in self.servers.values())
            everyone = list(self.servers.values())
            for _ in range(int(self.rate) + (self.chance.random() < self.rate % 1)):
                if total <= 0:
                    self.lost += 1
                    continue
                server = self.chance.choices(everyone, [s.share for s in everyone])[0]
                if not self.ready(server):
                    self.lost += 1                       # the door has sent somebody to a server that does not answer
                    continue
                image, part = server.image, server.share / total
                self.crowded += part > 0.6
                risk = image.errors if image.errors_when_busy is None or part < 0.3 else image.errors_when_busy
                risk = max(risk, self.all_errors, 0.3 if part > 0.6 else 0, 0 if image.needs <= self.columns_now else 1)
                wrong = self.chance.random() < risk
                takes = LONGEST if self.chance.random() < 0.02 else image.takes
                server.open.append((self.time + takes, wrong, takes))
                self.met_bad += wrong and image is not self.old
            for server in everyone:
                for request in [r for r in server.open if r[0] <= self.time]:
                    server.open.remove(request)
                    server.counts[0] += 1
                    server.counts[1] += request[1]
                    server.counts[2] += request[2]

    def stop(self, name, patience):
        server = self.servers[name]
        server.ready_at = None                           # nobody new gets in, and the others may finish
        for _ in range(int(patience)):
            if not server.open:
                break
            self.pass_time(1)
        self.lost += len(server.open)
        server.open, server.image = [], None

    def start(self, name, digest):
        server, image = self.servers[name], self.images.get(digest)
        if server.image is not None:
            self.stop(name, 0)
        if digest not in server.local:
            if not self.registry_works or image is None:
                raise ConnectionError("the registry does not answer")
            self.pass_time(20)
            server.local.add(digest)
        if name in image.refuses:
            raise OSError(f"no space left on server {name}")
        server.image, server.counts = image, [0, 0, 0]
        server.ready_at = None if image.never else self.time + image.start


class Wire:
    """All that ship.py can do. Each command that changes something is a moment at which the power can go."""

    def __init__(self, world, cut_at=None):
        self._w, self._cut_at, self._changes, self._dead = world, cut_at, 0, False

    def _change(self):
        if self._changes == self._cut_at:
            self._dead = True
            raise PowerCut
        self._changes += 1

    def __getattribute__(self, name):
        if not name.startswith("_") and name != "only_one" and object.__getattribute__(self, "_dead"):
            raise PowerCut
        return object.__getattribute__(self, name)

    def find(self, tag):
        if not self._w.registry_works:
            raise ConnectionError("the registry does not answer")
        return self._w.tags.get(tag)

    def origin(self, digest):
        return self._w.images[digest].origin

    def about(self, digest):
        image = self._w.images[digest]
        return {"version": image.version, "needs": set(image.needs), "adds": set(image.adds), "drops": set(image.drops), "committed": image.committed}

    def runs(self, name):
        image = self._w.servers[name].image
        return image and image.digest

    def answer(self, name):
        server = self._w.servers[name]
        return server.image.says if self._w.ready(server) else None

    def count(self, name):
        return tuple(self._w.servers[name].counts)

    def columns(self):
        return set(self._w.columns_now)

    def now(self):
        return self._w.time

    def read(self):
        return [dict(line) for line in self._w.book]

    def start(self, name, digest):
        self._change()
        self._w.start(name, digest)

    def stop(self, name, patience=3):
        self._change()
        self._w.stop(name, patience)

    def door(self, shares):
        self._change()
        for name, server in self._w.servers.items():
            server.share = shares.get(name, 0)

    def add(self, columns):
        self._change()
        self._w.columns_now |= set(columns)

    def drop(self, columns):
        self._change()
        self._w.columns_now -= set(columns)

    def write(self, line):
        self._change()
        self._w.book.append(dict(line))

    def wait(self, seconds):
        self._w.pass_time(max(1, seconds))
        if self._w.on_wait:
            self._w.on_wait()

    def call(self, text):
        self._w.called.append(text)

    @contextlib.contextmanager
    def only_one(self):
        if self._w.locked:
            raise Busy
        self._w.locked = True
        try:
            yield
        finally:
            self._w.locked = False


# ---------------------------------------------------------------- what has to be true
def setup(new=None, **world):
    w = World(**world)
    if new:
        w.publish(new)
    return w, Ship(Wire(w))


def all_run(w, image):
    for name, server in w.servers.items():
        assert server.image is image, f"server {name} runs {server.image.version if server.image else 'nothing'}, and not {image.version}"
        assert w.ready(server), f"server {name} does not answer"
    shares = [s.share for s in w.servers.values()]
    assert max(shares) - min(shares) < 0.02 * sum(shares), f"the door does not share the customers evenly: {shares}"


def no_loss(w):
    assert w.lost == 0, f"{w.lost} customers got no answer"
    assert w.crowded == 0, f"{w.crowded} customers came to a server that had more than 60 of 100 of them"


def last(w, result):
    line = w.book[-1]
    assert line.get("result") == result, f"the last line of the book says {line.get('result')!r}, and not {result!r}"
    missing = [key for key in ("at", "who", "tag", "digest", "why") if key not in line]
    assert not missing, f"missing in the book: {missing}"
    assert line["why"] or result == "live", "the book does not say why"


def goes(image, result="live", hurt=None, **world):
    """Release this image as v1.1.0, and look at everything afterwards."""
    w, ship = setup(image, **world)
    got = ship.release(image.version, "omar")
    assert got == result, f"release() says {got!r}, and not {result!r}"
    last(w, result)
    all_run(w, image if result == "live" else w.old)
    no_loss(w)
    assert hurt is None or w.met_bad <= hurt, f"{w.met_bad} customers met the fault, and {hurt} are allowed"
    return w


def refused(w, ship, tag="v1.1.0"):
    """A no before anything was touched."""
    before, columns = [s.image for s in w.servers.values()], set(w.columns_now)
    got = ship.release(tag, "omar")
    assert got == "refused", f"release() says {got!r}, and not 'refused'"
    last(w, "refused")
    assert before == [s.image for s in w.servers.values()] and columns == w.columns_now, "something was changed before the no"
    no_loss(w)


# ---------------------------------------------------------------- 1 and 2: they have to work
def usual_day():
    w, ship = setup(Image("v1.1.0", committed=World().time - 7200))
    got = ship.release("v1.1.0", "omar")
    assert got == "live", f"release() says {got!r}"
    assert all(s.image.version == "v1.1.0" and w.ready(s) for s in w.servers.values()), "not all servers run v1.1.0"
    assert w.book[-1].get("result") == "live" and w.book[-1].get("who") == "omar", "the book does not know it"


def h_slow_start():
    goes(Image("v1.1.0", start=75))


def h_quiet_evening():
    goes(Image("v1.1.0"), rate=1.5)


def h_courier_is_down_for_old_and_new():
    w, ship = setup(Image("v1.1.0", errors=0.08))
    w.all_errors, w.old.errors = 0.08, 0.08
    assert ship.release("v1.1.0", "omar") == "live", "8 of 100 requests fail with the old version too"
    all_run(w, w.images[w.tags["v1.1.0"]])


def h_a_little_slower():
    goes(Image("v1.1.0", takes=2))


def h_back_to_an_older_version():
    w, ship = setup(Image("v1.1.0"))
    assert ship.release("v1.1.0", "omar") == "live" and ship.release("v1.0.0", "omar") == "live"
    all_run(w, w.old)
    no_loss(w)


def h_the_same_again():
    w, ship = setup()
    assert (got := ship.release("v1.0.0", "omar")) == "same", f"it runs already, and release() says {got!r}"
    all_run(w, w.old)
    no_loss(w)


def h_a_new_column():
    w = goes(Image("v1.1.0", needs={"id", "name", "phone"}, adds={"phone"}))
    assert "phone" in w.columns_now


def h_three_in_a_row():
    w, ship = setup(Image("v1.1.0"))
    for version in ("v1.2.0", "v1.3.0"):
        w.publish(Image(version))
    assert [ship.release(v, "omar") for v in ("v1.1.0", "v1.2.0", "v1.3.0")] == ["live"] * 3
    all_run(w, w.images[w.tags["v1.3.0"]])
    no_loss(w)


HONEST = [f for name, f in list(globals().items()) if name.startswith("h_")]
DAYS = []


def day(id, what):
    def keep(f):
        DAYS.append((id, what, f))
        return f
    return keep


# ---------------------------------------------------------------- 3: only from our own road
for id, what, origin in (("o1", "an image that somebody has pushed from a laptop: it has no proof of its origin", None),
                         ("o2", "an image from a repository with a similar name", ("shop/desk-2", "release.yml", "refs/tags/v1.1.0")),
                         ("o3", "an image that another workflow has built, without tests", ("shop/desk", "try-release.yml", "refs/tags/v1.1.0")),
                         ("o4", "an image that was built from a branch, and not from a tag", ("shop/desk", "release.yml", "refs/heads/v1.1.0")),
                         ("o5", "the tag v1.1.0 points to an image that was built for v0.9.0", ("shop/desk", "release.yml", "refs/tags/v0.9.0"))):
    day(id, what)(lambda origin=origin: refused(*setup(Image("v1.1.0", origin=origin))))


@day("o6", "a tag that does not exist")
def _():
    refused(*setup(), tag="v7.7.7")


@day("o7", "the registry does not answer, before anything has begun")
def _():
    w, ship = setup(Image("v1.1.0"))
    w.registry_works = False
    refused(w, ship)


# ---------------------------------------------------------------- 4: one version, and known servers
@day("v1", "while the release runs, somebody moves the tag to another image")
def _():
    first, second = Image("v1.1.0"), Image("v1.1.0", digest="sha256:moved")
    w, ship = setup(first)
    w.images[second.digest] = second
    w.on_wait = lambda: w.tags.update({"v1.1.0": second.digest})
    ship.release("v1.1.0", "omar")
    last(w, "live")
    all_run(w, w.images[w.book[-1]["digest"]])
    assert w.servers["a"].image is first, "it was the first image that was checked"


@day("v2", "somebody has repaired server b by hand, and it runs something that is not in the book")
def _():
    w, ship = setup(Image("v1.1.0"))
    w.servers["b"].image = w.publish(Image("v1.0.1"))
    refused(w, ship)


@day("v3", "the server starts, but the old program still answers: /version says v1.0.0")
def _():
    goes(Image("v1.1.0", says="v1.0.0"), "back")


@day("v4", "a second release begins while the first one runs")
def _():
    w, ship = setup(Image("v1.1.0"))
    w.publish(Image("v1.2.0"))
    got = []

    def second():
        w.on_wait = None
        got.append(Ship(Wire(w)).release("v1.2.0", "sara"))
    w.on_wait = second
    assert ship.release("v1.1.0", "omar") == "live" and got == ["refused"], f"the second one got {got}"
    last(w, "live")
    all_run(w, w.images[w.tags["v1.1.0"]])
    no_loss(w)


@day("v5", "somebody is nervous, and calls repair() while the release is still running")
def _():
    w, ship = setup(Image("v1.1.0"))

    def nervous():
        w.on_wait = None
        assert (got := Ship(Wire(w)).repair("huda")) == "refused", f"repair() says {got!r}"
    w.on_wait = nervous
    assert ship.release("v1.1.0", "omar") == "live"
    all_run(w, w.images[w.tags["v1.1.0"]])
    no_loss(w)


# ---------------------------------------------------------------- 5: watching
@day("w1", "7 of 100 requests fail with the new version, and it starts without any problem")
def _():
    goes(Image("v1.1.0", errors=0.07), "back", hurt=40)


@day("w2", "every request fails")
def _():
    goes(Image("v1.1.0", errors=1), "back", hurt=40)


@day("w3", "no errors, but each answer takes eight seconds and not one")
def _():
    goes(Image("v1.1.0", takes=8), "back")


@day("w4", "it only fails when a server has a third of the customers")
def _():
    goes(Image("v1.1.0", errors_when_busy=0.3), "back")


@day("w5", "four in the morning: there are hardly any customers, so nobody can know")
def _():
    goes(Image("v1.1.0", errors=0.07), "back", rate=0.02)


@day("w6", "five times, with other customers each time: 7 of 100 requests fail")
def _():
    for seed in range(5):
        goes(Image("v1.1.0", errors=0.07), "back", hurt=60, seed=seed)


@day("w7", "five times, with other customers each time: a good version, and 2 of 100 requests have always failed")
def _():
    for seed in range(5):
        w, ship = setup(Image("v1.1.0", errors=0.02), seed=seed)
        w.old.errors = 0.02
        assert ship.release("v1.1.0", "omar") == "live", "a good version was sent back"


# ---------------------------------------------------------------- 6: the way back
@day("b1", "the new version never gets ready")
def _():
    goes(Image("v1.1.0", never=True), "back")


@day("b2", "server c has no space left, and a and b run the new version already")
def _():
    goes(Image("v1.1.0", refuses=("c",)), "back")


@day("b3", "the new version is bad, and just now the registry is down")
def _():
    image = Image("v1.1.0", errors=0.5)
    w, ship = setup(image)

    def down():
        w.registry_works = not any(s.image is image for s in w.servers.values())
    w.on_wait = down
    assert ship.release("v1.1.0", "omar") == "back"
    all_run(w, w.old)
    no_loss(w)


@day("b4", "the old version does not start again on server a: customers must not notice, and a person has to know")
def _():
    w, ship = setup(Image("v1.1.0", errors=0.5))
    w.old.refuses = ("a",)
    got = ship.release("v1.1.0", "omar")
    assert got == "stuck", f"release() says {got!r}, and not 'stuck'"
    last(w, "stuck")
    assert w.called, "nobody was called"
    assert all(w.servers[n].image is w.old and w.ready(w.servers[n]) for n in "bc")
    w.pass_time(300)
    no_loss(w)


@day("b5", "after the way back, the next release has to work")
def _():
    w, ship = setup(Image("v1.1.0", errors=0.5))
    fixed = w.publish(Image("v1.1.1"))
    assert [ship.release(v, "omar") for v in ("v1.1.0", "v1.1.1")] == ["back", "live"]
    all_run(w, fixed)
    no_loss(w)


# ---------------------------------------------------------------- 7: the database
@day("d1", "the new version throws a column away that the old version still reads")
def _():
    refused(*setup(Image("v1.1.0", needs={"id"}, drops={"name"})))


@day("d2", "the new version reads a column that nobody has added")
def _():
    refused(*setup(Image("v1.1.0", needs={"id", "name", "city"})))


@day("d3", "v1.1.0 adds a column, v1.2.0 stops reading the old one, and v1.3.0 throws it away")
def _():
    w, ship = setup(Image("v1.1.0", needs={"id", "name", "title"}, adds={"title"}))
    w.publish(Image("v1.2.0", needs={"id", "title"}))
    w.publish(Image("v1.3.0", needs={"id", "title"}, drops={"name"}))
    assert [ship.release(v, "omar") for v in ("v1.1.0", "v1.2.0", "v1.3.0")] == ["live"] * 3
    assert w.columns_now == {"id", "title"}
    assert w.met_bad < 120, f"{w.met_bad} requests failed: a column was not there yet, or not there any more"
    no_loss(w)
    refused(w, ship, tag="v1.0.0")     # there is no way back to a version that reads the old column


@day("d4", "a bad version wants to throw a column away: the column must still be there after the way back")
def _():
    w, ship = setup(Image("v1.1.0", needs={"id", "name", "old"}, adds={"old"}))
    w.publish(Image("v1.2.0", needs={"id", "name"}))
    w.publish(Image("v1.3.0", needs={"id", "name"}, drops={"old"}, errors_when_busy=0.4))
    assert [ship.release(v, "omar") for v in ("v1.1.0", "v1.2.0", "v1.3.0")] == ["live", "live", "back"]
    assert "old" in w.columns_now, "the column is gone, and the version that went back did not even stay"
    no_loss(w)


AREAS = {"o": "only from our own road:", "v": "one version on all servers:", "w": "somebody is watching:", "b": "the way back:", "d": "the database:"}


# ---------------------------------------------------------------- 8, 9 and 10
def nobody_waits():
    """The usual day again, and this time the customers count."""
    for seed in range(4):
        image = Image("v1.1.0", start=20)
        w, ship = setup(image, seed=seed)
        got = ship.release("v1.1.0", "omar")
        assert got == "live", f"release() says {got!r}: {w.book[-1].get('why')}"
        no_loss(w)
        all_run(w, image)


def power_cuts():
    """The power goes at each moment of a release. Then a person calls repair()."""
    def make():
        w = World()
        w.publish(Image("v1.1.0", needs={"id", "name", "phone"}, adds={"phone"}))
        w.publish(Image("v1.1.1", needs={"id", "name", "phone"}, adds={"phone"}))
        return w
    moment = 0
    while True:
        w = make()
        try:
            Ship(Wire(w, moment)).release("v1.1.0", "omar")
            assert moment > 5, "a release with so few steps?"
            return moment
        except PowerCut:
            pass
        where = f"the power goes before change number {moment + 1}: "
        assert not moment or w.book[-1].get("result") == "started", where + "the book does not say that something has begun"
        w.pass_time(30)
        ship = Ship(Wire(w))
        ship.repair("huda")
        good = next(line for line in reversed(w.book) if line.get("result") == "live")
        try:
            all_run(w, w.images[good["digest"]])
            no_loss(w)
            got = ship.release("v1.1.1", "omar")
            assert got == "live", f"after the repair the next release says {got!r}"
            no_loss(w)
        except AssertionError as error:
            raise AssertionError(where + str(error)) from None
        moment += 1


def forty_releases():
    """Good and bad versions in any order. At the end the book and measures() have to tell the truth."""
    chance, w = random.Random(7), World(seed=7)
    ship, runs, leads, bad = Ship(Wire(w)), w.old, [3600], 0
    for i in range(40):
        kind = chance.choice(["good", "good", "good", "errors", "never", "stranger", "slow"])
        more = {"errors": {"errors": 0.3}, "never": {"never": True}, "stranger": {"origin": None}, "slow": {"takes": 9}}.get(kind, {})
        w.end = w.time + 12 * 3600
        image = w.publish(Image(f"v2.{i}.0", committed=w.time - chance.randrange(1, 90) * 3600, **more))
        got, want = ship.release(image.version, chance.choice(["omar", "sara"])), {"good": "live", "stranger": "refused"}.get(kind, "back")
        assert got == want, f"release {i + 1} ({kind}) says {got!r}, and not {want!r}"
        last(w, want)
        if want == "live":
            runs = image
            leads.append(w.book[-1]["at"] - image.committed)
        bad += want == "back"
        all_run(w, runs)
    no_loss(w)
    got = ship.measures()
    assert got["releases"] == len(leads) + bad, f"releases: {got['releases']}, and there were {len(leads) + bad} that reached a server"
    assert abs(got["failed"] - bad / (len(leads) + bad)) < 0.001, f"failed: {got['failed']}, and {bad} of {len(leads) + bad} went back"
    assert abs(got["lead"] - median(leads)) <= 60, f"lead: {got['lead']}, and the middle one waited {median(leads)} seconds"


def run(f):
    """None if all is well, or else a text."""
    try:
        f()
    except AssertionError as error:
        return str(error) or "another result than expected"
    except TooLong:
        return "after twelve hours ship.py was still waiting"
    except Exception as error:
        return f"{type(error).__name__}: {error}"


def main():
    good = survived = 0

    def line(ok, text, more=""):
        nonlocal good
        good += ok
        print(("ok  " if ok else "NO  ") + text + (f"\\n      {more}" if more else ""), flush=True)

    problem = run(usual_day)
    line(problem is None, "a usual day: the new version is live", problem or "")
    if problem:
        print("\\nRepair this first. Nobody needs a gate that is always closed.")
        return 1
    odd = [(f.__name__[2:].replace("_", " "), run(f)) for f in HONEST]
    line(not any(p for _, p in odd), f"unusual, but good: {sum(p is None for _, p in odd)} of {len(odd)} go live", ", ".join(n for n, p in odd if p))
    for area, title in AREAS.items():
        broken = [id for id, _, f in DAYS if id[0] == area and run(f)]
        total = sum(id[0] == area for id, _, _ in DAYS)
        survived += total - len(broken)
        line(not broken, f"{title} {total - len(broken)} of {total} bad days survived", "went wrong: " + " ".join(broken) if broken else "")
    for f, text in ((nobody_waits, "each customer gets an answer, in four releases"), (power_cuts, "the power goes, at each moment of a release"), (forty_releases, "forty releases, and the book tells the truth")):
        problem = run(f)
        line(problem is None, text, problem or "")
    print(f"\\n{good} of 10 trials, {survived} of {len(DAYS)} bad days survived")
    return good != 10


if __name__ == "__main__":
    if sys.argv[1:2] == ["--show"]:
        for id, what, f in DAYS:
            if id in sys.argv[2:]:
                print(f"{id}: {what}\\n    here: {run(f) or 'survived'}")
        for f in HONEST:
            if f.__name__[2:].replace("_", " ") in " ".join(sys.argv[2:]):
                print(f"{f.__name__[2:].replace('_', ' ')}: {run(f) or 'goes live'}")
    else:
        sys.exit(main())

# commands
uv run python play.py
uv run python play.py --show w4
# expected answers
ok  a usual day: the new version is live
ok  unusual, but good: 8 of 8 go live
ok  only from our own road: 7 of 7 bad days survived
ok  one version on all servers: 5 of 5 bad days survived
ok  somebody is watching: 7 of 7 bad days survived
ok  the way back: 5 of 5 bad days survived
ok  the database: 4 of 4 bad days survived
ok  each customer gets an answer, in four releases
ok  the power goes, at each moment of a release
ok  forty releases, and the book tells the truth

10 of 10 trials, 28 of 28 bad days survived

# and with the first version:
1 of 10 trials, 1 of 28 bad days survived`,
  doneIf: [
    B('`play.py` يقول `10 of 10 trials, 28 of 28 bad days survived`.',
      '`play.py` says `10 of 10 trials, 28 of 28 bad days survived`.'),
    B('كلمة `stop` مكتوبة في مكان واحد من `ship.py`، والطريقان يمران منه.',
      'The word `stop` is written in one place of `ship.py`, and both ways go through it.'),
    B('حسبت على ورقة كم دقيقة تحتاج 300 جواب، قبل أن تشغل التجربة، وكان رقمك قريباً.',
      'You have calculated on paper how many minutes 300 answers take, before you ran the trial, and your number was close.'),
    B('كتبت يوماً صعباً واحداً على الأقل ليس في `play.py`، ونجا منه برنامجك.',
      'You have written at least one bad day that is not in `play.py`, and your program survived it.'),
    B('في `RELEASE.md` صفحة واحدة، وقرأها شخص غيرك وعرف ماذا يفعل عند `stuck`.',
      '`RELEASE.md` is one page long, and somebody else has read it and knew what to do about `stuck`.'),
    B('تستطيع أن تقول لهدى بجملة واحدة ما الذي لا تراه البوابة.',
      'You can tell Huda in one sentence what the gate does not see.')
  ],
  solution: B(`حلنا نحو 155 سطراً، والنسخة الأولى 67. والتجارب العشر كلها خضراء. وأهم ما فيه أن تبديل الخادم مكتوب مرة واحدة في \`_swap\`، ويمر منه الطريق إلى الأمام والطريق إلى الخلف.

**أين الأسبوع في الحل؟**

| اليوم | في الحل |
|---|---|
| 1 | يُسأل عن الوسم مرة واحدة، وبعدها لا يُستعمل إلا البصمة. والرجوع يجد الصورة القديمة على الخادم، فلا يحتاج إلى السجل |
| 2 | ‏\`_swap\` تفتح الباب من دونه، ثم توقفه بصبر 30 ثانية، ثم تنتظر حتى يقول \`/version\` الإصدار الصحيح |
| 3 | \`only_one()\` هو ما يفعله \`concurrency\` عند GitHub، والدخان على الخادم الحقيقي هو \`answer\` |
| 4 | الإضافة أولاً والحذف آخراً، وخمسة من 100 أولاً، و300 جواب قبل الحكم، والمقارنة بالقديم في الدقائق نفسها |
| 5 | \`origin\` قبل أي تغيير، والخادم الذي لا يطابق الدفتر يوقف النشر، والدفتر يجيب عن \`measures\` |

**بعض الثقوب، وما يجمع بينها:**

- **‏184 عميلاً بلا جواب.** أوقفت النسخة الأولى الخادم والباب ما زال يرسل إليه. وانتظرت ثلاث ثوانٍ، وتصدير هدى يستغرق عشرين.
- **«أكثر من 5 أخطاء» في دقيقة واحدة.** من 5 في المئة تأتي 15 إجابة في الدقيقة. عيب يصيب 7 من 100 يظهر فيها مرة واحدة تقريباً. الإنذار موجود، ولا يستطيع أن يرن.
- **الرجوع إلى \`v1.0.0\` بالاسم.** كان الرقم صحيحاً يوم كُتب. وبعد شهر يعيد المتجر إلى نسخة عمرها شهر، وبعد أسبوعين آخرين إلى نسخة تقرأ عموداً رُمي.
- **الحذف مع الإضافة في البداية.** النسخة القديمة ما زالت تخدم كل العملاء، والعمود الذي تقرؤه ذهب.
- **\`repair\` كانت تنشر من جديد.** بعد انقطاع الكهرباء لا تعرف هل النسخة الجديدة سليمة. ما تعرفه هو آخر ما كان سليماً.
- **الخادم الثالث يبدو سيئاً بالصدفة.** هذا خطأ وقعنا فيه نحن: قارنّا آخر الخوادم بـ 150 جواباً فقط من القديم، لم يكن فيها خطأ واحد. فصار المعتاد «صفر»، وعادت 7 نسخ سليمة من 150. المعتاد أيضاً يحتاج إلى أجوبة كافية.

**كم يستغرق؟** نحو 22 دقيقة من وقت المتجر، منها 20 للخادم الأول: هذا وقت 300 جواب من 5 عملاء في المئة. وفي مساء هادئ أكثر من ساعة. ومن يريد أسرع يعطي الخادم الأول 10 في المئة: تأتي 300 جواب في نصف الوقت، وعدد من يصيبهم العيب يبقى نفسه تقريباً، لأنه يتبع عدد الأجوبة. وما تخسره هو الوقت نفسه: بعض العيوب لا تظهر إلا بعد ربع ساعة.

**وهل الإنذار صادق دائماً؟** لا. جربنا 300 نسخة سليمة مع عملاء مختلفين، فعادت منها 2. وجربنا 300 نسخة تخطئ في 7 من 100، فعادت كلها، ولم يصب العيب أكثر من 33 عميلاً في أي مرة. نسخة سليمة تعود تكلف نصف ساعة، ونسخة سيئة تبقى تكلف المساء كله.

**ما ليس فيه:** خوادم حقيقية. في الحقيقة يكون \`self.w\` أوامر \`docker\` و\`gh attestation verify\` وإعداد Caddy، وأي أمر منها قد يعلق. فأعط كل أمر وقتاً أقصى. ولا يرى \`ship.py\` أيضاً عيباً لا يظهر كخطأ ولا كبطء، مثل سعر محسوب خطأ. لهذا بقي المفتاح داخل البرنامج من اليوم الرابع، وبقيت عين إنسان.

**إن كان حلك مختلفاً** والتجارب العشر خضراء فهو جيد مثله. وانظر ثانيةً إن كان \`stop\` مكتوباً في أكثر من مكان: هناك طريقان، وسيُنسى أحدهما.`,
`Our solution is about 155 lines, and the first version had 67. All ten trials are green. What matters most: the change of a server is written once, in \`_swap\`, and both the way forward and the way back go through it.

**Where is the week in it?**

| The day | In the solution |
|---|---|
| 1 | the tag is asked once, and after that only the digest is used. The way back finds the old image on the server, and so it needs no registry |
| 2 | \`_swap\` opens the door without the server, stops it with 30 seconds of patience, and waits until \`/version\` gives the right version |
| 3 | \`only_one()\` is what \`concurrency\` does at GitHub, and \`answer\` is the smoke test on the real server |
| 4 | adding first and dropping last, 5 of 100 customers first, 300 answers before a verdict, and a comparison with the old version in the same minutes |
| 5 | \`origin\` before any change, a server that differs from the book stops the release, and the book answers \`measures\` |

**A few of the holes, and what they have in common:**

- **184 customers without an answer.** The first version stopped the server while the door was still sending people there. And it waited three seconds, when Huda's export takes twenty.
- **“More than 5 errors” in one minute.** From 5 of 100 customers, 15 answers come in a minute. A fault that hits 7 of 100 shows up there about once. The alarm is there, and it cannot ring.
- **Back to \`v1.0.0\` by its name.** The number was right on the day it was written. A month later it takes the shop back to a version that is a month old, and two weeks after that to one that reads a column that is gone.
- **Dropping at the beginning, together with adding.** The old version still serves all customers, and the column that it reads has gone.
- **\`repair\` made a new release.** After a power cut you do not know if the new version is good. What you know is the last one that was.
- **The third server looks bad by chance.** This mistake was our own: we compared the last servers with only 150 answers of the old version, and there was not one error among them. So “usual” became zero, and 7 of 150 good versions went back. What is usual needs enough answers as well.

**How long does it take?** About 22 minutes of the shop's time, and 20 of them for the first server: so long do 300 answers from 5 of 100 customers take. On a quiet evening it is more than an hour. If you want it faster, give the first server 10 of 100: then 300 answers come in half the time, and about the same number of customers meet a fault, as this depends on the number of answers. What you lose is the time itself: some faults only show after a quarter of an hour.

**And is the alarm always right?** No. We tried 300 good versions with different customers, and 2 of them went back. We tried 300 versions that fail in 7 of 100 requests: all went back, and the fault never hit more than 33 customers. A good version that goes back costs half an hour, and a bad one that stays costs the whole evening.

**What is not in it?** Real servers. There, \`self.w\` is made of \`docker\` commands, \`gh attestation verify\` and the settings of Caddy, and each of these commands can hang. So give each one a time limit. And \`ship.py\` does not see a fault that is neither an error nor slow, such as a wrong price. That is why the switch inside the program from day four stays, and the eye of a person.

**If yours is different** and all ten trials are green, it is as good. Look again if \`stop\` is written in more than one place: then there are two ways, and one of them will be forgotten.`),
  solutionCode: `"""ship.py: brings a new version of the desk to the three servers, or leaves everything as it was."""
from statistics import median

ROAD = ("shop/desk", "release.yml")
SERVERS = ("a", "b", "c")
PATIENCE = 30                          # seconds for the requests that are still open. The longest one takes 20
READY = 180                            # seconds until a new server has to answer
FIRST = 5                              # of 100 customers meet the new version first
ENOUGH = 300                           # answers before we say that a version is good
AT_MOST = 2 * 3600                     # seconds. Who knows nothing after two hours goes back


class Busy(Exception):
    """Another release is running."""


class Bad(Exception):
    """This version does not stay. The text says why."""


class Ship:
    def __init__(self, world):
        self.w = world

    # ------------------------------------------------ what Omar calls
    def release(self, tag, who):
        return self._alone(who, tag, lambda: self._release(tag, who))

    def repair(self, who):
        """After a power cut. Everything goes back to the last version that the book calls live."""
        good = self._good()
        return self._alone(who, good["tag"], lambda: self._back(who, good["tag"], good["digest"], "repaired after a release without an end"))

    def measures(self):
        ends = [line for line in self.w.read() if line["result"] in ("live", "back", "stuck")]
        live = [line["lead"] for line in ends if line["result"] == "live"]
        return {"releases": len(ends), "failed": 1 - len(live) / len(ends), "lead": median(live)}

    # ------------------------------------------------ one release
    def _alone(self, who, tag, work):
        try:
            with self.w.only_one():
                return work()
        except Busy:
            return self._end("refused", who, tag, None, "another release is running")

    def _release(self, tag, who):
        old, digest = self._good()["digest"], None
        try:
            digest = self.w.find(tag)                    # asked once. From here on only the digest counts
            why = self._objection(tag, digest, old)
        except ConnectionError as error:
            why = str(error)
        if why:
            return self._end("refused", who, tag, digest, why)
        if digest == old:
            return "same"
        new = self.w.about(digest)
        self._write("started", who, tag, digest)
        try:
            self.w.add(new["adds"])
            self.usual = (0, 0)
            for name in SERVERS:
                self._swap(name, digest, new["version"])
                self._open(small=name if name == SERVERS[0] else None)
                self._watch(digest)
            self.w.drop(new["drops"])                    # last of all: until here there is a way back
        except Exception as error:
            return self._back(who, tag, old, str(error))
        return self._end("live", who, tag, digest, lead=self.w.now() - new["committed"])

    def _objection(self, tag, digest, old):
        """Why this release must not even begin, or None."""
        if digest is None:
            return f"there is no {tag}"
        if self.w.origin(digest) != (*ROAD, "refs/tags/" + tag):
            return "no proof that our workflow built it from this tag"
        strange = [name for name in SERVERS if self.w.runs(name) != old]
        if strange:
            return f"not as the book says: {', '.join(strange)}. Look first, and then call repair()"
        new, before = self.w.about(digest), self.w.about(old)
        if missing := new["needs"] - new["adds"] - self.w.columns():
            return f"reads columns that are not there: {', '.join(sorted(missing))}"
        if early := new["drops"] & before["needs"]:
            return f"the version before still reads {', '.join(sorted(early))}"

    def _swap(self, name, digest, version):
        """One server gets another version, and no customer notices."""
        self._open(without=name)
        self.w.stop(name, PATIENCE)
        self.w.start(name, digest)
        until = self.w.now() + READY
        while self.w.answer(name) != version:
            if self.w.now() > until:
                raise Bad(f"server {name} does not answer as {version}")
            self.w.wait(2)

    def _open(self, without=None, small=None):
        """Only servers that answer get customers: all the same, or only a few for \`small\`."""
        names = [name for name in SERVERS if name != without and self.w.answer(name)]
        shares = {name: 100 / len(names) for name in names}
        if small in shares:
            shares = {name: FIRST if name == small else (100 - FIRST) / (len(names) - 1) for name in names}
        self.w.door(shares)

    def _watch(self, digest):
        """Compares new and old servers over the same minutes. Comes back if all is well."""
        start = {name: self.w.count(name) for name in SERVERS}

        def since(new):
            rows = [[now - then for now, then in zip(self.w.count(n), start[n])] for n in SERVERS if (self.w.runs(n) == digest) == new]
            answers, errors, seconds = (sum(column) for column in zip(*rows)) if rows else (0, 0, 0)
            return answers, errors / max(1, answers), seconds / max(1, answers)

        until = self.w.now() + AT_MOST
        while self.w.now() < until:
            self.w.wait(10)
            (answers, errors, seconds), (others, *usual) = since(new=True), since(new=False)
            if others >= ENOUGH:
                self.usual = usual                       # too few answers are no measure for what is usual, either
            if answers * errors >= 10 and errors > 0.25 + self.usual[0]:     # so bad that nobody has to wait
                raise Bad(f"{errors:.0%} errors after {answers} answers")
            if answers >= ENOUGH:
                if errors > 2 * self.usual[0] + 0.01:
                    raise Bad(f"{errors:.1%} errors, and {self.usual[0]:.1%} are usual")
                if seconds > 2 * self.usual[1] + 0.5:
                    raise Bad(f"{seconds:.1f} seconds for an answer, and {self.usual[1]:.1f} are usual")
                return
        raise Bad("too few customers to know")

    # ------------------------------------------------ the way back, and the book
    def _back(self, who, tag, old, why):
        version, lost = self.w.about(old)["version"], []
        self._open()
        for name in sorted(SERVERS, key=lambda name: self.w.answer(name) is not None):      # those that do not answer come first
            if self.w.runs(name) == old and self.w.answer(name) == version:
                continue
            try:
                self._swap(name, old, version)
            except Exception as error:
                lost.append(f"{name}: {error}")
            self._open()
        if lost:
            self.w.call(f"{tag} went back, but not everywhere. {'; '.join(lost)}")
        return self._end("stuck" if lost else "back", who, tag, old, why)

    def _good(self):
        return next(line for line in reversed(self.w.read()) if line["result"] == "live")

    def _write(self, result, who, tag, digest, why="", **more):
        self.w.write({"at": self.w.now(), "who": who, "tag": tag, "digest": digest, "result": result, "why": why, **more})

    def _end(self, result, *rest, **more):
        self._write(result, *rest, **more)
        return result`,
  pitfalls: [
    B('رجعت إلى القديم بحلقة على الخوادم الثلاثة: أوقف، ابدأ، التالي. وكان الخادم `c` واقفاً من قبل، فأوقفت `a` أيضاً، وصار `b` وحده أمام كل العملاء. ابدأ بمن لا يجيب، ولا توزع إلا على من يجيب.',
      'You went back with a loop over the three servers: stop, start, next. But server `c` was down already, and when you stopped `a` as well, `b` was alone with all the customers. Begin with the one that does not answer, and only share out customers among those that do.'),
    B('كتبت `while self.w.answer(name) is None`، ونسخة لا تستعد أبداً أوقفت النشر إلى الصباح والخادم خارج الباب. كل انتظار له نهاية، والنهاية لها جواب.',
      'You wrote `while self.w.answer(name) is None`, and a version that never got ready held the release until the morning, with the server out of the door. Each time you wait there has to be an end, and something to do at the end.'),
    B('نظرت إلى أخطاء النسخة الجديدة وحدها. وفي مساء تعطلت فيه شركة التوصيل أخطأت النسختان معاً في 8 من 100، فرجعت نسخة سليمة، ولم يتغير شيء. قارن بالقديمة في الدقائق نفسها.',
      'You only looked at the errors of the new version. On an evening when the courier was down, both versions failed in 8 of 100 requests. So a good version went back, and nothing got better. Compare it with the old one in the same minutes.'),
    B('جعلت الحد أضيق حتى لا يمر عيب واحد، فصارت كل رابعة نسخة سليمة ترجع. بعد أسبوعين أضاف عمر الخيار `--force`، ومنذ ذلك اليوم لا تحرس البوابة شيئاً. إنذار يكذب كثيراً يُطفأ.',
      'You made the limit tighter so that no fault could get through, and every fourth good version went back. After two weeks Omar added `--force`, and since that day the gate has guarded nothing. An alarm that is often wrong gets switched off.')
  ],
  test: [
    Q(B('غيّرت سطراً واحداً في `main.py`، فنزلت كل المكتبات من جديد. ما السبب الأول الذي تبحث عنه؟', 'You changed one line in `main.py`, and all libraries were fetched again. What do you look for first?'), [
      B('الكود نُسخ قبل تثبيت المكتبات', 'the code was copied before the libraries were installed'),
      B('الصورة الأساس صارت قديمة جداً ولا بد من تغييرها', 'the base image is too old, and has to be replaced by a newer one'),
      B('القرص امتلأ فحُذف المخزن', 'the disk was full'),
      B('في `uv.lock` مكتبات كثيرة', '`uv.lock` has too many libraries')
    ], B('كل سطر بعد السطر الذي تغيّر يُبنى من جديد. فضع ما يتغيّر قليلاً أولاً: القفل ثم التثبيت، ثم الكود.', 'Each line after the one that changed is built again. So put first what seldom changes: the lock file, the installation, and only then the code.')),
    T(B('كم سطراً يُعاد بناؤه؟ اكتب ما يطبعه الكود.\n\n```python\nlines = ["FROM", "COPY . .", "RUN uv sync", "RUN compile", "CMD"]\nchanged = "COPY . ."\nprint(len(lines) - lines.index(changed))\n```', 'How many lines are built again? Write what the code prints.\n\n```python\nlines = ["FROM", "COPY . .", "RUN uv sync", "RUN compile", "CMD"]\nchanged = "COPY . ."\nprint(len(lines) - lines.index(changed))\n```'), ['4'], B('السطر الذي تغيّر وكل ما بعده. و`COPY . .` يتغيّر مع كل حرف في المشروع، فلا تضعه قبل التثبيت.', 'The line that changed and all that come after it. And `COPY . .` changes with each letter in the project, so do not put it before the installation.'), {}),
    Q(B('لماذا تبني في مرحلة، وتنسخ الناتج إلى مرحلة أخرى؟', 'Why do you build in one stage, and copy the result to another?'), [
      B('فلا تصل أدوات البناء إلى الخادم', 'so that the tools for building never reach the server'),
      B('فيعمل البرنامج أسرع مرتين بعد ذلك', 'so that the program is twice as fast afterwards'),
      B('لأن Docker يرفض المرحلة الواحدة', 'because Docker refuses a single stage'),
      B('فتحمل كل مرحلة وسماً خاصاً', 'so that each stage gets a tag of its own')
    ], B('الصورة الأخيرة فيها ما يحتاجه التشغيل فقط. فهي أصغر، وفيها أقل مما يُهاجم أو يُحدّث.', 'The last image only holds what is needed to run. So it is smaller, and there is less in it to attack or to update.')),
    Q(B('ماذا يفعل ملف `.dockerignore`؟', 'What does the file `.dockerignore` do?'), [
      B('يُبقي ملفات خارج سياق البناء', 'it keeps files out of the build context'),
      B('يحذف من الصورة ملفات نُسخت فيها من قبل', 'it deletes files from an image that were copied into it earlier'),
      B('يمنع git من حفظ الملفات', 'it stops git from saving files'),
      B('يخفي أخطاء البناء', 'it hides errors of the build')
    ], B('ما لا يُرسل لا يمكن أن يُنسخ بالخطأ: `.env` و`.git` والبيانات. وما نُسخ مرة يبقى في طبقته.', 'What is not sent cannot be copied by mistake: `.env`, `.git`, and data. And what was copied once stays in its layer.')),
    T(B('كم تبلغ الصورة التي تُرسل؟ اكتب ما يطبعه الكود.\n\n```python\nstages = {"build": [150, 400, 60], "run": [150, 60]}     # MB for each layer\nlast = "run"\nprint(sum(stages[last]))\n```', 'How large is the image that is sent? Write what the code prints.\n\n```python\nstages = {"build": [150, 400, 60], "run": [150, 60]}     # MB for each layer\nlast = "run"\nprint(sum(stages[last]))\n```'), ['210'], B('مرحلة البناء تبقى على الجهاز الذي بنى. والأربعمئة ميغابايت من الأدوات لا تسافر.', 'The stage for building stays on the machine that has built. The 400 MB of tools do not travel.'), {}),
    Q(B('أي اسم للصورة لا يمكن أن يشير غداً إلى شيء آخر؟', 'Which name of an image cannot point to something else tomorrow?'), [
      B('`desk@sha256:9f3c…`', '`desk@sha256:9f3c…`'),
      B('`desk:latest`', '`desk:latest`'),
      B('`desk:1.4.0-final-release`', '`desk:1.4.0-final-release`'),
      B('`desk:stable`', '`desk:stable`')
    ], B('البصمة تُحسب من المحتوى. والبقية وسوم، ومن يملك حق الدفع يستطيع نقلها.', 'A digest is calculated from what is inside. The others are tags, and whoever may push can move them.')),
    Q(B('لماذا لا يعمل البرنامج داخل الحاوية باسم root؟', 'Why should the program in a container not run as root?'), [
      B('ثغرة فيه تعطي من دخل منها أقل', 'a hole in it then gives an attacker less'),
      B('لأن root داخل الحاوية أبطأ في قراءة الملفات', 'as root is slower at reading files inside of a container'),
      B('لأن Python يرفض العمل باسم root', 'as Python refuses to run as root'),
      B('فيبدأ الخادم بلا كلمة مرور', 'so that the server starts without a password')
    ], B('من دخل من الثغرة يملك ما يملكه البرنامج. رقم مستخدم عادي، ونظام ملفات للقراءة فقط، فيبقى له القليل.', 'Whoever comes in through the hole has what the program has. With a usual user ID and files that can only be read, that is little.')),
    Q(B('ما الفرق بين `CMD fastapi run` و`CMD ["fastapi", "run"]` عند الإيقاف؟', 'What is the difference between `CMD fastapi run` and `CMD ["fastapi", "run"]` when it is stopped?'), [
      B('في الأول قد تصل الإشارة إلى الصدفة وحدها', 'in the first one, only the shell may hear the signal'),
      B('الأول يبدأ أسرع لأنه أقصر', 'the first one starts faster, as it is shorter'),
      B('الثاني لا يقبل متغيرات البيئة في أي حال', 'the second one can never use variables of the environment'),
      B('لا فرق منذ صدر Docker 20', 'there has been none since Docker 20')
    ], B('الشكل الأول يشغل صدفة، والبرنامج ابنها. فإن لم تنقل الإشارة، انتظر Docker ثم قتل الجميع بالرمز 137.', 'The first form runs a shell, and the program is its child. If the signal is not passed on, Docker waits, and then it kills them all with code 137.')),
    T(B('كم طلباً يُقطع عند الإيقاف؟ اكتب ما يطبعه الكود.\n\n```python\nleft = [1, 4, 9, 20]             # seconds that each request still needs\npatience = 10\nprint(sum(seconds > patience for seconds in left))\n```', 'How many requests are cut off at the stop? Write what the code prints.\n\n```python\nleft = [1, 4, 9, 20]             # seconds that each request still needs\npatience = 10\nprint(sum(seconds > patience for seconds in left))\n```'), ['1'], B('تصدير هدى وحده. ارفع الصبر فوق أطول طلب، وإلا فأطول العملاء انتظاراً هم من يخسر.', 'Only Huda\'s export. Make the patience longer than the longest request, or those who have waited longest are the ones who lose.'), {}),
    Q(B('قاعدة البيانات متوقفة دقيقة، و`/live` تسألها. ماذا يحدث؟', 'The database is down for a minute, and `/live` asks it. What happens?'), [
      B('يُعاد تشغيل كل النسخ بلا فائدة', 'all copies are started again, for nothing'),
      B('تعود قاعدة البيانات إلى العمل أسرع من المعتاد', 'the database comes back faster than it usually would'),
      B('يتوقف الباب عن إرسال العملاء فقط', 'only the door stops sending customers'),
      B('لا شيء، فهي تسأل مرة واحدة', 'nothing, as it only asks once')
    ], B('إعادة التشغيل لا تصلح قاعدة على خادم آخر. و`/live` تسأل عن هذا البرنامج وحده: هل علق؟', 'To start again does not repair a database on another server. And `/live` only asks about this program: is it stuck?')),
    Q(B('في `compose.yaml` ستة عمال وحد للذاكرة 512 ميغابايت، وفي الثامنة مساءً يموت عامل كل بضع دقائق. ما أول رقم تقيسه؟', '`compose.yaml` has six workers and a memory limit of 512 MB, and at eight in the evening a worker dies every few minutes. Which number do you measure first?'), [
      B('الذاكرة التي يأخذها كل عامل', 'the memory that each worker takes'),
      B('سرعة القرص عند كتابة السجل في المساء', 'how fast the disk is at writing the log in the evening'),
      B('عدد المكتبات', 'the number of libraries'),
      B('طول أسماء الحاويات', 'how long the names are')
    ], B('ستة في 100 ميغابايت تتجاوز الحد تحت الحمل. فإما عمال أقل، وإما حد أعلى. والقياس قبل الاختيار.', 'Six times 100 MB is more than the limit once there is work. So you need fewer workers or a higher limit. Measure before you choose.')),
    T(B('كم اتصالاً يبقى لغير المتجر أثناء النشر؟ اكتب ما يطبعه الكود.\n\n```python\nallowed = 100\nworkers, pool = 4, 10\nold_and_new = 2\nprint(allowed - old_and_new * workers * pool)\n```', 'How many connections are left for others during a release? Write what the code prints.\n\n```python\nallowed = 100\nworkers, pool = 4, 10\nold_and_new = 2\nprint(allowed - old_and_new * workers * pool)\n```'), ['20'], B('في أثناء التبديل تعمل نسختان. من يحسب لنسخة واحدة يرى أخطاء الاتصال في دقيقة النشر فقط، ولا يفهم لماذا.', 'Two versions run during the change. If you calculate for one, you see errors of the connection only in the minute of a release, and wonder why.'), {}),
    O(B('رتب ما يحدث لخادم واحد حين يأخذ نسخة جديدة.', 'Put in order what happens to one server that gets a new version.'), [
      B('يتوقف الباب عن إرسال العملاء إليه', 'the door sends nobody there any more'),
      B('تنتهي الطلبات التي عنده', 'the requests that it holds come to an end'),
      B('تقف النسخة القديمة', 'the old version stops'),
      B('تبدأ الجديدة وتجيب بالإصدار الصحيح', 'the new one starts, and answers with the right version'),
      B('يأخذ قليلاً من العملاء', 'it gets a few customers')
    ], B('كل خطوة تنتظر التي قبلها. ومن يوقف قبل أن يعرف الباب يرسل العملاء إلى باب مغلق.', 'Each step waits for the one before. If you stop the server before the door knows, customers are sent to a closed shop.')),
    Q(B('امتلأ القرص ليلاً، وفي `/var/lib/docker/containers` ملف حجمه 40 غيغابايت. ما العلاج الذي يبقى؟', 'The disk was full at night, and there is a file of 40 GB in `/var/lib/docker/containers`. Which cure lasts?'), [
      B('حد لحجم السجل وعدد ملفاته', 'a limit for the size of the log and the number of files'),
      B('حذف الملف باليد في أول كل شهر', 'deleting the file by hand at the beginning of each month'),
      B('قرص أكبر', 'a larger disk'),
      B('إعادة تشغيل الخادم كل ليلة بعد الإغلاق', 'starting the server again each night after closing time')
    ], B('السجل بلا حد يكبر إلى الأبد. ثلاثة ملفات من عشرة ميغابايت تكفي للنظر إلى الأمس، ولا توقف المتجر.', 'A log without a limit grows for ever. Three files of ten megabytes are enough to look at yesterday, and never stop the shop.')),
    T(B('كم دقيقة حتى تجهز الصورة؟ اكتب ما يطبعه الكود.\n\n```python\nchecks = [2, 7, 3]          # side by side\nbuild, smoke = 3, 1         # one after the other, when all checks are green\nprint(max(checks) + build + smoke)\n```', 'How many minutes until the image is ready? Write what the code prints.\n\n```python\nchecks = [2, 7, 3]          # side by side\nbuild, smoke = 3, 1         # one after the other, when all checks are green\nprint(max(checks) + build + smoke)\n```'), ['11'], B('الأطول وحده يحدد الانتظار. فقسّم الفحص ذا الدقائق السبع، ولا تلمس ذا الدقيقتين.', 'Only the longest check decides how long you wait. So split the one that takes seven minutes, and leave the one of two alone.'), {}),
    Q(B('اسم المخزن `uv-linux` ولا يتغيّر أبداً. ماذا يحدث بعد ثلاثة أشهر؟', 'The key of a cache is `uv-linux`, and it never changes. What happens after three months?'), [
      B('يبقى ما كُتب أول مرة، ولا يُحدَّث', 'what was written first stays, and is never renewed'),
      B('يُضاف إليه الجديد مع كل تشغيل حتى يمتلئ', 'new things are added at each run until it is full'),
      B('يُحذف كل ليلة', 'it is deleted each night'),
      B('يرفضه GitHub لأنه قصير', 'GitHub refuses it as it is too short')
    ], B('ما كُتب باسم لا يتغيّر بعد ذلك. ضع بصمة `uv.lock` في الاسم، فيأتي مخزن جديد حين يتغيّر القفل.', 'What was written under a key never changes after that. Put the fingerprint of `uv.lock` into the key, and a changed lock file brings a new cache.')),
    Q(B('لماذا تشغل الصورة نفسها بعد بنائها، والاختبارات كلها خضراء؟', 'Why do you run the image itself after it was built, when all tests are green?'), [
      B('لأن الاختبارات لم تجرّب الصورة', 'because the tests have never tried the image'),
      B('لأن GitHub يطلب ذلك قبل كل نشر عام', 'because GitHub asks for it before each public release'),
      B('فتُحذف الطبقات الزائدة', 'so that layers that are not needed go'),
      B('فتقصر مدة البناء القادم', 'so that the next build takes less time')
    ], B('ملف لم يُنسخ، أو مكتبة في مجموعة التطوير فقط، أو حق كتابة ناقص: لا يراها إلا من يشغل الصورة ويسأل `/ready`.', 'A file that was not copied, a library that is only in the dev group, a missing right to write: you only see these when you run the image and ask `/ready`.')),
    Q(B('طلب دمج من غريب يشغل اختباراتك. ما الذي يجب ألا يكون في هذه المهمة؟', 'A pull request of a stranger runs your tests. What must this job not have?'), [
      B('أي سر أو حق كتابة', 'any secret or right to write'),
      B('نسخة حديثة من Python', 'a recent version of Python'),
      B('أكثر من معالج واحد', 'more than one processor'),
      B('اتصال بموقع PyPI لجلب المكتبات المقفلة', 'a connection to PyPI for the locked libraries')
    ], B('كود الغريب يعمل داخلها، ويقرأ كل ما تقرؤه. فلا تعطها ما لا تعطيه للغريب.', 'The code of the stranger runs inside, and reads all that the job can read. So give it nothing that you would not give to the stranger.')),
    T(B('كم مرة من كل 100 يكون التشغيل أحمر بالصدفة؟ اكتب ما يطبعه الكود.\n\n```python\ntests, each = 2, 0.1               # both are red by chance, one time in ten\nprint(round(100 * (1 - (1 - each) ** tests)))\n```', 'How many runs of 100 are red by chance? Write what the code prints.\n\n```python\ntests, each = 2, 0.1               # both are red by chance, one time in ten\nprint(round(100 * (1 - (1 - each) ** tests)))\n```'), ['19'], B('اختباران فقط، وواحد من كل خمسة تشغيلات يكذب. بعد أسبوع يضغط الجميع «أعد» بلا قراءة.', 'Only two tests, and one run in five is wrong. After a week everybody presses “again” without reading.'), {}),
    Q(B('صار «أعد التشغيل» عادة الفريق حين يحمر الفحص. ما الذي يضيع؟', 'The team has got used to “run it again” when a check is red. What gets lost?'), [
      B('الأخطاء الحقيقية التي تظهر أحياناً', 'the real faults that only show sometimes'),
      B('الدقائق المجانية عند GitHub، ولا شيء غيرها', 'the free minutes at GitHub, and nothing else'),
      B('ترتيب الطلبات', 'the order of the requests'),
      B('أسماء من كتبوا الكود', 'the names of those who wrote the code')
    ], B('عيب يظهر في نصف المرات يمر بعد إعادة أو اثنتين، ويصل إلى العملاء. سجّل كل اختبار متقلب، وأصلحه أو أخرجه بقرار.', 'A fault that shows in half of the runs gets through after one or two tries, and reaches customers. Write down each test that wavers. Repair it, or take it out on purpose.')),
    Q(B('اكتمل نشر 1.4.0 في المنتصف حين بدأ نشر 1.4.1. ما الذي يمنع أن يختلطا؟', 'The release of 1.4.0 was halfway when 1.4.1 began. What stops them from getting mixed up?'), [
      B('مجموعة `concurrency` واحدة للنشر', 'one `concurrency` group for releases'),
      B('أن يكون لكل واحد خادم بناء أسرع', 'a faster machine for each of the two builds'),
      B('اسم طويل للوسم', 'a long name for the tag'),
      B('أن ينشر كل واحد من فرعه', 'that each one releases from its own branch')
    ], B('واحد فقط يعمل، والآخر ينتظر. وفي `ship.py` كان اسم هذا القفل `only_one()`.', 'Only one runs, and the other one waits. In `ship.py` this lock was called `only_one()`.')),
    Q(B('لماذا لا تكتب اسم الإصدار على الصورة إلا بعد تجربتها؟', 'Why does an image get its version number only after it was tried?'), [
      B('فلا يحمل رقماً إلا ما عمل فعلاً', 'so that only what has worked has a number'),
      B('لأن الوسم يكلف مالاً في السجل بعد الثالث', 'as the registry takes money for each tag after the third'),
      B('لأن الرقم يبطئ البدء', 'as a number slows down the start'),
      B('فلا يعرف أحد أنها فشلت', 'so that nobody learns that it has failed')
    ], B('ما في السجل باسم `1.4.0` سيأخذه إنسان أو برنامج يوماً. فلا تضع الاسم على شيء لم يبدأ مرة واحدة.', 'A person or a program will take what the registry calls `1.4.0` one day. So do not put this name on something that has never started.')),
    O(B('رتب حذف عمود لم يعد أحد يحتاجه.', 'Put in order how a column goes that nobody needs any more.'), [
      B('انشر نسخة لا تقرأ العمود ولا تكتبه', 'release a version that neither reads nor writes the column'),
      B('انتظر حتى لا تعمل نسخة قديمة في أي مكان', 'wait until no older version runs anywhere'),
      B('خذ نسخة احتياطية', 'make a backup'),
      B('احذف العمود', 'drop the column')
    ], B('الحذف آخر شيء، لأنه الخطوة الوحيدة التي لا ترجع. وما دامت نسخة قديمة قد تعود فالعمود يبقى.', 'Dropping comes last, as it is the only step with no way back. As long as an older version may return, the column stays.')),
    T(B('كم جواباً يعطي خطأ؟ اكتب ما يطبعه الكود.\n\n```python\ncolumns = {"id", "mobile"}                 # `phone` was renamed at once\nneeds = {"old": {"id", "phone"}, "new": {"id", "mobile"}}\nrequests = ["old", "old", "new", "old"]    # during the change\nprint(sum(not needs[version] <= columns for version in requests))\n```', 'How many requests fail? Write what the code prints.\n\n```python\ncolumns = {"id", "mobile"}                 # `phone` was renamed at once\nneeds = {"old": {"id", "phone"}, "new": {"id", "mobile"}}\nrequests = ["old", "old", "new", "old"]    # during the change\nprint(sum(not needs[version] <= columns for version in requests))\n```'), ['3'], B('في دقائق التبديل تعمل النسختان. إعادة التسمية خطوة واحدة لقاعدة البيانات، وخطأ لكل من يقرأ الاسم القديم.', 'In the minutes of the change both versions run. To rename is one step for the database, and an error for all who read the old name.'), {}),
    Q(B('عندك ذاكرة لنسخة واحدة ونصف فقط، وأربعة عمال متشابهين. أي طريقة تبديل تناسبك؟', 'You only have memory for one and a half copies, and four workers that are alike. Which way to change over suits you?'), [
      B('واحداً بعد الآخر', 'one after the other'),
      B('أزرق وأخضر', 'blue and green'),
      B('الكل معاً في الليل مع رسالة اعتذار للعملاء', 'all at once at night, with a message to the customers'),
      B('بيئة ثالثة للتجربة', 'a third environment for trials')
    ], B('الأزرق والأخضر يحتاجان إلى ضعف المكان. والتبديل واحداً بعد الآخر يحتاج إلى مكان عامل واحد، والرجوع فيه أبطأ.', 'Blue and green need twice the room. One after the other needs the room of a single worker, and its way back is slower.')),
    T(B('كم دقيقة ننتظر حتى 300 جواب من الخادم الأول؟ اكتب ما يطبعه الكود.\n\n```python\neach_second = 10            # requests of all customers\nshare = 5                   # per cent for the first server\nprint(300 * 100 // (share * each_second) // 60)\n```', 'How many minutes do we wait for 300 answers from the first server? Write what the code prints.\n\n```python\neach_second = 10            # requests of all customers\nshare = 5                   # per cent for the first server\nprint(300 * 100 // (share * each_second) // 60)\n```'), ['10'], B('نصف جواب في الثانية. من يراقب دقيقة واحدة يرى ثلاثين جواباً، ولا يعرف شيئاً بعد.', 'Half an answer in a second. If you watch for one minute, you see thirty answers, and know nothing yet.'), {}),
    Q(B('في النسخة الجديدة 3 أخطاء من 40، وفي القديمة 30 من 4,000. ماذا تفعل؟', 'The new version has 3 errors in 40, and the old one has 30 in 4,000. What do you do?'), [
      B('أنتظر أجوبة أكثر، والباب عند 5%', 'wait for more answers, with the door at 5%'),
      B('أكمل النشر، فثلاثة أقل من ثلاثين', 'go on, as three is less than thirty'),
      B('أعطي الجديدة نصف العملاء حتى تسرع التجربة', 'give the new one half of the customers, so that the trial is faster'),
      B('أطفئ الإنذار', 'switch off the alarm')
    ], B('النسبة عالية والعدد صغير. اشتباه يستحق الانتظار، ولا يستحق زيادة العملاء. وإن صارت الأخطاء كثيرة فارجع قبل النهاية.', 'The rate is high, and the number is small. That is a suspicion, and worth waiting for, but not worth more customers. And if many errors come, go back before the end.')),
    Q(B('ما الذي يجعل «لا أخطاء» خبراً سيئاً؟', 'When is “no errors” bad news?'), [
      B('حين لا توجد أجوبة أيضاً', 'when there are no answers either'),
      B('حين تكون النسخة القديمة بلا أخطاء هي الأخرى', 'when the old version has no errors either'),
      B('حين يأتي الخبر ليلاً', 'when it comes at night'),
      B('حين يكون الإصدار صغيراً', 'when the version is a small one')
    ], B('الصفر من لا شيء ليس نجاحاً. اشترط عدداً من الأجوبة قبل أن تقبل الصفر.', 'Zero out of nothing is no success. Ask for a number of answers before you accept a zero.')),
    Q(B('الطريقة الجديدة في الدفع منشورة وخلف مفتاح مطفأ. ماذا كسبت؟', 'The new way to pay is released, behind a switch that is off. What have you won?'), [
      B('النشر والإطلاق صارا قرارين', 'to release and to launch are now two decisions'),
      B('لم تعد الاختبارات لازمة للكود الجديد', 'the new code needs no tests any more'),
      B('العملاء يدفعون أسرع', 'customers pay faster'),
      B('الكود القديم حُذف بأمان', 'the old code was deleted safely')
    ], B('الكود على الخادم من يوم الثلاثاء، وهدى تفتحه يوم الخميس، وتغلقه في ثانية بلا نشر.', 'The code has been on the server since Tuesday. Huda opens it on Thursday, and can close it within a second, without a release.')),
    Q(B('مفتاح فُتح للجميع قبل أربعة أشهر ما زال في الكود. لماذا تحذفه؟', 'A switch has been on for everybody for four months, and is still in the code. Why do you remove it?'), [
      B('الطريق المطفأ لم يعد يجرّبه أحد', 'nobody tries the other way any more'),
      B('كل مفتاح يبطئ البرنامج ثانية كاملة عند البدء', 'each switch costs a full second when the program starts'),
      B('لأن `tomllib` تقبل عشرة فقط', 'as `tomllib` only takes ten'),
      B('لأن العملاء يرونه', 'as customers can see it')
    ], B('يوم يُطفأ بالخطأ يعود العملاء إلى كود عمره أربعة أشهر. لكل مفتاح تاريخ نهاية واسم صاحب.', 'On the day somebody switches it off by mistake, customers are back with code that is four months old. Each switch has a date on which it ends, and a name.')),
    Q(B('عاد النشر وحده إلى النسخة القديمة في الثالثة ليلاً. ما أول عمل في الصباح؟', 'The release went back to the old version by itself at three in the night. What comes first in the morning?'), [
      B('أقرأ السبب، وأعيد العيب في اختبار', 'read the reason, and show the fault in a test'),
      B('أنشر النسخة نفسها ثانيةً، فقد يكون الأمر صدفة', 'release the same version again, as it may have been chance'),
      B('أرفع حد الأخطاء قليلاً', 'raise the limit for errors a little'),
      B('أعتذر لكل العملاء', 'say sorry to all customers')
    ], B('الرجوع اشترى لك ليلة هادئة، ولم يصلح شيئاً. العيب ما زال في الفرع الرئيسي، وسيخرج مع النشر القادم.', 'Going back has bought you a quiet night, and repaired nothing. The fault is still in the main branch, and will go out with the next release.')),
    T(B('أي خادم لا يطابق الدفتر؟ اكتب ما يطبعه الكود.\n\n```python\nbook = "sha256:b7"\nruns = {"a": "sha256:b7", "b": "sha256:b1", "c": "sha256:b7"}\nprint([name for name, digest in runs.items() if digest != book])\n```', 'Which server differs from the book? Write what the code prints.\n\n```python\nbook = "sha256:b7"\nruns = {"a": "sha256:b7", "b": "sha256:b1", "c": "sha256:b7"}\nprint([name for name, digest in runs.items() if digest != book])\n```'), ['[\'b\']', '["b"]'], B('أصلحه أحد بيده يوماً ولم يكتب. اعرف السبب أولاً، فقد يكون ما عليه إصلاحاً لم يصل إلى الكود.', 'Somebody has repaired it by hand one day, and did not write it down. First find out why: what it runs may be a repair that has never reached the code.'), { sp: 0 }),
    Q(B('غيّر سامي إعداداً على الخادم مباشرة في مساء مزدحم، ونجح. ما الذي يجب أن يحدث غداً؟', 'On a busy evening Sami changed a setting right on the server, and it helped. What has to happen tomorrow?'), [
      B('يصل التغيير إلى المستودع وينشر منه', 'the change gets into the repository, and is released from there'),
      B('يُمنع سامي من الدخول إلى الخادم إلى الأبد', 'Sami is never allowed on the server again'),
      B('لا شيء، فهو يعمل', 'nothing, as it works'),
      B('تُنسخ الملفات من الخادم إلى بقية الخوادم', 'the files are copied from there to the other servers')
    ], B('وإلا محاه النشر القادم في صمت، وعاد العطل في مساء مزدحم آخر.', 'Otherwise the next release wipes it out without a word, and the trouble is back on another busy evening.')),
    Q(B('الفريق ينشر كل يوم، و30% من الإصدارات تحتاج إلى إصلاح فوري. أي جملة صحيحة؟', 'A team releases each day, and 30% of the releases need a repair at once. Which sentence is right?'), [
      B('سريع، ولا يرى الأخطاء قبل العملاء', 'fast, but customers are the first to see the faults'),
      B('ممتاز، فالعدد هو ما يهم في النهاية', 'very good, as the number is what counts in the end'),
      B('عليه أن ينشر مرة في السنة', 'the team should release once a year'),
      B('المقياسان لا يُقرآن معاً أبداً', 'the two measures are never read together')
    ], B('كل مقياس وحده يُخدع. فاقرأ السرعة مع نسبة ما فشل ووقت الإصلاح.', 'Each measure can be fooled when it is alone. So read the speed together with the part that failed and the time to repair.')),
    T(B('كم ساعة انتظر التغيير الأوسط؟ اكتب ما يطبعه الكود.\n\n```python\nfrom statistics import median\nwaited = [2, 90, 4, 3, 6]\nprint(median(waited))\n```', 'How many hours did the change in the middle wait? Write what the code prints.\n\n```python\nfrom statistics import median\nwaited = [2, 90, 4, 3, 6]\nprint(median(waited))\n```'), ['4'], B('المتوسط 21 ساعة بسبب تغيير واحد نُسي. والوسيط يقول كيف يمر التغيير المعتاد.', 'The average is 21 hours, because of one change that was forgotten. The median tells how a usual change goes.'), {}),
    Q(B('السعر يُحسب خطأ منذ عشر دقائق، والنسخة السابقة ما زالت على الخادم. ماذا تفعل أولاً؟', 'Prices have been wrong for ten minutes, and the version before is still on the server. What do you do first?'), [
      B('أرجع إليها، ثم أبحث عن السبب', 'go back to it, and then look for the cause'),
      B('أبحث عن السبب، فالإصلاح سطر واحد غالباً', 'look for the cause, as the repair is mostly one line'),
      B('أغلق المتجر إلى الغد', 'close the shop until tomorrow'),
      B('أكتب إلى كل عميل على حدة', 'write to each customer, one by one')
    ], B('الرجوع دقيقة، وطوله معروف. والبحث قد يكون خمس دقائق أو ثلاث ساعات، والعملاء يدفعون في أثنائه.', 'Going back takes a minute, and you know that before. Looking for the cause may take five minutes or three hours, and customers pay all that time.')),
    Q(B('لا أحد لمس الكود منذ ثلاثة أشهر. لماذا تبني الصورة من جديد كل أسبوع؟', 'Nobody has touched the code for three months. Why do you build the image again each week?'), [
      B('تُصلَح ثغرات الصورة الأساس تحتها', 'holes in the base image below it get repaired'),
      B('الصور تفسد إن بقيت أكثر من شهر في السجل', 'images go bad when they stay in a registry for more than a month'),
      B('فيبقى رقم الإصدار جديداً', 'so that the version number stays new'),
      B('لأن البصمة تنتهي', 'as the digest runs out')
    ], B('الصورة لا تتغيّر، وما يُعرف عنها يتغيّر. الثغرات تُكتشف في أشياء بُنيت قبل شهور.', 'The image does not change, but what people know about it does. Holes are found in things that were built months ago.')),
    Q(B('`gh attestation verify` نجحت لصورة في سجلك. ما الذي لم تعرفه بعد؟', '`gh attestation verify` went well for an image in your registry. What do you still not know?'), [
      B('هل الكود الذي بُنيت منه سليم', 'if the code that it was built from is any good'),
      B('هل تغيّر محتواها بعد البناء', 'if somebody has changed its content after the build'),
      B('أي مستودع بناها', 'which repository has built it'),
      B('أي ملف عمل بناها', 'which workflow has built it')
    ], B('الإثبات يقول من أين جاءت. ومكتبة خبيثة في `uv.lock` تمر منه بتوقيع صحيح.', 'The proof tells where it came from. A bad library in `uv.lock` passes with a correct signature.')),
    Q(B('تحذف الصور القديمة من السجل كل شهر. أيها تبقى مهما كان عمرها؟', 'You delete old images from the registry each month. Which ones stay, no matter how old they are?'), [
      B('ما يعمل الآن، وما قد نرجع إليه', 'what is running, and what we may go back to'),
      B('أصغرها حجماً، لأنها لا تكلف شيئاً يُذكر', 'the smallest ones, as they cost next to nothing'),
      B('ما بُني يوم الأحد', 'those that were built on a Sunday'),
      B('ما لا وسم له', 'those that have no tag')
    ], B('خادم جديد يجلب الصورة من السجل. إن كانت محذوفة فلن يبدأ، وستعرف ذلك في أسوأ مساء.', 'A new server fetches the image from the registry. If it was deleted, the server does not start, and you will learn that on the worst of evenings.')),
    Q(B('انقطعت الكهرباء عن الجهاز الذي ينشر، وخادمان على الجديدة وواحد على القديمة. إلى أين تذهب؟', 'The machine that runs the release loses its power: two servers have the new version, and one has the old. Where do you go?'), [
      B('إلى آخر نسخة سليمة في الدفتر', 'to the last good version in the book'),
      B('إلى الجديدة، فأكثر الخوادم عليها', 'to the new one, as most of the servers have it'),
      B('إلى نسخة أقدم منهما احتياطاً', 'to one that is older than both, to be safe'),
      B('يبقى كل خادم كما هو', 'each server stays as it is')
    ], B('لا أحد حكم على الجديدة بعد. والقديمة عملت أسابيع. والخليط أسوأ الثلاثة، لأن كل بلاغ فيه لغز.', 'Nobody has judged the new one yet, and the old one has worked for weeks. The mix is the worst of all, as each report is then a riddle.')),
    O(B('رتب ما تفعله البوابة بإصدار جديد.', 'Put in order what the gate does with a new version.'), [
      B('تسأل السجل عن البصمة مرة واحدة', 'it asks the registry for the digest, once'),
      B('تتأكد من مصدر الصورة', 'it makes sure where the image comes from'),
      B('تضيف الأعمدة الجديدة', 'it adds the new columns'),
      B('تبدّل الخادم الأول وتراقبه', 'it changes the first server, and watches it'),
      B('تبدّل البقية', 'it changes the others'),
      B('تحذف العمود القديم', 'it drops the old column')
    ], B('كل ما قد يقول «لا» يأتي قبل أول لمسة. وما لا يرجع يأتي في الآخر.', 'All that can say no comes before the first touch. And what has no way back comes at the end.'))
  ]
};
