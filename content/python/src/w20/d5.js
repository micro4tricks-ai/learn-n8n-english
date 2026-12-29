// Python week 20, day 5 — running by itself: cron and Windows Task Scheduler, why it works by hand and not in a schedule, a lock, catching up, and knowing that it stopped.
// Checked 2026-12-30: the examples ran on Python 3.14.10; run.bat was run from another folder; the schtasks options come from `schtasks /Create /?` on Windows 11. No task was registered while writing this.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('برنامج يعمل وحده', 'A program that runs by itself'),
  goal: B('تجدول أمرك على Windows أو Linux، وتجعله يعمل بلا إنسان أمامه، ولا يعمل مرتين معاً، ويلحق ما فاته، وتعرف أنت إن توقف.',
    'You schedule your command on Windows or Linux, make it work with nobody in front of it, keep it from running twice at once, let it catch up on what it missed, and learn about it when it stops.'),
  learn: [
    L(B('من يوقظ البرنامج؟ لغة cron', 'Who wakes the program? The language of cron'),
      B('لا تكتب `while True` مع `time.sleep` لعمل شهري: يموت مع أول إعادة تشغيل للجهاز. **النظام هو الذي يوقظ برنامجك**، وبرنامجك يعمل وينتهي.\n\nوعلى Linux يفعل ذلك **cron**: تكتب `crontab -e` ثم سطراً:\n\n```\n0 8 1 * *  /home/sara/report/.venv/bin/python /home/sara/report/report.py all\n```\n\nوالحقول الخمسة بالترتيب:\n\n1. الدقيقة (0 إلى 59)\n2. الساعة (0 إلى 23)\n3. يوم الشهر (1 إلى 31)\n4. الشهر (1 إلى 12)\n5. يوم الأسبوع (0 إلى 6، والأحد 0)\n\nو`*` كل قيمة، و`1-5` مدى، و`1,15` قائمة، و`*/15` كل خمسة عشر.\n\nثلاثة تفاجئ الناس:\n\n- **وقت الخادم** غالباً UTC. الثامنة بالرياض هي `0 5`. اسأل الخادم: `date`.\n- إن حددت **يوم الشهر ويوم الأسبوع معاً** عمل في كل منهما، لا في اجتماعهما.\n- يوم 31 لا يأتي في كل شهر. فلا يعمل الجدول في نوفمبر.\n\nوهذه اللغة نفسها تكتبها في n8n وGitHub Actions وأكثر الخوادم.',
        'Do not write a `while True` with a `time.sleep` for monthly work: it dies the first time the computer restarts. **The system is what wakes your program**, and your program works and ends.\n\nOn Linux it is **cron** that does it: you write `crontab -e`, and then a line:\n\n```\n0 8 1 * *  /home/sara/report/.venv/bin/python /home/sara/report/report.py all\n```\n\nThe five fields, in order:\n\n1. The minute (0 to 59)\n2. The hour (0 to 23)\n3. The day of the month (1 to 31)\n4. The month (1 to 12)\n5. The day of the week (0 to 6, and Sunday is 0)\n\n`*` is every value, `1-5` a range, `1,15` a list, and `*/15` every fifteen.\n\nThree things surprise people:\n\n- **The time of the server** is often UTC. Eight in Riyadh is `0 5`. Ask the server: `date`.\n- If you give **both a day of the month and a day of the week**, it runs on each of them, and not only when they meet.\n- The 31st does not come every month. That schedule does not run in November.\n\nYou write the same language in n8n, in GitHub Actions and on most servers.'),
      `from datetime import datetime, timedelta

def fits(field, value, first=0):
    for part in field.split(","):
        part, _, step = part.partition("/")
        low, _, high = part.partition("-")
        inside = part == "*" or int(low) <= value <= int(high or low)
        if inside and (value - (first if part == "*" else int(low))) % int(step or 1) == 0:
            return True
    return False

def runs(line, start, count):
    minute, hour, day, month, weekday = line.split()
    now, found = start, []
    while len(found) < count:
        by_day = fits(day, now.day, 1)
        by_weekday = fits(weekday, now.isoweekday() % 7)                      # Sunday is 0 in cron
        both = by_day or by_weekday if "*" not in (day, weekday) else by_day and by_weekday
        if fits(minute, now.minute) and fits(hour, now.hour) and fits(month, now.month, 1) and both:
            found.append(f"{now:%a %d %b %H:%M}")
        now += timedelta(minutes=1)
    return found

start = datetime(2026, 10, 30, 9, 0)
for line in ("0 8 1 * *", "30 7 * * 0-4", "*/20 9 * * *", "0 8 1 * 1", "0 8 31 * *"):
    print(f"{line:<14}", " | ".join(runs(line, start, 4)))`,
      B('`* 8 * * *` لمن أراد الثامنة. هذا يعمل ستين مرة بين الثامنة والتاسعة. اكتب الدقيقة `0`.', '`* 8 * * *` by someone who wanted eight o’clock. That runs sixty times between eight and nine. Write the minute, `0`.'), { run: 1 }),
    L(B('على Windows: Task Scheduler', 'On Windows: Task Scheduler'),
      B('افتح Task Scheduler من قائمة ابدأ، ثم Create Task:\n\n1. **General**: اسم واضح، مثل `Monthly report`.\n2. **Triggers**: New، ثم Monthly، وكل الشهور، واليوم 1، والساعة 08:00.\n3. **Actions**: New، وفيها ثلاث خانات:\n   - Program: مسار بايثون كاملاً `C:\\report\\.venv\\Scripts\\python.exe`\n   - Arguments: `report.py all`\n   - **Start in**: `C:\\report`. وهذه التي ينساها الجميع.\n4. **Conditions**: علامة «على الكهرباء فقط» مفعلة من البداية. أزلها لحاسوب محمول.\n5. **Settings**: فعّل «Run task as soon as possible after a scheduled start is missed»، فالجهاز قد يكون مطفأً في الثامنة.\n\nثم اضغط Run بيدك مرة، وانظر **Last Run Result**: القيمة `0x0` نجاح، و`0x1` رمز الخروج 1.\n\nومن سطر الأوامر:\n\n```\nschtasks /Create /TN "Monthly report" /TR "C:\\report\\run.bat" /SC MONTHLY /D 1 /ST 08:00\n```\n\nوليس في هذا الأمر خيار لـ Start in، فأعطه ملف `run.bat` صغيراً يدخل المجلد ثم يشغل. وهو في القوالب.\n\nوالتشغيل وأنت غير داخل على الجهاز يطلب كلمة سرك. اكتبها أنت في نافذة Windows، ولا تضعها في سكربت.',
        'Open Task Scheduler from the Start menu, and then Create Task:\n\n1. **General**: a clear name, like `Monthly report`.\n2. **Triggers**: New, then Monthly, all the months, the day 1, at 08:00.\n3. **Actions**: New, with its three boxes:\n   - Program: the full path of Python, `C:\\report\\.venv\\Scripts\\python.exe`\n   - Arguments: `report.py all`\n   - **Start in**: `C:\\report`. This is the one that everybody forgets.\n4. **Conditions**: “only on AC power” is ticked from the start. Clear it for a laptop.\n5. **Settings**: tick “Run task as soon as possible after a scheduled start is missed”, as the computer may be off at eight.\n\nThen press Run by hand once, and look at **Last Run Result**: `0x0` is success, and `0x1` is the exit code 1.\n\nFrom the command line:\n\n```\nschtasks /Create /TN "Monthly report" /TR "C:\\report\\run.bat" /SC MONTHLY /D 1 /ST 08:00\n```\n\nThat command has no option for Start in, so give it a small `run.bat` that enters the folder and then runs. You find it in the templates.\n\nRunning while you are not signed in asks for your password. Type it yourself in the window of Windows, and never put it in a script.'),
      `from pathlib import PureWindowsPath

def task_line(name, folder, when, day=1):
    """The command to register a monthly task. It only builds the text: read it, and run it yourself."""
    script = PureWindowsPath(folder) / "run.bat"
    if " " in str(script):
        script = f"'{script}'"                       # an inner pair of quotes, for a path with a space
    line = f'schtasks /Create /TN "{name}" /TR "{script}" /SC MONTHLY /D {day} /ST {when}'
    if len(str(script)) > 261:
        raise ValueError("the path is too long for schtasks")
    return line

print(task_line("Monthly report", r"C:\\report", "08:00"))
print(task_line("Monthly report", r"C:\\my tools\\report", "08:00"))
print()
for code, meaning in ((0, "it worked"), (1, "the work failed: read the log"), (2, "the command is written wrongly")):
    print(f"Last Run Result {code:#x}: {meaning}")`,
      B('`python report.py` في خانة Program. الجدول قد لا يعرف أي بايثون تقصد، ويأخذ واحداً بلا مكتباتك. اكتب مسار `.venv` كاملاً.', '`python report.py` in the Program box. The schedule may not know which Python you mean, and takes one without your libraries. Write the full path of the `.venv`.'), { run: 1 }),
    L(B('يعمل بيدي ولا يعمل في الجدول', 'It works by hand, and not in the schedule'),
      B('أكثر سؤال يُسأل عن الجدولة. وعند الجدول خمسة أشياء ليست كما عندك:\n\n1. **المجلد الحالي.** ليس مجلد المشروع، فـ `open("data.csv")` لا تجد شيئاً. ابدأ من مكان الملف:\n   `BASE = Path(__file__).resolve().parent`\n2. **PATH والبيئة.** cron يبدأ ببيئة شبه فارغة. مسارات كاملة، والأسرار من ملف `.env` تقرؤه أنت.\n3. **الترميز.** المخرج إلى ملف على Windows قد يكون بغير UTF-8، فتكسره كلمة عربية في `print`. اضبط `PYTHONUTF8=1`، وهي الأصل من بايثون 3.15.\n4. **لا أحد يجيب.** `input()` تنتظر للأبد أو ترفع `EOFError`، والمتصفح لا يفتح نافذة.\n5. **الحساب والأقراص.** قد يعمل بحساب آخر لا يرى القرص `Z:` ولا مجلداتك.\n\n**والتشخيص بالترتيب:** اكتب الخرج والخطأ في ملف (`>> log.txt 2>&1`)، ثم شغّل الأمر نفسه **من مجلد آخر** بيدك. أكثر الأعطال تظهر هنا.\n\nوفي cron أيضاً: علامة `%` في السطر لها معنى خاص، فاكتبها `\\%`.',
        'It is the most asked question about scheduling. Five things in a schedule are not as they are for you:\n\n1. **The current folder.** It is not the folder of the project, so `open("data.csv")` finds nothing. Start from the place of the file:\n   `BASE = Path(__file__).resolve().parent`\n2. **PATH and the environment.** cron starts with an environment that is almost empty. Use full paths, and secrets from a `.env` file that you read.\n3. **The encoding.** Output to a file on Windows may not be in UTF-8, and then one Arabic word in a `print` breaks it. Set `PYTHONUTF8=1`, which is the default from Python 3.15.\n4. **Nobody answers.** An `input()` waits for ever or raises an `EOFError`, and a browser opens no window.\n5. **The account and the drives.** It may run under another account that does not see the drive `Z:` or your folders.\n\n**Finding the fault, in order:** write the output and the errors to a file (`>> log.txt 2>&1`), and then run the same command by hand **from another folder**. Most faults show themselves here.\n\nIn cron also: a `%` sign in the line has a meaning of its own, so write it as `\\%`.'),
      `import os
import tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as root:
    project = Path(root) / "report"
    project.mkdir()
    (project / "data.csv").write_text("order,total\\n1,115\\n", encoding="utf-8")
    BASE = project                                   # in a real file: Path(__file__).resolve().parent

    home = Path.cwd()
    for title, folder in (("by hand", project), ("in the schedule", Path(root))):
        os.chdir(folder)
        near = Path("data.csv").exists()
        fixed = (BASE / "data.csv").exists()
        print(f"{title:<16} data.csv: {near!s:<6} BASE / data.csv: {fixed}")
    os.chdir(home)

def check_place(needed, environment):
    """Say at the start what is missing, and do not fail in the middle."""
    return [name for name in needed if not environment.get(name)]

print("missing:", check_place(["SMTP_HOST", "SMTP_USER"], {"PATH": "/usr/bin:/bin", "SMTP_HOST": "mail.example.com"}))`,
      B('إصلاح المجلد بـ `os.chdir("C:/Users/sara/...")` داخل الكود. ينكسر على كل جهاز آخر. احسبه من `__file__`.', 'Fixing the folder with an `os.chdir("C:/Users/sara/...")` in the code. It breaks on every other computer. Work it out from `__file__`.'), { run: 1 }),
    L(B('مرتان معاً، ومرة فاتت', 'Twice at once, and once missed'),
      B('الجدول ليس دقيقاً كما تظن: يطول العمل فيبدأ الثاني قبل أن ينتهي الأول، أو ينطفئ الجهاز فيفوت الموعد.\n\n**ملف قفل** يمنع الأول:\n\n```\nwith open("report.lock", "x") as lock:   # "x": اصنعه، وارفع خطأ إن كان موجوداً\n    lock.write(str(os.getpid()))\n```\n\n`"x"` تفحص وتصنع في خطوة واحدة. و`if not exists(): write()` خطوتان، وقد يدخل بينهما برنامج آخر. واحذفه في `finally`. وإن انقطعت الكهرباء بقي القفل، فاجعل القفل الأقدم من ساعتين مثلاً ميتاً يُؤخذ، واكتب ذلك في السجل.\n\n**وللموعد الفائت:** لا تسأل «ما تاريخ اليوم؟» فقط، بل **«ما آخر شهر أنجزته؟»**. احفظه في ملف أو جدول، ثم اعمل كل ما بعده حتى الشهر الماضي. فإن كان الجهاز مطفأً شهرين صنع التقريرين.\n\n**والعلامة بعد العمل، لا قبله.** وكل خطوة تُعاد بلا ضرر: الملف يُكتب فوقه، والرسالة لها علامة خاصة بها كي لا تُرسل مرتين.',
        'A schedule is not as exact as you think: the work takes long, and the second run starts before the first has ended. Or the computer is off, and the time is missed.\n\n**A lock file** prevents the first:\n\n```\nwith open("report.lock", "x") as lock:   # "x": make it, and raise an error if it is there\n    lock.write(str(os.getpid()))\n```\n\n`"x"` checks and makes in one step. `if not exists(): write()` is two steps, and another program can come between them. Remove it in a `finally`. If the power was cut, the lock stays, so take a lock older than, say, two hours as dead, and write that in the log.\n\n**For the time that was missed:** do not only ask “what is today’s date?”, but **“which month did I finish last?”**. Keep it in a file or a table, and then do everything after it, up to last month. If the computer was off for two months, it makes both reports.\n\n**The mark comes after the work, and not before it.** And each step can be repeated with no harm: a file is written over, and a message has a mark of its own, so that it is not sent twice.'),
      `import json
import tempfile
import time
from contextlib import contextmanager
from pathlib import Path

class Busy(Exception):
    pass

@contextmanager                                      # a “with” of your own: week 26 explains it
def only_one(path, dead_after=2 * 3600):
    if path.exists() and time.time() - path.stat().st_mtime > dead_after:
        print("an old lock was left behind; taking it")
        path.unlink()
    try:
        path.open("x").close()
    except FileExistsError:
        raise Busy("another run is still working") from None
    try:
        yield
    finally:
        path.unlink()

def after(month):
    year, number = map(int, month.split("-"))
    return f"{year + number // 12}-{number % 12 + 1:02}"

with tempfile.TemporaryDirectory() as folder:
    lock, state = Path(folder) / "report.lock", Path(folder) / "state.json"
    state.write_text(json.dumps({"done": "2026-10"}))
    with only_one(lock):
        try:
            with only_one(lock):
                print("this line never runs")
        except Busy as error:
            print("second run:", error)
        month, last = after(json.loads(state.read_text())["done"]), "2026-12"
        while month <= last:                         # “2026-11” <= “2026-12” works, as the shape is fixed
            print("making", month)
            state.write_text(json.dumps({"done": month}))        # after the work
            month = after(month)
    print("lock left behind:", lock.exists(), "| state:", state.read_text())`,
      B('علامة «أُنجز» قبل العمل. انقطع الاتصال في منتصفه، والشهر معلّم منجزاً ولا أحد أرسل شيئاً.', 'A “done” mark before the work. The connection broke in the middle, the month is marked as done, and nobody sent anything.'), { run: 1 }),
    L(B('الصمت ليس نجاحاً', 'Silence is not success'),
      B('برنامج يرسل رسالة عند العطل جيد. لكن إن لم يبدأ أصلاً فمن يرسل؟ الجهاز استُبدل، أو انتهت كلمة السر، أو أُوقفت المهمة. تعرف بعد ثلاثة أشهر من سؤال المدير.\n\nثلاث طبقات، من الأسهل:\n\n1. **سجل** في ملف بتاريخ ووقت: بدأ، وماذا فعل بالأعداد، وانتهى. و`RotatingFileHandler` لا تدعه يكبر بلا حد.\n2. **رسالة عند الفشل** فيها: ما الذي فشل، وأين السجل، وماذا يفعل القارئ.\n3. **نبضة** (`heartbeat`) بعد كل نجاح: وقت يُكتب في مكان **يفحصه شيء آخر**. وإن مر الموعد بلا نبضة أرسل هو التنبيه.\n\nوالفاحص يجب أن يكون على غير جهاز العمل. n8n مناسب جداً: برنامجك ينادي Webhook بعد النجاح، وسير فيه Schedule Trigger يفحص كل يوم متى جاءت آخر نبضة.\n\n**وأين يعمل البرنامج نفسه؟**\n\n- جهازك: للتجربة، ولعمل لا يضر تأخره.\n- خادم يعمل دائماً: لما يعتمد عليه غيرك (الأسبوع 24).\n- **n8n**: عقدة Execute Command معطلة في n8n 2 من البداية، فاجعل n8n ينادي خدمتك بـ HTTP Request (الأسبوع القادم)، أو دع cron يشغل بايثون وn8n يراقب.',
        'A program that sends a message when it breaks is good. But if it never started, who sends? The computer was replaced, a password ran out, or the task was turned off. You learn of it three months later, from a question by the manager.\n\nThere are three layers, from the easiest:\n\n1. **A log** in a file with a date and a time: started, what it did in numbers, and ended. `RotatingFileHandler` does not let it grow without end.\n2. **A message on failure** with: what failed, where the log is, and what the reader should do.\n3. **A heartbeat** after each success: a time, written to a place that **something else checks**. If the time passes with no heartbeat, that other thing sends the warning.\n\nThe checker has to be on another computer than the work. n8n fits very well: your program calls a Webhook after a success, and a workflow with a Schedule Trigger checks each day when the last heartbeat came.\n\n**Where does the program itself run?**\n\n- Your computer: for trying, and for work that may be late.\n- A server that is always on: for what others depend on (week 24).\n- **n8n**: the Execute Command node is off in n8n 2 from the start, so let n8n call your service with an HTTP Request (next week), or let cron run Python and n8n watch.'),
      `import logging
import tempfile
from datetime import datetime, timedelta
from logging.handlers import RotatingFileHandler
from pathlib import Path

def health(heartbeats, now):
    """What is late? heartbeats: name -> (last success, the longest gap that is normal)."""
    late = []
    for name, (last, gap) in sorted(heartbeats.items()):
        if last is None or now - last > gap:
            late.append(f"{name}: {'never' if last is None else f'last success {last:%d %b %H:%M}'}")
    return late

now = datetime(2027, 1, 4, 9, 0)
for line in health({
    "backup": (now - timedelta(hours=7), timedelta(hours=26)),            # each day, and two hours to spare
    "prices": (now - timedelta(days=3), timedelta(hours=26)),
    "monthly report": (datetime(2026, 12, 1, 8, 1), timedelta(days=32)),
    "new job": (None, timedelta(days=1)),
}, now):
    print("LATE", line)

with tempfile.TemporaryDirectory() as folder:
    path = Path(folder) / "report.log"
    handler = RotatingFileHandler(path, maxBytes=300, backupCount=2, encoding="utf-8")
    handler.setFormatter(logging.Formatter("%(levelname)s %(message)s"))
    log = logging.getLogger("night")
    log.setLevel(logging.INFO)
    log.propagate = False
    log.addHandler(handler)
    for number in range(40):
        log.info("run %s: 42 orders, 1 report, 0 problems", number)
    handler.close()
    log.removeHandler(handler)
    print({file.name: file.stat().st_size for file in sorted(Path(folder).iterdir())})`,
      B('رسالة «كل شيء بخير» كل صباح. بعد أسبوع لا يقرؤها أحد، ولا يلاحظ أحد يوماً لم تأت فيه.', 'An “all is well” message each morning. After a week nobody reads it, and nobody notices the day it did not come.'), { run: 1 })
  ],
  practice: [
    P('اكتب بلغة cron: كل يوم أحد 07:30. ثم آخر النهار 17:00 من الأحد إلى الخميس. ثم أول يناير.', 'Write in cron: each Sunday at 07:30. Then 17:00 from Sunday to Thursday. Then the first of January.', 'قارن مع crontab.guru. `30 7 * * 0`، `0 17 * * 0-4`، `0 0 1 1 *`.', 'Compare with crontab.guru. `30 7 * * 0`, `0 17 * * 0-4`, and `0 0 1 1 *`.'),
    P('شغّل أمر الأمس من مجلد آخر بمسار كامل. ماذا انكسر؟', 'Run yesterday’s command from another folder with a full path. What broke?', 'أصلح كل مسار ليبدأ من `BASE`.', 'Make each path start from `BASE`.'),
    P('أنشئ في Task Scheduler مهمة تشغل سكربتاً يكتب الوقت والمجلد الحالي في ملف، بعد خمس دقائق.', 'In Task Scheduler make a task that runs a script which writes the time and the current folder to a file, five minutes from now.', 'أي مجلد كتب؟ أضف Start in وأعد. ثم احذف المهمة.', 'Which folder did it write? Add Start in, and do it again. Then delete the task.'),
    P('اجعل السكربت ينتهي بـ `sys.exit(1)` وشغله من المهمة.', 'Let the script end with `sys.exit(1)`, and run it from the task.', 'Last Run Result يعرض `0x1`.', 'Last Run Result shows `0x1`.'),
    P('شغّل برنامجاً فيه `only_one` و`time.sleep(30)` في نافذتين.', 'Run a program with `only_one` and a `time.sleep(30)` in two windows.', 'الثاني يخرج فوراً. ثم أغلق الأول بالقوة: ماذا بقي؟', 'The second leaves at once. Then close the first by force: what stayed behind?'),
    P('ابنِ في n8n سيراً يستقبل نبضة بـ Webhook ويحفظ وقتها، وآخر يفحصها كل صباح.', 'Build an n8n workflow that takes a heartbeat with a Webhook and saves its time, and another that checks it each morning.', 'لا ترسل شيئاً حين يكون كل شيء بخير.', 'Send nothing when all is well.')
  ],
  drills: [
    D(B('اكتب `fits(field, value)` لحقل واحد من cron: `*`، ورقم، ومدى `1-5`، وقائمة `1,15`، وخطوة `*/15` تبدأ من الصفر. والقائمة قد تجمع أشكالاً: `0,10-12`.', 'Write `fits(field, value)` for one field of cron: `*`, a number, a range `1-5`, a list `1,15`, and a step `*/15` that starts from zero. A list may mix the shapes: `0,10-12`.'),
      'def fits(field, value):\n    return field == str(value)\n',
      { test: 'for field, yes, no in (("*", (0, 59), ()), ("5", (5,), (0, 15, 50)), ("1-5", (1, 3, 5), (0, 6)), ("1,15", (1, 15), (5, 11)), ("*/15", (0, 15, 45), (1, 20, 59)), ("0,10-12", (0, 10, 12), (1, 13)), ("08", (8,), (0,))):\n    for value in yes:\n        assert fits(field, value) is True, (field, value)\n    for value in no:\n        assert fits(field, value) is False, (field, value)' },
      [B('ابدأ بـ `for part in field.split(","):` وأعد `True` عند أول جزء يناسب.', 'Start with `for part in field.split(","):`, and return `True` at the first part that fits.'), B('`part.startswith("*/")` ثم `value % int(part[2:]) == 0`.', '`part.startswith("*/")`, and then `value % int(part[2:]) == 0`.')],
      'def fits(field, value):\n    for part in field.split(","):\n        if part == "*":\n            return True\n        if part.startswith("*/"):\n            if value % int(part[2:]) == 0:\n                return True\n        elif "-" in part:\n            low, high = part.split("-")\n            if int(low) <= value <= int(high):\n                return True\n        elif int(part) == value:\n            return True\n    return False\n'),
    D(B('اكتب `next_run(now, day, hour)` تعيد أول موعد **بعد** `now` لعمل شهري في يوم `day` الساعة `hour:00`. وإن كان الشهر أقصر من `day` فآخر يوم فيه. وإن كان `now` هو الموعد نفسه فالشهر الذي بعده.', 'Write `next_run(now, day, hour)` that returns the first time **after** `now` for monthly work on the day `day` at `hour:00`. If the month is shorter than `day`, take its last day. If `now` is that very time, take the month after it.'),
      'from calendar import monthrange\nfrom datetime import datetime\n\n\ndef next_run(now, day, hour):\n    return datetime(now.year, now.month + 1, day, hour)\n',
      { test: 'd = datetime\nassert next_run(d(2026, 12, 30, 9), 1, 8) == d(2027, 1, 1, 8)\nassert next_run(d(2027, 1, 1, 7, 59), 1, 8) == d(2027, 1, 1, 8)\nassert next_run(d(2027, 1, 1, 8), 1, 8) == d(2027, 2, 1, 8)\nassert next_run(d(2027, 1, 31, 9), 31, 8) == d(2027, 2, 28, 8)\nassert next_run(d(2027, 2, 28, 9), 31, 8) == d(2027, 3, 31, 8)\nassert next_run(d(2028, 2, 1), 30, 6) == d(2028, 2, 29, 6)' },
      [B('احسب موعد هذا الشهر: `min(day, monthrange(year, month)[1])`. فإن لم يكن بعد `now` فالشهر التالي.', 'Work out the time in this month: `min(day, monthrange(year, month)[1])`. If it is not after `now`, take the next month.'), B('`year, month = (year + 1, 1) if month == 12 else (year, month + 1)`', '`year, month = (year + 1, 1) if month == 12 else (year, month + 1)`')],
      'from calendar import monthrange\nfrom datetime import datetime\n\n\ndef next_run(now, day, hour):\n    year, month = now.year, now.month\n    while True:\n        moment = datetime(year, month, min(day, monthrange(year, month)[1]), hour)\n        if moment > now:\n            return moment\n        year, month = (year + 1, 1) if month == 12 else (year, month + 1)\n'),
    D(B('اكتب `to_make(done, today, limit=6)` تعيد قائمة الشهور التي لم تُصنع: من بعد `done` (نص مثل `2026-10`) إلى الشهر الذي قبل شهر `today`. وإن كان `done` هو `None` فالشهر الماضي وحده. وإن كانت أكثر من `limit` فارفع `ValueError`: ملف الحالة غالباً تالف.', 'Write `to_make(done, today, limit=6)` that returns the list of the months that were not made: from after `done` (a text like `2026-10`) to the month before that of `today`. If `done` is `None`, it is last month alone. If there are more than `limit`, raise a `ValueError`: the state file is probably broken.'),
      'from datetime import date\n\n\ndef to_make(done, today, limit=6):\n    return [f"{today.year}-{today.month - 1}"]\n',
      { test: 'assert to_make("2026-10", date(2027, 1, 4)) == ["2026-11", "2026-12"]\nassert to_make("2026-12", date(2027, 1, 31)) == [] and to_make("2027-01", date(2027, 1, 5)) == []\nassert to_make(None, date(2027, 1, 1)) == ["2026-12"] and to_make(None, date(2026, 10, 9)) == ["2026-09"]\nassert len(to_make("2026-06", date(2027, 1, 1))) == 6\ntry:\n    to_make("2020-01", date(2027, 1, 1))\n    ok = False\nexcept ValueError:\n    ok = True\nassert ok' },
      [B('حوّل الشهر إلى عدد واحد: `year * 12 + month - 1`. فيصير المدى `range`.', 'Turn a month into one number: `year * 12 + month - 1`. Then the span is a `range`.'), B('والعودة: `f"{n // 12}-{n % 12 + 1:02}"`.', 'The way back: `f"{n // 12}-{n % 12 + 1:02}"`.')],
      'from datetime import date\n\n\ndef to_make(done, today, limit=6):\n    this = today.year * 12 + today.month - 1\n    if done is None:\n        first = this - 1\n    else:\n        year, month = map(int, done.split("-"))\n        first = year * 12 + month\n    months = [f"{n // 12}-{n % 12 + 1:02}" for n in range(first, this)]\n    if len(months) > limit:\n        raise ValueError(f"{len(months)} months to make since {done}: check the state file")\n    return months\n'),
    D(B('اكتب `take(path, now, dead_after)` تحاول أخذ القفل وتكتب فيه `now` (ثوانٍ، عدد)، وتعيد `True`. وإن كان موجوداً وأحدث من `dead_after` ثانية تعيد `False` ولا تلمسه. وإن كان أقدم، أو كان محتواه تالفاً، تأخذه وتعيد `True`. واصنع الملف بالطريقة التي تفحص وتصنع في خطوة واحدة.', 'Write `take(path, now, dead_after)` that tries to take the lock, writes `now` in it (seconds, a number), and returns `True`. If it is there and is younger than `dead_after` seconds, return `False` and do not touch it. If it is older, or what is in it is broken, take it and return `True`. Make the file in the way that checks and makes in one step.'),
      'from pathlib import Path\n\n\ndef take(path, now, dead_after):\n    if path.exists():\n        return False\n    path.write_text(str(now))\n    return True\n',
      { test: 'import tempfile\nmodes = []\nclass Spy(type(Path())):\n    def open(self, mode="r", *a, **k):\n        modes.append(mode)\n        return super().open(mode, *a, **k)\nwith tempfile.TemporaryDirectory() as folder:\n    lock = Spy(folder) / "a.lock"\n    assert take(lock, 1000, 60) is True and float(lock.read_text()) == 1000\n    assert any("x" in m for m in modes), "make it with the mode x"\n    assert take(lock, 1059, 60) is False and float(lock.read_text()) == 1000\n    assert take(lock, 1061, 60) is True and float(lock.read_text()) == 1061\n    lock.write_text("")\n    assert take(lock, 1062, 60) is True and float(lock.read_text()) == 1062' },
      [B('جرّب `path.open("x")` أولاً، وأمسك `FileExistsError`.', 'Try `path.open("x")` first, and catch the `FileExistsError`.'), B('عند الخطأ اقرأ العمر. `float("")` ترفع `ValueError`: تالف. ثم `unlink()` وحاول مرة ثانية.', 'On that error read the age. `float("")` raises a `ValueError`: broken. Then `unlink()`, and try once more.')],
      'from pathlib import Path\n\n\ndef take(path, now, dead_after):\n    for attempt in range(2):\n        try:\n            with path.open("x") as lock:\n                lock.write(str(now))\n            return True\n        except FileExistsError:\n            try:\n                alive = now - float(path.read_text()) <= dead_after\n            except ValueError:\n                alive = False\n            if alive:\n                return False\n            path.unlink()\n    return False\n'),
    D(B('اكتب `run_all(jobs, state, now)` لثلاثة أعمال أو أكثر. `jobs` قاموس من الاسم إلى دالة بلا مدخلات. تُشغل كلها ولو فشل بعضها. من نجح تُكتب نبضته `state[name] = now`، ومن فشل تبقى نبضته القديمة. وتعيد زوجاً: رمز الخروج (0 أو 1) ورسالة. الرسالة فارغة إن نجح الكل، وإلا سطر لكل فشل: `الاسم: نوع الخطأ: نصه`.', 'Write `run_all(jobs, state, now)` for three jobs or more. `jobs` is a dictionary from the name to a function with no inputs. All of them run, even if some fail. For one that worked its heartbeat is written, `state[name] = now`, and for one that failed the old heartbeat stays. Return a pair: the exit code (0 or 1) and a message. The message is empty if all worked, or else one line for each failure: `name: type of the error: its text`.'),
      'def run_all(jobs, state, now):\n    for name, job in jobs.items():\n        state[name] = now\n        job()\n    return 0, "all is well"\n',
      { test: 'done = []\ndef bad():\n    raise FileNotFoundError("orders.csv")\ndef worse():\n    return 1 / 0\nstate = {"b": 5}\nassert run_all({"a": lambda: done.append("a"), "b": bad, "c": worse, "d": lambda: done.append("d")}, state, 9) == (1, "b: FileNotFoundError: orders.csv\\nc: ZeroDivisionError: division by zero")\nassert done == ["a", "d"] and state == {"b": 5, "a": 9, "d": 9}, state\nassert run_all({"a": lambda: None}, state, 10) == (0, "") and state["a"] == 10' },
      [B('`try` و`except Exception as error` **داخل** الحلقة، والنبضة في `else`.', 'A `try` and an `except Exception as error` **inside** the loop, and the heartbeat in the `else`.'), B('`f"{name}: {type(error).__name__}: {error}"`', '`f"{name}: {type(error).__name__}: {error}"`')],
      'def run_all(jobs, state, now):\n    problems = []\n    for name, job in jobs.items():\n        try:\n            job()\n        except Exception as error:\n            problems.append(f"{name}: {type(error).__name__}: {error}")\n        else:\n            state[name] = now\n    return (1 if problems else 0), "\\n".join(problems)\n')
  ],
  code: [
    C(B('ملف run.bat للجدول على Windows', 'A run.bat file for a schedule on Windows'), `@echo off
rem Put this file next to report.py, and give its full path to Task Scheduler.
rem %~dp0 is the folder of this file, so it does not matter where the task starts.
cd /d "%~dp0"
set PYTHONUTF8=1
if not exist logs mkdir logs
".venv\\Scripts\\python.exe" report.py all >> "logs\\task.txt" 2>&1
exit /b %errorlevel%`, { show: 1 }),
    C(B('ملف crontab بشرح كل سطر', 'A crontab file, with each line explained'), `# Edit it with: crontab -e        See it with: crontab -l
# The time is that of the server. Ask it: date        Riyadh is UTC+3 all year.
PATH=/usr/local/bin:/usr/bin:/bin
PYTHONUTF8=1

# minute hour day month weekday   command (one line, full paths)
# the first day of each month, 08:00 in Riyadh (05:00 UTC)
0 5 1 * *    cd /home/sara/report && .venv/bin/python report.py all >> logs/task.txt 2>&1

# a second try at noon: it does nothing if the morning worked
0 9 1 * *    cd /home/sara/report && .venv/bin/python report.py all >> logs/task.txt 2>&1

# 17:00 in Riyadh from Sunday to Thursday
0 14 * * 0-4 cd /home/sara/report && .venv/bin/python check.py >> logs/check.txt 2>&1`, { show: 1 })
  ],
  words: [
    W('unattended', 'بلا إنسان أمامه', 'with nobody there to watch or answer', 'An unattended program must not ask a question.'),
    W('power cut', 'انقطاع الكهرباء', 'a time when the electricity stops', 'The lock file stayed there after a power cut.'),
    W('sign of life', 'علامة أن العمل ما زال يعمل', 'something that shows a job still runs', 'The server gave no sign of life for two days.'),
    W('to catch up', 'يلحق ما فاته', 'to do the work that was missed', 'The job caught up on November and December.'),
    W('current folder', 'المجلد الذي يعمل البرنامج منه الآن', 'the folder that a program is working in', 'The current folder is not the project folder.'),
    W('missed run', 'تشغيل فات موعده', 'a run that did not happen at its time', 'Task Scheduler can start a missed run later.')
  ],
  read: [
    R('crontab.guru', 'https://crontab.guru/', 'اكتب خمسة حقول واقرأ معناها فوراً. جرّب تمارين اليوم.', 'Write five fields, and read what they mean at once. Try today’s exercises.'),
    R('Microsoft: schtasks create', 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/schtasks-create', 'الأمثلة في آخر الصفحة تكفي.', 'The examples at the end of the page are enough.')
  ],
  challenge: B('جدوِل برنامجاً صغيراً ينفعك حقاً (نسخة احتياطية، أو فحص موقعك) واتركه أسبوعين. في الأسبوع الثاني أطفئ الجهاز في موعده مرة، واكسر ملف الإعدادات مرة. كيف عرفت؟ وبعد كم من الوقت؟',
    'Schedule a small program that is of real use to you (a backup, or a check of your website), and leave it for two weeks. In the second week, turn the computer off at its time once, and break the settings file once. How did you find out? And after how long?'),
  quiz: [
    Q(B('متى يعمل `30 6 * * 0-4`؟', 'When does `30 6 * * 0-4` run?'), [B('06:30 من الأحد إلى الخميس', '06:30 from Sunday to Thursday'), B('06:30 من الاثنين إلى الجمعة', '06:30 from Monday to Friday'), B('06:30 في أول أربعة أيام من الشهر', '06:30 on the first four days of the month'), B('كل 30 دقيقة من الساعة 0 إلى 4', 'Each 30 minutes, from 0:00 to 4:00')], B('الدقيقة أولاً، ثم الساعة. والأحد في cron رقمه 0.', 'The minute comes first, and then the hour. Sunday is 0 in cron.')),
    Q(B('الخادم على UTC وتريد الثامنة صباحاً بالرياض. ماذا تكتب؟', 'The server is on UTC, and you want eight in the morning in Riyadh. What do you write?'), [B('`0 5 * * *`', '`0 5 * * *`'), B('`0 8 * * *`', '`0 8 * * *`'), B('`0 11 * * *`', '`0 11 * * *`'), B('`5 0 * * *`', '`5 0 * * *`')], B('الرياض تسبق UTC بثلاث ساعات طول السنة، فاطرحها.', 'Riyadh is three hours ahead of UTC all year, so take them away.'), 'from datetime import datetime, timedelta, timezone\nt = datetime(2027, 1, 1, 8, tzinfo=timezone(timedelta(hours=3))).astimezone(timezone.utc)\nprint(f"{t.minute} {t.hour} * * *")'),
    Q(B('البرنامج يعمل بيدك، وفي الجدول يقول `FileNotFoundError: config.toml`. ما السبب الأقرب؟', 'The program works by hand, and in the schedule it says `FileNotFoundError: config.toml`. What is the likely cause?'), [B('المجلد الحالي ليس مجلد المشروع', 'The current folder is another one'), B('الجدول حذف ملف الإعدادات', 'The schedule deleted the settings file'), B('بايثون الجدول لا يقرأ صيغة TOML', 'The Python of the schedule cannot read TOML'), B('الملف مفتوح في محرر على الجهاز', 'The file is open in an editor')], B('اجعل المسار يبدأ من `Path(__file__).resolve().parent`، أو املأ Start in.', 'Let the path start from `Path(__file__).resolve().parent`, or fill in Start in.')),
    Q(B('لماذا `open(path, "x")` أصح من `if not path.exists(): path.write_text(...)` لملف القفل؟', 'Why is `open(path, "x")` better than `if not path.exists(): path.write_text(...)` for a lock file?'), [B('الفحص والصنع خطوة واحدة', 'Checking and making are one step'), B('الملف يُحذف وحده في النهاية', 'The file is deleted by itself at the end'), B('الملف يصير مخفياً عن غيره', 'The file becomes hidden from others'), B('يعمل ولو كان القرص ممتلئاً', 'It works even if the disk is full')], B('بين السؤال والكتابة قد يدخل تشغيل ثانٍ ويرى أن الملف غير موجود أيضاً.', 'Between the question and the writing, a second run can come in and also see that there is no file.')),
    Q(B('الجهاز كان مطفأً في أول نوفمبر وأول ديسمبر. كيف يصنع البرنامج التقريرين في يناير؟', 'The computer was off on the first of November and of December. How does the program make both reports in January?'), [B('يقرأ آخر شهر أنجزه ويعمل ما بعده', 'It reads the last month it did, and goes on'), B('يعمل كل دقيقة حتى يجد شهراً ناقصاً', 'It runs each minute, until it finds a missing month'), B('يصنع دائماً تقارير السنة كلها', 'It always makes the reports of the whole year'), B('يحسب «الشهر الماضي» من تاريخ اليوم', 'It works out “last month” from the date of today')], B('تاريخ اليوم وحده يعطي شهراً واحداً. والحالة المحفوظة تعرف ما فات.', 'The date of today gives one month only. The state that you keep knows what was missed.')),
    Q(B('كيف تعرف أن المهمة نفسها أُوقفت ولم تعد تبدأ؟', 'How do you find out that the task itself was turned off, and no longer starts?'), [B('شيء آخر يلاحظ غياب النبضة', 'Something else notices that no heartbeat came'), B('البرنامج يرسل رسالة عند العطل', 'The program sends a message when it breaks'), B('السجل يكتب سطراً أن المهمة أُوقفت', 'The log writes a line that the task was turned off'), B('رمز الخروج يصير 1 في كل يوم', 'The exit code becomes 1 on each day')], B('برنامج لم يبدأ لا يكتب ولا يرسل. الفاحص يجب أن يكون خارجه.', 'A program that never started writes and sends nothing. The checker has to be outside it.')),
    T(B('اكتب بلغة cron: الساعة 09:00 تماماً، أول كل شهر.', 'Write in cron: exactly 09:00, on the first of each month.'), ['0 9 1 * *', '00 9 1 * *', '0 09 1 * *', '00 09 1 * *', '0 9 1 */1 *', '0 09 01 * *', '00 09 01 * *'], B('الدقيقة 0، والساعة 9، واليوم 1، ثم كل الشهور وكل أيام الأسبوع.', 'The minute 0, the hour 9, the day 1, and then every month and every day of the week.')),
    T(B('في Task Scheduler، ما اسم الخانة التي تحدد المجلد الحالي للبرنامج؟', 'In Task Scheduler, what is the name of the box that sets the current folder of the program?'), ['Start in', 'Start in (optional)', 'startin', 'start in:'], B('مكتوب بجانبها optional، ولأكثر البرامج ليست كذلك.', 'It says optional beside it, and for most programs it is not.')),
    O(B('رتّب ما يفعله التشغيل المجدول.', 'Put in order what a scheduled run does.'), [B('خذ القفل', 'Take the lock'), B('اقرأ آخر شهر أُنجز', 'Read the last month that was done'), B('اصنع التقرير الناقص', 'Make the missing report'), B('اكتب أن الشهر أُنجز', 'Write that the month is done'), B('أرسل النبضة', 'Send the heartbeat'), B('اترك القفل', 'Let go of the lock')], B('العلامة بعد العمل، فإن انكسر أعاده التشغيل التالي. والقفل يحيط بكل شيء.', 'The mark comes after the work, so if it breaks the next run does it again. The lock goes around everything.'))
  ]
};
