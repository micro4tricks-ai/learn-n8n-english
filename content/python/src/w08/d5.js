// Python week 8, day 5 — scripts that run alone: retry with backoff and jitter, with and contextmanager, exit codes, Ctrl+C, safe re-runs.
// Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('برنامج يعمل وحده ليلاً', 'A program that runs alone at night'),
  goal: B('تعيد المحاولة عند الخطأ المؤقت بحدود، وتنظف وراءك دائماً، وتخبر من شغّلك بالنتيجة، وتستطيع أن تعيد التشغيل دون أن تكرر العمل.',
    'Retry a temporary error within limits, always clean up behind you, tell whoever ran you the result, and be able to run again without repeating the work.'),
  learn: [
    L(B('مؤقت أم دائم؟', 'Temporary or permanent?'),
      B('الشبكة تنقطع ثانية، والخدمة تقول «مشغولة». هذا خطأ **مؤقت**، وإعادة المحاولة تحله. أما كلمة مرور خاطئة أو بريد غير موجود فخطأ **دائم**، ولو حاولت مئة مرة.\n\nأعد المحاولة للمؤقت فقط، وبحدود:\n\n1. عدد محدد من المحاولات، 3 إلى 5.\n2. انتظار يتضاعف: 1 ثم 2 ثم 4 ثوانٍ. اسمه **التراجع الأسي**، ويعطي الخدمة وقتاً لتعود.\n3. جزء عشوائي صغير، **jitter**، كي لا تعود ألف نسخة من البرنامج في اللحظة نفسها.\n4. بعد آخر محاولة ارفع الخطأ، ولا تخفه.',
        'The network drops for a second, or the service says “busy”. This is a **temporary** error, and trying again cures it. A wrong password or an address that does not exist is **permanent**, even after a hundred tries.\n\nRetry only the temporary kind, within limits:\n\n1. A fixed number of tries, 3 to 5.\n2. A wait that doubles: 1, then 2, then 4 seconds. It is called **exponential backoff**, and it gives the service time to come back.\n3. A small random part, **jitter**, so that a thousand copies of the program do not come back at the same moment.\n4. After the last try, raise the error; do not hide it.'),
      `import random
import time

class TemporaryError(Exception):
    """Worth another try."""

def retry(func, tries=4, first_wait=1.0, sleep=time.sleep):
    """Call func, and try again only after a TemporaryError."""
    for attempt in range(1, tries + 1):
        try:
            return func()
        except TemporaryError as e:
            if attempt == tries:
                raise
            wait = first_wait * 2 ** (attempt - 1) + random.uniform(0, 0.3)
            print(f"try {attempt} failed ({e}), waiting about {wait:.0f} s")
            sleep(wait)

answers = iter(["busy", "busy", "ok"])

def send():
    answer = next(answers)
    if answer == "busy":
        raise TemporaryError("the service is busy")
    return "sent"

print(retry(send, sleep=lambda seconds: None))      # no real waiting in a test`,
      B('مررنا `sleep` مدخلاً، فيعمل الاختبار فوراً دون أن ينتظر سبع ثوانٍ.', 'We pass `sleep` as a parameter, so a test runs at once without waiting seven seconds.'), { run: 1 }),
    L(B('`with`: نظّف حتى لو حدث خطأ', '`with`: clean up even when there is an error'),
      B('كل شيء يُفتح ويجب أن يُغلق (ملف، أو اتصال، أو قفل) ضعه في `with`. ينظف بنفسه عند نهاية الجزء، سواء انتهى بنجاح أو بخطأ. هو `try/finally` مكتوبة مرة واحدة بدلاً من كل مرة، واسمه **مدير سياق**.\n\nوتصنع واحداً من عندك بمولّد عليه `@contextmanager`: ما قبل `yield` هو الفتح، وما بعده هو الإغلاق. ضع `yield` داخل `try/finally`، وإلا لم يعمل الإغلاق عند الخطأ.\n\nأفكار مفيدة: قياس الوقت، ومجلد مؤقت، وتغيير إعداد ثم إرجاعه.',
        'Everything that is opened and must be closed (a file, a connection, a lock) goes in a `with`. It cleans up by itself at the end of the block, whether that ended well or with an error. It is a `try/finally` written once and not every time, and it is called a **context manager**.\n\nYou make one of your own with a generator under `@contextmanager`: what is before `yield` opens, and what is after it closes. Put the `yield` inside `try/finally`, or closing will not run when there is an error.\n\nUseful ideas: measuring time, a temporary folder, changing a setting and putting it back.'),
      `import os
from contextlib import contextmanager

@contextmanager
def setting(name: str, value: str):
    """Change an environment variable, and put it back afterwards."""
    old = os.environ.get(name)
    os.environ[name] = value
    try:
        yield
    finally:
        if old is None:
            del os.environ[name]
        else:
            os.environ[name] = old

os.environ["SHOP_VAT"] = "0.15"
with setting("SHOP_VAT", "0.05"):
    print("inside:", os.environ["SHOP_VAT"])
try:
    with setting("SHOP_VAT", "0.00"):
        raise ValueError("something broke")
except ValueError as e:
    print("error :", e)
print("after :", os.environ["SHOP_VAT"])`, null, { run: 1 }),
    L(B('رقم الخروج: كيف يعرف غيرك أنك فشلت؟', 'The exit code: how do others know you failed?'),
      B('المهام المجدولة في Windows، وcron، وGitHub Actions لا تقرأ شاشتك. تنظر إلى **رقم الخروج**: 0 نجاح، وأي رقم آخر فشل.\n\nالشكل المعتاد: `main()` تعيد عدداً، والسطر الأخير `sys.exit(main())`. واتفق مع نفسك على المعاني: 0 كل شيء تم، و1 فشل بعض العمل، و2 طريقة الاستعمال خاطئة.\n\nوإذا توقف البرنامج بخطأ لم تمسكه خرج بالرقم 1 من نفسه. وإذا أمسكت كل شيء وطبعت رسالة فقط خرج بـ 0، فيظن الجميع أنه نجح. هذا خطأ شائع ومكلف.',
        'Scheduled tasks in Windows, cron and GitHub Actions do not read your screen. They look at the **exit code**: 0 is success, and any other number is failure.\n\nThe usual shape is that `main()` returns a number and the last line is `sys.exit(main())`. Agree with yourself on the meanings: 0 for all done, 1 when some of the work failed, 2 for wrong usage.\n\nIf the program stops with an error that you did not catch, it exits with 1 by itself. If you catch everything and only print a message, it exits with 0 and everybody believes it worked. This is a common and costly mistake.'),
      `import sys

def main(orders: list[dict]) -> int:
    failed = 0
    for order in orders:
        if "email" not in order:
            print(f"order {order['id']}: no email")
            failed += 1
    print(f"{len(orders) - failed} sent, {failed} failed")
    return 1 if failed else 0

try:
    sys.exit(main([{"id": 1, "email": "a@example.com"}, {"id": 2}]))
except SystemExit as e:                 # only to show the number here
    print("exit code:", e.code)`, null, { run: 1 }),
    L(B('`Ctrl+C` بأدب', '`Ctrl+C`, politely'),
      B('حين يضغط المستخدم `Ctrl+C` يرفع بايثون `KeyboardInterrupt` في السطر الذي يعمل الآن. دون علاج يرى صفحة من الرسائل المخيفة.\n\nأمسكه في `main` فقط: اكتب ما أُنجز حتى الآن، ثم اخرج بالرقم **130**، وهو المتفق عليه لهذا الإيقاف.\n\nولأن الإيقاف قد يأتي في أي سطر، لا تترك ملفاً نصفه مكتوب: اكتب في ملف مؤقت، ثم بدّل الاسم مرة واحدة بـ `os.replace`. إما القديم كاملاً أو الجديد كاملاً، ولا شيء بينهما.',
        'When the user presses `Ctrl+C`, Python raises `KeyboardInterrupt` on the line that is running. Without handling, they see a page of frightening messages.\n\nCatch it only in `main`: say what is finished so far, then exit with **130**, the number agreed for this kind of stop.\n\nAnd because the stop may come on any line, do not leave a file half written: write to a temporary file, then change the name in one step with `os.replace`. It is either the whole old file or the whole new one, and nothing in between.'),
      `import os

def save_safely(path: str, text: str) -> None:
    """The file is never half written."""
    temp = path + ".tmp"
    with open(temp, "w", encoding="utf-8") as f:
        f.write(text)
    os.replace(temp, path)

def main(numbers) -> int:
    done = 0
    try:
        for n in numbers:
            if n == 3:
                raise KeyboardInterrupt      # as if you pressed Ctrl+C now
            done += 1
    except KeyboardInterrupt:
        print(f"stopped by the user, {done} done")
        return 130
    finally:
        save_safely("progress.txt", str(done))
    return 0

print("exit code:", main([1, 2, 3, 4]))
print(open("progress.txt", encoding="utf-8").read(), os.path.exists("progress.txt.tmp"))`, null, { run: 1 }),
    L(B('أعد التشغيل دون أن تكرر العمل', 'Run again without repeating the work'),
      B('توقف البرنامج بعد 300 رسالة من 500. إذا شغّلته من جديد هل يستلم 300 شخص رسالة ثانية؟\n\nالبرنامج السليم **يتذكر ما أنجزه**: بعد كل عنصر ناجح يحفظ رقمه، وفي البداية يتجاوز المحفوظ. فتصبح إعادة التشغيل آمنة في أي وقت.\n\nالترتيب مهم: أرسل ثم سجّل. إذا انقطعت الكهرباء بينهما تكررت رسالة واحدة. وإذا عكست ضاعت رسالة دون أن تعلم. اختر أيهما أهون في عملك.\n\nوأضف خيار `--dry-run` يعرض ما سيحدث دون أن يفعله، وابدأ به كل مرة.',
        'The program stopped after 300 messages of 500. If you run it again, do 300 people get a second message?\n\nA healthy program **remembers what it finished**: after each item that worked it stores its number, and at the start it skips the stored ones. Then running again is safe at any time.\n\nThe order matters: send, then record. If the power goes between the two, one message is repeated. The other way round, one message is lost and you do not know. Choose which one is easier to bear in your work.\n\nAnd add an option `--dry-run` that shows what would happen without doing it, and start with it every time.'),
      `def run(orders, done: set, send, dry_run=False) -> set:
    """Send what is not done yet. Safe to call again."""
    for order in orders:
        if order in done:
            continue
        if dry_run:
            print("would send", order)
            continue
        send(order)
        done.add(order)              # recorded only after it worked
    return done

sent = []
def send(order):
    if order == 3 and len(sent) == 2:
        raise ConnectionError("the network is down")
    sent.append(order)

done = set()
run([1, 2, 3, 4], done, send, dry_run=True)
try:
    run([1, 2, 3, 4], done, send)
except ConnectionError as e:
    print("stopped:", e, "| done:", sorted(done))
sent.append("network back")
run([1, 2, 3, 4], done, send)
print(sent)`, null, { run: 1 })
  ],
  practice: [
    P('قسّم هذه الأخطاء إلى مؤقت ودائم: انقطاع الشبكة، ومفتاح خاطئ، وخدمة مشغولة، وملف غير موجود، وبريد مكتوب خطأ.', 'Sort these into temporary and permanent: a lost network, a wrong key, a busy service, a missing file, a misspelled address.', 'المؤقت: الأول والثالث فقط.', 'Temporary: only the first and the third.'),
    P('احسب مجموع الانتظار لخمس محاولات تبدأ بثانيتين وتتضاعف.', 'Work out the total wait for five tries that start at two seconds and double.', 'أربعة انتظارات: 2 + 4 + 8 + 16 = 30 ثانية.', 'Four waits: 2 + 4 + 8 + 16 = 30 seconds.'),
    P('اكتب `timer(label)` بـ `@contextmanager` يطبع كم ثانية استغرق الجزء، حتى إذا حدث فيه خطأ.', 'Write `timer(label)` with `@contextmanager` that prints how many seconds the block took, even with an error in it.', '`time.perf_counter()` قبل `yield` وفي `finally`.', '`time.perf_counter()` before the `yield` and in `finally`.'),
    P('شغّل برنامجاً يخرج بالرقم 1 واقرأ الرقم في PowerShell.', 'Run a program that exits with 1 and read the number in PowerShell.', '`$LASTEXITCODE` بعد التشغيل مباشرة.', '`$LASTEXITCODE`, right after the run.'),
    P('اكتب حلقة فيها `time.sleep(1)`، واضغط `Ctrl+C`، ثم عالجها بأدب.', 'Write a loop with `time.sleep(1)`, press `Ctrl+C`, then handle it politely.', 'سطر واحد يقول كم أُنجز، ورقم الخروج 130.', 'One line that says how much is done, and the exit code 130.'),
    P('خذ برنامجاً يرسل أو ينسخ أشياء، وأوقفه في المنتصف ثم شغّله. ماذا تكرر؟', 'Take a program that sends or copies things, stop it halfway, then run it again. What was repeated?', 'أضف مجموعة `done` وأعد التجربة.', 'Add a `done` set and repeat the trial.')
  ],
  drills: [
    D(B('اكتب `waits(tries, first)` تعيد قائمة الانتظارات بين المحاولات، وكل واحد ضعف الذي قبله.', 'Write `waits(tries, first)` that returns the list of waits between the tries, each one double the one before.'),
      'def waits(tries, first):\n    pass\n', { test: 'assert waits(4, 1) == [1, 2, 4], str(waits(4, 1))\nassert waits(1, 5) == []\nassert waits(3, 0.5) == [0.5, 1.0]' },
      [B('أربع محاولات بينها ثلاثة انتظارات.', 'Four tries have three waits between them.'), B('`[first * 2 ** i for i in range(tries - 1)]`', '`[first * 2 ** i for i in range(tries - 1)]`')],
      'def waits(tries, first):\n    return [first * 2 ** i for i in range(tries - 1)]\n'),
    D(B('أكمل `retry`: تعيد المحاولة عند `ConnectionError` فقط، وترفع الخطأ بعد آخر محاولة. لا تنتظر.', 'Complete `retry`: it tries again only after a `ConnectionError`, and raises the error after the last try. Do not wait.'),
      'def retry(func, tries=3):\n    return func()\n', { test: 'calls = []\ndef flaky():\n    calls.append(1)\n    if len(calls) < 3:\n        raise ConnectionError("down")\n    return "ok"\nassert retry(flaky) == "ok" and len(calls) == 3\ncalls.clear()\ndef dead():\n    calls.append(1)\n    raise ConnectionError("down")\ntry:\n    retry(dead, tries=2)\nexcept ConnectionError:\n    assert len(calls) == 2, str(len(calls)) + " calls"\nelse:\n    raise AssertionError("raise the error after the last try")\ncalls.clear()\ndef wrong():\n    calls.append(1)\n    raise ValueError("bad key")\ntry:\n    retry(wrong)\nexcept ValueError:\n    assert len(calls) == 1, "do not retry a ValueError"\nelse:\n    raise AssertionError("a ValueError must pass through")' },
      [B('`for attempt in range(1, tries + 1)` و`try` في الداخل.', '`for attempt in range(1, tries + 1)`, with a `try` inside.'), B('`if attempt == tries: raise`', '`if attempt == tries: raise`')],
      'def retry(func, tries=3):\n    for attempt in range(1, tries + 1):\n        try:\n            return func()\n        except ConnectionError:\n            if attempt == tries:\n                raise\n'),
    D(B('أصلح مدير السياق كي يضيف `"close"` حتى إذا حدث خطأ داخل `with`.', 'Repair the context manager so that it adds `"close"` even when there is an error inside the `with`.'),
      'from contextlib import contextmanager\n\nsteps = []\n\n@contextmanager\ndef session():\n    steps.append("open")\n    yield\n    steps.append("close")\n', { test: 'with session():\n    steps.append("work")\nassert steps == ["open", "work", "close"]\nsteps.clear()\ntry:\n    with session():\n        raise ValueError("x")\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("the error must not be hidden")\nassert steps == ["open", "close"], str(steps)' },
      [B('ما الذي يعمل في كل الحالات؟', 'What runs in every case?'), B('`try: yield` ثم `finally: steps.append("close")`', '`try: yield`, then `finally: steps.append("close")`')],
      'from contextlib import contextmanager\n\nsteps = []\n\n@contextmanager\ndef session():\n    steps.append("open")\n    try:\n        yield\n    finally:\n        steps.append("close")\n'),
    D(B('اكتب `exit_code(sent, failed, usage_ok=True)`: 2 إذا كان الاستعمال خاطئاً، و1 إذا فشل شيء، وإلا 0.', 'Write `exit_code(sent, failed, usage_ok=True)`: 2 for wrong usage, 1 if anything failed, otherwise 0.'),
      'def exit_code(sent, failed, usage_ok=True):\n    return 0\n', { test: 'assert exit_code(5, 0) == 0\nassert exit_code(5, 1) == 1\nassert exit_code(0, 0) == 0\nassert exit_code(0, 3, usage_ok=False) == 2' },
      [B('الاستعمال الخاطئ يُفحص أولاً.', 'Wrong usage is checked first.'), B('`return 1 if failed else 0`', '`return 1 if failed else 0`')],
      'def exit_code(sent, failed, usage_ok=True):\n    if not usage_ok:\n        return 2\n    return 1 if failed else 0\n'),
    D(B('أكمل `resume` لترسل ما لم يُرسل فقط، وتسجل كل عنصر بعد نجاحه مباشرة.', 'Complete `resume` so that it sends only what was not sent, and records each item right after it works.'),
      'def resume(items, done, send):\n    for item in items:\n        done.add(item)\n        send(item)\n', { test: 'out = []\ndef send(x):\n    if x == "c" and "again" not in out:\n        raise ConnectionError("down")\n    out.append(x)\ndone = {"a"}\ntry:\n    resume(["a", "b", "c", "d"], done, send)\nexcept ConnectionError:\n    pass\nassert out == ["b"], str(out)\nassert done == {"a", "b"}, "c failed and must not be recorded: " + str(sorted(done))\nout.append("again")\nresume(["a", "b", "c", "d"], done, send)\nassert out == ["b", "again", "c", "d"], str(out)' },
      [B('تجاوز الموجود في `done`.', 'Skip what is in `done`.'), B('أرسل أولاً ثم أضف.', 'Send first, then add.')],
      'def resume(items, done, send):\n    for item in items:\n        if item in done:\n            continue\n        send(item)\n        done.add(item)\n')
  ],
  code: [
    C(B('هيكل برنامج يعمل وحده', 'The skeleton of a program that runs alone'),
      `import logging
import sys
import time

log = logging.getLogger("nightly")

def work(item: int) -> None:
    if item == 3:
        raise ValueError("no email")

def main(items: list[int]) -> int:
    logging.basicConfig(level="INFO", format="%(levelname)-7s %(message)s", stream=sys.stdout, force=True)
    start, ok, failed = time.perf_counter(), 0, 0
    log.info("started, %d items", len(items))
    try:
        for item in items:
            try:
                work(item)
                ok += 1
            except ValueError as e:          # expected: go on with the others
                failed += 1
                log.error("item %s: %s", item, e)
    except KeyboardInterrupt:
        log.warning("stopped by the user")
        return 130
    except Exception:                        # not expected: the full story
        log.exception("the job crashed")
        return 1
    finally:
        log.info("finished: %d ok, %d failed, under %d s", ok, failed, time.perf_counter() - start + 1)
    return 1 if failed else 0

print("exit code:", main([1, 2, 3, 4]))      # in a file: sys.exit(main(...))`),
    C(B('كم استغرق هذا الجزء؟', 'How long did this part take?'),
      `import time
from contextlib import contextmanager

@contextmanager
def timer(label: str, limit: float = 1.0):
    """Say how long the block took, and warn when it is slow."""
    start = time.perf_counter()
    try:
        yield
    finally:
        seconds = time.perf_counter() - start
        print(f"{label}: {'SLOW' if seconds > limit else 'fine'}")

with timer("sorting"):
    sorted(range(50_000), key=lambda n: -n)

with timer("waiting", limit=0.01):
    time.sleep(0.05)`)
  ],
  words: [
    W('retry', 'محاولة العمل نفسه مرة أخرى', 'to try the same work again', 'retry(send, tries=4)'),
    W('exponential backoff', 'انتظار يتضاعف بعد كل فشل', 'a wait that doubles after each failure', '1 s, 2 s, 4 s'),
    W('jitter', 'جزء عشوائي صغير يضاف إلى الانتظار', 'a small random part added to a wait', 'random.uniform(0, 0.3)'),
    W('context manager', 'ما يفتح ثم ينظف مع with', 'what opens and then cleans up with “with”', 'with open("a.txt") as f:'),
    W('exit code', 'رقم يقول هل نجح البرنامج', 'a number that says whether a program worked', 'sys.exit(1)'),
    W('KeyboardInterrupt', 'ما يحدث عند ضغط Ctrl+C', 'what happens when you press Ctrl+C', 'exit code 130'),
    W('transient error', 'خطأ مؤقت قد يزول وحده', 'a temporary error that may go away by itself', 'the service is busy')
  ],
  read: [
    R('Python docs: contextlib', 'https://docs.python.org/3/library/contextlib.html', 'المثال الأول، ثم `closing` و`suppress`.', 'The first example, then `closing` and `suppress`.'),
    R('Python docs: sys.exit', 'https://docs.python.org/3/library/sys.html#sys.exit', 'فقرة قصيرة عن معنى رقم الخروج.', 'A short paragraph on what the exit code means.')
  ],
  challenge: B('اكتب مزخرفاً `@retry(tries=4, on=(ConnectionError, TimeoutError))` يعمل على أي دالة، ويسجل كل محاولة فاشلة، ويقبل `sleep` من الخارج للاختبار. اختبره بأربع حالات.',
    'Write a decorator `@retry(tries=4, on=(ConnectionError, TimeoutError))` that works on any function, records every failed try, and accepts `sleep` from outside for tests. Test it with four cases.'),
  quiz: [
    Q(B('أي خطأ يستحق إعادة المحاولة؟', 'Which error deserves another try?'), [B('الخدمة مشغولة الآن', 'The service is busy now'), B('كلمة المرور خاطئة', 'The password is wrong'), B('العمود غير موجود', 'The column does not exist'), B('البريد مكتوب خطأ', 'The address is misspelled')], B('الأخطاء الأخرى ستعطي النتيجة نفسها مهما كررت.', 'The others give the same result however often you repeat.')),
    T(B('أول انتظار 3 ثوانٍ ويتضاعف. كم ثانية الانتظار الثالث؟', 'The first wait is 3 seconds and it doubles. How many seconds is the third wait?'), '12', B('الانتظارات 3 ثم 6 ثم 12، والقاعدة `3 * 2 ** 2`.', 'It goes 3, 6, 12. The rule is `3 * 2 ** 2`.'), null, 'print(3 * 2 ** 2)'),
    Q(B('لماذا نضيف جزءاً عشوائياً إلى الانتظار؟', 'Why add a random part to the wait?'), [B('كي لا تعود كل النسخ معاً', 'So all copies do not return together'), B('كي يبدو البرنامج طبيعياً', 'So that the program looks natural'), B('كي يصبح الانتظار أقصر', 'So that the wait becomes shorter'), B('لأن `sleep` لا تقبل الصحيح', 'Because `sleep` refuses whole numbers')], B('عودة ألف برنامج في اللحظة نفسها تُسقط الخدمة مرة أخرى.', 'A thousand programs returning at the same moment bring the service down again.')),
    Q(B('أمسكت كل الأخطاء وطبعت رسالة، والمهمة المجدولة تقول «نجح». لماذا؟', 'You caught every error and printed a message, and the scheduled task says “success”. Why?'), [B('خرج البرنامج بالرقم 0', 'The program exited with 0'), B('الرسالة كانت قصيرة', 'The message was too short'), B('المهمة لا تعمل ليلاً', 'The task does not run at night'), B('الطباعة تساوي النجاح', 'Printing counts as success')], B('أعد عدداً غير الصفر من `main` ومرره إلى `sys.exit`.', 'Return a number other than zero from `main` and pass it to `sys.exit`.')),
    T(B('ما رقم الخروج المتفق عليه عند الإيقاف بـ `Ctrl+C`؟', 'What is the agreed exit code for a stop with `Ctrl+C`?'), '130', B('أنظمة كثيرة تفهم منه أن شخصاً أوقف البرنامج، وليس خطأً فيه.', 'Many systems read it as a person stopping the program, and not a fault in it.')),
    Q(B('في مدير سياق من عندك، أين يوضع `yield` ليعمل التنظيف عند الخطأ؟', 'In a context manager of your own, where does `yield` go so that the clean-up runs on an error?'), [B('داخل `try` ومعها `finally`', 'Inside a `try` with a `finally`'), B('في أول سطر من الدالة', 'On the first line of the function'), B('بعد سطور التنظيف', 'After the lines that clean up'), B('داخل `except Exception`', 'Inside an `except Exception`')], B('الخطأ يصل إلى سطر `yield`، فيعمل `finally` ثم يكمل الخطأ طريقه.', 'The error arrives at the `yield` line, `finally` runs, and the error goes on its way.')),
    Q(B('لماذا نكتب في ملف مؤقت ثم نبدّل الاسم؟', 'Why write to a temporary file and then change the name?'), [B('كي لا يبقى ملف نصفه مكتوب', 'So no half-written file remains'), B('كي يصبح حجم الملف أصغر', 'So that the file takes less space'), B('كي يُكتب الملف بسرعة أكبر', 'So that the file is written faster'), B('كي لا يحتاج إلى ترميز', 'So that it needs no encoding')], B('`os.replace` خطوة واحدة: إما القديم كاملاً أو الجديد كاملاً.', '`os.replace` is one step: either the whole old file or the whole new one.')),
    Q(B('ما فائدة `--dry-run`؟', 'What is `--dry-run` for?'), [B('يعرض ما سيحدث دون تنفيذه', 'It shows what would happen'), B('يعيد تنفيذ آخر عمل', 'It repeats the last action'), B('يشغّل البرنامج أسرع', 'It runs the program faster'), B('يحذف الملفات المؤقتة', 'It deletes temporary files')], B('ترى قائمة ما سيُرسل أو يُحذف قبل أن يقع شيء لا يمكن إرجاعه.', 'You see the list of what will be sent or deleted before anything happens that cannot be undone.')),
    O(B('رتّب عمل برنامج آمن عند إعادة التشغيل.', 'Put the work of a program that is safe to run again in order.'), [B('اقرأ ما أُنجز من قبل', 'Read what was finished before'), B('تجاوز المنجز', 'Skip what is finished'), B('أرسل العنصر التالي', 'Send the next item'), B('سجّل أنه أُنجز', 'Record that it is finished')], B('التسجيل بعد الإرسال، وإلا ضاع عنصر عند الانقطاع.', 'Record after sending, or an item is lost when the power goes.'))
  ]
};
