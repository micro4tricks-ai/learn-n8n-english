// Python week 8, day 6 — review, month 2 project (a nightly order job with its own errors, a log, retries, a report and an exit code), test bank.
// Checked 2026-12-29 on Python 3.14; the solution was run with the data, with --dry-run and with --test.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع الشهر واختبار الأسبوع', 'The month project and weekly test'),
  goal: B('تبني مهمة ليلية تعالج طلبات فيها أخطاء، ولا تتوقف، وتسجل كل شيء، وتعطي تقريراً ورقم خروج، ثم تختبر نفسك.', 'Build a night job that handles orders with mistakes in them, does not stop, records everything and gives a report and an exit code, then test yourself.'),
  review: [
    B('أمسك النوع الذي تتوقعه فقط، وضع أقل كود داخل `try`. و`except Exception: pass` ممنوعة.', 'Catch only the type you expect, and keep the `try` short. `except Exception: pass` is forbidden.'),
    B('`else` عند النجاح، و`finally` في كل الحالات.', '`else` runs on success, and `finally` in every case.'),
    B('ارفع خطأً رسالته تقول المطلوب وما وصل، واحفظ السبب بـ `from e`.', 'Raise an error whose message says what was wanted and what came, and keep the cause with `from e`.'),
    B('ابحث عن الخطأ بخطوات: اقرأ، كرّر، انظر إلى القيم، غيّر شيئاً واحداً، ثم اكتب اختباراً.', 'Hunt a bug in steps: read, repeat, look at the values, change one thing, then write a test.'),
    B('السجل: `INFO` للسير العادي، و`log.exception` للخطأ غير المتوقع، ولا أسرار فيه.', 'The log: `INFO` for normal progress, `log.exception` for the unexpected, and no secrets.'),
    B('أعد المحاولة للمؤقت فقط بانتظار يتضاعف، واخرج برقم غير الصفر إذا فشل شيء.', 'Retry only what is temporary, with a doubling wait, and exit with a number other than zero if anything failed.')
  ],
  project: B('**مشروع الشهر الثاني: مهمة الطلبات الليلية** (`orders_job.py`). يصل إلى المتجر كل ليلة ملف فيه طلبات كتبها أشخاص مختلفون، وفيه أخطاء. برنامجك يقرؤه سطراً سطراً، ويرسل السليم، ويرفض الخاطئ مع السبب.\n\nشكل السطر: `id;customer;phone;item;qty;price`. ويصل النص من الطرفية: `Get-Content orders.txt | python orders_job.py`، فتقرؤه من `sys.stdin`.\n\nالمطلوب:\n\n1. `parse_order(line)` تعيد قاموساً أو ترفع `BadOrder` برسالة فيها المطلوب وما وصل. افحص: ستة أجزاء، وجوال يبدأ بـ `05` وفيه 10 أرقام، وكمية صحيحة فوق الصفر، وسعر فوق الصفر.\n2. الطلب المكرر (الرقم نفسه) يُرفض.\n3. الإرسال تجريبي: `make_fake_sender({"1004": 2, "1007": 9})` تعيد دالة تفشل بـ `ConnectionError` أول مرتين مع الطلب 1004، وتسع مرات مع 1007.\n4. `retry` بأربع محاولات. إذا فشلت كلها فالطلب «فاشل»، ويكمل البرنامج.\n5. السجل يذهب إلى `stderr`، والتقرير إلى `stdout`، فلا يختلطان. ومستوى السجل من `LOG_LEVEL`.\n6. التقرير كما في البيانات. ورقم الخروج 0 إذا أُرسل كل شيء، و1 إذا رُفض أو فشل شيء.\n7. الخياران `--dry-run` (لا يرسل شيئاً) و`--test` (عشرة اختبارات على الأقل).',
    '**The month 2 project: the nightly order job** (`orders_job.py`). Every night a shop receives a file with orders typed by different people, with mistakes in it. Your program reads it line by line, sends the good ones and refuses the bad ones with the reason.\n\nThe form of a line is `id;customer;phone;item;qty;price`. The text comes from the terminal, `Get-Content orders.txt | python orders_job.py`, so you read it from `sys.stdin`.\n\nWhat is needed:\n\n1. `parse_order(line)` returns a dictionary, or raises `BadOrder` with a message that says what is wanted and what came. Check for six parts, a mobile that starts with `05` and has 10 digits, a whole quantity above zero, and a price above zero.\n2. A repeated order (the same id) is refused.\n3. Sending is a trial: `make_fake_sender({"1004": 2, "1007": 9})` returns a function that fails with `ConnectionError` the first two times for order 1004, and nine times for 1007.\n4. `retry` with four tries. If all fail, the order counts as “failed” and the program goes on.\n5. The log goes to `stderr` and the report to `stdout`, so they do not mix. The log level comes from `LOG_LEVEL`.\n6. The report is as in the data. The exit code is 0 if everything was sent, and 1 if anything was refused or failed.\n7. The options `--dry-run` (sends nothing) and `--test` (at least ten tests).'),
  data: `# orders.txt
1001;Sara;0501234567;pen;10;2.50
1002;Omar;0559876543;bag;1;120
1003;Huda;0531112222;box;ten;15
1004;Sara;050 123 4567;paper;4;18.75
1001;Sara;0501234567;pen;10;2.50
1005;Ali;12345;pen;2;2.50
1006;Omar;0559876543;pen
1007;Huda;0531112222;chair;1;350
1008;Ali;0544443333;pen;20;2.50

# expected answers (the report on stdout)
read      9
sent      4   270.00 SAR
refused   4
failed    1

By customer
  Omar     120.00
  Sara     100.00
  Ali       50.00

Not sent
  line 3: the quantity must be a whole number above 0, got 'ten'
  line 5: order 1001 came twice
  line 6: the mobile must look like 05XXXXXXXX, got '12345'
  line 7: 6 parts are needed, got 4
  line 8: order 1007 failed after 4 tries: the service is busy`,
  doneIf: [
    B('التقرير يطابق المتوقع، ورقم الخروج 1.', 'The report matches the expected one, and the exit code is 1.'),
    B('ملف فيه طلبات سليمة فقط يعطي رقم الخروج 0، وملف فارغ لا يسبب خطأ.', 'A file with only good orders gives exit code 0, and an empty file causes no error.'),
    B('`--dry-run` يعطي عدد الطلبات السليمة ولا يستدعي الإرسال أبداً.', '`--dry-run` gives the number of good orders and never calls the sender.'),
    B('الأمر `2> job.log` يضع السجل وحده في الملف، والتقرير يبقى على الشاشة.', 'Adding `2> job.log` puts only the log in the file, and the report stays on the screen.'),
    B('السجل لا يحتوي على رقم جوال كامل.', 'The log holds no full mobile number.'),
    B('اسم مكتوب خطأ داخل كودك يوقف البرنامج ويظهر، ولا يُحسب طلباً مرفوضاً.', 'A misspelled name in your own code stops the program and shows; it is not counted as a refused order.')
  ],
  solution: B('1. نوعان من الفشل لهما علاجان: `BadOrder` خطأ دائم في السطر، فلا يُعاد. و`ConnectionError` مؤقت، فتعيده `retry`.\n2. الحلقة تمسك هذين النوعين فقط. إذا كان في كودك خطأ حقيقي وصل إلى `except Exception` في `main`، فيُسجل كاملاً ويخرج البرنامج بـ 1.\n3. `parse_order` نقية: نص يدخل، وقاموس يخرج أو خطأ يُرفع. لذلك تختبرها في سطر.\n4. المجموع بـ `Decimal`، ويُحسب بعد نجاح الإرسال فقط، فيساوي مجموع العملاء دائماً.\n5. رقم الطلب يدخل `seen` بعد أن يصبح السطر سليماً. لو أضفناه قبل الفحص لرُفض التصحيح الذي يأتي في سطر لاحق.\n6. `retry` تأخذ `sleep` مدخلاً، فتعمل الاختبارات في لحظة.\n7. `raise ... from e` عند السعر والكمية يحفظ السبب الأصلي في السجل إذا احتجت إليه.',
    '1. Two kinds of failure have two cures: `BadOrder` is a permanent mistake in the line, so it is not tried again. `ConnectionError` is temporary, so `retry` repeats it.\n2. The loop catches only these two types. A real mistake in your code reaches the `except Exception` in `main`, where it is recorded in full and the program exits with 1.\n3. `parse_order` is pure: a text goes in, and a dictionary comes out or an error is raised. So you test it in one line.\n4. The total uses `Decimal` and is added only after sending worked, so it always equals the sum of the customers.\n5. The order id goes into `seen` once the line is known to be good. If we added it before the checks, a corrected line that comes later would be refused.\n6. `retry` takes `sleep` as a parameter, so the tests run in a moment.\n7. `raise ... from e` for the price and quantity keeps the original cause for the log if you need it.'),
  solutionCode: `"""orders_job.py - read orders from stdin, send the good ones, report the rest.

    Get-Content orders.txt | python orders_job.py [--dry-run]
    python orders_job.py --test
"""
import logging
import os
import random
import sys
import time
from decimal import Decimal, InvalidOperation

log = logging.getLogger("orders")
FIELDS = ("id", "customer", "phone", "item", "qty", "price")


class BadOrder(ValueError):
    """The line itself is wrong; trying again does not help."""


# ---------- pure functions ----------
def parse_order(line: str) -> dict:
    """Turn 'id;customer;phone;item;qty;price' into a checked order."""
    parts = [part.strip() for part in line.split(";")]
    if len(parts) != len(FIELDS):
        raise BadOrder(f"{len(FIELDS)} parts are needed, got {len(parts)}")
    order = dict(zip(FIELDS, parts))

    phone = order["phone"].replace(" ", "")
    if len(phone) != 10 or not phone.isdecimal() or not phone.startswith("05"):
        raise BadOrder(f"the mobile must look like 05XXXXXXXX, got {order['phone']!r}")
    order["phone"] = phone

    if not order["qty"].isdecimal() or int(order["qty"]) == 0:
        raise BadOrder(f"the quantity must be a whole number above 0, got {order['qty']!r}")
    order["qty"] = int(order["qty"])

    try:
        price = Decimal(order["price"])
    except InvalidOperation as e:
        raise BadOrder(f"the price must be a number, got {order['price']!r}") from e
    if not price.is_finite() or price <= 0:
        raise BadOrder(f"the price must be above 0, got {order['price']!r}")
    order["price"] = price
    return order


def make_report(read: int, totals: dict, sent: int, refused: list, failed: list) -> str:
    """Return the text of the report."""
    lines = [
        f"read      {read}",
        f"sent      {sent}   {sum(totals.values(), Decimal(0)):,.2f} SAR",
        f"refused   {len(refused)}",
        f"failed    {len(failed)}",
    ]
    if totals:
        lines += ["", "By customer"]
        lines += [f"  {name:<6}{total:>9,.2f}" for name, total in
                  sorted(totals.items(), key=lambda pair: pair[1], reverse=True)]
    if refused or failed:
        lines += ["", "Not sent"]
        lines += [f"  line {number}: {reason}" for number, reason in sorted(refused + failed)]
    return "\\n".join(lines)


# ---------- the outside world ----------
def make_fake_sender(busy: dict[str, int]):
    """Return a send(order) that is busy a few times for some orders."""
    left = dict(busy)

    def send(order: dict) -> None:
        if left.get(order["id"], 0) > 0:
            left[order["id"]] -= 1
            raise ConnectionError("the service is busy")
    return send


def retry(func, tries: int = 4, first_wait: float = 0.05, sleep=time.sleep):
    """Call func, and try again only after a ConnectionError."""
    for attempt in range(1, tries + 1):
        try:
            return func()
        except ConnectionError as e:
            log.warning("try %d of %d: %s", attempt, tries, e)
            if attempt == tries:
                raise
            sleep(first_wait * 2 ** (attempt - 1) + random.uniform(0, 0.02))


# ---------- the job ----------
def run(lines, send, dry_run: bool = False, sleep=time.sleep):
    """Handle every line. Return (read, totals, sent, refused, failed)."""
    read = sent = 0
    seen: set[str] = set()
    totals: dict[str, Decimal] = {}
    refused: list[tuple[int, str]] = []
    failed: list[tuple[int, str]] = []

    for number, line in enumerate(lines, 1):
        if not line.strip():
            continue
        read += 1
        try:
            order = parse_order(line)
            if order["id"] in seen:
                raise BadOrder(f"order {order['id']} came twice")
            seen.add(order["id"])
            if not dry_run:
                retry(lambda: send(order), sleep=sleep)
        except BadOrder as e:
            refused.append((number, str(e)))
            log.warning("line %d refused", number)
        except ConnectionError as e:
            failed.append((number, f"order {order['id']} failed after 4 tries: {e}"))
            log.error("order %s was not sent", order["id"])
        else:
            sent += 1
            name = order["customer"]
            totals[name] = totals.get(name, Decimal(0)) + order["qty"] * order["price"]
            log.info("order %s %s", order["id"], "is good" if dry_run else "sent")
    return read, totals, sent, refused, failed


def test() -> None:
    good = "1;Sara;0501234567;pen;2;5"
    assert parse_order(good)["price"] == Decimal(5)
    assert parse_order("1; Sara ;050 123 4567;pen;2;5")["phone"] == "0501234567"
    for bad in ["", "1;2;3", good.replace("0501234567", "9665"), good.replace(";2;", ";0;"),
                good.replace(";2;", ";1.5;"), good[:-1] + "free", good[:-1] + "-5", good[:-1] + "NaN"]:
        try:
            parse_order(bad)
        except BadOrder:
            continue
        raise AssertionError(f"accepted: {bad!r}")

    nowait = {"sleep": lambda seconds: None}
    read, totals, sent, refused, failed = run([good, good, "", "x"], make_fake_sender({}), **nowait)
    assert (read, sent, len(refused), failed) == (3, 1, 2, [])
    assert totals == {"Sara": Decimal(10)}
    assert run([good], make_fake_sender({"1": 3}), **nowait)[2] == 1       # the fourth try works
    assert len(run([good], make_fake_sender({"1": 4}), **nowait)[4]) == 1
    assert run([], make_fake_sender({}))[0] == 0

    def never(order):
        raise AssertionError("a dry run must not send")
    assert run([good], never, dry_run=True)[2] == 1
    print("all tests passed")


def main(args: list[str]) -> int:
    logging.basicConfig(level=os.environ.get("LOG_LEVEL", "INFO").upper(), stream=sys.stderr,
                        format="%(asctime)s %(levelname)-7s %(message)s", datefmt="%H:%M:%S")
    if args == ["--test"]:
        test()
        return 0
    if args not in ([], ["--dry-run"]):
        print("Usage: python orders_job.py [--dry-run | --test]", file=sys.stderr)
        return 2
    try:
        result = run(sys.stdin, make_fake_sender({"1004": 2, "1007": 9}), dry_run=bool(args))
    except KeyboardInterrupt:
        log.warning("stopped by the user")
        return 130
    except Exception:
        log.exception("the job crashed")
        return 1
    print(make_report(*result))
    _, _, _, refused, failed = result
    log.info("finished: %d sent, %d refused, %d failed", result[2], len(refused), len(failed))
    return 1 if refused or failed else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))`,
  pitfalls: [
    B('`except Exception` داخل الحلقة: خطأ في كودك يصبح «طلباً مرفوضاً»، ولا يراه أحد.', '`except Exception` inside the loop: a mistake in your code becomes a “refused order”, and nobody sees it.'),
    B('إعادة المحاولة مع `BadOrder`: تنتظر ثواني من أجل سطر لن يصبح سليماً أبداً.', 'Retrying after a `BadOrder`: you wait seconds for a line that will never become good.'),
    B('طباعة السجل والتقرير في المكان نفسه: يصل إلى المدير تقرير مليء بسطور السجل.', 'Printing the log and the report to the same place: the manager gets a report full of log lines.'),
    B('الخروج بـ 0 دائماً: تقول المهمة المجدولة إن كل شيء نجح، وخمسة طلبات لم تُرسل.', 'Always exiting with 0: the scheduled task says all is well, and five orders were not sent.')
  ],
  test: [
    Q(B('أي سطر يرفع `ValueError`؟', 'Which line raises a `ValueError`?'), ['int("4.5")', 'int(4.5)', 'float("4")', '"4" + 5'], B('`int` لا تقرأ نصاً فيه نقطة. والسطر الأخير يرفع `TypeError`.', '`int` does not read a text with a dot in it. The last line raises a `TypeError`.')),
    T(B('كم سطراً يُطبع؟ `for t in ["1", "a", "2"]:` وفي داخلها `try: print(int(t))` ثم `except ValueError: pass`.', 'How many lines are printed? `for t in ["1", "a", "2"]:` with `try: print(int(t))` and `except ValueError: pass` inside.'), '2', B('الخطأ مع `a` فقط، والحلقة تكمل لأن `try` في داخلها.', 'Only `a` fails, and the loop goes on because the `try` is inside it.'), null, 'out = []\nfor t in ["1", "a", "2"]:\n    try:\n        out.append(int(t))\n    except ValueError:\n        pass\nprint(len(out))'),
    Q(B('ما الذي يوضع داخل `try`؟', 'What goes inside a `try`?'), [B('السطر الذي تتوقع منه الخطأ', 'The line you expect to fail'), B('كل كود الدالة من باب الاحتياط', 'All of the function, to be safe'), B('سطور الطباعة فقط', 'Only the lines that print'), B('سطور الاستيراد كلها', 'All of the import lines')], B('كلما كبر الجزء زاد احتمال أن تمسك خطأً من مكان لم تقصده.', 'The larger it is, the more likely you catch an error from a place you did not mean.')),
    Q(B('كيف تمسك نوعين معاً؟', 'How do you catch two types together?'), ['except (KeyError, ValueError):', 'except KeyError or ValueError:', 'except KeyError and ValueError:', 'except [KeyError, ValueError]:'], B('بين قوسين. ومع `or` تُحسب القيمة أولاً، فيُمسك `KeyError` وحده.', 'In round brackets. With `or`, the value is worked out first, so only `KeyError` is caught.')),
    T(B('`try` نجحت دون خطأ. أي كلمة تبدأ الجزء الذي يعمل في هذه الحالة فقط؟', 'The `try` worked with no error. Which word starts the part that runs only in this case?'), ['else', 'else:'], B('أما `finally` فتعمل في الحالتين، مع خطأ وبدونه.', 'As for `finally`, it runs in both cases, with an error and without one.')),
    Q(B('الدالة فيها `return 1` داخل `try` و`print("bye")` داخل `finally`. ماذا يحدث؟', 'A function has `return 1` in a `try` and `print("bye")` in the `finally`. What happens?'), [B('يطبع `bye` ثم يعيد 1', 'It prints `bye`, then returns 1'), B('يعيد 1 ولا يطبع شيئاً', 'It returns 1 and prints nothing'), B('يطبع `bye` ويعيد `None`', 'It prints `bye` and returns `None`'), B('يظهر خطأ في الكتابة', 'A syntax error shows')], B('`finally` يعمل قبل أن تترك الدالة، حتى مع `return`.', '`finally` runs before the function is left, even with a `return`.')),
    Q(B('أي عائلة تشمل `KeyError` و`IndexError`؟', 'Which family holds both `KeyError` and `IndexError`?'), ['LookupError', 'ValueError', 'AttributeError', 'TypeError'], B('أخطاء البحث عن شيء في مجموعة: مفتاح أو مكان.', 'Errors of looking for something in a collection: a key or a position.'), 'assert issubclass(KeyError, LookupError) and issubclass(IndexError, LookupError)\nprint("LookupError")'),
    Q(B('زميل كتب `except: pass` في حلقة لا تنتهي. ما أول شكوى؟', 'A colleague wrote `except: pass` in an endless loop. What is the first complaint?'), [B('لا يتوقف بـ `Ctrl+C`', 'It does not stop with `Ctrl+C`'), B('لا يعمل على Windows', 'It does not run on Windows'), B('يطبع رسائل كثيرة جداً', 'It prints far too many messages'), B('يحتاج إلى الإنترنت', 'It needs the internet')], B('ومعها شكوى أسوأ: كل أخطاء الكود نفسه أصبحت مخفية.', 'And a worse one comes with it: all the mistakes of the code are hidden.')),
    Q(B('دالة لا تستطيع أن تعمل لأن المدخل خاطئ. ماذا تفعل؟', 'A function cannot work because its input is wrong. What does it do?'), [B('ترفع خطأً برسالة واضحة', 'Raises an error with a clear message'), B('تطبع رسالة وتعيد صفراً', 'Prints a message and returns zero'), B('تعيد نصاً فيه كلمة خطأ', 'Returns a text with the word error'), B('تنهي البرنامج بـ `quit()`', 'Ends the program with `quit()`')], B('من استدعاها هو الذي يعرف هل يتوقف أم يسأل من جديد.', 'The caller is the one who knows whether to stop or ask again.')),
    T(B('أكمل: `____ ValueError(f"bad price {text!r}")`', 'Complete: `____ ValueError(f"bad price {text!r}")`'), 'raise', B('`return` ستعيد الخطأ قيمة عادية ولا توقف شيئاً.', '`return` would hand the error back as an ordinary value and stop nothing.')),
    Q(B('لماذا `{text!r}` في رسالة الخطأ أفضل من `{text}`؟', 'Why is `{text!r}` better than `{text}` in an error message?'), [B('تُظهر المسافات المخفية', 'It shows hidden spaces'), B('تجعل الرسالة أقصر', 'It makes the message shorter'), B('تترجم الرسالة', 'It translates the message'), B('تخفي كل البيانات السرية', 'It hides secret data')], B('علامتا الاقتباس تكشفان `\'Riyadh \'` والنص الفارغ `\'\'`.', 'The quotes give away `\'Riyadh \'` and the empty text `\'\'`.')),
    Q(B('كيف تصنع نوع خطأ `BadDate` من عائلة `ValueError`؟', 'How do you make an error type `BadDate` of the family `ValueError`?'), ['class BadDate(ValueError): pass', 'BadDate = ValueError("bad date")', 'def BadDate(ValueError): pass', 'raise BadDate(ValueError)'], B('الأم بين القوسين، فمن يمسك `ValueError` يمسكه أيضاً.', 'The mother goes in the brackets, so whoever catches `ValueError` catches it too.')),
    Q(B('أمسكت `KeyError as e` ورفعت `ConfigError` دون `from e`. ماذا تقول بايثون بين الخطأين؟', 'You caught `KeyError as e` and raised `ConfigError` without `from e`. What does Python say between the two errors?'), [B('حدث خطأ آخر أثناء المعالجة', 'Another error occurred during handling'), B('الأول هو السبب المباشر للثاني', 'The first is the direct cause of the second'), B('لا شيء، ويختفي الأول', 'Nothing, and the first disappears'), B('الخطآن متطابقان تماماً', 'The two errors are exactly the same')], B('كأن الثاني وقع بالصدفة. و`from e` تقول إنك قصدت ذلك.', 'As if the second came by accident. `from e` says that you meant it.')),
    Q(B('أي أسلوب يسمى EAFP؟', 'Which style is called EAFP?'), [B('جرّب ثم عالج الخطأ', 'Try, then handle the error'), B('افحص ثم افعل', 'Check, then act'), B('اسأل المستخدم أولاً', 'Ask the user what to do first'), B('تجاهل الأخطاء كلها', 'Ignore all errors')], B('طلب العذر أسهل من طلب الإذن. وعكسه LBYL: انظر قبل أن تقفز.', 'Easier to ask forgiveness than permission. The opposite is LBYL: look before you leap.')),
    Q(B('دالة تنقص المخزون ثم تكتشف أن العميل غير موجود. ما الخطأ في تصميمها؟', 'A function lowers the stock, then finds that the customer does not exist. What is wrong with its design?'), [B('الفحص جاء بعد التغيير', 'The check came after the change'), B('ينقصها `finally` للطباعة', 'It lacks a `finally` that prints'), B('تحتاج إلى مدخلات أكثر', 'It needs more parameters'), B('اسم المخزون غير واضح', 'The name of the stock is unclear')], B('افحص كل شيء أولاً، ثم غيّر. هكذا لا يبقى نصف عمل.', 'Check everything first, then change. No half work is left that way.')),
    Q(B('ظهر الخطأ في `average`، والقائمة الفارغة جاءت من `load`. أين تصلح؟', 'The error shows in `average`, but the empty list came from `load`. Where do you look?'), [B('أتتبع القيمة حتى مصدرها', 'Follow the value to its source'), B('في `average` فقط دائماً', 'Always and only inside `average`'), B('في آخر سطر كتبته', 'In the last line I wrote'), B('في إعدادات المحرر', 'In the editor settings')], B('مكان ظهور الخطأ ليس مكان سببه دائماً. اسأل: من أين جاءت القيمة؟', 'The place where an error shows is not always its cause. Ask where the value came from.')),
    T(B('`n = 5`. ماذا يطبع `print(f"{n * 2=}")`؟', '`n = 5`. What does `print(f"{n * 2=}")` show?'), 'n * 2=10', B('تطبع التعبير كما كتبته ثم ناتجه. وهي أسرع أداة للتشخيص.', 'It prints the expression as you wrote it, then its result. It is the quickest tool for a look inside.'), { sp: 0 }, 'n = 5\nprint(f"{n * 2=}")'),
    Q(B('في ملف من مليون سطر، كم محاولة بالتقسيم للوصول إلى السطر الفاسد؟', 'In a file of a million lines, how many tries by halving reach the bad line?'), [B('نحو 20', 'About 20'), B('نحو 1,000', 'About 1,000'), B('نحو 500,000', 'About 500,000'), B('نحو 200', 'About 200')], B('كل محاولة تترك النصف، و2 مضروبة في نفسها 20 مرة نحو مليون.', 'Each try leaves half, and 2 multiplied by itself 20 times is about a million.')),
    Q(B('أي أمر في `pdb` ينفذ السطر دون الدخول إلى الدالة؟', 'Which `pdb` command runs the line without going into the function?'), ['n', 's', 'c', 'q'], B('`s` يدخل إليها، و`c` يكمل إلى نقطة التوقف التالية.', '`s` goes into it, and `c` continues to the next breakpoint.')),
    Q(B('ما نقطة التوقف المشروطة؟', 'What is a conditional breakpoint?'), [B('تقف فقط إذا تحقق شرط', 'It stops only when a condition is true'), B('تقف مرة واحدة ثم تُحذف', 'It stops only one time and is then removed'), B('تقف عند أول سطر دائماً', 'It always stops on the first line'), B('تقف عند كل خطأ مكتوب', 'It stops at each typing mistake')], B('مفيدة في حلقة طويلة: `qty < 0` تقف عند السطر المشكلة وحده.', 'Useful in a long loop: `qty < 0` stops only at the problem line.')),
    Q(B('أصلحت خطأً. ما الخطوة الأخيرة؟', 'You repaired a bug. What is the last step?'), [B('اختبار يمنع عودته', 'A test that keeps it away'), B('حذف كل الاختبارات', 'Deleting all the tests'), B('تغيير اسم الملف', 'Renaming the file'), B('إعادة كتابة الدالة', 'Writing the function again')], B('الاختبار يفشل على الكود القديم وينجح على الجديد.', 'The test fails on the old code and passes on the new.')),
    T(B('المجموع بعد `for x in [1, 2, 3]:` فيها `t = 0` ثم `t += x` داخل الحلقة. ما `t`؟', '`for x in [1, 2, 3]:` has both `t = 0` and `t += x` inside the loop. What is `t` at the end?'), '3', B('يعود إلى الصفر في كل دورة. ضع `t = 0` قبل الحلقة.', 'It goes back to zero in each round. Put `t = 0` before the loop.'), null, 'for x in [1, 2, 3]:\n    t = 0\n    t += x\nprint(t)'),
    Q(B('ما المستوى المبدئي للسجل في بايثون؟', 'What is the default log level in Python?'), ['WARNING', 'INFO', 'DEBUG', 'ERROR'], B('لذلك لا يظهر `info` حتى تضبط `basicConfig`.', 'That is why `info` does not show until you set `basicConfig`.'), 'import logging\nprint(logging.getLevelName(logging.getLogger().getEffectiveLevel()))'),
    Q(B('المستوى `INFO`. أي سطر لا يظهر؟', 'The level is `INFO`. Which line does not show?'), ['log.debug("x")', 'log.info("x")', 'log.warning("x")', 'log.critical("x")'], B('يظهر المستوى المختار وما فوقه، و`DEBUG` تحته.', 'The chosen level shows with those above it, and `DEBUG` is below.')),
    Q(B('الاتصال بقاعدة البيانات مستحيل والبرنامج سيتوقف. أي مستوى؟', 'The database cannot be reached and the program will stop. Which level?'), ['CRITICAL', 'WARNING', 'INFO', 'DEBUG'], B('البرنامج كله لا يستطيع أن يكمل، وليس عملاً واحداً.', 'The whole program cannot go on, and not only one piece of work.')),
    Q(B('كيف تجعل السجل لا يكبر بلا نهاية؟', 'How do you keep the log from growing without end?'), ['RotatingFileHandler', 'StreamHandler(sys.stdout)', 'force=True', 'level="DEBUG"'], B('يبدأ ملفاً جديداً عند حجم معين ويحذف الأقدم.', 'It starts a new file at a certain size and deletes the oldest.')),
    T(B('الدالة في السجل التي تكتب الخطأ مع traceback كاملاً: `log.____("...")`', 'The log function that writes an error with the full traceback: `log.____("...")`'), 'exception', B('تُستعمل داخل `except` فقط، ومستواها `ERROR`.', 'It is used only inside an `except`, and its level is `ERROR`.')),
    Q(B('أي رسالة سجل أنفع في الصباح؟', 'Which log message helps most in the morning?'), [B('`order 17 not sent: no email`', '`order 17 not sent: no email`'), B('`something went wrong once again`', '`something went wrong once again`'), B('`error in the main function`', '`error in the main function`'), B('`please check the program`', '`please check the program`')], B('فيها العمل ورقمه والسبب، فتصلحه دون بحث.', 'It has the work, its number and the reason, so you repair it with no search.')),
    Q(B('التقرير على `stdout` والسجل على `stderr`. ما الفائدة؟', 'The report goes to `stdout` and the log to `stderr`. What is gained?'), [B('تحفظ كل واحد في ملف', 'You can save each in its own file'), B('يعمل البرنامج أسرع', 'The program runs a little faster'), B('لا تحتاج إلى مستويات', 'You need no levels'), B('تختفي رسائل الخطأ', 'Error messages disappear')], B('مثل `> report.txt 2> job.log` في الطرفية.', 'As in `> report.txt 2> job.log` in the terminal.')),
    Q(B('الخدمة ردت: «المفتاح غير صالح». ماذا تفعل `retry`؟', 'The service answers “the key is not valid”. What does `retry` do?'), [B('تترك الخطأ يمر فوراً', 'Lets the error through at once'), B('تحاول أربع مرات', 'Tries four times'), B('تنتظر دقيقة ثم تحاول', 'Waits a minute, then tries again'), B('تغيّر المفتاح بنفسها', 'Changes the key by itself')], B('خطأ دائم. والمحاولات الكثيرة قد تجعل الخدمة تمنعك.', 'It is permanent, and many tries may make the service block you.')),
    T(B('خمس محاولات، وأول انتظار ثانية ويتضاعف. ما مجموع الانتظار بالثواني؟', 'Five tries, a first wait of one second, doubling. What is the total wait in seconds?'), '15', B('أربعة انتظارات بين خمس محاولات: 1 + 2 + 4 + 8.', 'Four waits between five tries: 1 + 2 + 4 + 8.'), null, 'print(sum(2 ** i for i in range(4)))'),
    Q(B('بعد آخر محاولة فاشلة ماذا تفعل `retry`؟', 'What does `retry` do after the last failed try?'), [B('ترفع الخطأ الأخير', 'Raises the last error'), B('تعيد `None` بصمت', 'Returns `None` in silence'), B('تبدأ العد من جديد', 'Starts counting again'), B('تعيد كلمة `failed`', 'Returns the word `failed`')], B('من استدعاها يجب أن يعرف. وإعادة `None` تخفي الفشل.', 'The caller has to know. Returning `None` hides the failure.')),
    Q(B('ما الذي يضمنه `with open("a.txt") as f:`؟', 'What does `with open("a.txt") as f:` make sure of?'), [B('إغلاق الملف حتى عند الخطأ', 'The file closes, even on an error'), B('أن الملف موجود دائماً في مكانه', 'That the file always exists in its place'), B('أن لا يحدث أي خطأ', 'That no error can ever happen'), B('أن يُقرأ الملف أسرع', 'That the file is read faster')], B('وإذا كان الملف غير موجود يظهر `FileNotFoundError` كالمعتاد.', 'If the file does not exist, a `FileNotFoundError` shows as usual.')),
    Q(B('في `@contextmanager`، ماذا يعمل قبل `yield`؟', 'With `@contextmanager`, what runs before the `yield`?'), [B('الفتح والتجهيز', 'Opening and preparing'), B('الإغلاق والتنظيف', 'Closing and cleaning'), B('الجزء داخل `with`', 'The block inside the `with`'), B('علاج الأخطاء', 'Handling the errors')], B('ثم يعمل الجزء الذي داخل `with`، ثم ما بعد `yield`.', 'Then the `with` block runs, and then what is after the `yield`.')),
    T(B('ما رقم الخروج الذي يعني النجاح؟', 'Which exit code means success?'), '0', B('كل رقم آخر يعني نوعاً من الفشل للأدوات التي شغّلتك.', 'Every other number means some kind of failure to the tools that ran you.')),
    Q(B('أي سطر يوضع في آخر الملف؟', 'Which line goes at the end of the file?'), ['sys.exit(main())', 'main().exit(code=0)', 'return main()', 'exit = main()'], B('الناتج الذي تعيده `main` يصبح رقم الخروج.', 'The number that `main` returns becomes the exit code.')),
    Q(B('انقطعت الكهرباء في منتصف كتابة ملف الإعدادات. كيف لا يفسد؟', 'The power went while the settings file was being written. How do you keep it whole?'), [B('أكتب مؤقتاً ثم `os.replace`', 'Write a temporary one, then `os.replace`'), B('أكتبه مرتين بالاسم نفسه', 'Write it two times under the same name'), B('أكتبه في وقت متأخر من الليل', 'Write it at a very late hour of the night'), B('أفتحه بـ `mode="r"` أولاً', 'Open it first with `mode="r"`')], B('تبديل الاسم خطوة واحدة، فيبقى القديم سليماً حتى يكتمل الجديد.', 'Changing the name is one step, so the old file stays whole until the new one is complete.')),
    Q(B('شغّلت برنامج الرسائل مرتين بالخطأ، فوصلت الرسالة مرتين. ماذا ينقصه؟', 'You ran the message program two times by mistake, and the message arrived twice. What is missing?'), [B('سجل بما أُرسل من قبل', 'A record of what was sent'), B('محاولات أكثر عند الفشل', 'More tries on failure'), B('مستوى سجل أعلى', 'A higher log level'), B('مزخرف على الدالة', 'A decorator on the function')], B('يقرأ المنجز في البداية ويتجاوزه، فتصبح إعادة التشغيل آمنة.', 'It reads the finished ones at the start and skips them, so running again is safe.')),
    O(B('رتّب أجزاء `try` الكاملة.', 'Put the parts of a full `try` in order.'), ['try:', 'except ValueError as e:', 'else:', 'finally:'], B('كل جزء بعد `try` اختياري، ولكن الترتيب ثابت.', 'Each part after the `try` is optional, but the order is fixed.')),
    O(B('رتّب ما يحدث لخطأ لم تمسكه الدالة.', 'Put in order what happens to an error that the function does not catch.'), [B('يتوقف السطر الذي فيه الخطأ', 'The line with the error stops'), B('تنتهي الدالة دون إعادة قيمة', 'The function ends with no value'), B('يصل الخطأ إلى من استدعاها', 'The error reaches the caller'), B('يتوقف البرنامج إذا لم يمسكه أحد', 'The program stops if nobody catches it')], B('لهذا ترى في traceback قائمة: من استدعى من، حتى مكان الخطأ.', 'That is why a traceback is a list of who called whom, down to the place of the error.')),
    Q(B('كيف تختبر أن دالتك **ترفع** خطأً؟', 'How do you test that your function **does** raise an error?'), [B('`try` وفيها `else` ترفع `AssertionError`', 'A `try` whose `else` raises `AssertionError`'), B('`assert f(-1) == ValueError` في سطر', '`assert f(-1) == ValueError` on one line'), B('`print(f(-1))` ثم أقرأ الشاشة بنفسي', '`print(f(-1))`, then read the screen'), B('لا يمكن اختبار الأخطاء في بايثون', 'Errors cannot be tested in Python')], B('إذا لم يظهر خطأ عمل `else` وفشل الاختبار. وفي الأسبوع 22 تفعلها `pytest.raises`.', 'If no error comes, the `else` runs and the test fails. In week 22, `pytest.raises` does it for you.')),
    Q(B('أي مكان يناسب `except Exception` مع `log.exception`؟', 'Which place suits `except Exception` with `log.exception`?'), [B('أعلى البرنامج في `main`', 'The top of the program, in `main`'), B('كل دالة صغيرة نقية', 'Each small pure function'), B('حول سطور الاستيراد كلها', 'Around all the import lines of a file'), B('داخل كل اختبار', 'Inside each of the tests')], B('آخر شبكة أمان: يُسجل كل شيء ثم يخرج البرنامج برقم فشل.', 'The last safety net: everything is recorded, and the program exits with a failure code.'))
  ]
};
