// Python week 8, day 4 — logging: levels, basicConfig, logger per module, log file, exc_info, lazy arguments, rotation, what never to log.
// Checked 2026-12-29 on Python 3.14 and docs.python.org/3/howto/logging.html.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('السجل: برنامج يحكي ما فعل', 'The log: a program that tells what it did'),
  goal: B('تستبدل `print` بسجل فيه الوقت والمستوى، وتكتبه في ملف، وتحفظ قصة الخطأ كاملة، ولا تكتب فيه سراً.',
    'Replace `print` with a log that has the time and the level, write it to a file, keep the full story of an error, and never write a secret in it.'),
  learn: [
    L(B('لماذا لا تكفي `print`؟', 'Why is `print` not enough?'),
      B('برنامج يعمل الساعة 3 صباحاً لا يقرأ أحد شاشته. وفي الصباح يسأل العميل: هل وصلت الفواتير كلها؟ **السجل** يجيب: ماذا حدث، ومتى، وبأي درجة من الأهمية.\n\nالفرق في ثلاثة أشياء:\n\n1. كل سطر فيه الوقت والمستوى دون أن تكتبهما.\n2. تغيّر مقدار التفصيل من مكان واحد، دون حذف سطور.\n3. يذهب إلى ملف أو شاشة أو الاثنين معاً.\n\nو`print` تبقى لناتج البرنامج الذي طلبه المستخدم، مثل الجدول أو التقرير. والسجل لما يحدث في الداخل.',
        'A program that runs at 3 in the morning has nobody reading its screen. In the morning the client asks: did all the invoices go out? The **log** answers: what happened, when, and how important it was.\n\nThe difference is in three things:\n\n1. Each line has the time and the level without you writing them.\n2. You change the amount of detail from one place, with no lines to delete.\n3. It goes to a file, to the screen, or to both.\n\n`print` stays for the output that the user asked for, such as a table or a report. The log is for what happens inside.'),
      `import logging
import sys

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)-7s %(message)s",
    datefmt="%Y-%m-%d %H:%M:%S",
    stream=sys.stdout,          # without this it goes to the error stream
    force=True,                 # start clean if it was set before
)

logging.info("started")
logging.warning("customer 17 has no email")
logging.debug("this line does not show: the level is INFO")
logging.info("finished: 41 sent, 1 skipped")`, null, { run: 1 }),
    L(B('خمسة مستويات', 'Five levels'),
      B('| المستوى | متى تستعمله | مثال |\n|---|---|---|\n| `DEBUG` | تفاصيل للإصلاح | قيمة متغير |\n| `INFO` | سير العمل العادي | `42 invoices sent` |\n| `WARNING` | شيء غريب وأكملنا | عميل بلا بريد |\n| `ERROR` | عمل محدد فشل | فاتورة لم تُرسل |\n| `CRITICAL` | البرنامج لا يستطيع أن يكمل | لا اتصال بقاعدة البيانات |\n\nالمستوى الذي تختاره يعرض نفسه وما فوقه. والمستوى المبدئي في بايثون `WARNING`، لذلك لا تظهر `info` إذا نسيت الإعداد.\n\nاختر المستوى بسؤال: من يجب أن يتحرك؟ لا أحد: `INFO`. ربما أحد غداً: `WARNING`. أحد اليوم: `ERROR`.',
        '| Level | When to use it | Example |\n|---|---|---|\n| `DEBUG` | detail for repairs | the value of a variable |\n| `INFO` | normal progress | `42 invoices sent` |\n| `WARNING` | something odd, and we went on | a customer with no email |\n| `ERROR` | one piece of work failed | an invoice that was not sent |\n| `CRITICAL` | the program cannot go on | no link to the database |\n\nThe level you choose shows itself and those above it. The default level in Python is `WARNING`, so `info` does not show if you forget the setup.\n\nChoose the level with a question: who has to act? Nobody: `INFO`. Perhaps someone tomorrow: `WARNING`. Someone today: `ERROR`.'),
      `import logging
import sys

for level in ("DEBUG", "WARNING"):
    logging.basicConfig(level=level, format="%(levelname)s %(message)s", stream=sys.stdout, force=True)
    print("--- level", level)
    logging.debug("row = {'id': 17}")
    logging.info("reading 42 rows")
    logging.warning("row 17 has no email")
    logging.error("row 30 was not sent")`, null, { run: 1 }),
    L(B('سجل باسم كل وحدة، وفي ملف', 'A logger named after each module, and a file'),
      B('في أول كل وحدة اكتب `log = logging.getLogger(__name__)`، واستعمل `log.info` بدلاً من `logging.info`. هكذا يظهر في السطر من أي ملف جاء.\n\nأما `basicConfig` فتُكتب **مرة واحدة** في `main`. الوحدة التي يستوردها غيرك لا تضبط السجل، بل تكتب فيه فقط.\n\nوللكتابة في ملف أضف `filename="app.log"` و`encoding="utf-8"`. وللشاشة والملف معاً مرر `handlers` فيها **معالجان**.\n\nوالملف يكبر بلا نهاية، لذلك استعمل `RotatingFileHandler`: يبدأ ملفاً جديداً عند حجم معين ويبقي عدداً محدداً من القديمة.',
        'At the top of each module write `log = logging.getLogger(__name__)`, and use `log.info` in place of `logging.info`. Then the line shows which file it came from.\n\n`basicConfig` is written **once**, in `main`. A module that others import does not set the log up; it only writes to it.\n\nTo write to a file, add `filename="app.log"` and `encoding="utf-8"`. For the screen and a file together, pass `handlers` with two **handlers**.\n\nThe file grows without end, so use a `RotatingFileHandler`: it starts a new file at a certain size and keeps a fixed number of the old ones.'),
      `import logging
import sys
from logging.handlers import RotatingFileHandler

def setup_log(level: str = "INFO") -> None:
    """Call once, from main()."""
    logging.basicConfig(
        level=level,
        format="%(asctime)s %(levelname)-7s %(name)s: %(message)s",
        datefmt="%H:%M:%S",
        handlers=[
            logging.StreamHandler(sys.stdout),
            RotatingFileHandler("app.log", maxBytes=1_000_000, backupCount=3, encoding="utf-8"),
        ],
        force=True,
    )

log = logging.getLogger("invoice.send")        # in a real module: __name__

setup_log()
log.info("41 invoices sent")

with open("app.log", encoding="utf-8") as f:
    print("in the file:", f.read().splitlines()[-1].split(" ", 1)[1])`, null, { run: 1 }),
    L(B('سجّل الخطأ بقصته كاملة', 'Record an error with its whole story'),
      B('`log.exception("...")` داخل `except` تكتب الرسالة **ومعها traceback كاملاً** بمستوى `ERROR`. هذا أهم سطر في أي برنامج يعمل وحده.\n\n`log.error(e)` تكتب الرسالة وحدها: `\'price\'`. ستسأل نفسك في الصباح: أي سطر؟ وأي ملف؟\n\nواكتب في الرسالة **ما الذي كنت تعمل عليه**: رقم الطلب أو اسم الملف. الخطأ يقول ماذا حدث، وأنت تقول لمن.\n\nوالقاعدة: سجّل الخطأ **مرة واحدة**، في المكان الذي تعالجه فيه. إذا سجلته ورفعته من جديد ظهر في السجل ثلاث مرات، وتظن أنها ثلاث مشاكل.',
        '`log.exception("...")` inside an `except` writes the message **with the full traceback**, at the level `ERROR`. This is the most important line of any program that runs alone.\n\n`log.error(e)` writes the message alone: `\'price\'`. In the morning you will ask yourself: which line? Which file?\n\nAnd say in the message **what you were working on**: the order number or the file name. The error says what happened, and you say to whom.\n\nThe rule: record an error **once**, in the place where you handle it. If you record it and raise it again, it shows in the log three times and you think there are three problems.'),
      `import logging
import sys

logging.basicConfig(level="INFO", format="%(levelname)s %(message)s", stream=sys.stdout, force=True)
log = logging.getLogger("orders")

orders = [{"id": 1, "price": 10}, {"id": 2}, {"id": 3, "price": 5}]
sent = failed = 0
for order in orders:
    try:
        total = order["price"] * 1.15
    except KeyError:
        failed += 1
        log.exception("order %s was not sent", order["id"])
    else:
        sent += 1
log.info("done: %d sent, %d failed", sent, failed)`, null, { run: 1 }),
    L(B('ما يُكتب وما لا يُكتب', 'What goes in and what does not'),
      B('اكتب: البداية والنهاية مع **الأعداد**، وكل عمل له أثر خارجي (أُرسل، حُفظ، حُذف)، وما تجاوزته ولماذا، والمدة.\n\nولا تكتب أبداً: كلمات المرور والمفاتيح ورموز التحقق، ولا أرقام البطاقات أو الهوية، ولا الرسالة كاملة لعميل. السجل يُنسخ ويُرسل ويقرؤه كثيرون. اكتب رقم العميل بدلاً من بياناته.\n\nوانتبه إلى سطر داخل حلقة من مليون دورة. سجّل كل ألف.\n\nوالشكل `log.info("sent %s", name)` بدلاً من f-string هو المعتاد: لا يُبنى النص إذا كان المستوى مخفياً، وتستطيع أدوات السجلات أن تجمع الرسائل المتشابهة.',
        'Write: the start and the end with **counts**, each action with an effect outside (sent, saved, deleted), what you skipped and why, and how long it took.\n\nNever write: passwords, keys and verification codes, card or ID numbers, or the whole message of a client. A log is copied, sent and read by many. Write the customer number in place of their data.\n\nTake care with a line inside a loop of a million rounds. Record every thousandth.\n\nThe form `log.info("sent %s", name)`, in place of an f-string, is the usual one: the text is not built when the level is hidden, and log tools can group similar messages.'),
      `import logging
import sys

logging.basicConfig(level="INFO", format="%(levelname)s %(message)s", stream=sys.stdout, force=True)
log = logging.getLogger("import")

customer = {"id": 17, "name": "Sara", "phone": "0501234567", "token": "abc123xyz"}

log.info("customer saved: %s", customer["id"])                 # enough
log.info("phone ends in %s", customer["phone"][-3:])           # when you must
# log.info("saved %s", customer)      <- never: the token goes into the log

rows = 2500
for n in range(1, rows + 1):
    if n % 1000 == 0 or n == rows:
        log.info("%d of %d rows", n, rows)`, null, { run: 1 })
  ],
  practice: [
    P('حوّل برنامجاً فيه عشر `print` إلى سجل. أيها يبقى `print`؟', 'Turn a program with ten `print` lines into one with a log. Which ones stay as `print`?', 'ما طلبه المستخدم يبقى. وما يصف العمل يصبح سجلاً.', 'What the user asked for stays. What describes the work becomes a log.'),
    P('شغّل البرنامج نفسه بمستوى `DEBUG` ثم `ERROR` دون تعديل أي سطر سجل.', 'Run the same program at the level `DEBUG`, then `ERROR`, without editing any log line.', 'اقرأ المستوى من `os.environ.get("LOG_LEVEL", "INFO")`.', 'Read the level from `os.environ.get("LOG_LEVEL", "INFO")`.'),
    P('اكتب سجلاً في ملف، وشغّل البرنامج ثلاث مرات. هل مُسح القديم؟', 'Write the log to a file and run the program three times. Was the old one wiped?', 'لا، يضيف إلى آخره. وللبدء من جديد `filemode="w"`.', 'No, it adds to the end. To start again, use `filemode="w"`.'),
    P('استبدل `log.error(e)` بـ `log.exception("...")` وقارن السطور في الملف.', 'Replace `log.error(e)` with `log.exception("...")` and compare the lines in the file.', 'الثانية فيها رقم السطر واسم الدالة.', 'The second has the line number and the name of the function.'),
    P('افتح سجلاً لبرنامج قديم وابحث فيه عن شيء ما كان يجب أن يُكتب.', 'Open the log of an old program and look for something that should not have been written.', 'ابحث عن `password` و`token` و`@`.', 'Search for `password`, `token` and `@`.'),
    P('اكتب أربعة أحداث من عملك اليومي، واختر لكل منها المستوى المناسب.', 'Write four events from your daily work and choose the right level for each.', 'اسأل: من يجب أن يتحرك، ومتى؟', 'Ask: who has to act, and when?')
  ],
  drills: [
    D(B('اضبط السجل ليظهر الناتج المطلوب بالضبط: المستوى ثم نقطتان ثم الرسالة، ومن `INFO` فما فوق.', 'Set the log up to show exactly the output wanted: the level, a colon, then the message, from `INFO` up.'),
      'import logging, sys\n\nlogging.basicConfig(stream=sys.stdout, force=True)\nlogging.debug("row 1")\nlogging.info("started")\nlogging.error("row 3 failed")\n', { out: 'INFO: started\nERROR: row 3 failed' },
      [B('ينقص مدخلان: `level` و`format`.', 'Two inputs are missing: `level` and `format`.'), B('`format="%(levelname)s: %(message)s"`', '`format="%(levelname)s: %(message)s"`')],
      'import logging, sys\n\nlogging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s", stream=sys.stdout, force=True)\nlogging.debug("row 1")\nlogging.info("started")\nlogging.error("row 3 failed")\n'),
    D(B('اكتب `level_for(event)`: `"sent"` ← `"INFO"`، و`"skipped"` ← `"WARNING"`، و`"failed"` ← `"ERROR"`، وأي شيء آخر `"DEBUG"`.', 'Write `level_for(event)`: `"sent"` gives `"INFO"`, `"skipped"` gives `"WARNING"`, `"failed"` gives `"ERROR"`, and anything else `"DEBUG"`.'),
      'def level_for(event):\n    pass\n', { test: 'assert [level_for(e) for e in ["sent", "skipped", "failed", "opened"]] == ["INFO", "WARNING", "ERROR", "DEBUG"]' },
      [B('قاموس و`get`.', 'A dictionary and `get`.'), B('القيمة البديلة في `get` هي `"DEBUG"`.', 'The replacement in `get` is `"DEBUG"`.')],
      'def level_for(event):\n    return {"sent": "INFO", "skipped": "WARNING", "failed": "ERROR"}.get(event, "DEBUG")\n'),
    D(B('اكتب `count_levels(text)` تعيد قاموساً بعدد السطور لكل مستوى. المستوى هو الكلمة الثالثة.', 'Write `count_levels(text)` that returns a dictionary with the number of lines of each level. The level is the third word.'),
      'def count_levels(text):\n    return {}\n', { test: 'log = "2026-01-05 03:00:01 INFO started\\n2026-01-05 03:00:02 ERROR order 7\\n\\n2026-01-05 03:00:09 INFO finished"\nassert count_levels(log) == {"INFO": 2, "ERROR": 1}, str(count_levels(log))\nassert count_levels("") == {}' },
      [B('`line.split()` وتجاهل الفارغ.', '`line.split()`, skipping empty lines.'), B('العد بـ `get(level, 0) + 1`.', 'Count with `get(level, 0) + 1`.')],
      'def count_levels(text):\n    counts = {}\n    for line in text.splitlines():\n        words = line.split()\n        if len(words) >= 3:\n            counts[words[2]] = counts.get(words[2], 0) + 1\n    return counts\n'),
    D(B('اكتب `safe(record)` تعيد نسخة من القاموس، وقيمة `password` و`token` و`api_key` فيها `***`. الأصل لا يتغير.', 'Write `safe(record)` that returns a copy of the dictionary where `password`, `token` and `api_key` show `***`. The original does not change.'),
      'def safe(record):\n    return record\n', { test: 'r = {"id": 5, "token": "abc", "Password": "x", "city": "Abha"}\ngot = safe(r)\nassert got == {"id": 5, "token": "***", "Password": "***", "city": "Abha"}, str(got)\nassert r["token"] == "abc", "the original changed"' },
      [B('قارن المفتاح بحروف صغيرة.', 'Compare the key in small letters.'), B('`{k: "***" if k.lower() in SECRET else v for k, v in record.items()}`', '`{k: "***" if k.lower() in SECRET else v for k, v in record.items()}`')],
      'SECRET = {"password", "token", "api_key"}\n\ndef safe(record):\n    return {k: "***" if k.lower() in SECRET else v for k, v in record.items()}\n'),
    D(B('عالج كل طلب، وسجّل الفاشل بـ `log.exception` مع رقمه، وأعد `(الناجح، الفاشل)`.', 'Handle every order, record the failed ones with `log.exception` and their number, and return `(worked, failed)`.'),
      'import logging, sys\nlogging.basicConfig(level="INFO", format="%(levelname)s %(message)s", stream=sys.stdout, force=True)\nlog = logging.getLogger("orders")\n\ndef process(orders):\n    for order in orders:\n        order["price"] * order["qty"]\n    return len(orders), 0\n', { test: 'seen = []\nclass Keep(logging.Handler):\n    def emit(self, r):\n        seen.append((r.levelname, r.getMessage(), r.exc_info is not None))\nlog.addHandler(Keep())\ngot = process([{"id": 1, "price": 5, "qty": 2}, {"id": 2, "price": 5}, {"id": 3, "price": 1, "qty": 1}])\nassert got == (2, 1), str(got)\nassert any(level == "ERROR" and "2" in msg and full for level, msg, full in seen), "record order 2 with log.exception"' },
      [B('`try` داخل الحلقة، و`except KeyError`.', 'The `try` goes inside the loop, with `except KeyError`.'), B('`log.exception("order %s failed", order["id"])`', '`log.exception("order %s failed", order["id"])`')],
      'import logging, sys\nlogging.basicConfig(level="INFO", format="%(levelname)s %(message)s", stream=sys.stdout, force=True)\nlog = logging.getLogger("orders")\n\ndef process(orders):\n    ok = failed = 0\n    for order in orders:\n        try:\n            order["price"] * order["qty"]\n        except KeyError:\n            failed += 1\n            log.exception("order %s failed", order["id"])\n        else:\n            ok += 1\n    return ok, failed\n')
  ],
  code: [
    C(B('إعداد سجل تنسخه إلى كل برنامج', 'A log setup to copy into every program'),
      `import logging
import os
import sys

def setup_log(file: str | None = None) -> logging.Logger:
    """LOG_LEVEL in the environment chooses the detail, INFO by default."""
    level = os.environ.get("LOG_LEVEL", "INFO").upper()
    if level not in {"DEBUG", "INFO", "WARNING", "ERROR", "CRITICAL"}:
        raise SystemExit(f"LOG_LEVEL is wrong: {level}")
    handlers: list[logging.Handler] = [logging.StreamHandler(sys.stdout)]
    if file:
        handlers.append(logging.FileHandler(file, encoding="utf-8"))
    logging.basicConfig(level=level, handlers=handlers, force=True,
                        format="%(asctime)s %(levelname)-7s %(message)s", datefmt="%H:%M:%S")
    return logging.getLogger("job")

log = setup_log()
log.info("ready")
log.debug("hidden until LOG_LEVEL=DEBUG")`),
    C(B('ملخص يومي من ملف السجل', 'A daily summary from the log file'),
      `from collections import Counter

text = """2026-01-05 03:00:01 INFO    started
2026-01-05 03:00:02 INFO    order 1001 sent
2026-01-05 03:00:04 ERROR   order 1002 was not sent
2026-01-05 03:00:05 WARNING order 1003 has no email
2026-01-05 03:00:09 INFO    finished"""

rows = [line.split(maxsplit=3) for line in text.splitlines()]
levels = Counter(level for _, _, level, _ in rows)

print("lines:", len(rows), dict(levels))
print("from", rows[0][1], "to", rows[-1][1])
for _, time, level, message in rows:
    if level in {"ERROR", "WARNING"}:
        print(f"  {time} {level}: {message}")
if "finished" not in rows[-1][3]:
    print("  the job did NOT finish")`)
  ],
  words: [
    W('logging', 'كتابة ما يفعله البرنامج أثناء عمله', 'writing down what a program does as it runs', 'log.info("started")'),
    W('log level', 'درجة أهمية السطر في السجل', 'how important a log line is', 'DEBUG, INFO, WARNING, ERROR'),
    W('logger', 'الشيء الذي تكتب به سطور السجل', 'the thing you write log lines with', 'log = logging.getLogger(__name__)'),
    W('handler', 'يحدد أين يذهب السجل', 'decides where the log goes', 'FileHandler, StreamHandler'),
    W('log file', 'ملف تُحفظ فيه سطور السجل', 'a file that keeps the log lines', 'app.log'),
    W('log.exception', 'يكتب الرسالة ومعها قصة الخطأ', 'writes a message with the story of the error', 'log.exception("order %s failed", 7)')
  ],
  read: [
    R('Logging HOWTO', 'https://docs.python.org/3/howto/logging.html', 'اقرأ الدرس الأساسي `Basic Logging Tutorial`.', 'Read the `Basic Logging Tutorial`.'),
    R('Real Python: Logging in Python', 'https://realpython.com/python-logging/', 'أمثلة عملية على الملفات والمعالجات.', 'Practical examples with files and handlers.')
  ],
  challenge: B('اكتب `watch.py`: يقرأ `app.log` ويقول هل انتهى آخر تشغيل بنجاح، وكم خطأ فيه، وكم استغرق. ويخرج بالرقم 1 إذا وجد خطأ أو لم يجد سطر النهاية.',
    'Write `watch.py`: it reads `app.log` and says whether the last run finished well, how many errors it had and how long it took. It exits with 1 if there is an error or no final line.'),
  quiz: [
    Q(B('كتبت `logging.info("started")` ولم يظهر شيء. لماذا؟', 'You wrote `logging.info("started")` and nothing showed. Why?'), [B('المستوى المبدئي `WARNING`', 'The default level is `WARNING`'), B('`info` تكتب في ملف فقط', '`info` writes only to a file'), B('نسيت `print` حول السطر', 'You forgot a `print` around it'), B('السجل يظهر عند الخروج', 'The log shows on exit')], B('اضبط `basicConfig(level=logging.INFO)` مرة واحدة في البداية.', 'Set `basicConfig(level=logging.INFO)` once at the start.')),
    Q(B('عميل بلا بريد، فتجاوزته وأكملت. أي مستوى؟', 'A customer has no email, so you skipped them and went on. Which level?'), ['WARNING', 'CRITICAL', 'DEBUG', 'INFO'], B('شيء غير معتاد يستحق النظر غداً، ولم يفشل العمل.', 'Something unusual, worth a look tomorrow, and the work did not fail.')),
    T(B('المستوى `ERROR` مضبوط. كم سطراً يظهر من واحد لكل مستوى من الخمسة؟', 'The level is set to `ERROR`. With one line of each of the five levels, how many show?'), '2', B('يظهر `ERROR` و`CRITICAL`، أي المستوى وما فوقه.', '`ERROR` and `CRITICAL` show: the level and what is above it.')),
    Q(B('أي سطر يكتب traceback كاملاً داخل `except`؟', 'Which line writes the full traceback inside an `except`?'), ['log.exception("order 7")', 'log.error("order 7")', 'log.info(traceback)', 'print("order 7")'], B('يأخذ الخطأ الحالي بنفسه، ومستواه `ERROR`.', 'It takes the present error by itself, at the level `ERROR`.')),
    Q(B('أين تكتب `basicConfig`؟', 'Where do you write `basicConfig`?'), [B('مرة واحدة في `main`', 'Once, in `main`'), B('في أول كل وحدة', 'At the top of each module'), B('مرة قبل كل سطر سجل', 'Before each log line'), B('داخل كل دالة', 'Inside each function')], B('الوحدات تكتب في السجل فقط، والبرنامج الرئيسي يقرر أين يذهب.', 'Modules only write to the log, and the main program decides where it goes.')),
    Q(B('أي سطر سجل مقبول؟', 'Which log line is acceptable?'), ['customer 17 signed in', 'customer 17 password=x9', 'token abc123 accepted', 'card 4111 1111 1111 1111'], B('رقم العميل يكفي للبحث، والباقي أسرار تصل إلى كل من يقرأ السجل.', 'The number is enough to look them up. The others are secrets that reach whoever reads the log.')),
    T(B('اكتب السطر الذي يصنع سجلاً باسم الوحدة الحالية ويضعه في `log`:', 'Write the line that makes a logger named after the present module and puts it in `log`:'), ['log = logging.getLogger(__name__)'], B('`__name__` هو اسم الوحدة، فيظهر مصدر كل سطر.', '`__name__` is the name of the module, so the source of each line shows.')),
    Q(B('الخطأ نفسه ظهر ثلاث مرات في السجل، وحدث مرة واحدة. ما السبب؟', 'The same error shows three times in the log, but happened once. Why?'), [B('سُجّل ثم رُفع في كل دالة', 'Each function recorded and raised it'), B('الملف فُتح ثلاث مرات', 'The file was opened three times'), B('المستوى أعلى من اللازم', 'The level is set too high'), B('الجهاز أعاد التشغيل', 'The machine started again')], B('سجّله حيث تعالجه فقط، واترك الباقي يمرره.', 'Record it only where you handle it, and let the others pass it on.')),
    O(B('رتّب سطور سجل سليم لمهمة ليلية.', 'Put the lines of a healthy log of a night job in order.'), ['INFO started, 42 orders', 'WARNING order 17 has no email', 'ERROR order 30 was not sent', 'INFO finished: 40 sent, 1 skipped, 1 failed'], B('البداية والنهاية فيهما أعداد، فتعرف أن شيئاً لم يضع.', 'The start and the end carry counts, so you know that nothing was lost.'))
  ]
};
