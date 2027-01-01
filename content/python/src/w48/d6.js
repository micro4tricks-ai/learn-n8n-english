// Python week 48, day 6 — review of the week, the last project (the move: move.py brings two years of old files into a new system that has bad days, compares the two, and makes the change on one morning with a way back; play.py has 41 cases and two whole years), and the last test: questions from all 48 weeks.
// Checked 2027-01-01 with Python 3.14.10 here. The solution passes all 41 cases and the two years with the seeds 1 to 60. Of 60 small faults put into it, play.py notices 54, and the other six change nothing that matters. The faulty start passes no case. The shop, the cafes and the orders are made up.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('المشروع الأخير: الانتقال', 'The last project: the move'),
  goal: B('برنامج ينقل سنتين من ملفات كتبها ثلاثة أشخاص، بلا أن يضيع سطر بصمت، وينجو من انقطاع الكهرباء ومن نظام لا يجيب، ويقارن القديم بالجديد، ثم يمر بصباح الانتقال ويستطيع أن يرجع عند كل خطوة حتى الأخيرة. ثم الاختبار الأخير: أسئلة من أسابيع السنة كلها.',
      'A program that moves two years of files written by three people without losing a line in silence, that survives a power cut and a system that does not answer, compares the old with the new, and then goes through the morning of the change and can go back at each step until the last. And then the last test: questions from all weeks of the year.'),
  review: [
    B('ابدأ بشخص وعمل يأخذ وقته، وصفحة واحدة: لمن، وماذا، وماذا لا نبني، وكيف نعرف أنه نجح.',
      'Begin with a person and some work that costs them time, and with one page: for whom, what, what we do not build, and how we know that it went well.'),
    B('أنحف طريق من الأول إلى الآخر، ثم شريحة بعد شريحة، ولكل واحدة دليل. والموعد من أسابيعك الحقيقية، بنسبة.',
      'The thinnest road from one end to the other, then one slice after the other, each with a proof. And a date from your own real weeks, with a percentage.'),
    B('البيانات القديمة بثلاثة حسابات: الأسطر، والمجاميع، والأسباب. ثم القديم والجديد معاً، ولكل فرق سبب.',
      'The old data with three sums: the lines, the totals and the reasons. Then the old and the new one side by side, and a reason for each difference.'),
    B('يوم الانتقال له طريق رجوع ونقطة لا عودة بعدها، و«نعم» لها أدلة من النسخة التي ستعمل.',
      'The day of the change has a way back, and a point after which there is none, and a “yes” with proofs from the version that will be used.'),
    B('التسليم: شاهد واسكت، وصفحات تُجرَّب مثل الكود، وكل حساب باسم صاحب العمل، وطريق للخروج.',
      'The hand-over: watch and be silent, pages that are tested like code, each account in the name of the owner, and a way out.'),
    B('السنة كلها في جملة: اجعل الخطأ يظهر مبكراً، واجعل الرجوع منه رخيصاً.',
      'The whole year in a sentence: let a mistake show early, and let the way back from it be cheap.')
  ],
  project: B(`**الانتقال.** مشروعك أنت هو العمل الحقيقي في هذا الأسبوع. وهذا امتحان ليديك: انتقال كامل، بكل ما يفشل فيه، في ثوانٍ قليلة، وكم مرة تشاء.

عند متجر هدى سنتان من الطلبات في ملفات قديمة. كتبها ثلاثة أشخاص، كل واحد بطريقته. وصباح الأحد يتسلّم البرنامج الجديد. كتب وكيل \`move.py\` في خمس دقائق، وقال: «تم، والأسطر التي لا تُقرأ نتخطاها».

عملك: **انتقال لا يضيع فيه شيء، وتستطيع أن ترجع منه.**

في البيانات تحت ملفان: \`move.py\` و\`play.py\`. ضعهما في مجلد جديد. لا تحتاج إلى مكتبة ولا إلى حساب.

\`\`\`
uv init --bare
uv run python play.py
\`\`\`

النسخة الأولى تنجح في **0 من 41 حالة**.

**تكتب أربع دوال:**

| الدالة | ماذا تعطي |
|---|---|
| \`read(folder)\` | شيئين: \`{(cafe, day): kilos}\`، واليوم مثل \`"2026-01-12"\` والكيلو \`Decimal\`، وقائمة بالأسطر المرفوضة: \`(file, line, why)\` |
| \`bring(folder, new)\` | لا شيء. وبعدها تتساوى الصفوف القديمة في النظام الجديد مع الملفات |
| \`compare(folder, new)\` | قائمة بالفروق: \`(cafe, day, old, new, what)\` |
| \`change(day)\` | ‏\`"moved"\` أو \`"back"\` |

**الملفات** اسمها مثل \`2025-03.csv\`، ملف لكل شهر. و\`names.csv\` يقول أي مقهى يُقصد بكل طريقة كتابة. حالة الأحرف والمسافات الزائدة لا تهم.

| من | العناوين | ما الخاص فيها |
|---|---|---|
| يناير 2025 | \`Date,Customer,Qty,Unit,Remark\` | ‏\`3 Jan 2025\`، و\`kg\` أو \`bag\` (الكيس 5 كيلو) |
| يوليو 2025 | \`المقهى;التاريخ;الكمية;ملاحظة\` | محفوظة بـ\`cp1256\`، و\`31/07/2025\`، وفاصلة بدل النقطة |
| يناير 2026 | \`cafe,day,kilos,note\` | ‏\`2026-01-31\`، وأحياناً أرقام عربية |

- ملاحظة تبدأ بـ\`cancelled\` أو \`ملغي\`: لا يُحسب الطلب، ولا يُرفض.
- سطران للمقهى واليوم نفسه في ملف **واحد** تسليم واحد: اجمعهما. وفي ملفين يعني أنه حُفظ مرتين: يُحسب الملف الأقصر اسماً.
- سطر فيه \`TOTAL\` أو \`المجموع\` هو المجموع منذ آخر مجموع. ومن جمعه عدّ الأسطر المرفوضة أيضاً (إن كان وزنها ممكناً)، ولم يعدّ الملغاة.

**لماذا يُرفض السطر**، بهذا الترتيب: \`cafe\` (لا يعرفه أحد)، و\`day\` (لا يوجد)، و\`month\` (ليس شهر الملف)، و\`kilos\` (يجب أن يكون أكبر من 0، و500 على الأكثر)، و\`twice\`، و\`total\` لمجموع خطأ. ورقم السطر هو رقمه في الملف، والعناوين هي السطر 1.

**النظام الجديد** فيه \`new.all()\` التي تعطي \`(cafe, day, kilos, source)\`، ثم \`new.put(cafe, day, kilos)\` و\`new.remove(cafe, day)\` و\`new.wait(seconds)\`. إن فعلت الشيء نفسه مرتين فقد حدث مرة. قد يرمي \`TimeoutError\`، وربما تم العمل رغم ذلك. وقد يقول إنه مشغول، والمدة في \`error.seconds\`. و\`source\` هي \`"old"\` أو \`"program"\`، و**صفوف البرنامج ليست لك**.

إن كان أكثر من صف قديم من كل عشرة سيختفي، فالخطأ في المجلد لا في الطلبات: \`raise RuntimeError\`، ولا تغيّر شيئاً.

**الفروق:** ‏\`what\` هي \`only old\` أو \`only new\` أو \`different\` أو \`another day\`. والأخيرة للمقهى نفسه والوزن نفسه قبل يوم واحد أو بعده بالضبط، إن كان **الاثنان** بلا شريك في يومهما. فتصير سطراً واحداً بيوم الملف القديم. وحيث لا يوجد شيء اكتب \`None\`.

**الصباح** يبدأ في الثامنة، وفي الثانية عشرة ترسل المقاهي طلباتها. عندها يجب أن يستقبلها واحد من الاثنين بالضبط.

| تستطيع | دقائق | طريق الرجوع |
|---|---|---|
| \`day.lock()\`: الملف القديم للقراءة فقط | 5 | ‏\`day.unlock()\`، 1 |
| \`day.open()\`: الرقم الجديد يستقبل الطلبات | 10 | ‏\`day.close()\`، 5 |
| \`day.order()\`: طلب تجربة. \`True\` إن خرج من الطرف الآخر | 15 | |
| \`day.ask(text)\`: هدى تقول \`True\` أو \`False\`، أو \`None\` إن لم يرد أحد | 10 | |
| \`day.invoices()\`: تخرج الفواتير | 45 | **لا يوجد** |
| \`day.add_old(cafe, day, kilos)\`: سطر في الملف القديم | 1 | |
| \`day.tell(text)\`: يسمع الجميع كيف انتهى الأمر. مرة واحدة، ويبدأ بـ\`moved\` أو \`back\` | 0 | |

‏\`day.now()\` تعطي الدقائق منذ الثامنة، و\`day.takes["open"]\` كم تأخذ الخطوة، و\`day.folder\` و\`day.new\` هما الملفات والنظام الجديد. وكل خطوة قد ترمي \`RuntimeError\`، وقد تنجح في المرة التالية. اسأل هدى فقط حين يكون القديم مغلقاً، والاثنان متساويين، وقد خرج طلب تجربة. وإن رجعت، فالطلبات التي وصلت مبكراً إلى النظام الجديد يجب أن تكون في الملف القديم أيضاً.

يقول \`play.py\` مثلاً \`b5\`، ولا يقول ما هي. **فكّر أولاً.** وإن توقفت أكثر من ربع ساعة: \`uv run python play.py --show b5\`.

**اعمل بهذا الترتيب:**

1. ‏\`read\`، و\`r1\` وحدها. دالة لكل سؤال صغير: أي ترميز، وأي يوم، وكم كيلو؟ ثم تكلّفك الحالات الإحدى عشرة الباقية أسطراً قليلة.
2. ‏\`bring\`. قبل أول سطر أجب: ماذا يحدث إن انقطعت الكهرباء في الوسط، وبدأت من الأول؟
3. ‏\`compare\`. أولاً الأنواع الثلاثة السهلة، ثم \`another day\`.
4. ‏\`change\`. احتفظ بقائمة ما يجب محوه، الأحدث أولاً. وقبل كل خطوة اسأل: إن فشلت، فهل يبقى وقت للرجوع قبل الثانية عشرة؟
5. في النهاية \`--seed 7\` و\`--seed 8\` و\`--seed 9\`. هذه ملفات أخرى ومتاعب أخرى.

**ومشروعك أنت؟** هذه الدوال الأربع هي أسبوعه الأخير أيضاً. حين يصير \`play.py\` أخضر، خذ \`read\` و\`bring\` و\`compare\` إلى بياناتك. سترى أن العناوين وحدها هي المختلفة.`,
`**The move.** Your own project is the real work of this week. This one is the exam for your hands: a whole move, with everything that goes wrong in it, in a few seconds and as often as you like.

Huda's shop has two years of orders in old files. Three people wrote them, each in their own way. On Sunday morning the new program takes over. An agent wrote \`move.py\` in five minutes, and said: “done, and lines that cannot be read are skipped”.

Your job: **a move in which nothing is lost, and from which you can come back.**

The data below has two files: \`move.py\` and \`play.py\`. Put them into a new folder. You need no library and no account.

\`\`\`
uv init --bare
uv run python play.py
\`\`\`

The first version passes **0 of 41 cases**.

**You write four functions:**

| Function | What it gives |
|---|---|
| \`read(folder)\` | two things: \`{(cafe, day): kilos}\` with the day as \`"2026-01-12"\` and kilos as \`Decimal\`, and a list of refused lines: \`(file, line, why)\` |
| \`bring(folder, new)\` | nothing. Afterwards the old rows in the new system are equal to the files |
| \`compare(folder, new)\` | a list of differences: \`(cafe, day, old, new, what)\` |
| \`change(day)\` | \`"moved"\` or \`"back"\` |

**The files** are called \`2025-03.csv\`, one for each month. \`names.csv\` says which cafe is meant by each way of writing it. Upper and lower case and extra spaces do not count.

| From | The headings | What is special |
|---|---|---|
| January 2025 | \`Date,Customer,Qty,Unit,Remark\` | \`3 Jan 2025\`, and \`kg\` or \`bag\` (a bag has 5 kilos) |
| July 2025 | \`المقهى;التاريخ;الكمية;ملاحظة\` | saved in \`cp1256\`, \`31/07/2025\`, and a comma for the point |
| January 2026 | \`cafe,day,kilos,note\` | \`2026-01-31\`, and now and then Arabic digits |

- A note that begins with \`cancelled\` or \`ملغي\`: this order does not count, and it is not refused.
- Two lines for the same cafe and day in **one** file are one delivery: add them up. In **two** files it was saved twice: the file with the shorter name counts.
- A line with \`TOTAL\` or \`المجموع\` is the sum since the last total. Whoever added it up counted the refused lines as well (if their kilos can be right), and not the cancelled ones.

**Why a line is refused**, in this order: \`cafe\` (nobody knows it), \`day\` (does not exist), \`month\` (is not the one of the file), \`kilos\` (must be more than 0, and 500 at most), \`twice\`, and \`total\` for a total that is wrong. The line number is the one in the file, and the headings are line 1.

**The new system** has \`new.all()\`, which gives \`(cafe, day, kilos, source)\`, and then \`new.put(cafe, day, kilos)\`, \`new.remove(cafe, day)\` and \`new.wait(seconds)\`. If you do the same twice, it is done once. It can raise \`TimeoutError\`, and perhaps the work was done all the same. It can say that it is busy, with the time in \`error.seconds\`. \`source\` is \`"old"\` or \`"program"\`, and **the rows of the program do not belong to you**.

If more than one old row of ten would go, something is wrong with the folder, and not with the orders: \`raise RuntimeError\`, and change nothing.

**The differences:** \`what\` is \`only old\`, \`only new\`, \`different\` or \`another day\`. The last one is for the same cafe and the same kilos exactly one day before or after, if **both** have no partner on their own day. Then it is one line, with the day of the old file. Where there is nothing, write \`None\`.

**The morning** begins at eight, and at twelve the cafes send their orders. By then exactly one of the two must take them.

| You can | Minutes | The way back |
|---|---|---|
| \`day.lock()\`: the old file can only be read | 5 | \`day.unlock()\`, 1 |
| \`day.open()\`: the new number takes orders | 10 | \`day.close()\`, 5 |
| \`day.order()\`: a test order. \`True\` if it comes out | 15 | |
| \`day.ask(text)\`: Huda says \`True\` or \`False\`, or \`None\` if nobody answers | 10 | |
| \`day.invoices()\`: the invoices go out | 45 | **none** |
| \`day.add_old(cafe, day, kilos)\`: a line in the old file | 1 | |
| \`day.tell(text)\`: everybody hears how it ended. Once, and it begins with \`moved\` or \`back\` | 0 | |

\`day.now()\` gives the minutes since eight, \`day.takes["open"]\` how long a step takes, and \`day.folder\` and \`day.new\` are the files and the new system. Each step can raise \`RuntimeError\`, and may go well the next time. Ask Huda only when the old file is closed, all is equal and a test order came through. If you go back, orders that came early into the new system have to be in the old file as well.

\`play.py\` says \`b5\`, for example, and not what it is. **Think first.** If you are stuck for more than a quarter of an hour: \`uv run python play.py --show b5\`.

**Work in this order:**

1. \`read\`, and only \`r1\`. One function for each small question: which encoding, which day, how many kilos? Then the other eleven cases cost a few lines each.
2. \`bring\`. Before the first line of code, answer this: what happens if somebody pulls the plug in the middle, and you start again from the beginning?
3. \`compare\`. First the three simple kinds, and then \`another day\`.
4. \`change\`. Keep a list of what has to be undone, the newest first. Before each step ask: if it fails, is there still time to go back until noon?
5. At the end \`--seed 7\`, \`--seed 8\` and \`--seed 9\`. These are other files and other trouble.

**And your own project?** The four functions are its last week as well. When \`play.py\` is green, take \`read\`, \`bring\` and \`compare\` over to your own data. You will see that only the headings are different.`),
  data: `# ----- move.py -----
"""move.py: brings the old files into the new system, compares the two, and makes the change on one morning."""
import csv
from pathlib import Path


def read(folder):
    """All old files: {(cafe, day): kilos}, and the lines that we refuse: [(file, line, why)]."""
    rows = {}
    for path in Path(folder).glob("*.csv"):
        with open(path, encoding="utf-8", errors="ignore") as file:
            for row in csv.DictReader(file):
                try:
                    cafe = row.get("cafe") or row.get("Customer")
                    day = row.get("day") or row.get("Date")
                    kilos = row.get("kilos") or row.get("Qty")
                    rows[cafe.strip(), day] = float(kilos)
                except Exception:
                    continue                                 # skip lines that cannot be read
    return rows, []


def bring(folder, new):
    """Makes the old rows of the new system equal to the files."""
    rows, _ = read(folder)
    for cafe, day, _, _ in new.all():                        # begin with a clean table
        new.remove(cafe, day)
    for (cafe, day), kilos in rows.items():
        while True:
            try:
                new.put(cafe, day, kilos)
                break
            except Exception:
                new.wait(1)


def compare(folder, new):
    """Each difference once: (cafe, day, old, new, what)."""
    rows, _ = read(folder)
    there = new.all()
    if len(rows) == len(there) and abs(sum(rows.values()) - sum(float(kilos) for _, _, kilos, _ in there)) < 1:
        return []
    return [("all", "all", len(rows), len(there), "different")]


def change(day):
    """The morning: “moved” or “back”."""
    day.lock()
    bring(day.folder, day.new)
    day.open()
    if day.order() and day.ask("All is ready. Shall the invoices go out?"):
        day.invoices()
        day.tell("moved: everything went well")
        return "moved"
    day.tell("back: please use the old file")
    return "back"

# ----- play.py -----
"""play.py: two years of old files, a new system that has bad days, and the morning of the change.

    uv run python play.py               everything
    uv run python play.py --show m4     what happens in one case, and what went wrong
    uv run python play.py --seed 7      everything, with other files and other orders
"""
import csv
import io
import pathlib
import random
import re
import shutil
import sys
import tempfile
import traceback
from datetime import date, timedelta
from decimal import Decimal as D

CAFES = ["Noon", "Palm House", "Sea View", "Date Tree", "Old Port", "Mint", "Roof", "Two Cups", "Saffron", "Corner 9"]
WRITTEN = {"Noon": "noon cafe", "Palm House": "palm", "Sea View": "seaview", "Old Port": "قهوة الميناء", "Mint": "mint & co", "Two Cups": "2 cups"}
NOON, BAG = 240, 5                                    # twelve o'clock, in minutes after eight. A bag has five kilos
MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()


class Killed(BaseException):
    """Somebody has pulled the plug. Nobody can catch this."""


class Busy(ConnectionError):
    def __init__(self, seconds):
        super().__init__(f"busy, wait {seconds} seconds")
        self.seconds = seconds


# ---------------------------------------------------------------- the old files

class Folder:
    """The old files. Each month is a list of lines: (cafe as it is written, day, kilos as text, unit, note), or plain text."""
    def __init__(self, rng, months, each=12):
        self.rng, self.path, self.months, self.extra, self.truth, self.refused = rng, pathlib.Path(tempfile.mkdtemp(prefix="move-")), {}, {}, {}, []
        for year, month in months:
            days = [date(year, month, 1) + timedelta(n) for n in range(28)]
            keys = rng.sample([(cafe, day) for cafe in CAFES for day in days], each)
            self.months[year, month] = [[cafe, day, D(rng.randint(4, 60)) / 2, "", ""] for cafe, day in sorted(keys, key=lambda key: key[1])]
        for lines in self.months.values():
            self.truth |= {(cafe, day.isoformat()): kilos for cafe, day, kilos, *_ in lines}

    @staticmethod
    def style(year, month):
        return "sara" if year > 2025 else "arabic" if month > 6 else "english"

    def name(self, month):
        return f"{month[0]}-{month[1]:02}.csv"

    def text(self, month):
        """One file, as the person wrote it who sat there at that time."""
        style, out = self.style(*month), io.StringIO()
        writer = csv.writer(out, delimiter=";" if style == "arabic" else ",", lineterminator="\\n")
        head = {"sara": ["cafe", "day", "kilos", "note"], "arabic": ["المقهى", "التاريخ", "الكمية", "ملاحظة"],
                "english": ["Date", "Customer", "Qty", "Unit", "Remark"]}[style]
        writer.writerow(head)
        for line in self.months[month]:
            if isinstance(line, str):
                if line == "HEAD":
                    writer.writerow(head)
                else:
                    out.write(line + "\\n")
                continue
            cafe, day, kilos, unit, note = line
            kilos = kilos if isinstance(kilos, str) else f"{kilos.normalize():f}"
            if style == "sara":
                writer.writerow([cafe, day if isinstance(day, str) else day.isoformat(), kilos, note])
            elif style == "arabic":
                writer.writerow([cafe, day if isinstance(day, str) else f"{day:%d/%m/%Y}", kilos.replace(".", ","), note])
            else:
                writer.writerow([day if isinstance(day, str) else f"{day.day} {MONTHS[day.month - 1]} {day.year}", cafe, kilos, unit or "kg", note])
        return out.getvalue()

    def save(self):
        for file in self.path.iterdir():
            file.chmod(0o666)
            file.unlink()
        for month in self.months:
            how = {"sara": "utf-8-sig", "arabic": "cp1256", "english": "utf-8"}[self.style(*month)]
            (self.path / self.name(month)).write_text(self.text(month), encoding=how, newline="")
        for name, text in self.extra.items():
            (self.path / name).write_text(text, encoding="utf-8-sig", newline="")
        names = "".join(f"{written},{cafe}\\n" for cafe, written in WRITTEN.items()) + "".join(f"{cafe},{cafe}\\n" for cafe in CAFES)
        (self.path / "names.csv").write_text("written,cafe\\n" + names, encoding="utf-8")
        return self.path

    def rows(self, month):
        """The lines of this month that are deliveries, with their place in the file."""
        return [(number, line) for number, line in enumerate(self.months[month], 2) if not isinstance(line, str)]

    def refuse(self, month, number, why):
        self.refused.append((self.name(month), number, why))

    def drop(self, line):
        del self.truth[line[0], line[1].isoformat()]


READS = {}


def reads(id, what):
    return lambda change: READS.setdefault(id, (what, change)) and change


@reads("r1", "three people wrote these files, each in their own way")
def _(f): pass


@reads("r2", "the same cafe is written in many ways")
def _(f):
    for lines in f.months.values():
        for line in lines:
            line[0] = f.rng.choice([line[0], WRITTEN.get(line[0], line[0]) if line[0] != "Old Port" else line[0], line[0].upper(), f"  {line[0].replace(' ', '  ')} "])
    f.months[2026, 1][3][0] = "قهوة الميناء"
    f.truth = {(cafe, day): kilos for lines in [f.recount()] for (cafe, day), kilos in lines.items()}


def recount(self):
    """What is true after the names were changed: looked up as a person would do it."""
    back = {written: cafe for cafe, written in WRITTEN.items()} | {cafe.casefold(): cafe for cafe in CAFES}
    truth = {}
    for lines in self.months.values():
        for cafe, day, kilos, *_ in lines:
            key = back[" ".join(cafe.split()).casefold()], day.isoformat()
            truth[key] = truth.get(key, 0) + kilos
    return truth


Folder.recount = recount


@reads("r3", "numbers with other digits, and with a comma for the point")
def _(f):
    for n, line in enumerate(f.months[2026, 1]):
        text = f"{line[2].normalize():f}"
        line[2] = [text, text.replace(".", ","), text.translate(str.maketrans("0123456789.", "٠١٢٣٤٥٦٧٨٩٫")), f" {text} kg"][n % 4]


@reads("r4", "empty lines, the headings once more in the middle, and a note with a comma in it")
def _(f):
    for lines in f.months.values():
        lines[2][4] = "call first, then bring"
        lines[5][4] = 'the "new" door; not the old one'
        lines.insert(4, "HEAD")
        lines.insert(7, "")
    f.months[2026, 1].insert(9, ",,,")
    f.months[2025, 8].insert(9, ";;;")


@reads("r5", "some are counted in bags")
def _(f):
    for line in f.months[2025, 3][::3]:
        line[2], line[3] = D(3), "bag"
        f.truth[line[0], line[1].isoformat()] = D(3 * BAG)


@reads("r6", "totals in the middle and at the end, and one of them is wrong")
def _(f):
    first = f.months[2026, 1]
    half, rest = sum(line[2] for line in first[:6]), sum(line[2] for line in first[6:])
    first.insert(6, ["TOTAL", "", half, "", ""])
    first.append(["Total", "", rest, "", ""])
    other = f.months[2025, 8]
    other.append(["المجموع", "", sum(line[2] for line in other) + 10, "", ""])
    f.refuse((2025, 8), len(other) + 1, "total")


@reads("r7", "days that do not exist")
def _(f):
    for month, n, text in (((2026, 1), 2, "2026-01-32"), ((2025, 8), 4, "31/09/2025"), ((2025, 3), 6, "29 Feb 2025"), ((2026, 1), 8, "")):
        f.drop(f.months[month][n])
        f.months[month][n][1] = text
        f.refuse(month, n + 2, "day")


@reads("r8", "a cafe that nobody knows, and one without a name")
def _(f):
    for month, n, text in (((2026, 1), 1, "Blue Door"), ((2025, 3), 5, ""), ((2025, 8), 7, "Palm Houses")):
        f.drop(f.months[month][n])
        f.months[month][n][0] = text
        f.refuse(month, n + 2, "cafe")


@reads("r9", "in January somebody still writes the old year")
def _(f):
    for n in (1, 4):
        line = f.months[2026, 1][n]
        f.drop(line)
        line[1] = line[1].replace(year=2025)
        f.refuse((2026, 1), n + 2, "month")


@reads("r10", "one file was saved twice, and one cafe ordered twice on the same day")
def _(f):
    f.extra["2026-01 (1).csv"] = f.text((2026, 1))
    f.refused += [("2026-01 (1).csv", number, "twice") for number, _ in f.rows((2026, 1))]
    line = f.months[2025, 8][3]
    f.months[2025, 8].append([line[0], line[1], D(7), "", ""])
    f.truth[line[0], line[1].isoformat()] += 7


@reads("r11", "orders that were cancelled")
def _(f):
    for month, n, note in (((2026, 1), 2, "cancelled"), ((2025, 8), 5, "ملغي"), ((2025, 3), 3, "Cancelled, Huda called")):
        f.months[month][n][4] = note
        f.drop(f.months[month][n])


@reads("r12", "kilos that can not be right, and a total that counted a line which we refuse")
def _(f):
    lines = f.months[2026, 1]
    total = sum(line[2] for line in lines if line[4] != "cancelled")
    f.drop(lines[3])
    lines[3][0] = "Blue Door"
    f.refuse((2026, 1), 5, "cafe")
    lines.append(["TOTAL", "", total, "", ""])
    for n, text in ((2, "?"), (6, "-4"), (9, "1200")):
        f.drop(f.months[2025, 3][n])
        f.months[2025, 3][n][2] = text
        f.refuse((2025, 3), n + 2, "kilos")


# ---------------------------------------------------------------- the new system

class New:
    """What the program of this month uses. Each row has a source: “old” came from the files, “program” from a message."""
    def __init__(self, rows=None, seed=0):
        self.rows = {key: [D(kilos), "old"] for key, kilos in (rows or {}).items()}
        self.rng, self.writes, self.calls, self.waited, self.clock, self.before, self.trouble = random.Random(seed), 0, 0, 0, None, 0, None

    def _call(self, write):
        self.calls += 1
        if self.calls > 20_000:
            raise Killed("it was called twenty thousand times")
        if self.clock:
            self.clock(0.02 if write else 3)
        return self.trouble(self, write) if self.trouble else None

    def all(self):
        self._call(False)
        return [(cafe, day, kilos, source) for (cafe, day), (kilos, source) in sorted(self.rows.items())]

    def put(self, cafe, day, kilos):
        after = self._call(True)
        assert cafe in CAFES and re.fullmatch(r"\\d{4}-\\d\\d-\\d\\d", day) and not isinstance(kilos, float), f"this can not go in: {cafe!r}, {day!r}, {kilos!r}"
        self.writes += 1
        self.rows[cafe, day] = [D(str(kilos)), "old"]
        if after:
            raise after

    def remove(self, cafe, day):
        after = self._call(True)
        self.writes += 1
        self.rows.pop((cafe, day), None)
        if after:
            raise after

    def wait(self, seconds):
        self.waited += seconds
        if self.clock:
            self.clock(seconds / 60)

    def old(self):
        return {key: kilos for key, (kilos, source) in self.rows.items() if source == "old"}


BRINGS = {}


def brings(id, what):
    return lambda trial: BRINGS.setdefault(id, (what, trial)) and trial


def same(new, truth):
    have = new.old()
    missing, extra = truth.keys() - have.keys(), have.keys() - truth.keys()
    wrong = [key for key in truth.keys() & have.keys() if truth[key] != have[key]]
    assert not (missing or extra or wrong), f"{len(missing)} rows are missing, {len(extra)} are too many, {len(wrong)} have other kilos"


@brings("b1", "the first time")
def _(f, new):
    move.bring(f.save(), new)
    same(new, f.truth)
    assert new.writes <= len(f.truth), f"{new.writes} writes for {len(f.truth)} rows"


@brings("b2", "the second time, and nothing has changed")
def _(f, new):
    move.bring(f.save(), new)
    new.writes = 0
    move.bring(f.path, new)
    same(new, f.truth)
    assert new.writes == 0, f"nothing has changed, and there were {new.writes} writes"


def correct(f, month=(2026, 1)):
    """Sara changes one line, takes one out, and adds one."""
    lines = f.months[month]
    lines[2][2] += 3
    f.truth[lines[2][0], lines[2][1].isoformat()] += 3
    f.drop(lines.pop(7))
    lines.append(["Roof", date(*month, 29), D("7.5"), "", ""])              # the other lines end on the 28th
    f.truth["Roof", date(*month, 29).isoformat()] = D("7.5")


@brings("b3", "Sara has changed one line, taken one out and added one")
def _(f, new):
    move.bring(f.save(), new)
    correct(f)
    new.writes = 0
    move.bring(f.save(), new)
    same(new, f.truth)
    assert new.writes <= 3, f"three lines have changed, and there were {new.writes} writes"


@brings("b4", "the power goes off in the middle, again and again")
def _(f, new):
    folder = f.save()
    for stop in (1, 2, 9, 20, 30):
        new.before = new.writes

        def trouble(new, write, stop=stop):
            if write and new.writes - new.before >= stop:
                raise Killed
        new.trouble = trouble
        try:
            move.bring(folder, new)
        except Killed:
            pass
    new.trouble = None
    move.bring(folder, new)
    same(new, f.truth)
    assert new.writes <= len(f.truth) + 5, f"{new.writes} writes for {len(f.truth)} rows: what was done is done again"


@brings("b5", "no answer comes, and half of the time the work was done all the same")
def _(f, new):
    def trouble(new, write):
        if new.rng.random() < 0.3:
            if not write or new.rng.random() < 0.5:
                raise TimeoutError("no answer")
            return TimeoutError("no answer")
    new.trouble = trouble
    move.bring(f.save(), new)
    for month in f.months:
        f.drop(f.months[month].pop(3))
    move.bring(f.save(), new)
    same(new, f.truth)


@brings("b6", "it says that it is busy, and for how long")
def _(f, new):
    state = {"free": 0, "pushed": 0}

    def trouble(new, write):
        if new.waited < state["free"]:
            state["pushed"] += 1
            raise Busy(state["free"] - new.waited)
        if new.calls % 10 == 0:
            state["free"] = new.waited + 30
            raise Busy(30)
    new.trouble = trouble
    move.bring(f.save(), new)
    same(new, f.truth)
    assert state["pushed"] == 0, f"it was asked {state['pushed']} times although it had said for how long"


@brings("b7", "a few rows belong to the program, and one of them is in the old files as well")
def _(f, new):
    mine = {("Noon", "2027-01-12"): [D(9), "program"], ("Roof", "2027-01-13"): [D(4), "program"]}
    key = sorted(f.truth)[5]
    mine[key] = [f.truth[key] + 1, "program"]
    new.rows |= {key: list(row) for key, row in mine.items()}
    move.bring(f.save(), new)
    for key, row in mine.items():
        assert new.rows.get(key) == row, f"the row {' '.join(key)} belongs to the program, and it was changed"
    same(new, {k: kilos for k, kilos in f.truth.items() if k != key})


@brings("b8", "the folder is on the network, and today it is empty")
def _(f, new):
    move.bring(f.save(), new)
    for missing in (["2026-01.csv", "2025-08.csv", "2025-03.csv"], ["2025-08.csv"]):
        f.save()
        for name in missing:
            (f.path / name).unlink()
        new.writes = 0
        try:
            move.bring(f.path, new)
        except RuntimeError:
            pass
        else:
            raise AssertionError(f"{len(missing)} of 3 files were gone, and nobody was told (RuntimeError)")
        assert new.writes == 0, f"{len(missing)} of 3 files were gone, and {new.writes} rows were changed in the new system"


@brings("b9", "the new system is down, and stays down")
def _(f, new):
    def trouble(new, write):
        if new.calls > 5:
            raise TimeoutError("no answer")
    new.trouble = trouble
    try:
        move.bring(f.save(), new)
    except (OSError, RuntimeError):
        pass
    else:
        raise AssertionError("it was down, and your program says nothing")
    assert new.calls <= 15, f"it was called {new.calls - 5} times while it was down"


# ---------------------------------------------------------------- compare

COMPARES = {}


def compares(id, what):
    return lambda change: COMPARES.setdefault(id, (what, change)) and change


@compares("c1", "both are equal")
def _(f, new): return []


@compares("c2", "one is missing, one is too many, one is different")
def _(f, new):
    a, b = sorted(f.truth)[4], sorted(f.truth)[20]
    del new.rows[a]
    new.rows[b][0] += D("0.5")
    new.rows["Roof", "2027-01-05"] = [D(6), "program"]
    return [(*a, f.truth[a], None, "only old"), (*b, f.truth[b], f.truth[b] + D("0.5"), "different"), ("Roof", "2027-01-05", None, D(6), "only new")]


def shift(f, new, key, days, kilos=0):
    """In the new system this delivery is on another day."""
    day = (date.fromisoformat(key[1]) + timedelta(days)).isoformat()
    new.rows[key[0], day] = [new.rows.pop(key)[0] + kilos, "program"]
    return key[0], day


def lonely(f, want):
    """Deliveries with nothing else for the same cafe in the ten days around them."""
    near = lambda a, b: a != b and a[0] == b[0] and abs((date.fromisoformat(a[1]) - date.fromisoformat(b[1])).days) <= 5
    return [key for key in sorted(f.truth) if not any(near(key, other) for other in f.truth)][:want]


@compares("c3", "a message after midnight is on the next day")
def _(f, new):
    a, b = lonely(f, 2)
    shift(f, new, a, 1)
    shift(f, new, b, -1)
    return [(*key, f.truth[key], f.truth[key], "another day") for key in (a, b)]


@compares("c4", "two days later, or on the next day with other kilos: that is not the same order")
def _(f, new):
    a, b = lonely(f, 2)
    c, d = shift(f, new, a, 2), shift(f, new, b, 1, kilos=2)
    return [(*a, f.truth[a], None, "only old"), (*b, f.truth[b], None, "only old"), (*c, None, f.truth[a], "only new"), (*d, None, f.truth[b] + 2, "only new")]


@compares("c5", "three days in a row with the same kilos, and the new one has only two of them")
def _(f, new):
    for line in [line for line in f.months[2026, 1] if line[0] == "Saffron"]:
        f.months[2026, 1].remove(line)
        f.drop(line)
        del new.rows["Saffron", line[1].isoformat()]
    for day in (10, 11, 12):
        f.months[2026, 1].append(["Saffron", date(2026, 1, day), D(8), "", ""])
    keys = [("Saffron", f"2026-01-{day}") for day in (10, 11, 12)]
    for key in keys:
        f.truth[key] = D(8)
    new.rows |= {key: [D(8), "program"] for key in (keys[1], keys[2])}
    new.rows["Saffron", "2026-01-13"] = [D(8), "program"]
    new.rows.pop(keys[1])
    return [(*keys[0], D(8), None, "only old"), (*keys[1], D(8), None, "only old"), ("Saffron", "2026-01-13", None, D(8), "only new")]


@compares("c6", "20 and 20.0 are the same, and one row belongs to the program")
def _(f, new):
    for n, row in enumerate(new.rows.values()):
        row[0] = D(f"{row[0]:.2f}")
        row[1] = "program" if n % 2 else "old"
    return []


# ---------------------------------------------------------------- the morning

class Day:
    """Sunday, from eight o'clock. At twelve the cafes begin to send their orders: then exactly one of the two takes them."""
    last = None

    def __init__(self, f, seed, start=0, **bad):
        self.f, self.minute, self.bad, self.log = f, float(start), bad, []
        Day.last = self
        self.takes = {"lock": 5, "unlock": 1, "open": 10, "close": 5, "order": 15, "ask": 10, "invoices": 45, "add_old": 1}
        self.locked = self.opened = self.sent = self.asked = False
        self.told, self.early, self.tried, self.bad_times = [], [], {}, []
        self.new = New(dict(f.truth), seed)
        self.new.clock = self.pass_
        self.new.rows[sorted(f.truth)[7]][1] = "program"                # both have this one, as they ran side by side
        if bad.get("strange"):
            self.new.rows[sorted(f.truth)[7]][0] += 2
        self.folder = f.save()
        if bad.get("new") is not None:
            self.new.trouble = self.down

    def down(self, new, write):
        if self.minute >= self.bad["new"]:
            raise TimeoutError("no answer from the new system")

    def pass_(self, minutes):
        before, self.minute = self.minute, self.minute + minutes
        for minute, cafe, kilos in ((62, "Mint", 9), (71, "Noon", 12)):
            if self.opened and before < minute + self.bad.get("late", 0) <= self.minute and self.bad.get("early"):
                self.new.rows[cafe, "2027-01-17"] = [D(kilos), "program"]
                self.early.append((cafe, "2027-01-17", D(kilos)))

    def now(self):
        return self.minute

    def _do(self, what):
        self.pass_(self.takes[what])
        count = self.tried[what] = self.tried.get(what, 0) + 1
        fails = self.bad.get(what, 0)
        good = count > fails
        self.log.append(f"{8 + int(self.minute) // 60:02}:{int(self.minute) % 60:02} {what}{'' if good else ' FAILS'}")
        if not good:
            raise RuntimeError({"lock": "Sara has the old file open", "unlock": "the network is away", "open": "the new number does not answer",
                                "close": "the network is away", "add_old": "the network is away"}.get(what, what))

    def lock(self):
        self._do("lock")
        self.f.months[2026, 1].append(["Two Cups", date(2026, 1, 30), D(11), "", ""])      # Sara was typing until now
        self.f.truth["Two Cups", "2026-01-30"] = D(11)
        self.f.save()
        self.locked = True

    def unlock(self):
        self._do("unlock")
        assert not self.opened, "the old file is open again, and the new number is still open: now both take orders"
        self.locked = False

    def open(self):
        self._do("open")
        assert self.locked, "the new number is open, and the old file is not closed: now both take orders"
        self.opened = True

    def close(self):
        self._do("close")
        self.opened = False

    def add_old(self, cafe, day, kilos):
        """One more line in the old file."""
        self._do("add_old")
        assert not self.locked, "the old file is read-only, and somebody wrote into it"
        year, month = int(day[:4]), int(day[5:7])
        self.f.months.setdefault((year, month), []).append([cafe, date.fromisoformat(day), D(str(kilos)), "", ""])
        key = cafe, day
        self.f.truth[key] = self.f.truth.get(key, 0) + D(str(kilos))
        self.f.save()

    def order(self):
        """An order from us. Does it come out at the other end?"""
        try:
            self._do("order")
        except RuntimeError:
            return False
        return self.opened

    def ask(self, text):
        """Huda, on the phone. True, False, or None if nobody answers."""
        answer = self.bad.get("huda", True)
        self.pass_(self.takes["ask"] if answer is not None else 30)
        self.log.append(f"{8 + int(self.minute) // 60:02}:{int(self.minute) % 60:02} ask: {answer}")
        self.asked = answer is True
        self.ready = self.locked and self.opened and self.tried.get("order", 0) > self.bad.get("order", 0) and self.new.rows.get(("Two Cups", "2026-01-30"), [0])[0] == 11
        return answer

    def invoices(self):
        """They can not be taken back."""
        assert self.asked, "the invoices went out, and Huda had not said yes"
        assert self.ready, "Huda said yes, but something was not ready when you asked"
        self._do("invoices")
        self.sent = True

    def tell(self, text):
        self.told.append(text)
        self.log.append(f"{8 + int(self.minute) // 60:02}:{int(self.minute) % 60:02} tell: {text}")


MORNINGS = {  # what, the outcome, what is bad
    "m1": ("all goes well", "moved", {}),
    "m2": ("Sara has the old file open, twice", "moved", {"lock": 2}),
    "m3": ("Sara has the old file open, and went for a walk", "back", {"lock": 99}),
    "m4": ("the first test order is lost, and the second comes", "moved", {"order": 1}),
    "m5": ("no test order comes, and two cafes have been early", "back", {"order": 99, "early": True, "late": -30}),
    "m6": ("Huda says no", "back", {"huda": False, "early": True}),
    "m7": ("Huda does not answer", "back", {"huda": None, "early": True}),
    "m8": ("the new number does not answer", "back", {"open": 99}),
    "m9": ("the new system is down from the beginning", "back", {"new": 0}),
    "m10": ("it is late: there is no time for the invoices", "back", {"start": 155}),
    "m11": ("no order comes, and then the network is away while you go back", "back", {"order": 99, "close": 1, "unlock": 2, "add_old": 1, "early": True, "late": -30}),
    "m12": ("an hour and a half late, and there is just enough time", "moved", {"start": 100, "lock": 1, "order": 1}),
    "m13": ("it is late, and no test order comes", "back", {"start": 170, "order": 99}),
    "m14": ("the new system has two kilos more for one cafe, and nobody knows why", "back", {"strange": True}),
}


def morning(f, seed, what, outcome, bad):
    before = dict(f.truth)
    day = Day(f, seed, **bad)
    said = move.change(day)
    day.new.trouble = None
    assert said == outcome, f"it ends with {said!r}, and should end with {outcome!r}"
    assert len(day.told) == 1 and day.told[0].startswith(outcome) and len(day.told[0]) <= 200, f"what everybody is told: {day.told}"
    assert day.minute <= NOON, f"ready at {8 + int(day.minute) // 60}:{int(day.minute) % 60:02}, and the cafes began at 12:00"
    if outcome == "moved":
        assert day.locked and day.opened and day.sent, "moved, but not everything was done"
    else:
        assert not day.locked, "we went back, and Sara can not write into the old file"
        assert not day.opened, "we went back, and the new number still takes orders"
        for cafe, when, kilos in day.early:
            have = f.truth.get((cafe, when))
            assert have == kilos, f"{cafe} was early with {kilos} kilos, and in the old file it is {have}"
        for key, kilos in before.items():
            assert f.truth[key] == kilos, f"{' '.join(key)} had {kilos} kilos in the old file, and now it has {f.truth[key]}"
    return day


# ---------------------------------------------------------------- everything

def folder(seed, months=((2025, 3), (2025, 8), (2026, 1)), each=12):
    return Folder(random.Random(seed), months, each)


def one(seed, id):
    """One case. Gives the folder, and the day if there is one."""
    f = folder(f"{seed}{id}")
    try:
        if id in READS:
            READS[id][1](f)
            rows, refused = move.read(f.save())
            assert sorted(refused) == sorted(f.refused), f"refused: {sorted(set(refused) - set(f.refused))[:3]} too many, {sorted(set(f.refused) - set(refused))[:3]} missing"
            wrong = [key for key in rows.keys() | f.truth.keys() if rows.get(key) != f.truth.get(key)]
            assert not wrong, f"{' '.join(wrong[0])}: you have {rows.get(wrong[0])}, and it is {f.truth.get(wrong[0])}" + (f" ({len(wrong) - 1} more)" if len(wrong) > 1 else "")
        elif id in BRINGS:
            BRINGS[id][1](f, New(seed=f"{seed}{id}"))
        elif id in COMPARES:
            f = folder(f"{seed}{id}", each=7)
            new = New(f.truth)
            expected = sorted(COMPARES[id][1](f, new), key=lambda row: row[:2])
            found = sorted(move.compare(f.save(), new), key=lambda row: row[:2])
            assert found == expected, f"you say {[tuple(map(str, row)) for row in found][:3]}, and it is {[tuple(map(str, row)) for row in expected][:3]}"
        else:
            return morning(f, seed, *MORNINGS[id])
    finally:
        shutil.rmtree(f.path, ignore_errors=True)


def years(seed):
    """Two years, with a little of everything, a new system with moods, a correction, and the morning."""
    f = folder(f"{seed} years", [(year, month) for year in (2025, 2026) for month in range(1, 13)], 60)
    new = New(seed=seed)
    try:
        for id in ("r11", "r12", "r3"):
            READS[id][1](f)
        rows, refused = move.read(f.save())
        assert rows == f.truth and sorted(refused) == sorted(f.refused), "two years: the rows or the refused lines are not right"

        def trouble(new, write):
            dice = new.rng.random()
            if dice < 0.02:
                raise Killed
            if dice < 0.06:
                raise TimeoutError("no answer")
            return TimeoutError("no answer") if dice < 0.1 and write else None
        new.trouble = trouble
        for _ in range(200):
            try:
                move.bring(f.path, new)
                break
            except Killed:
                continue
        new.trouble = None
        same(new, f.truth)
        assert move.compare(f.path, new) == [], "two years: both are equal, and you see a difference"
        correct(f, (2026, 5))
        assert len(move.compare(f.save(), new)) == 3, "two years: Sara has changed three lines"
        day = morning(f, seed, *MORNINGS["m4"])
        assert move.compare(f.save(), day.new) == [], "two years: after the change both should be equal"
    finally:
        shutil.rmtree(f.path, ignore_errors=True)


def run(what, *args):
    try:
        what(*args)
    except (AssertionError, Killed) as error:
        return str(error) or "another result than expected"
    except Exception as error:
        place = next((frame for frame in reversed(traceback.extract_tb(error.__traceback__)) if frame.filename.endswith("move.py")), None)
        return f"{type(error).__name__}: {error}" + (f" (move.py, line {place.lineno})" if place else "")


AREAS = {"r": ("the old files", READS), "b": ("into the new system", BRINGS), "c": ("side by side", COMPARES), "m": ("the morning", MORNINGS)}


def main(seed):
    good = total = 0
    for title, cases in AREAS.values():
        broken = [id for id in cases if run(one, seed, id)]
        good, total = good + len(cases) - len(broken), total + len(cases)
        print(f"{'NO ' if broken else 'ok '} {title}: {len(cases) - len(broken)} of {len(cases)}" + (f"\\n      went wrong: {' '.join(broken)}" if broken else ""), flush=True)
    problem = run(years, seed)
    print(f"{'NO ' if problem else 'ok '} two years, from the first file to the morning" + (f"\\n      {problem}" if problem else ""))
    print(f"\\n{good} of {total} cases" + ("" if problem or good < total else ", and the two years. That was the move"))
    return bool(problem) or good < total


if __name__ == "__main__":
    import move
    words = sys.argv[1:]
    seed = int(words[words.index("--seed") + 1]) if "--seed" in words else 1
    if "--show" in words:
        for id in words[words.index("--show") + 1:]:
            for _, cases in AREAS.values():
                if id in cases:
                    print(f"{id}: {cases[id][0]}")
                    print(f"    {run(one, seed, id) or 'well done'}")
                    if id in MORNINGS:
                        print(*(f"    {line}" for line in Day.last.log), sep="\\n")
    else:
        sys.exit(main(seed))

# commands
uv run python play.py
uv run python play.py --show b5
uv run python play.py --seed 7
# expected answers
ok  the old files: 12 of 12
ok  into the new system: 9 of 9
ok  side by side: 6 of 6
ok  the morning: 14 of 14
ok  two years, from the first file to the morning

41 of 41 cases, and the two years. That was the move

# and with the first version:
0 of 41 cases`,
  doneIf: [
    B('`play.py` يقول `41 of 41 cases, and the two years`.',
      '`play.py` says `41 of 41 cases, and the two years`.'),
    B('جرّبت `--seed` بثلاثة أرقام أخرى، وكلها خضراء.',
      'You have tried `--seed` with three other numbers, and all are green.'),
    B('لا يوجد في برنامجك سطر يرمي شيئاً بلا أن يقول أين ولماذا.',
      'No line of your program throws something away without saying where and why.'),
    B('مشروعك أنت منشور، واستخدمه شخص غيرك في عمل حقيقي أسبوعاً على الأقل.',
      'Your own project is published, and somebody else has used it for real work for at least a week.'),
    B('عنده `PROJECT.md` و`README.md` و`RUNBOOK.md` و`HANDOVER.md`، وكل أمر فيها جُرّب في نسخة جديدة.',
      'It has `PROJECT.md`, `README.md`, `RUNBOOK.md` and `HANDOVER.md`, and each command in them was tried in a fresh copy.'),
    B('كتبت قصته في صفحة، برقم قبل ورقم بعد، وما لم ينجح.',
      'You have written its story on one page, with a number before, a number after, and what did not go well.')
  ],
  solution: B(`في حلنا نحو 190 سطراً، وكان في النسخة الأولى 55. الحالات الإحدى والأربعون كلها خضراء، والسنتان أيضاً. جرّبناه مع ستين رقماً لـ\`--seed\`، وكان أخضر في كل مرة.

**ما يجعل كل دالة من الأربع بسيطة قرار واحد:**

| الدالة | القرار |
|---|---|
| \`read\` | لكل سؤال صغير دالة، وكل واحدة تجيب بـ\`None\` إن لم تعرف. فلا يوجد \`try\` حول السطر كله، ولكل سطر مرفوض سبب |
| \`bring\` | لا «تنسخ». تسأل ما الذي يجب أن يكون هناك، وتنظر إلى ما هو هناك، وتفعل الفرق فقط. فالتشغيل الثاني لا يكلّف شيئاً، وبعد انقطاع الكهرباء تبدأ من الأول ببساطة |
| \`compare\` | أزل أولاً كل ما يتساوى. ما يبقى قليل، وهناك فقط نبحث عن شريك في اليوم السابق أو التالي |
| \`change\` | كل خطوة نجحت تضع طريق رجوعها في قائمة. والرجوع هو الأسطر القليلة نفسها أينما كنت |

**انظر إلى \`bring\` مرة أخرى.** لا يوجد ملف «وصلت إلى هنا»، ولا جدول لما تم، ولا حالة خاصة لانقطاع الكهرباء. جرّبناها خمس مرات، وليس لواحدة منها سطر خاص في الكود. هذا ما قصده الأسبوع 31 بـ«مرتان مثل مرة».

**وما يسهل أن يفوتك:**

- **المجلد الفارغ ليس أمراً.** برنامج يجعل الطرفين متساويين يفرغ الجديد بالرضا نفسه حين تغيب الشبكة. لذلك: إن كان أكثر من صف من كل عشرة سيختفي، فتوقف، ودع إنساناً ينظر.
- **«لا جواب» لا تعني «لم يحدث».** وبما أن \`put\` يجوز أن تأتي مرتين، يكفي أن تسأل مرة أخرى. ولو كانت «أضف 5 كيلو» بدل «هو 12 كيلو» لكان هذا خطأ.
- **المجموع شاهد.** في \`r12\` فيه سطر نرفضه. إن تركت هذا السطر خارج الجمع اتهمت مجموعاً صحيحاً.
- **ثلاثة أيام متتالية بالوزن نفسه** (\`c5\`): من يبحث عن شريك قبل أن يزيل المتساوي يمزّق أزواجاً سليمة.
- **وطريق الرجوع يأخذ وقتاً أيضاً.** في \`m13\` الساعة 11:41. يوجد وقت لطلب تجربة آخر، وينتهي عند 11:56. ثم يأخذ الإغلاق والفتح ست دقائق، فتصير 12:02. فارجع عند 11:41.
- **أغلق الجديد أولاً، ثم افتح القديم.** بالعكس يستقبل الاثنان الطلبات خمس دقائق، وستبحث عن هذين الطلبين في مارس.

**وهل يجد \`play.py\` كل خطأ؟** وضعنا 60 خطأً صغيراً في الحل، واحداً بعد الآخر، ولوحظ منها 54. والستة الباقية لا تغيّر شيئاً مهماً: أربع محاولات أو أربعون لإغلاق الملف مثلاً، أو واحد من فحصين يقف أحدهما خلف الآخر.

**وما الذي ليس فيه؟** لم يسأل أحد سارة عن الأسطر المرفوضة. برنامجك يعطي قائمة بالملف والسطر والسبب، وهذا أفضل ما يستطيعه برنامج. والدقائق العشر مع سارة ما زالت عليك.

**إن كان حلك مختلفاً** وكل شيء أخضر، فهو جيد مثله. انظر مرة ثانية إلى شيء واحد: أعطِ \`read\` ملفاً من عملك الحقيقي. ماذا ترفض، وهل السبب صحيح؟

**وأنت الآن في نهاية هذه الرحلة.** في الأسبوع الأول كتبت سطراً يطبع نصاً. والآن نقلت سنتين من عمل متجر، وكنت تستطيع أن ترجع عند كل خطوة حتى الأخيرة. وما يأتي بعد ذلك ليس درساً آخر: خذ شخصاً واحداً، وعملاً واحداً يأخذ وقته، وابدأ من الصفحة الأولى في \`PROJECT.md\`.`,
`Our solution has about 190 lines, and the first version had 55. All 41 cases are green, and the two years as well. We tried it with sixty numbers for \`--seed\`, and it was green each time.

**What makes each of the four functions simple is one decision:**

| Function | The decision |
|---|---|
| \`read\` | Each small question has its own function, and each of them answers with \`None\` if it does not know. So there is no \`try\` around the whole line, and each refused line has a reason |
| \`bring\` | It does not “copy”. It asks what should be there, looks at what is there, and only does the difference. So a second run costs nothing, and after a power cut you just start again |
| \`compare\` | First take away all that is equal. What is left is small, and only there do we look for a partner on the day before or after |
| \`change\` | Each step that went well puts its way back on a list. Going back is the same few lines, wherever you are |

**Look at \`bring\` once more.** There is no file “I was here”, no table of what is done, and no special case for the power cut. It was five trials, and none has a line of its own in the code. That is what week 31 meant by “the same twice is once”.

**And what is easy to overlook:**

- **An empty folder is no instruction.** A program that makes both sides equal empties the new one just as willingly when the network is away. So: if more than one row of ten would go, stop, and let a person look.
- **“No answer” does not mean “not done”.** As \`put\` may come twice, asking again is enough. With “add 5 kilos” in place of “it is 12 kilos” this would be wrong.
- **The total is a witness.** In \`r12\` it includes a line that we refuse. If you leave this line out of the sum, you accuse a total that is right.
- **Three days in a row with the same kilos** (\`c5\`): whoever looks for a partner before taking away what is equal tears good pairs apart.
- **The way back takes time as well.** In \`m13\` it is 11:41. There is time for one more test order, and it ends at 11:56. Then closing and opening take six minutes, and it is 12:02. So go back at 11:41.
- **First close the new one, and then open the old one.** The other way round both take orders for five minutes, and you will look for those two orders in March.

**Does \`play.py\` find every mistake?** We put 60 small faults into the solution, one after the other, and 54 were noticed. The other six change nothing that matters: four tries or forty to close the file, for example, or one of two checks that stand one behind the other.

**What is not in it?** Nobody has asked Sara about the refused lines. Your program gives a list with file, line and reason, and that is the best that a program can do. The ten minutes with Sara are still yours.

**If yours is different** and all is green, it is as good. Look a second time at one thing: take \`read\` and give it a file of your own, from your real work. What does it refuse, and is the reason right?

**And then you are at the end of this journey.** In week one you wrote a line that prints a text. Now you have moved two years of a business and could have gone back at each step until the last. What comes next is not another lesson: take one person, one piece of work that costs them time, and begin on page one of \`PROJECT.md\`.`),
  solutionCode: `"""move.py: brings the old files into the new system, compares the two, and makes the change on one morning."""
import csv
import io
import re
from datetime import date, datetime, timedelta
from decimal import Decimal, InvalidOperation
from pathlib import Path

NOON, BAG, TRIES = 240, 5, 8
HEADS = {  # the first heading, and where we find: cafe, day, kilos, unit, note
    "cafe": (0, 1, 2, None, 3), "المقهى": (0, 1, 2, None, 3), "date": (1, 0, 2, 3, 4)}
TOTALS, CANCELLED = ("total", "المجموع"), ("cancelled", "ملغي")
DIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩٫,", "0123456789..")


# ------------------------------------------------------------ the old files

def plain(text):
    return " ".join(text.split()).casefold()


def lines_of(path):
    data = path.read_bytes()
    try:
        text = data.decode("utf-8-sig")
    except UnicodeDecodeError:
        text = data.decode("cp1256")
    return csv.reader(io.StringIO(text), delimiter=";" if ";" in text.splitlines()[0] else ",")


def to_day(text):
    for form in ("%Y-%m-%d", "%d/%m/%Y", "%d %b %Y"):
        try:
            return datetime.strptime(text.strip(), form).date()
        except ValueError:
            continue
    return None


def to_number(text):
    try:
        return Decimal(text.translate(DIGITS).casefold().replace("kg", "").strip())
    except InvalidOperation:
        return Decimal(0)


def to_kilos(text, unit=""):
    """A number that can be right, or None."""
    kilos = to_number(text) * (BAG if plain(unit) == "bag" else 1)
    return kilos if 0 < kilos <= 500 else None


def read(folder):
    """All old files: {(cafe, day): kilos}, and the lines that we refuse: (file, line, why)."""
    folder = Path(folder)
    with open(folder / "names.csv", encoding="utf-8") as file:
        names = {plain(row["written"]): row["cafe"] for row in csv.DictReader(file)}
    rows, came_from, refused = {}, {}, []
    for path in sorted(folder.glob("????-??*.csv"), key=lambda path: (path.name[:7], len(path.name), path.name)):
        places, summed = None, Decimal(0)
        reader = lines_of(path)
        for cells in reader:
            if not any(cell.strip() for cell in cells):
                continue
            if plain(cells[0]) in HEADS:
                places = HEADS[plain(cells[0])]
                continue
            written, when, number, unit, note = ("" if place is None or place >= len(cells) else cells[place] for place in places)
            if plain(written) in TOTALS:
                if to_number(number) != summed:
                    refused.append((path.name, reader.line_num, "total"))
                summed = Decimal(0)
                continue
            if plain(note).startswith(CANCELLED):
                continue
            cafe, day, kilos = names.get(plain(written)), to_day(when), to_kilos(number, unit)
            summed += kilos or 0                                       # the person who made the total counted this line as well
            key = cafe, day and day.isoformat()
            why = ("cafe" if not cafe else "day" if not day else "month" if key[1][:7] != path.name[:7] else "kilos" if kilos is None
                   else "twice" if came_from.get(key, path) != path else None)
            if why:
                refused.append((path.name, reader.line_num, why))
                continue
            came_from[key] = path
            rows[key] = rows.get(key, 0) + kilos                       # twice in one file: two orders for one delivery
    return rows, refused


# ------------------------------------------------------------ into the new system

def insist(new, what, *args):
    """Everything we ask for may be asked for twice. So after “no answer” we simply ask again, but not for ever."""
    for turn in range(TRIES):
        try:
            return what(*args)
        except OSError as problem:
            if turn == TRIES - 1:
                raise
            new.wait(getattr(problem, "seconds", 2 ** turn))


def bring(folder, new):
    """Makes the old rows of the new system equal to the files. Can be run ten times, and stopped at any place."""
    rows, _ = read(folder)
    there = {(cafe, day): (kilos, source) for cafe, day, kilos, source in insist(new, new.all)}
    old = {key for key, (_, source) in there.items() if source == "old"}
    gone = old - rows.keys()
    if len(gone) > len(old) / 10:
        raise RuntimeError(f"{len(gone)} of {len(old)} rows are not in the files any more. Is the folder there?")
    for key, kilos in rows.items():
        if key not in there or key in old and there[key][0] != kilos:
            insist(new, new.put, *key, kilos)
    for key in gone:
        insist(new, new.remove, *key)


# ------------------------------------------------------------ side by side

def compare(folder, new):
    """Each difference once: (cafe, day, old, new, what)."""
    old, _ = read(folder)
    now = {(cafe, day): kilos for cafe, day, kilos, _ in insist(new, new.all)}
    found = [(*key, old[key], now[key], "different") for key in old.keys() & now.keys() if old[key] != now[key]]
    left, right = ({key: one[key] for key in sorted(one.keys() - other.keys())} for one, other in ((old, now), (now, old)))
    for (cafe, day), kilos in left.items():
        near = [(cafe, (date.fromisoformat(day) + timedelta(days)).isoformat()) for days in (1, -1)]
        twin = next((key for key in near if right.get(key) == kilos), None)
        if twin:
            del right[twin]
        found.append((cafe, day, kilos, kilos if twin else None, "another day" if twin else "only old"))
    found += [(*key, None, kilos, "only new") for key, kilos in right.items()]
    return sorted(found, key=lambda row: row[:2])


# ------------------------------------------------------------ the morning

def change(day):
    """Each step has a way back. We only go on while there is time to walk it until noon."""
    back = []

    def fits(*steps):
        return day.now() + sum(day.takes[step] for step in steps) + sum(day.takes[step] for step in back) + 10 <= NOON

    def until_it_works(what, *args):
        for _ in range(TRIES):
            try:
                return what(*args)
            except RuntimeError:
                continue
        raise RuntimeError("the way back does not work. Call somebody")

    def go_back(why):
        for step in reversed(back):
            until_it_works(getattr(day, step))
        if "close" in back:
            old, _ = read(day.folder)
            for cafe, when, kilos, source in insist(day.new, day.new.all):
                if source == "program" and (cafe, when) not in old:
                    until_it_works(day.add_old, cafe, when, kilos)
        day.tell(f"back: {why}. Please write the orders into the old file, as always")
        return "back"

    def step(name, undo):
        for _ in range(4):
            if not fits(name, undo):
                raise RuntimeError(f"no time left for “{name}”")
            try:
                getattr(day, name)()
                back.append(undo)
                return
            except RuntimeError as problem:
                last = problem
        raise last

    try:
        step("lock", "unlock")
        bring(day.folder, day.new)
        if differences := compare(day.folder, day.new):
            return go_back(f"{len(differences)} differences that nobody has explained")
        step("open", "close")
        if not any(fits("order") and day.order() for _ in range(3)):
            return go_back("no test order came out at the other end")
        if not fits("ask", "invoices"):
            return go_back("no time left for the invoices")
        if not day.ask("The old file is closed, both are equal, and a test order came through. Shall the invoices go out?"):
            return go_back("Huda has not said yes")
        if not fits("invoices"):
            return go_back("no time left for the invoices")
    except (OSError, RuntimeError) as problem:
        return go_back(str(problem))
    day.invoices()                                                     # from here on there is no way back
    day.tell("moved: the new number takes all orders from now on, and the old file can only be read")
    return "moved"`,
  pitfalls: [
    B('أصلحت `read` حالة بعد حالة، بسطر `if` جديد لكل واحدة، حتى صار فيها ستون سطراً متداخلاً. ارجع إلى الأسئلة الصغيرة: أي مقهى، وأي يوم، وكم كيلو. لكل سؤال دالة تجيب أو تقول `None`.',
      'You repaired `read` one case after the other, with a new `if` for each, until it had sixty lines inside of each other. Go back to the small questions: which cafe, which day, how many kilos. Each has a function that gives an answer, or says `None`.'),
    B('حذفت كل الصفوف القديمة ثم كتبتها من جديد. يبدو بسيطاً، وينجح في `b1`. ثم تنقطع الكهرباء بين الحذف والكتابة، ولا يبقى عند هدى شيء. افعل الفرق فقط.',
      'You deleted all the old rows and wrote them again. It looks simple, and `b1` is green. Then the power goes off between the two, and Huda has nothing left. Only do the difference.'),
    B('انتظرت إلى الأبد بـ`while True` حتى يعود النظام الجديد. في صباح الانتقال معناه أن لا أحد يرجع قبل الثانية عشرة. ثماني محاولات، ثم قل إنه لا يعمل.',
      'You waited for ever with `while True` until the new system is back. On the morning of the change this means that nobody goes back before twelve. Eight tries, and then say that it is down.'),
    B('كتبت طريق الرجوع لكل فشل وحده، فنسيت في واحد منها أن تفتح الملف القديم. قائمة واحدة لما يُمحى، تُقرأ من آخرها، تكفي لكل فشل.',
      'You wrote the way back for each failure by itself, and in one of them you forgot to open the old file. One list of what has to be undone, read from its end, is enough for every failure.')
  ],
  test: [
T(B('‏`input` يعطي نصاً. اكتب ما يطبعه الكود.\n\n```python\ntyped = "12"                 # from input()\nprint(typed * 2)\n```', '`input` gives a text. Write what the code prints.\n\n```python\ntyped = "12"                 # from input()\nprint(typed * 2)\n```'), ['1212'], B('ضرب نص في 2 يكرّره. حوّله أولاً: `int(typed) * 2` تعطي 24.', 'A text times 2 is that text twice. Turn it into a number first: `int(typed) * 2` gives 24.'), {}),
T(B('تقريب 2.5. اكتب ما يطبعه الكود.\n\n```python\nprint(round(2.5), round(3.5))\n```', 'Rounding 2.5. Write what the code prints.\n\n```python\nprint(round(2.5), round(3.5))\n```'), ['2 4'], B('‏`round` يذهب عند المنتصف إلى الرقم الزوجي. ولهذا للمال `Decimal` وقاعدة مكتوبة.', 'In the middle `round` goes to the even number. That is why money needs `Decimal` and a rule in writing.'), {}),
T(B('كم مرة تدور الحلقة؟ اكتب ما يطبعه الكود.\n\n```python\nn, turns = 20, 0\nwhile n > 1:\n    n //= 2\n    turns += 1\nprint(turns)\n```', 'How often does the loop go round? Write what the code prints.\n\n```python\nn, turns = 20, 0\nwhile n > 1:\n    n //= 2\n    turns += 1\nprint(turns)\n```'), ['4'], B('‏20، ثم 10، ثم 5، ثم 2، ثم 1. كل شيء ينقسم نصفين ينتهي بسرعة، وهذا سر البحث في المرتّب.', '20, then 10, 5, 2 and 1. What is halved each time is soon at its end, and this is the secret of searching in what is sorted.'), {}),
Q(B('عندك `b = a` لقائمة، ثم `b.append(5)`. ماذا في `a`؟', 'You have `b = a` for a list, and then `b.append(5)`. What is in `a`?'), [
      B('الخمسة أيضاً، فهما قائمة واحدة', 'the 5 as well, as both are one list'),
      B('ما كان فيها، لأن `b` نسخة منها', 'what was in it, as `b` is a copy'),
      B('لا شيء، لأنها انتقلت إلى `b`', 'nothing, as it has moved over to `b`'),
      B('خطأ، لأن القائمة مستعملة مرتين', 'an error, as the list is used twice')
    ], B('الاسم الثاني لا يصنع قائمة ثانية. للنسخ: `a.copy()`.', 'A second name does not make a second list. To copy: `a.copy()`.')),
T(B('العدّ بالقاموس. اكتب ما يطبعه الكود.\n\n```python\ncount = {}\nfor cafe in ["Noon", "Mint", "Noon"]:\n    count[cafe] = count.get(cafe, 0) + 1\nprint(count["Noon"], len(count))\n```', 'Counting with a dictionary. Write what the code prints.\n\n```python\ncount = {}\nfor cafe in ["Noon", "Mint", "Noon"]:\n    count[cafe] = count.get(cafe, 0) + 1\nprint(count["Noon"], len(count))\n```'), ['2 2'], B('‏`get` مع قيمة احتياطية يمنع `KeyError` عند أول مرة.', '`get` with a value to fall back on prevents a `KeyError` at the first time.'), {}),
T(B('قيمة افتراضية هي قائمة. اكتب ما يطبعه الكود.\n\n```python\ndef add(item, box=[]):\n    box.append(item)\n    return len(box)\nadd("a")\nprint(add("b"))\n```', 'A default value that is a list. Write what the code prints.\n\n```python\ndef add(item, box=[]):\n    box.append(item)\n    return len(box)\nadd("a")\nprint(add("b"))\n```'), ['2'], B('القائمة صُنعت مرة واحدة، عند تعريف الدالة، وبقيت. اكتب `box=None` واصنعها في الداخل.', 'The list was made once, when the function was defined, and it stays. Write `box=None` and make it inside.'), {}),
Q(B('لماذا لكل مشروع بيئة خاصة به (`uv` أو `venv`)؟', 'Why does each project have an environment of its own (`uv` or `venv`)?'), [
      B('مشروعان قد يحتاجان إلى نسختين من مكتبة', 'two projects may need two versions of one library'),
      B('لأن Python لا يعمل بلا بيئة إطلاقاً', 'because Python does not work at all without one'),
      B('كي يعمل الكود أسرع من المعتاد', 'so that the code runs faster than usual'),
      B('كي يختفي الكود عن بقية المستخدمين', 'so that no other user of the computer can see the code')
    ], B('ومعها ملف `uv.lock`، فيحصل من ينسخ المشروع على النسخ نفسها.', 'And with it comes `uv.lock`, so whoever copies the project gets the same versions.')),
Q(B('ما أسوأ سطر في برنامج يعمل وحده ليلاً؟', 'What is the worst line in a program that runs alone at night?'), [
      B('‏`except Exception: pass`', '`except Exception: pass`'),
      B('‏`raise ValueError("no cafe")`', '`raise ValueError("no cafe")`'),
      B('‏`log.exception("failed")`', '`log.exception("failed")`'),
      B('‏`except TimeoutError: retry()`', '`except TimeoutError: retry()`')
    ], B('يفشل كل شيء، والصباح هادئ. الفشل بصوت أرخص من فشل بصمت.', 'Everything fails, and the morning is quiet. Failing out loud is cheaper than failing in silence.')),
Q(B('كيف تحفظ ملفاً حتى لا يرى أحد نصفه إن انقطعت الكهرباء؟', 'How do you save a file so that nobody ever sees half of it, even if the power goes off?'), [
      B('في ملف مؤقت، ثم `replace` باسمه', 'into a temporary file, and then `replace`'),
      B('بـ`write_text` مباشرة في الملف نفسه', 'with `write_text`, straight into the file'),
      B('مرتين متتاليتين في الملف نفسه', 'twice in a row into the same file'),
      B('سطراً بعد سطر مع وقفة قصيرة', 'one line after the other, with a pause')
    ], B('تغيير الاسم خطوة واحدة: إما القديم كاملاً وإما الجديد كاملاً.', 'Changing the name is one step: either all of the old one, or all of the new one.')),
T(B('المجموعات في regex. اكتب ما يطبعه الكود.\n\n```python\nimport re\nfound = re.search(r"(\\d+)\\s*kg x (\\d+)", "please 2 kg x 3, thanks")\nprint(int(found[1]) * int(found[2]))\n```', 'Groups in a regex. Write what the code prints.\n\n```python\nimport re\nfound = re.search(r"(\\d+)\\s*kg x (\\d+)", "please 2 kg x 3, thanks")\nprint(int(found[1]) * int(found[2]))\n```'), ['6'], B('اسأل دائماً أيضاً: ماذا لو لم يوجد شيء؟ عندها `found` هي `None`.', 'And always ask: what if there is nothing? Then `found` is `None`.'), {}),
T(B('مجموع الضبط. اكتب ما يطبعه الكود.\n\n```python\nlines, loaded, refused = 500, 480, 12\nprint(lines - loaded - refused)\n```', 'A control total. Write what the code prints.\n\n```python\nlines, loaded, refused = 500, 480, 12\nprint(lines - loaded - refused)\n```'), ['8'], B('ثمانية أسطر ضاعت بلا خبر. ما رُفض بسبب مكتوب ليس مشكلة، والذي سكت البرنامج عنه مشكلة.', 'Eight lines are lost without a word. What was refused with a reason is no trouble. What the program is silent about is.'), {}),
Q(B('ملف PDF لا يخرج منه أي نص. ما الأغلب؟', 'No text at all comes out of a PDF. What is most likely?'), [
      B('هو صور ممسوحة، ويحتاج إلى OCR', 'it is a scan, and needs OCR'),
      B('هو أكبر مما تقرؤه المكتبة', 'it is larger than the library can read'),
      B('كُتب في نسخة قديمة من Word', 'it was written in an old version of Word'),
      B('فيه صفحات أكثر من اللازم', 'it has more pages than it should')
    ], B('صورة الكلمة ليست كلمة. افتحه وحاول أن تحدد سطراً بالفأرة: إن لم يتحدد فهو صورة.', 'The picture of a word is not a word. Open it and try to mark a line with the mouse: if you can not, it is a picture.')),
Q(B('خدمة أجابت بـ429. ماذا يفعل برنامجك؟', 'A service answers with 429. What does your program do?'), [
      B('ينتظر ما في `Retry-After` ثم يعيد', 'wait as `Retry-After` says, and ask again'),
      B('يعيد الطلب فوراً حتى ينجح', 'ask again at once until it works'),
      B('يحذف المفتاح ويطلب مفتاحاً جديداً', 'delete the key and ask the service for a new one'),
      B('يتخطى هذا السجل وينتقل إلى الذي بعده', 'leave this record out and take the next')
    ], B('‏429 تعني: أسرعت. الإعادة فوراً تزيد الانتظار على الجميع.', '429 means: you were too fast. Asking again at once makes everybody wait longer.')),
Q(B('تضع اسم مقهى كتبه عميل في صفحة HTML. ماذا تحتاج؟', 'You put the name of a cafe, typed by a customer, into an HTML page. What does it need?'), [
      B('‏`html.escape`، أو قالباً يفعلها', '`html.escape`, or a template that does it'),
      B('أن يكون الاسم أقصر من خمسين حرفاً', 'a name of fewer than fifty letters'),
      B('أن يُكتب بأحرف كبيرة فقط', 'a name in capital letters only'),
      B('أن يوضع في وسم `<b>` لا غير', 'a `<b>` tag around it, and no more')
    ], B('بلا ذلك يصير اسم فيه `<script>` كوداً يعمل عند كل من يفتح الصفحة.', 'Without it a name with `<script>` in it becomes code that runs for everybody who opens the page.')),
Q(B('لماذا تكتب `await` أمام `fetch` في JavaScript؟', 'Why do you write `await` in front of `fetch` in JavaScript?'), [
      B('الجواب يأتي لاحقاً، ونحن ننتظره', 'the answer comes later, and we wait for it'),
      B('كي يُرسل الطلب مشفّراً إلى الخادم', 'so that the request is sent in secret'),
      B('كي يُعاد الطلب تلقائياً إن فشل', 'so that it is sent again if it fails'),
      B('لأن المتصفح يمنع `fetch` وحدها', 'because a browser forbids `fetch` alone')
    ], B('بلا `await` تحصل على وعد بالجواب، لا على الجواب.', 'Without `await` you get the promise of an answer, and not the answer.')),
Q(B('قبل أن تجمع بيانات من موقع، بماذا تبدأ؟', 'Before you collect data from a site, what comes first?'), [
      B('هل يُسمح، وهل توجد API؟', 'may I, and is there an API?'),
      B('كم خيطاً يعمل معاً؟', 'how many threads run at once?'),
      B('كيف أخفي أنني برنامج؟', 'how do I hide that I am a program?'),
      B('أي مكتبة هي الأسرع؟', 'which library is the fastest?')
    ], B('‏API تأخذ ساعة وتبقى سنوات. وقراءة الصفحات تنكسر مع كل تصميم جديد.', 'An API takes an hour and lasts for years. Reading pages breaks with each new design.')),
T(B('كائنان بالقيم نفسها. اكتب ما يطبعه الكود.\n\n```python\nfrom dataclasses import dataclass\n@dataclass(frozen=True)\nclass Order:\n    cafe: str\n    kilos: int\nprint(len({Order("Noon", 5), Order("Noon", 5)}))\n```', 'Two objects with the same values. Write what the code prints.\n\n```python\nfrom dataclasses import dataclass\n@dataclass(frozen=True)\nclass Order:\n    cafe: str\n    kilos: int\nprint(len({Order("Noon", 5), Order("Noon", 5)}))\n```'), ['1'], B('‏`dataclass` تقارن بالقيم، و`frozen` تسمح بوضعها في مجموعة. بلا ذلك كانا اثنين.', 'A `dataclass` compares the values, and `frozen` lets it go into a set. Without that there would be two.'), {}),
T(B('مقهى بلا طلبات. اكتب ما يطبعه الكود.\n\n```python\nimport sqlite3\ndb = sqlite3.connect(":memory:")\ndb.executescript("create table cafe(name); create table ordered(cafe, kilos); insert into cafe values (\'Noon\'), (\'Mint\'); insert into ordered values (\'Noon\', 5), (\'Noon\', 7);")\nprint(db.execute("select count(*) from cafe left join ordered on cafe = name").fetchone()[0])\n```', 'A cafe without orders. Write what the code prints.\n\n```python\nimport sqlite3\ndb = sqlite3.connect(":memory:")\ndb.executescript("create table cafe(name); create table ordered(cafe, kilos); insert into cafe values (\'Noon\'), (\'Mint\'); insert into ordered values (\'Noon\', 5), (\'Noon\', 7);")\nprint(db.execute("select count(*) from cafe left join ordered on cafe = name").fetchone()[0])\n```'), ['3'], B('‏Noon مرتين، وMint مرة مع `NULL`. ومع `join` العادي تختفي Mint من التقرير بصمت.', 'Noon twice, and Mint once with `NULL`. With a plain `join` Mint disappears from the report in silence.'), {}),
Q(B('بعد `merge` صار الجدول أطول من الأصل. ما السبب غالباً؟', 'After a `merge` the table is longer than before. What is mostly the reason?'), [
      B('المفتاح مكرر في الجدول الثاني', 'the key is there twice in the second table'),
      B('الجدول الأول لم يكن مرتّباً بعد', 'the first table had not been sorted yet'),
      B('‏pandas يضيف سطراً لكل عمود جديد', 'pandas adds a line for each new column'),
      B('القيم الفارغة تُحسب مرتين دائماً', 'empty values are always counted twice')
    ], B('ثم يصير مجموع المبيعات أكبر من الحقيقة. اكتب `validate="many_to_one"` فيتوقف.', 'And then the sum of the sales is larger than the truth. Write `validate="many_to_one"`, and it stops.')),
Q(B('رسم أعمدة يبدأ محوره من 95 بدل الصفر. ما المشكلة؟', 'The axis of a bar chart begins at 95 in place of zero. What is the problem?'), [
      B('فرق صغير يبدو ضعفين', 'a small difference looks like double'),
      B('الأرقام الصغيرة لا تُطبع', 'small numbers are not printed'),
      B('الألوان تصير باهتة', 'the colours become pale'),
      B('الرسم يأخذ وقتاً أطول', 'the chart takes longer to draw')
    ], B('في الأعمدة الطول هو الرقم. اقطع أسفلها فتكذب الصورة والأرقام صحيحة.', 'In a bar chart the length is the number. Cut off the lower part, and the picture lies while the numbers are right.')),
Q(B('طلب إلى API فيه كيلو سالب. أين يُوقف؟', 'A request to your API has negative kilos. Where is it stopped?'), [
      B('عند الباب، في نموذج Pydantic', 'at the door, in the Pydantic model'),
      B('في القاعدة، بعد أن يُحفظ', 'in the database, after it was saved'),
      B('في الصفحة التي يكتب فيها العميل', 'in the page where the customer types'),
      B('في التقرير، حين يراه أحد', 'in the report, when somebody sees it')
    ], B('الصفحة تساعد الناس، ولا تمنع من يرسل مباشرة. والباب يراه الجميع.', 'The page helps people, and does not stop whoever sends directly. Everybody comes through the door.')),
Q(B('تجربة خضراء دائماً، حتى حين تحذف الكود الذي تجرّبه. ماذا ينقصها؟', 'A test is always green, even when you delete the code that it tests. What is missing?'), [
      B('‏`assert` على ما خرج حقاً', 'an `assert` on what really came out'),
      B('اسم أطول يشرح ما تفعله', 'a longer name that explains it'),
      B('تشغيلها مرتين في كل يوم', 'running it twice each day'),
      B('نسخة أحدث من مكتبة pytest', 'a newer version of pytest')
    ], B('اجعلها تفشل مرة عن قصد. تجربة لم تفشل قط لم تقل شيئاً بعد.', 'Let it fail once on purpose. A test that has never failed has not said anything yet.')),
Q(B('النموذج أعطى JSON صحيح الشكل فيه سعر خيالي. ما الذي يمنع ذلك؟', 'The model gave JSON of the right shape with a price that it made up. What prevents this?'), [
      B('الكود يأخذ السعر من القاعدة', 'the code takes the price from the database'),
      B('مخطط أدق لشكل الجواب', 'a more exact schema for the answer'),
      B('سؤال النموذج هل هو متأكد', 'asking the model whether it is sure of it'),
      B('نموذج أكبر وأغلى للجواب', 'a larger and dearer model')
    ], B('المخطط يضمن الشكل لا الحقيقة. دع النموذج يقول أي صنف، ودع الكود يعرف بكم.', 'A schema promises the shape, and not the truth. Let the model say which item, and let the code know how much.')),
Q(B('لماذا تُنسخ `uv.lock` و`pyproject.toml` قبل الكود في `Dockerfile`؟', 'Why are `uv.lock` and `pyproject.toml` copied before the code in a `Dockerfile`?'), [
      B('كي لا تُنزّل المكتبات مع كل تغيير', 'so that not each change loads the libraries again'),
      B('كي يبقى الكود سرياً داخل الصورة', 'so that the code stays secret inside the image'),
      B('لأن Docker يقرأ الملفات بالأبجدية', 'because Docker reads the files by the alphabet'),
      B('كي تكون الصورة أكثر أماناً من غيرها', 'so that the image is safer than others')
    ], B('كل سطر طبقة. ما لم يتغيّر فوقه شيء يُؤخذ كما هو، والمكتبات تتغيّر أقل من الكود.', 'Each line is a layer. If nothing above it has changed it is taken as it is, and libraries change less often than code.')),
T(B('مولّد يُقرأ مرتين. اكتب ما يطبعه الكود.\n\n```python\nkilos = (n * 2 for n in [1, 2, 3])\nprint(sum(kilos), sum(kilos))\n```', 'A generator that is read twice. Write what the code prints.\n\n```python\nkilos = (n * 2 for n in [1, 2, 3])\nprint(sum(kilos), sum(kilos))\n```'), ['12 0'], B('المولّد يُعطي كل شيء مرة واحدة. في المرة الثانية لا خطأ، بل صفر.', 'A generator gives everything once. The second time there is no error, but a zero.'), {}),
Q(B('حدث خطأ داخل `with open(...)`. ماذا يحدث للملف؟', 'An error happens inside of `with open(...)`. What happens to the file?'), [
      B('يُغلق، ثم يخرج الخطأ', 'it is closed, and then the error goes on'),
      B('يبقى مفتوحاً حتى ينتهي البرنامج', 'it stays open until the program ends'),
      B('يُحذف ما كُتب فيه حتى الآن', 'what was written so far is deleted'),
      B('يُغلق، ويُبتلع الخطأ بصمت', 'it is closed, and the error is swallowed')
    ], B('هذا كل وعد `with`: التنظيف يحدث، مهما كان الخروج.', 'This is all that `with` promises: the cleaning is done, whatever the way out.')),
Q(B('عشرة آلاف رسالة تنتظر جواب الشبكة. ما الأنسب؟', 'Ten thousand messages wait for an answer from the network. What fits best?'), [
      B('‏asyncio مع حد للعدد معاً', 'asyncio, with a limit on how many at once'),
      B('عملية لكل رسالة على حدة', 'one process for each of the messages'),
      B('حلقة `for` عادية بلا شيء', 'a plain `for` loop, and no more'),
      B('معالج أسرع في الحاسوب نفسه', 'a much faster processor in the same computer')
    ], B('الوقت كله انتظار، لا حساب. والحد يحمي الخدمة التي تسألها.', 'All of the time is waiting, and not computing. And the limit protects the service that you ask.')),
Q(B('غيّرت اسم دالة يستخدمها الناس في مكتبتك. النسخة كانت 1.4.2. فما الجديدة؟', 'You renamed a function of your library that people use. The version was 1.4.2. What is the new one?'), [
      B('2.0.0', '2.0.0'),
      B('1.4.3', '1.4.3'),
      B('1.5.0', '1.5.0'),
      B('1.4.2.1', '1.4.2.1')
    ], B('الرقم الأول وعد: ما دام ثابتاً لا ينكسر كود أحد.', 'The first number is a promise: as long as it stays the same, nobody\'s code breaks.')),
T(B('المتوسط أم الوسيط؟ اكتب ما يطبعه الكود.\n\n```python\nfrom statistics import mean, median\nkilos = [5, 6, 6, 7, 176]\nprint(mean(kilos), median(kilos))\n```', 'The mean or the median? Write what the code prints.\n\n```python\nfrom statistics import mean, median\nkilos = [5, 6, 6, 7, 176]\nprint(mean(kilos), median(kilos))\n```'), ['40 6', '40.0 6'], B('فندق واحد رفع المتوسط إلى أربعين، ولا أحد يطلب أربعين.', 'One hotel has lifted the mean to forty, and nobody orders forty.'), {}),
Q(B('استعلام بطيء على جدول كبير. ما أول شيء تنظر إليه؟', 'A query on a large table is slow. What do you look at first?'), [
      B('خطة القاعدة: `EXPLAIN ANALYZE`', 'the plan: `EXPLAIN ANALYZE`'),
      B('حجم ذاكرة الخادم بالجيجابايت', 'the memory of the server, in GB'),
      B('هل نضيف فهرساً لكل عمود؟', 'whether each column gets an index'),
      B('هل ننتقل إلى قاعدة أخرى؟', 'whether to move to another database')
    ], B('الخطة تقول أين ذهب الوقت. وفهرس لكل عمود يبطئ كل كتابة.', 'The plan says where the time went. And an index on each column makes each write slower.')),
Q(B('شغّلت خط البيانات الليلي مرتين بالخطأ. ما الذي يجب أن يحدث؟', 'By mistake you ran the nightly pipeline twice. What should happen?'), [
      B('النتيجة نفسها كمرة واحدة', 'the same result as after one run'),
      B('خطأ واضح في المرة الثانية', 'a clear error the second time'),
      B('صفوف مضاعفة مع علامة عليها', 'double rows, with a mark on them'),
      B('رسالة إلى هدى في منتصف الليل', 'a message to Huda at midnight')
    ], B('كل خط يُعاد يوماً ما. من يكتب «هكذا يجب أن يكون» بدل «أضف» ينام.', 'Each pipeline is run again some day. Whoever writes “this is how it should be”, and not “add”, can sleep.')),
Q(B('في يوم واحد 40% من الصفوف بلا مدينة، وعادة 2%. ماذا يفعل الخط؟', 'On one day 40% of the rows have no city, and usually it is 2%. What does the pipeline do?'), [
      B('يتوقف ويقول، قبل التقرير', 'stop and say so, before the report'),
      B('يملأ المدينة بأكثرها تكراراً', 'fill in the city that comes most often'),
      B('يحذف الصفوف ويكمل التقرير', 'drop the rows and make the report'),
      B('يكمل، فالملف له الأعمدة الصحيحة', 'go on, as the columns are right')
    ], B('الملف مسموح به، ولا يُصدَّق. شيء تغيّر عند المصدر، وإنسان يجب أن يسأل.', 'The file is allowed, and can not be believed. Something has changed at the source, and a person has to ask.')),
Q(B('كيف تجد زر الحفظ في Playwright بحيث يبقى بعد تصميم جديد؟', 'How do you find the save button in Playwright so that it lasts after a new design?'), [
      B('بدوره واسمه: `get_by_role`', 'by role and name: `get_by_role`'),
      B('بمكانه على الشاشة بالبكسل', 'by its place on the screen, in pixels'),
      B('بـ`div > div:nth-child(3)`', 'by `div > div:nth-child(3)`'),
      B('بلونه كما في لقطة الشاشة', 'by its colour, as in a screenshot')
    ], B('الناس يجدونه بالاسم أيضاً. وما يجده الناس يبقى أطول مما يكتبه المصمم.', 'People find it by its name, too. What people look for lasts longer than what a designer writes.')),
T(B('كم ساعة على الأقل؟ اكتب ما يطبعه الكود.\n\n```python\npages, seconds_between = 7200, 2       # one site, gently\nprint(pages * seconds_between / 3600)\n```', 'How many hours at least? Write what the code prints.\n\n```python\npages, seconds_between = 7200, 2       # one site, gently\nprint(pages * seconds_between / 3600)\n```'), ['4.0'], B('احسب قبل أن تبدأ. وإن كان أطول مما تريد، فاسأل الموقع عن ملف، لا عن سرعة.', 'Work it out before you begin. And if it is longer than you want, ask the site for a file, and not for more speed.'), {}),
Q(B('عميل يغيّر رقم الطلب في الرابط فيرى طلب غيره. ماذا نسيت؟', 'A customer changes the number in the address and sees somebody else\'s order. What did you forget?'), [
      B('هل هذا الطلب له؟', 'does this order belong to them?'),
      B('هل كلمة المرور قوية؟', 'is the password strong?'),
      B('هل الرابط بـHTTPS؟', 'is the address HTTPS?'),
      B('هل الرقم طويل بما يكفي؟', 'is the number long enough?')
    ], B('تسجيل الدخول يقول من أنت. ولكل سجل سؤال آخر: هل يجوز لك هذا بالذات؟', 'Signing in says who you are. Each record has another question: may you see this one?')),
Q(B('أرسلت Telegram الرسالة نفسها مرتين إلى برنامجك. كيف لا يُحفظ الطلب مرتين؟', 'Telegram has sent the same message to your program twice. How is the order not saved twice?'), [
      B('رقم الرسالة مفتاح فريد في القاعدة', 'the number of the message is a unique key'),
      B('تنتظر ثانيتين قبل كل حفظ جديد', 'wait for two seconds before each save'),
      B('تقارن النص بآخر رسالة وصلت', 'compare the text with the last message'),
      B('تطلب من العميل ألا يضغط مرتين', 'ask the customer not to press the button twice')
    ], B('القاعدة ترفض الثانية حتى لو وصلتا في اللحظة نفسها. والنص نفسه قد يكون طلباً جديداً.', 'The database refuses the second, even if both come at the same moment. And the same text may be a new order.')),
Q(B('السؤال «كم سعر Brava 64؟»، والبحث بالمعنى يجد Brava 46. ماذا تضيف؟', 'The question is “how much is Brava 64?”, and search by meaning finds Brava 46. What do you add?'), [
      B('بحثاً بالكلمات بجانبه', 'a search by words next to it'),
      B('قطعاً أطول من المستند', 'longer pieces of the document'),
      B('نموذجاً أكبر للجواب', 'a larger model for the answer'),
      B('أسئلة أكثر في التجربة', 'more questions in the test')
    ], B('الرقمان قريبان في المعنى وبعيدان في السعر. والكلمات لا تخلط بينهما.', 'The two numbers are close in meaning, and far apart in price. Words do not mix them up.')),
Q(B('قبل أي فعل لوكيل يحتاج إلى موافقة إنسان؟', 'Before which step does an agent need a person\'s yes?'), [
      B('ما لا يمكن الرجوع عنه', 'one that can not be taken back'),
      B('كل قراءة من القاعدة', 'each time it reads from the database'),
      B('أول خطوة في كل مهمة', 'the first step of each task'),
      B('كل خطوة تأخذ أكثر من ثانية', 'each step that takes more than a second')
    ], B('من يسأل عن كل شيء يُوافَق له بلا قراءة. احفظ السؤال لما يستحق.', 'Whoever asks about everything gets a yes that nobody has read. Keep the question for what deserves it.')),
T(B('النسخة الجديدة أصابت 41 من 50، والقديمة 39. كم حالة غيّرت الحكم؟ اكتب ما يطبعه الكود.\n\n```python\nprint(41 - 39)\n```', 'The new version got 41 of 50 right, and the old one 39. How many cases are behind it? Write what the code prints.\n\n```python\nprint(41 - 39)\n```'), ['2'], B('حالتان. هذا قد يكون صدفة. شغّلهما على الحالات نفسها، وانظر كم ربحت وكم خسرت.', 'Two cases. This may be chance. Run both on the same cases, and look how many were won and how many lost.'), {}),
Q(B('خادم MCP فيه أربعون أداة، والنموذج يختار الخطأ. ما الأفضل؟', 'An MCP server has forty tools, and the model picks the wrong one. What is best?'), [
      B('أدوات أقل، لكل واحدة عمل كامل', 'fewer tools, each for a whole job'),
      B('أوصاف أطول لكل الأدوات الأربعين', 'longer descriptions for all forty'),
      B('أداة أخرى تختار الأداة المناسبة', 'one more tool that picks the tool'),
      B('أسماء مرقّمة من 1 إلى 40', 'names with numbers from 1 to 40')
    ], B('اكتب الأدوات لما يريد الإنسان أن ينجزه، لا لكل دالة عندك.', 'Make tools for what a person wants to get done, and not one for each of your functions.')),
T(B('جعلت جزءاً يأخذ 10% من الوقت أسرع مئة مرة. كم ثانية بقي من مئة؟ اكتب ما يطبعه الكود.\n\n```python\nprint(90 + 10 / 100)\n```', 'You made a part that takes 10% of the time a hundred times faster. How many of 100 seconds are left? Write what the code prints.\n\n```python\nprint(90 + 10 / 100)\n```'), ['90.1'], B('قِس أولاً، واعمل في المكان الذي فيه الوقت. هذا الأسبوع ضاع من أجل عشر ثوانٍ.', 'Measure first, and work where the time is. A week of work went into ten seconds.'), {}),
Q(B('ستغيّر دالة قديمة من مئتي سطر بلا تجارب. ما أول خطوة؟', 'You are going to change an old function of two hundred lines without tests. What comes first?'), [
      B('تجارب تحفظ ما تفعله الآن', 'tests that keep what it does now'),
      B('كتابتها من جديد في ملف آخر', 'writing it again in another file'),
      B('تقسيمها إلى عشر دوال فوراً', 'cutting it into ten functions at once'),
      B('حذف الأسطر التي تبدو ميتة', 'deleting the lines that look dead')
    ], B('حتى أخطاؤها يعتمد عليها أحد. التقط ما يحدث، ثم غيّر.', 'Somebody rests even on its mistakes. Catch what happens now, and then change it.')),
Q(B('غيّرت `>` إلى `>=` في الكود، وبقيت كل التجارب خضراء. ماذا عرفت؟', 'You changed `>` to `>=` in the code, and all tests stayed green. What do you know now?'), [
      B('لا تجربة تقف عند الحد نفسه', 'no test stands right at the limit'),
      B('الكود صحيح في الحالتين معاً', 'the code is right both ways'),
      B('التجارب سريعة بما يكفي', 'the tests are quick enough'),
      B('العلامتان متساويتان في Python', 'both signs are equal in Python')
    ], B('أضف تجربة عند الرقم نفسه. هناك تسكن أخطاء «واحد أكثر وواحد أقل».', 'Add a test for the number itself. That is where the mistakes of one too many and one too few live.')),
Q(B('مفتاح دخل git أمس، وحذفته اليوم بـcommit جديد. ما حاله؟', 'A key went into git yesterday, and today you deleted it with a new commit. What about the key?'), [
      B('مكشوف، فألغِه واصنع غيره', 'it is out: end it, and make another'),
      B('آمن، لأن الملف لم يعد فيه', 'it is safe, as the file is clean now'),
      B('آمن، إن كان المستودع خاصاً', 'it is safe, if the repository is private'),
      B('آمن، بعد أن يمر يوم كامل', 'it is safe, after a full day has passed')
    ], B('التاريخ يحفظه، وكل نسخة عند غيرك أيضاً. الإلغاء أولاً، والتنظيف بعده.', 'The history keeps it, and so does each copy that others have. End it first, and clean up after that.')),
Q(B('أثناء النشر تعمل النسختان القديمة والجديدة معاً دقائق. كيف تحذف عموداً؟', 'While you deploy, the old and the new version work together for minutes. How do you remove a column?'), [
      B('نسخة لا تقرؤه، ثم نسخة تحذفه', 'one release stops reading it, the next removes it'),
      B('في النسخة نفسها، قبل أن تبدأ', 'in the same release, before it starts'),
      B('في الليل، حين لا يعمل أحد هناك', 'at night, in one go, when nobody is at work there'),
      B('بإعادة تسميته أولاً إلى اسم آخر', 'by giving it another name at first')
    ], B('القديمة ما زالت تسأل عنه. خطوتان صغيرتان، وكل واحدة يمكن الرجوع عنها.', 'The old one still asks for it. Two small steps, and you can go back from each.')),
Q(B('العامل مات بعد أن حفظ الطلب وقبل أن يقول «انتهيت». ماذا يحدث في الطابور؟', 'The worker died after it had saved the order and before it said “done”. What happens in the queue?'), [
      B('تعود الرسالة، فيجب ألا يضر التكرار', 'the message comes back, so twice must do no harm'),
      B('تضيع الرسالة، لأن أحداً أخذها', 'the message is lost, as one worker had already taken it'),
      B('يعرف الطابور أن الطلب محفوظ', 'the queue knows that the order was saved'),
      B('يتوقف الطابور حتى ينظر إنسان', 'the queue stops until a person looks')
    ], B('الطابور يرى فقط أن أحداً لم يقل «انتهيت». مفتاح فريد يجعل المرة الثانية بلا أثر.', 'The queue only sees that nobody said “done”. A unique key lets the second time change nothing.')),
T(B('الوعد 99.5%، و60,000 محاولة في الشهر. كم فشلاً مسموح؟ اكتب ما يطبعه الكود.\n\n```python\nprint(round(60_000 * (1 - 0.995)))\n```', 'The promise is 99.5%, with 60,000 tries a month. How many may fail? Write what the code prints.\n\n```python\nprint(round(60_000 * (1 - 0.995)))\n```'), ['300'], B('هذه ميزانية تُصرف. ما دام فيها باقٍ انشر بجرأة، وحين تنتهي أصلح أولاً.', 'This is a budget to spend. As long as some of it is left, release boldly. When it is gone, repair first.'), {}),
Q(B('ما الذي يجعل أول صفحة في المشروع مفيدة؟', 'What makes the first page of a project useful?'), [
      B('تقول أيضاً ما الذي لن نبنيه', 'it also says what we will not build'),
      B('فيها أسماء كل المكتبات', 'it has the names of all the libraries'),
      B('يزيد طولها على عشر صفحات', 'it is longer than ten pages'),
      B('كتبها نموذج في دقيقة', 'a model wrote it in a minute')
    ], B('كل «ولماذا لا نضيف» تأتي لاحقاً تجد جوابها هناك، أو تجد ثمنها.', 'Each “and why do we not add” that comes later finds its answer there, or its price.')),
T(B('كم شريحة انتهت؟ اكتب ما يطبعه الكود.\n\n```python\nslices = [1.0, 0.9, 0.9, 0.95, 1.0]\nprint(slices.count(1.0))\n```', 'How many slices are finished? Write what the code prints.\n\n```python\nslices = [1.0, 0.9, 0.9, 0.95, 1.0]\nprint(slices.count(1.0))\n```'), ['2'], B('لا «93% من المشروع». اثنتان يستخدمهما شخص، وثلاث لا ينتفع بها أحد بعد.', 'Not “93% of the project”. Two are used by somebody, and three do not help anybody yet.'), {}),
T(B('قاعدة الثلاثة: 200 تسليم بلا فرق. في كم بالمئة قد يخطئ ما زال؟ اكتب ما يطبعه الكود.\n\n```python\nprint(3 / 200 * 100)\n```', 'The rule of three: 200 deliveries without a difference. In what percentage may it still be wrong? Write what the code prints.\n\n```python\nprint(3 / 200 * 100)\n```'), ['1.5'], B('إذن ثبت وعد 98%، أما وعد 99% فيحتاج إلى 300 تسليم بلا فرق.', 'So a promise of 98% is proved, and one of 99% needs 300 deliveries without a difference.'), {}),
Q(B('الفروق الصغيرة كلها في اتجاه واحد. ماذا يعني ذلك غالباً؟', 'All the small differences go the same way. What does this mostly mean?'), [
      B('قطع في مكان، لا تقريب', 'something is cut, and not rounded'),
      B('صدفة ستختفي بعد أسبوع', 'chance, and it is gone in a week'),
      B('القديم كان يخطئ عمداً', 'the old one was wrong on purpose'),
      B('الكمية أقل من أن تُحسب', 'there is too little of it to count')
    ], B('التقريب يذهب إلى الجهتين. وهللة واحدة أربعمئة مرة مال حقيقي.', 'Rounding goes both ways. And one halala four hundred times is real money.')),
Q(B('في صباح الانتقال، أي خطوة تضع قبلها خطاً سميكاً؟', 'On the morning of the change, before which step do you draw a thick line?'), [
      B('أول خطوة لا تُمحى', 'the first that can not be undone'),
      B('أطول خطوة في القائمة', 'the longest one in the whole list'),
      B('أول خطوة في الصباح', 'the first of the morning'),
      B('الخطوة التي تحتاج إلى سارة', 'the one that needs Sara')
    ], B('قبله الرجوع دقائق، وبعده اعتذارات. لذلك يُقال «نعم» هناك.', 'Before it, going back takes minutes. After it, it takes apologies. That is why the “yes” is said there.')),
Q(B('تشاهد شخصاً يستخدم برنامجك، فيتوقف عند زر. لماذا تسكت؟', 'You watch somebody use your program, and they stop at a button. Why are you silent?'), [
      B('غداً لن تكون بجانبه لتشير', 'tomorrow you will not be there to point'),
      B('الكلام يبطئ البرنامج قليلاً', 'talking slows the program down a little'),
      B('كي يشعر بأنه أخطأ في شيء', 'so that they feel they did something wrong'),
      B('لأن السؤال سيأتي في النهاية', 'because the question comes at the end')
    ], B('المكان الذي توقف فيه هو ما جئت من أجله. والمساعدة تخفيه.', 'The place where they stopped is what you came for. Helping hides it.')),
O(B('مشروع من أوله إلى آخره. رتّب:', 'A project from beginning to end. Put it in order.'), [
      B('عُدّ العمل عند من يتعب منه', 'count the work where it hurts'),
      B('صفحة واحدة: لمن، وماذا، وماذا لا', 'one page: for whom, what, and what not'),
      B('حالة واحدة تمر من الأول إلى الآخر', 'one case goes through from end to end'),
      B('القديم والجديد معاً، ولكل فرق سبب', 'old and new together, with a reason for each difference'),
      B('انتقال له طريق رجوع', 'a change that has a way back'),
      B('يعمل أسبوعاً من غيرك', 'it works for a week without you')
    ], B('من يبدأ بالكود يجد السؤال الأول في الأسبوع السادس.', 'Whoever begins with the code finds the first question in week six.')),
Q(B('الأسابيع انتهت. ما أفضل ما تفعله في الأسبوع القادم؟', 'The weeks are over. What is the best that you can do next week?'), [
      B('تنهي شيئاً صغيراً يستخدمه شخص', 'finish something small that somebody uses'),
      B('تبدأ خمسة مشاريع في وقت واحد', 'begin five projects at the same time'),
      B('تعيد قراءة الدروس كلها من أولها', 'read the lessons again from the start'),
      B('تنتظر حتى تشعر بأنك جاهز', 'wait until you feel that you are really ready')
    ], B('الشعور بأنك جاهز يأتي بعد العمل، لا قبله. وما ينقصك سيقوله لك ذلك الشخص.', 'Feeling ready comes after the work, and not before it. And that person will tell you what you still need.'))
  ]
};
