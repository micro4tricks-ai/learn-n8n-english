// Python week 25, day 6 — review, the project (the night log: a small library of retry, cache, pages and stages, and a report that reads any size of log in one pass), test bank.
// Checked 2026-12-30 with Python 3.14.10 and pytest 9.1: 28 tests, and twenty-two changes on purpose, each caught by a test.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع: سجل الليل', 'Project: the night log'),
  goal: B('تبني مكتبة صغيرة من أدوات هذا الأسبوع، ثم تقريراً يقرأ سجلات ليلة كاملة في مرور واحد، مهما كبرت. ثم تختبر نفسك.', 'You build a small library out of the tools of this week, and then a report that reads the logs of a whole night in one pass, however large they are. Then test yourself.'),
  review: [
    B('الدالة الداخلية تحفظ المتغير نفسه، لا قيمته. و`nonlocal` حين تعطيه قيمة جديدة.', 'An inner function keeps the variable itself, and not its value. Use `nonlocal` when you give it a new value.'),
    B('مزخرف بإعدادات = ثلاث طبقات: الإعدادات، ثم الدالة، ثم النداء. و`wraps` دائماً.', 'A decorator with settings has three layers: the settings, the function, the call. And always `wraps`.'),
    B('المولد يحمل سطراً واحداً، ولا يعمل حتى يطلب منه أحد. وخطؤه يظهر عند أول طلب.', 'A generator holds one line, and does nothing until somebody asks. Its error shows at the first request.'),
    B('المولد يُقرأ مرة. ومن يحتاج إلى مرورين يصنع قائمة، أو صنفاً فيه `__iter__`.', 'A generator is read once. For two passes, make a list, or a class with `__iter__`.'),
    B('كل ما يغير الناتج يدخل في مفتاح الذاكرة المؤقتة. ولكل ذاكرة عمر.', 'All that changes the result goes into the key of a cache. And each cache has an age.'),
    B('الأداة التي لا تختصر شيئاً تزيد الكود صعوبة. حلقة واضحة أفضل من `reduce` ذكية.', 'A tool that saves nothing makes the code harder. A clear loop is better than a clever `reduce`.')
  ],
  project: B(`**المشروع: \`night/\`**. متجر يعمل ليلاً وحده. وعند الصباح يسأل صاحبه: هل حدث شيء؟ والجواب في ثلاثة سجلات: المتجر، والبنك (مضغوط)، والطابعة. ومع كل خطأ رقم طلب، واسم صاحبه في واجهة المتجر، التي تعطي عشرة طلبات في الصفحة وتتعثر كثيراً.

**تكتب جزأين:**

1. **المكتبة \`linekit/\`**: أدوات لا تعرف شيئاً عن المتجر.
   - \`retry(tries, wait, on, sleep)\`: الانتظار يتضاعف، ولا انتظار بعد آخر محاولة، وتعمل على \`def\` وعلى \`async def\`.
   - \`cached_for(seconds, clock)\`: ناتج له عمر، ولا يُحفظ خطأ.
   - \`Pages(fetch)\`: كل الصفحات خلف حلقة واحدة، وكل حلقة تبدأ من الأولى.
   - \`cell(value)\`: شكل القيمة في التقرير حسب نوعها.
   - \`read_lines\` و\`parse\` و\`merged\` و\`in_batches\`: مراحل خط العمل.
2. **التقرير \`night.py\`**: الأسطر والأخطاء في كل ساعة، وأطول صمت إن بلغ نصف ساعة، وأطول سلسلة أخطاء متتالية، والطلبات التي ذُكرت في الأخطاء مع أسمائها ومبالغها.

**الشروط:**

- مرور واحد على الأسطر، ولا قائمة بها. يفحص \`demo.py\` ذلك بمئتي ألف سطر: الذاكرة تحت ميغابايت.
- السجلات تُدمج بترتيب الوقت دون أن تُقرأ كلها.
- سطر لا يُقرأ يُعد ويُذكر عدده، ولا يوقف التقرير.
- البحث عن الطلبات يتوقف حين تجدها كلها. وليلة بلا أخطاء لا تطلب شيئاً من الشبكة.
- لا \`sleep\` حقيقي في الاختبارات: الساعة والانتظار يدخلان من الخارج.

**اعمل بهذا الترتيب:**

1. انسخ \`demo.py\` من الأسفل، واقرأ \`make_logs\`: ماذا في كل ملف؟ اكتب على ورقة ما تتوقعه.
2. ابنِ \`linekit\` أداة بعد أداة، ولكل واحدة اختبارها **قبل** أن تنتقل إلى التالية.
3. اكتب \`summarize\` على قائمة صغيرة من خمسة صفوف كتبتها بيدك.
4. اجمعها في \`report\`، وشغّل \`python demo.py\`.
5. غيّر سطراً في كل مرة عمداً (احذف \`raise\`، بدّل \`<\` بـ \`<=\`)، وتأكد أن اختباراً يفشل.

**وإن أردت أكثر:** شغّله على سجلات حقيقية عندك، وغيّر \`parse\` وحدها لتناسب شكلها.`,
`**The project: \`night/\`**. A shop works through the night by itself. In the morning its owner asks: did anything happen? The answer is in three logs: the shop, the bank (zipped) and the printer. Each error has the number of an order, and the name behind it is in the shop’s API, which gives ten orders a page and often stumbles.

**You write two parts:**

1. **The library \`linekit/\`**: tools that know nothing about the shop.
   - \`retry(tries, wait, on, sleep)\`: the wait doubles, there is no wait after the last try, and it works on \`def\` and on \`async def\`.
   - \`cached_for(seconds, clock)\`: a result with an age; an error is not kept.
   - \`Pages(fetch)\`: all of the pages behind one loop, and each loop starts at the first page.
   - \`cell(value)\`: how a value looks in the report, by its type.
   - \`read_lines\`, \`parse\`, \`merged\` and \`in_batches\`: the stages of the work line.
2. **The report \`night.py\`**: the lines and the errors of each hour, the longest silence if it reaches half an hour, the longest row of errors, and the orders that the errors name, with their names and amounts.

**The conditions:**

- One pass over the lines, and no list of them. \`demo.py\` checks that with two hundred thousand lines: the memory stays below a megabyte.
- The logs are merged in the order of time, without reading them whole.
- A line that cannot be read is counted, and the number is shown. It does not stop the report.
- The search for the orders stops when all are found. A night without errors asks the network for nothing.
- There is no real \`sleep\` in the tests: the clock and the wait come from outside.

**Work in this order:**

1. Copy \`demo.py\` from below, and read \`make_logs\`: what is in each file? Write down on paper what you expect.
2. Build \`linekit\` tool by tool, each with its test **before** you go on to the next one.
3. Write \`summarize\` with a small list of five rows that you typed by hand.
4. Put it together in \`report\`, and run \`python demo.py\`.
5. Change one line at a time on purpose (remove a \`raise\`, turn \`<\` into \`<=\`), and make sure that a test fails.

**If you want more:** run it on real logs of your own, and change only \`parse\` to fit their form.`),
  data: `# ----- demo.py -----
"""Makes the logs of one night and a stand-in for the shop's API, runs your report on them, and checks it."""
import gzip
import tempfile
import tracemalloc
from datetime import datetime, timedelta
from decimal import Decimal
from pathlib import Path

import night


def make_logs(folder, quiet=()):
    """Three services, each with its own file. The one of the bank is zipped."""
    start = datetime(2027, 3, 1, 0, 0, 0)
    files = {"shop.log": [], "bank.log.1.gz": [], "printer.log": []}
    for minute in range(0, 6 * 60, 2):
        when = start + timedelta(minutes=minute)
        if 128 < minute < 214:
            continue                                                    # the night in which the power was out
        files["shop.log"].append(f"{when:%Y-%m-%d %H:%M:%S} INFO order A-{100 + minute // 2} saved")
        if minute % 10 == 4:
            files["bank.log.1.gz"].append(f"{when + timedelta(seconds=20):%Y-%m-%d %H:%M:%S} INFO paid A-{100 + minute // 2}")
    for minute, seconds, order in ((61, 5, 130), (61, 25, 130), (61, 55, 130), (63, 0, 131), (300, 10, 214), (302, 30, 130)):
        when = start + timedelta(minutes=minute, seconds=seconds)
        files["bank.log.1.gz"].append(f"{when:%Y-%m-%d %H:%M:%S} ERROR no answer for A-{order}")
    files["printer.log"] = ["2027-03-01 00:30:00 INFO ready", "Traceback (most recent call last):", '  File "printer.py", line 9', "",
                            "2027-03-01 05:10:00 ERROR no paper for A-999", "2027-03-01 05:12:00 INFO ready"]
    files["bank.log.1.gz"].sort()
    for name, lines in files.items():
        opener = gzip.open if name.endswith(".gz") else open
        with opener(Path(folder, name), "wt", encoding="utf-8") as file:
            file.write("\\n".join(lines) + "\\n")


class FakeShop:
    """Pages of 10 orders, the newest first. Every third request fails once."""
    def __init__(self):
        names = ["Sara", "Omar", "Huda", "Ali", "Noura"]
        self.orders = [{"number": f"A-{n}", "name": names[n % 5], "total": Decimal(n * 7) / 4} for n in range(279, 99, -1)]
        self.requests = self.answered = 0

    def fetch(self, cursor):
        self.requests += 1
        if self.requests % 3 == 0:
            raise ConnectionError("no answer")
        self.answered += 1
        place = int(cursor or 0)
        following = place + 10
        return {"items": self.orders[place:following], "next": str(following) if following < len(self.orders) else None}


def main():
    waits, shop = [], FakeShop()
    with tempfile.TemporaryDirectory() as folder:
        make_logs(folder)
        for line in night.report(folder, shop.fetch, sleep=waits.append):
            print(line)
    print("pages asked for:", shop.answered, "| waits:", waits[:3], "... in all", len(waits))

    many = ({"when": datetime(2027, 3, 1) + timedelta(seconds=n // 3), "source": "x", "level": "INFO", "text": "order"} for n in range(200_000))
    tracemalloc.start()
    lines = night.summarize(many)["lines"]
    peak = tracemalloc.get_traced_memory()[1]
    tracemalloc.stop()
    print(f"{lines:,} rows, and the memory stayed below 1 MB:", peak < 1_000_000)


if __name__ == "__main__":
    main()

# commands
python demo.py
# expected answers
lines 175, errors 7, not readable 2
00:00      37    0
01:00      40    4  ####
02:00       6    0
03:00      16    0
04:00      36    0
05:00      40    3  ###
nothing at all for 1:26 after 2027-03-01 02:08
errors in a row: 3
A-130  4 x  Sara   227.50
A-131  1 x  Omar   229.25
A-214  1 x  Noura  374.50
A-999  1 x  -      -
pages asked for: 18 | waits: [0.5, 0.5, 0.5] ... in all 8
200,000 rows, and the memory stayed below 1 MB: True`,
  doneIf: [
    B('ناتج `demo.py` يساوي المتوقع سطراً بسطر.', 'The output of `demo.py` is the expected one, line by line.'),
    B('مجموعة الاختبارات كلها تعمل في أقل من ثانيتين، ولا تنتظر شيئاً حقيقياً.', 'All of your tests run in less than two seconds, and wait for nothing real.'),
    B('جربت `retry` على دالة عادية وعلى دالة `async`، ولكل منهما اختبار.', 'You tried `retry` on an ordinary function and on an `async` one, and there is a test for each.'),
    B('غيّرت خمسة أسطر عمداً، واحداً في كل مرة، وفشل اختبار في كل مرة.', 'You changed five lines on purpose, one at a time, and a test failed each time.'),
    B('لا كلمة عن المتجر أو الطلبات داخل `linekit/`: تستطيع أن تنسخه إلى مشروع آخر كما هو.', 'There is no word about shops or orders inside `linekit/`: you can copy it into another project as it is.'),
    B('تشرح لنفسك بصوت عالٍ لماذا طُلبت 18 صفحة ولم يتوقف البحث قبلها.', 'You can explain aloud why 18 pages were asked for, and why the search did not stop earlier.')
  ],
  solution: B(`الحل أدناه جُرّب كما هو: 28 اختباراً في أقل من ثانية، و22 تغييراً مقصوداً كشفها اختبار كلها. **في أول مرة كشفت الاختبارات 18 فقط.** الثلاثة الأهم كانت في فرع \`async\` من \`retry\`: له كود خاص به، وكان له اختبار واحد فقط. لكل فرع اختباره.

**اقرأ الحل بهذا الترتيب:** \`linekit/streams.py\`، ثم \`summarize\` في \`night.py\`، ثم \`linekit/decorate.py\`.

ولاحظ:

- **\`read_lines\` دالتان.** الأولى تفحص الملف فوراً، والثانية هي المولد. لو كانت واحدة لظهر خطأ الملف الناقص بعيداً، عند أول سطر يُطلب.
- **لماذا 18 صفحة؟** الطلب \`A-999\` كتبته الطابعة، ولا وجود له في المتجر. رقم واحد غير موجود يجعل البحث يمر على كل الصفحات. إن كان للواجهة عنوان لطلب واحد فهو أفضل هنا.
- **\`retry\` حول \`fetch\` لا حول الحلقة.** لو كانت حول الحلقة لعاد كل خطأ إلى الصفحة الأولى.
- **\`merge\` تفترض أن كل سجل مرتب.** وهذا صحيح في السجلات عادة. فإن اختلفت ساعات الخوادم، فالترتيب بينها تقريبي.
- **\`date\` و\`datetime\`، و\`int\` و\`bool\`.** كل ثانٍ منهما نوع من الأول، و\`singledispatch\` تختار الأقرب. لذلك سجلنا الأربعة.
- **\`errors="replace"\`** عند القراءة: حرف تالف في سجل لا يستحق أن يوقف تقرير الصباح.

**ما استعملناه ولم نحتج إليه في التقرير؟** \`cached_for\` و\`in_batches\`. هما في المكتبة للتدريب. وفي عمل حقيقي لا تكتب أداة حتى يطلبها برنامج.

ما ليس فيه: إرسال التقرير بالبريد (الأسبوع 20)، والقراءة من واجهة حقيقية. في الأمر \`python night.py <folder>\` ضع دالتك مكان \`fetch\` التي تعيد صفحة فارغة.`,
`The solution below was tried as it is: 28 tests in less than a second, and 22 changes on purpose, each caught by a test. **The first time, the tests caught only 18.** The three that matter most were in the \`async\` branch of \`retry\`: it has code of its own, and it had only one test. Each branch needs its tests.

**Read the solution in this order:** \`linekit/streams.py\`, then \`summarize\` in \`night.py\`, and then \`linekit/decorate.py\`.

Notice:

- **\`read_lines\` is two functions.** The first one checks the file at once, and the second one is the generator. If they were one, the error of a missing file would show far away, when the first line is asked for.
- **Why 18 pages?** The order \`A-999\` was written by the printer, and the shop does not have it. One number that does not exist makes the search go through all of the pages. If the API has an address for a single order, that is better here.
- **\`retry\` is around \`fetch\`, and not around the loop.** Around the loop, each error would go back to the first page.
- **\`merge\` takes it for granted that each log is sorted.** With logs that is usually true. If the clocks of the servers differ, the order between them is only close.
- **\`date\` and \`datetime\`, \`int\` and \`bool\`.** In each pair the second is a kind of the first, and \`singledispatch\` takes the nearest one. That is why all four are registered.
- **\`errors="replace"\`** when reading: one broken character in a log is no reason to stop the report of the morning.

**What is there that the report did not need?** \`cached_for\` and \`in_batches\`. They are in the library for practice. In real work, do not write a tool until a program asks for it.

What is not in it: sending the report by mail (week 20), and reading from a real API. For the command \`python night.py <folder>\`, put your own function in the place of the \`fetch\` that returns an empty page.`),
  solutionCode: `# ----- linekit/__init__.py -----
"""Small tools for programs that work through long lists of lines."""
from .cells import cell
from .decorate import cached_for, retry
from .pages import Pages
from .streams import in_batches, merged, parse, read_lines

__all__ = ["Pages", "cached_for", "cell", "in_batches", "merged", "parse", "read_lines", "retry"]

# ----- linekit/decorate.py -----
"""Decorators with settings. Each one works for def; retry works for async def too."""
import asyncio
import inspect
import time
from functools import wraps


def retry(*, tries=3, wait=1.0, on=(ConnectionError, TimeoutError), sleep=None):
    """Call again after an error of the kinds in \`on\`, and wait twice as long each time."""
    def decorate(function):
        if inspect.iscoroutinefunction(function):
            @wraps(function)
            async def wrapper(*args, **kwargs):
                for attempt in range(tries):
                    try:
                        return await function(*args, **kwargs)
                    except on:
                        if attempt == tries - 1:
                            raise
                        await (sleep or asyncio.sleep)(wait * 2 ** attempt)
        else:
            @wraps(function)
            def wrapper(*args, **kwargs):
                for attempt in range(tries):
                    try:
                        return function(*args, **kwargs)
                    except on:
                        if attempt == tries - 1:
                            raise
                        (sleep or time.sleep)(wait * 2 ** attempt)
        return wrapper
    return decorate


def cached_for(seconds, clock=time.monotonic):
    """Keep each result for less than \`seconds\`. An error is not kept."""
    def decorate(function):
        kept = {}

        @wraps(function)
        def wrapper(*args, **kwargs):
            key = args, tuple(sorted(kwargs.items()))
            now = clock()
            if key in kept and now - kept[key][0] < seconds:
                return kept[key][1]
            result = function(*args, **kwargs)
            for old in [k for k, (when, _) in kept.items() if now - when >= seconds]:
                del kept[old]
            kept[key] = now, result
            return result

        wrapper.clear = kept.clear
        return wrapper
    return decorate

# ----- linekit/pages.py -----
"""All the items of a list that a service gives page by page."""


class Pages:
    """fetch(cursor) -> {"items": [...], "next": a cursor or None}. Lazy, and each loop starts at the first page."""

    def __init__(self, fetch, max_pages=1000):
        self.fetch = fetch
        self.max_pages = max_pages

    def __iter__(self):
        cursor, seen = None, set()
        for _ in range(self.max_pages):
            page = self.fetch(cursor)
            yield from page["items"]
            cursor = page["next"]
            if cursor is None:
                return
            if cursor in seen:
                raise RuntimeError(f"the service gave the cursor {cursor!r} twice")
            seen.add(cursor)
        raise RuntimeError(f"no end after {self.max_pages} pages")

# ----- linekit/cells.py -----
"""How a value looks in a report: one function for each type."""
from datetime import date, datetime, timedelta
from decimal import Decimal
from functools import singledispatch


@singledispatch
def cell(value):
    raise TypeError(f"no form for a {type(value).__name__}: {value!r}")


@cell.register
def _(value: str):
    return value.strip()


@cell.register
def _(value: int):
    return f"{value:,}"


@cell.register
def _(value: float | Decimal):
    return f"{value:,.2f}"


@cell.register
def _(value: bool):
    return "yes" if value else "no"


@cell.register
def _(value: None):
    return "-"


@cell.register
def _(value: date):
    return f"{value:%Y-%m-%d}"


@cell.register
def _(value: datetime):
    return f"{value:%Y-%m-%d %H:%M}"


@cell.register
def _(value: timedelta):
    minutes = int(value.total_seconds()) // 60
    return f"{minutes // 60}:{minutes % 60:02}"

# ----- linekit/streams.py -----
"""Stages of a work line: each takes rows from the one before it and gives rows to the next."""
import gzip
from datetime import datetime
from heapq import merge
from itertools import batched
from pathlib import Path


def read_lines(path):
    """The lines of a file, zipped or not. Raises at once if there is no such file."""
    path = Path(path)
    if not path.is_file():
        raise FileNotFoundError(path)
    return _read_lines(path)


def _read_lines(path):
    opener = gzip.open if path.suffix == ".gz" else open
    with opener(path, "rt", encoding="utf-8", errors="replace") as file:
        for line in file:
            yield line.rstrip("\\n")


def parse(lines, source, bad=None):
    """"2027-03-01 09:01:10 ERROR text" -> a row. A line of another form goes to the list \`bad\`."""
    for line in lines:
        if not line.strip():
            continue
        try:
            day, time, level, text = line.split(" ", 3)
            when = datetime.fromisoformat(f"{day} {time}")
        except ValueError:
            if bad is not None:
                bad.append(f"{source}: {line}")
            continue
        yield {"when": when, "source": source, "level": level, "text": text}


def merged(*streams):
    """Sorted streams become one sorted stream, with one row of each in the memory."""
    return merge(*streams, key=lambda row: row["when"])


def in_batches(rows, size):
    if size < 1:
        raise ValueError("size must be 1 or more")
    return (list(batch) for batch in batched(rows, size))

# ----- night.py -----
"""python night.py <folder>: the report of a night, from the logs of all services."""
import re
import sys
from datetime import timedelta
from pathlib import Path

from linekit import Pages, cell, merged, parse, read_lines, retry

ORDER = re.compile(r"\\bA-\\d+\\b")


def rows_of(folder, bad=None):
    paths = sorted(path for path in Path(folder).iterdir() if ".log" in path.name)
    return merged(*[parse(read_lines(path), path.name.split(".")[0], bad) for path in paths])


def summarize(rows):
    """Everything in a single pass: the rows are never kept."""
    result = {"lines": 0, "errors": 0, "hours": {}, "silence": None, "row": 0, "orders": {}}
    before, in_a_row = None, 0
    for row in rows:
        failed = row["level"] == "ERROR"
        result["lines"] += 1
        hour = result["hours"].setdefault(f"{row['when']:%H}", [0, 0])
        hour[0] += 1
        if before and (result["silence"] is None or row["when"] - before > result["silence"][1]):
            result["silence"] = before, row["when"] - before
        in_a_row = in_a_row + 1 if failed else 0
        result["row"] = max(result["row"], in_a_row)
        if failed:
            result["errors"] += 1
            hour[1] += 1
            for number in ORDER.findall(row["text"]):
                result["orders"][number] = result["orders"].get(number, 0) + 1
        before = row["when"]
    return result


def find_orders(numbers, orders):
    """number -> order, and stop asking when all of them are found."""
    wanted, found = set(numbers), {}
    if not wanted:
        return found
    for order in orders:
        if order["number"] in wanted:
            found[order["number"]] = order
            if len(found) == len(wanted):
                break
    return found


def report(folder, fetch, sleep=None):
    bad = []
    night = summarize(rows_of(folder, bad))
    orders = Pages(retry(tries=4, wait=0.5, sleep=sleep)(fetch))
    found = find_orders(night["orders"], orders)

    yield f"lines {cell(night['lines'])}, errors {cell(night['errors'])}, not readable {cell(len(bad))}"
    for hour, (lines, errors) in night["hours"].items():
        yield f"{hour}:00  {cell(lines):>6} {cell(errors):>4}  {'#' * min(errors, 40)}".rstrip()
    if night["silence"] and night["silence"][1] >= timedelta(minutes=30):
        start, length = night["silence"]
        yield f"nothing at all for {cell(length)} after {cell(start)}"
    yield f"errors in a row: {night['row']}"
    for number, times in sorted(night["orders"].items(), key=lambda pair: (-pair[1], pair[0])):
        order = found.get(number, {})
        yield f"{number}  {times} x  {cell(order.get('name')):<6} {cell(order.get('total'))}"


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python night.py <folder with logs>")
    for line in report(sys.argv[1], fetch=lambda cursor: {"items": [], "next": None}):
        print(line)

# ----- conftest.py -----
# This file has no code. Because it is here, pytest puts this folder on the path, and the tests can import night and linekit.

# ----- tests/test_linekit.py -----
import asyncio
from datetime import date, datetime, timedelta
from decimal import Decimal

import pytest

from linekit import Pages, cached_for, cell, in_batches, merged, parse, read_lines, retry


def failing(*answers):
    answers = list(answers)

    def work():
        """Do the work."""
        answer = answers.pop(0)
        if isinstance(answer, Exception):
            raise answer
        return answer
    return work


def test_retry_waits_longer_each_time():
    waits = []
    work = retry(tries=4, wait=0.5, sleep=waits.append)(failing(ConnectionError(), TimeoutError(), "done"))
    assert work() == "done"
    assert waits == [0.5, 1.0]
    assert (work.__name__, work.__doc__) == ("work", "Do the work.")


def test_retry_gives_up_without_a_last_wait():
    waits = []
    with pytest.raises(ConnectionError, match="third"):
        retry(tries=3, sleep=waits.append)(failing(ConnectionError(), ConnectionError(), ConnectionError("third")))()
    assert waits == [1, 2]


def test_a_mistake_of_another_kind_is_not_tried_again():
    waits = []
    with pytest.raises(KeyError):
        retry(sleep=waits.append)(failing(KeyError("x"), "never"))()
    assert waits == []


def later(work, waits, **settings):
    """The same work as an async function, with a sleep that does not wait."""
    async def sleep(seconds):
        waits.append(seconds)

    @retry(sleep=sleep, **settings)
    async def job():
        return work()
    return asyncio.run(job())


def test_retry_does_the_same_for_async_functions():
    waits = []
    assert later(failing(ConnectionError(), ConnectionError(), "done"), waits) == "done"
    assert waits == [1, 2]
    waits.clear()
    with pytest.raises(ConnectionError, match="second"):
        later(failing(ConnectionError(), ConnectionError("second")), waits, tries=2)
    assert waits == [1]
    waits.clear()
    with pytest.raises(KeyError):
        later(failing(KeyError("x"), "never"), waits)
    assert waits == []


def test_cached_for_asks_again_when_the_time_is_over():
    now, asked = [0], []

    @cached_for(10, clock=lambda: now[0])
    def ask(name, city="Riyadh"):
        asked.append((name, city))
        return None

    ask("a"), ask("a"), ask("a", city="Jeddah")
    assert asked == [("a", "Riyadh"), ("a", "Jeddah")]
    now[0] = 10
    ask("a")
    assert len(asked) == 3
    ask.clear()
    ask("a")
    assert len(asked) == 4


def test_cached_for_does_not_keep_an_error():
    work = cached_for(10)(failing(ConnectionError(), "fine"))
    with pytest.raises(ConnectionError):
        work()
    assert work() == "fine"


def pages_of(*pages):
    asked = []

    def fetch(cursor):
        asked.append(cursor)
        place = cursor or 0
        return {"items": pages[place], "next": place + 1 if place + 1 < len(pages) else None}
    return Pages(fetch), asked


def test_pages_are_lazy_and_start_again():
    pages, asked = pages_of([1, 2], [3])
    assert next(iter(pages)) == 1
    assert asked == [None]
    assert list(pages) == [1, 2, 3]


def test_a_service_that_goes_in_circles_is_an_error():
    with pytest.raises(RuntimeError, match="twice"):
        list(Pages(lambda cursor: {"items": [], "next": "same"}))
    with pytest.raises(RuntimeError, match="3 pages"):
        list(Pages(lambda cursor: {"items": [], "next": (cursor or 0) + 1}, max_pages=3))


def test_a_missing_file_is_an_error_at_the_call(tmp_path):
    with pytest.raises(FileNotFoundError):
        read_lines(tmp_path / "nothing.log")


def test_a_zipped_file_reads_like_any_other(tmp_path):
    import gzip
    (tmp_path / "a.log").write_text("one\\ntwo\\n", encoding="utf-8")
    with gzip.open(tmp_path / "a.log.1.gz", "wt", encoding="utf-8") as file:
        file.write("one\\ntwo\\n")
    assert list(read_lines(tmp_path / "a.log")) == list(read_lines(tmp_path / "a.log.1.gz")) == ["one", "two"]


def test_lines_of_another_form_are_kept_apart():
    bad = []
    rows = list(parse(["2027-03-01 09:00:00 INFO a b c", "", "Traceback", "2027-13-01 09:00:00 INFO x"], "shop", bad))
    assert [row["text"] for row in rows] == ["a b c"]
    assert bad == ["shop: Traceback", "shop: 2027-13-01 09:00:00 INFO x"]


def test_merged_is_sorted_and_reads_one_row_of_each():
    read = []

    def stream(name, *hours):
        for hour in hours:
            read.append(name + str(hour))
            yield {"when": datetime(2027, 3, 1, hour), "source": name}

    rows = merged(stream("a", 1, 4), stream("b", 2, 3))
    assert next(rows)["source"] == "a"
    assert read == ["a1", "b2"]
    assert [row["when"].hour for row in rows] == [2, 3, 4]


def test_batches():
    with pytest.raises(ValueError):
        in_batches([], 0)
    assert list(in_batches(range(5), 2)) == [[0, 1], [2, 3], [4]]


@pytest.mark.parametrize("value, text", [
    (1234, "1,234"), (Decimal("1234.5"), "1,234.50"), (True, "yes"), (None, "-"), (" a ", "a"), (date(2027, 3, 1), "2027-03-01"),
    (datetime(2027, 3, 1, 9, 5), "2027-03-01 09:05"), (timedelta(hours=25, minutes=7), "25:07"),
])
def test_cells(value, text):
    assert cell(value) == text


def test_an_unknown_type_is_an_error():
    with pytest.raises(TypeError, match="dict"):
        cell({})

# ----- tests/test_night.py -----
from datetime import datetime, timedelta

import demo
import night


def row(minute, level="INFO", text="order"):
    return {"when": datetime(2027, 3, 1) + timedelta(minutes=minute), "source": "x", "level": level, "text": text}


def test_the_summary_is_a_single_pass():
    rows = [row(0), row(5, "ERROR", "no answer for A-1"), row(6, "ERROR", "A-1 and A-2"), row(70), row(71, "ERROR")]
    result = night.summarize(iter(rows))
    assert result == {
        "lines": 5, "errors": 3, "hours": {"00": [3, 2], "01": [2, 1]},
        "silence": (datetime(2027, 3, 1, 0, 6), timedelta(minutes=64)), "row": 2, "orders": {"A-1": 2, "A-2": 1},
    }


def test_no_rows():
    assert night.summarize([]) == {"lines": 0, "errors": 0, "hours": {}, "silence": None, "row": 0, "orders": {}}


def test_the_search_stops_when_all_are_found():
    read = []

    def orders():
        for number in range(100):
            read.append(number)
            yield {"number": f"A-{number}", "name": "Sara"}

    assert set(night.find_orders(["A-2", "A-1"], orders())) == {"A-1", "A-2"}
    assert read == [0, 1, 2]
    read.clear()
    assert night.find_orders([], orders()) == {} and read == []


def test_the_report_of_the_demo(tmp_path):
    demo.make_logs(tmp_path)
    shop = demo.FakeShop()
    lines = list(night.report(tmp_path, shop.fetch, sleep=lambda seconds: None))
    assert lines[0] == "lines 175, errors 7, not readable 2"
    assert "nothing at all for 1:26 after 2027-03-01 02:08" in lines
    assert lines[-4:] == ["A-130  4 x  Sara   227.50", "A-131  1 x  Omar   229.25", "A-214  1 x  Noura  374.50", "A-999  1 x  -      -"]


def test_a_quiet_night(tmp_path):
    (tmp_path / "shop.log").write_text("2027-03-01 00:00:00 INFO a\\n2027-03-01 00:20:00 INFO b\\n", encoding="utf-8")

    def no_network(cursor):
        raise AssertionError("no order is needed")

    assert list(night.report(tmp_path, no_network)) == ["lines 2, errors 0, not readable 0", "00:00       2    0", "errors in a row: 0"]


def test_the_order_with_the_most_errors_comes_first(tmp_path):
    (tmp_path / "shop.log").write_text("".join(f"2027-03-01 00:0{n}:00 ERROR {text}\\n" for n, text in enumerate(["A-1", "A-7", "A-7", "A-3"])), encoding="utf-8")
    lines = list(night.report(tmp_path, lambda cursor: {"items": [], "next": None}))
    assert [line.split()[0] for line in lines[-3:]] == ["A-7", "A-1", "A-3"]`,
  pitfalls: [
    B('كتبت `rows = list(merged(...))` «لأرى ما فيها»، وبقي السطر. عمل كل شيء على ملف التجربة، وامتلأت الذاكرة على سجل حقيقي. للنظر: `list(islice(rows, 5))`، ثم احذفها.', 'You wrote `rows = list(merged(...))` “to see what is in it”, and the line stayed. All was fine with the trial file, and a real log filled the memory. To look, use `list(islice(rows, 5))`, and then remove it.'),
    B('عددت الأسطر أولاً ثم حسبت الأخطاء من المولد نفسه. العدد صحيح، والأخطاء صفر، ولا رسالة. احسب كل شيء في مرور واحد.', 'You counted the lines first, and then the errors, from the same generator. The count is right, the errors are zero, and there is no message. Work out everything in one pass.'),
    B('جعلت `retry` تمسك `Exception`. فصار خطأ إملائي في اسم حقل ينتظر سبع ثوان قبل أن يظهر. أعد المحاولة لأخطاء الشبكة وحدها.', 'You let `retry` catch `Exception`. Now a wrong letter in the name of a field waits for seven seconds before it shows. Try again only after errors of the network.'),
    B('كتبت `sleep=time.sleep` ثم اختبرت بانتظار حقيقي. صارت الاختبارات تأخذ دقيقة، فتوقفت عن تشغيلها. أدخل قائمة تجمع الثواني: `sleep=waits.append`.', 'You wrote `sleep=time.sleep`, and tested with real waits. The tests took a minute, and so you stopped running them. Hand in a list that collects the seconds: `sleep=waits.append`.')
  ],
  test: [
    Q(B('دالة داخلية تقرأ `rate` من الخارجية، ثم تغير الخارجية `rate` بعد صنعها وقبل النداء. أي قيمة ترى؟', 'An inner function reads `rate` from the outer one. The outer one changes `rate` after making it, and before the call. Which value does it see?'), [B('الجديدة', 'The new one'), B('القديمة', 'The old one'), B('`None`', '`None`'), B('ترفع `NameError`', 'It raises a `NameError`')], B('الداخلية تحفظ المتغير لا نسخة من قيمته، وتقرؤه عند النداء.', 'The inner function keeps the variable, not a copy of its value, and reads it at the call.'), 'def f():\n    rate = "old"\n    def g(): return rate\n    rate = "The new one"\n    return g\nprint(f()())'),
    Q(B('ماذا يطبع هذا؟\n\n```\ndef make():\n    n = 0\n    def step():\n        n += 1\n        return n\n    return step\n\nmake()()\n```', 'What does this do?\n\n```\ndef make():\n    n = 0\n    def step():\n        n += 1\n        return n\n    return step\n\nmake()()\n```'), ['`UnboundLocalError`', '`AttributeError`', '`RuntimeError`', '`1`'], B('السطر `n += 1` يجعل n متغيراً داخلياً لا قيمة له بعد. والعلاج `nonlocal n` في أول step.', 'The line `n += 1` makes n a local variable that has no value yet. The cure is `nonlocal n` at the start of step.'), 'def make():\n    n = 0\n    def step():\n        n += 1\n        return n\n    return step\ntry: make()()\nexcept Exception as e: print("" + type(e).__name__ + "")'),
    Q(B('تصنع أزراراً في حلقة: `button(command=lambda: open_page(name))`، وكلها تفتح الصفحة الأخيرة. ما أصغر علاج؟', 'You make buttons in a loop: `button(command=lambda: open_page(name))`, and all of them open the last page. What is the smallest cure?'), ['`partial(open_page, name)`', '`lambda: open_page(str(name))`', '`lambda: open_page(global_name)`', '`open_page(name)`'], B('الدالة partial تأخذ القيمة الآن، وlambda تقرأ المتغير عند الضغط. أما `open_page(name)` فتفتح الصفحة فوراً.', 'The partial takes the value now, and the lambda reads the variable at the click. And `open_page(name)` would open the page at once.'), 'from functools import partial\njobs = [partial(str, n) for n in (1, 2, 3)]\nprint("partial(open_page, name)" if [j() for j in jobs] == ["1", "2", "3"] else "no")'),
    Q(B('لماذا تضع قواعد الخصم في قائمة دوال بدلاً من `if` بعد `if`؟', 'Why do you put the rules of a discount into a list of functions, and not into one `if` after another?'), [B('قاعدة جديدة سطر جديد واختبار واحد', 'A new rule is one line and one test'), B('القائمة تعمل أسرع من `if` في كل مرة', 'A list always runs faster than an `if`'), B('الدوال لا ترفع أخطاء داخل قائمة', 'Functions raise no errors in a list'), B('بايثون يرتب القواعد وحده حسب الأهمية', 'Python sorts the rules by importance')], B('تضيف وتحذف وتعيد الترتيب دون أن تلمس الباقي، وتختبر كل قاعدة وحدها.', 'You add, remove and reorder without touching the others, and test each rule by itself.')),
    Q(B('عداد زيارات فيه عملية واحدة، ولا يُحفظ في ملف. ماذا يكفيه؟', 'A counter of visits has a single action, and is not saved to a file. What is enough for it?'), [B('دالة داخل دالة', 'A function inside a function'), B('صنف فيه خمس دوال على الأقل', 'A class that has at least five methods'), B('متغير عام و`global`', 'A global variable with `global`'), B('قاعدة بيانات', 'A database')], B('عملية واحدة وحالة صغيرة: إغلاق يكفي. وحين تزيد العمليات أو تحتاج إلى حفظ الحالة فالصنف أوضح.', 'One action and a small state: a closure is enough. With more actions, or a state to save, a class is clearer.')),
    Q(B('كتبت `@retry` بلا أقواس، و`retry` مزخرف بإعدادات كلها بأسماء (`*, tries=3`). ماذا يحدث؟', 'You wrote `@retry` without brackets, and `retry` has only named settings (`*, tries=3`). What happens?'), [B('خطأ عند قراءة الملف', 'An error when the file is read'), B('تعمل بالقيم الافتراضية', 'It works, with the defaults'), B('خطأ عند أول فشل في الشبكة', 'An error at the first failure'), B('لا تعيد المحاولة، بصمت', 'It never tries again, in silence')], B('تُمرَّر الدالة مكان إعداد بلا اسم، فيرفع بايثون `TypeError` فوراً. لذلك النجمة نافعة: الخطأ يظهر مبكراً.', 'The function is handed over in the place of a setting without a name, and Python raises a `TypeError` at once. That is why the star helps: the mistake shows early.'), 'def retry(*, tries=3):\n    return lambda f: f\ntry:\n    @retry\n    def f(): pass\nexcept TypeError: print("An error when the file is read")'),
    Q(B('مزخرف غلّف دالتك بلا `wraps`. أي شيء **لا** يتغير؟', 'A decorator wrapped your function without `wraps`. What does **not** change?'), [B('ما تعيده الدالة', 'What the function returns'), B('اسمها في السجل', 'Its name in the log'), B('نص `help` عنها', 'The text that `help` shows'), B('توقيعها في FastAPI', 'Its signature in FastAPI')], B('العمل نفسه لا يتأثر، ولذلك يتأخر اكتشاف الخطأ: يظهر في السجل وفي help وفي FastAPI.', 'The work itself is the same, and that is why the mistake is found late: it shows in the log, in help and in FastAPI.')),
    Q(B('`@cached` فوق `@retry` فوق `fetch`. نجحت المحاولة الثالثة. ماذا يحدث عند النداء التالي بالمتغيرات نفسها؟', '`@cached` is above `@retry`, above `fetch`. The third try worked. What happens at the next call with the same arguments?'), [B('يأتي الناتج من الذاكرة', 'The result comes from the cache'), B('محاولة واحدة على الشبكة', 'One try over the network'), B('ثلاث محاولات من جديد', 'Three tries once more'), B('يُحفظ الفشلان ويعودان', 'The two failures are kept, and return')], B('الأعلى يعمل أولاً. وجد الناتج، فلم يصل النداء إلى retry أصلاً.', 'The top one works first. It has the result, and so the call never reaches retry.')),
    Q(B('`@log` تحت `@app.get("/orders")`. ما الدالة التي سجلتها FastAPI؟', '`@log` is below `@app.get("/orders")`. Which function did FastAPI register?'), [B('المغلّفة بـ `log`', 'The one wrapped by `log`'), B('الأصلية بلا `log`', 'The original one, without `log`'), B('الاثنتين، بعنوانين', 'Both, with two addresses'), B('لا شيء حتى أول طلب', 'None, until the first request')], B('المزخرفات تعمل من الأقرب إلى الدالة. لو قلبت الترتيب لسُجلت الأصلية، ولن يعمل log عند أي طلب.', 'Decorators work from the one nearest to the function. In the other order the original one would be registered, and log would run at no request.')),
    Q(B('كتبت `@timed` ليعمل على `async` أيضاً. كيف يعرف المزخرف نوع الدالة؟', 'You want `@timed` to work on `async` functions too. How does the decorator know the kind of the function?'), ['`inspect.iscoroutinefunction(f)`', '`isinstance(f, asyncio)`', '`f.__name__.startswith("async")`', '`type(f()) == "async"`'], B('ثم يصنع غلافاً `async def` فيه await لهذه، وغلافاً عادياً لتلك.', 'It then makes an `async def` wrapper with an await for the one, and an ordinary wrapper for the other.'), 'import inspect\nasync def f(): pass\nprint("inspect.iscoroutinefunction(f)" if inspect.iscoroutinefunction(f) else "no")'),
    Q(B('مزخرف إعادة المحاولة على `POST /payments`. ما الخطر؟', 'A decorator that tries again, on `POST /payments`. What is the danger?'), [B('دفع مرتين إن ضاع الرد وحده', 'Paying twice, if only the answer was lost'), B('الطلب `POST` لا يعمل داخل مزخرف', 'A `POST` does not work inside a decorator'), B('المبلغ يتضاعف مع كل انتظار', 'The amount doubles with each wait'), B('لا خطر ما دام الانتظار قصيراً', 'None, as long as the wait is short')], B('الخادم قد يكون نفذ العملية وانقطع الرد. أعد المحاولة فقط مع مفتاح يمنع التكرار، كما في الأسبوع 21.', 'The server may have done the work, and only the answer was lost. Try again only with a key that prevents repeats, as in week 21.')),
    Q(B('لماذا يأخذ `cached_for` الساعة `clock` من الخارج؟', 'Why does `cached_for` take its `clock` from outside?'), [B('يختبر عشر دقائق في لحظة', 'A test passes ten minutes in a moment'), B('تصير الذاكرة أسرع في العمل', 'The cache becomes faster at work'), B('لا توجد ساعة في `time`', 'The module `time` has no clock for it'), B('كل مستخدم له وقته الخاص', 'Each user has a time of their own')], B('الاختبار يحرك الساعة بيده: now[0] = 10. ولا ينتظر شيئاً.', 'The test moves the clock by hand: now[0] = 10. It waits for nothing.')),
    Q(B('ماذا يطبع هذا؟\n\n```\ndef read():\n    print("open")\n    yield 1\n\nrows = read()\nprint("ready")\nnext(rows)\n```', 'What does this print?\n\n```\ndef read():\n    print("open")\n    yield 1\n\nrows = read()\nprint("ready")\nnext(rows)\n```'), [B('`ready` ثم `open`', '`ready`, then `open`'), B('`open` ثم `ready`', '`open`, then `ready`'), B('`open` وحدها', '`open` alone'), B('`ready` وحدها', '`ready` alone')], B('نداء المولد لا يشغّل سطراً منه. العمل يبدأ عند أول next.', 'Calling a generator runs none of its lines. The work begins at the first next.'), 'out = []\ndef read():\n    out.append("open")\n    yield 1\nrows = read()\nout.append("ready")\nnext(rows)\nprint(", then ".join(out))'),
    Q(B('سجل حجمه 8 غيغابايت، وتريد أول عشرة أخطاء. كم يُقرأ من الملف؟', 'A log has 8 gigabytes, and you want the first ten errors. How much of the file is read?'), [B('إلى الخطأ العاشر تقريباً', 'Up to the tenth error, more or less'), B('الملف كله، ثم تأخذ عشرة', 'All of it, and then ten lines are taken'), B('عشرة أسطر فقط، بالضبط', 'Only ten lines, exactly'), B('لا شيء حتى يُغلق الملف كله', 'Nothing, until the file is closed')], B('مع islice على خط من المولدات يتوقف كل شيء حين تكتمل العشرة.', 'With islice on a line of generators, all of it stops when the ten are complete.')),
    Q(B('`groupby(orders, key=city)` أعطت «الرياض» ثلاث مرات. ما السبب؟', '`groupby(orders, key=city)` gave “Riyadh” three times. Why?'), [B('الطلبات غير مرتبة بالمدينة', 'The orders are not sorted by city'), B('للمدينة ثلاثة أسماء في الملف', 'The city has three names in the file'), B('الدالة لا تجمع النصوص', '`groupby` does not group text'), B('المولد قُرئ ثلاث مرات', 'The generator was read three times')], B('تجمع المتجاورات فقط. رتّب بالمفتاح نفسه أولاً، أو استعمل قاموساً.', 'It groups only neighbours. Sort by the same key first, or use a dictionary.'), 'from itertools import groupby\nr = [k for k, _ in groupby(["R", "J", "R", "D", "R"])]\nprint("The orders are not sorted by city" if r.count("R") == 3 else "no")'),
    Q(B('مولد يفتح ملفاً بـ `with`، وخرجت من الحلقة بـ `break`. متى يُغلق الملف؟', 'A generator opens a file with `with`, and you leave the loop with `break`. When is the file closed?'), [B('حين يُغلق المولد أو يُحذف', 'When the generator is closed or removed'), B('عند `break` نفسها، دائماً', 'At the `break` itself, in every case'), B('لا يُغلق حتى يعاد تشغيل الجهاز', 'Not until the computer restarts'), B('حين تنتهي أسطر الملف كلها', 'When all lines of the file are read')], B('الإغلاق يرفع `GeneratorExit` عند yield، فيعمل with. في بايثون العادي يحدث حين لا يبقى اسم للمولد؛ ومع `closing` تعرف المكان.', 'Closing raises `GeneratorExit` at the yield, and so the with does its work. In ordinary Python this happens when no name for the generator is left; with `closing` you know the place.')),
    Q(B('أي دالة تعطي الفرق بين كل قراءة والتي قبلها دون فهارس؟', 'Which one gives you each reading with the one before it, without indexes?'), ['`pairwise`', '`accumulate`', '`groupby`', '`batched`'], B('تعطي أزواجاً متداخلة: (1, 2) ثم (2, 3). أما batched فأزواجها لا تتداخل.', 'It gives pairs that overlap: (1, 2) and then (2, 3). The pairs of batched do not overlap.'), 'from itertools import pairwise\nprint("pairwise" if list(pairwise([1, 2, 3])) == [(1, 2), (2, 3)] else "no")'),
    Q(B('قست الذاكرة: القائمة 17 ميغابايت، والمولد أقل من كيلوبايت. متى تختار القائمة مع ذلك؟', 'You measured: 17 megabytes for the list, less than a kilobyte for the generator. When do you take the list all the same?'), [B('حين تحتاج إلى الطول والترتيب', 'When you need the length and an order'), B('حين تكون الأسطر من ملف كبير', 'When the lines come from a file'), B('حين يقرؤها غيرك من بعدك', 'When somebody else reads it after you'), B('حين تطبعها سطراً سطراً', 'When you print it line by line')], B('الترتيب يحتاج إلى كل القيم معاً، وlen لا تعمل على مولد. و17 ميغابايت لا تضر أحداً.', 'Sorting needs all of the values at once, and len does not work on a generator. And 17 megabytes hurt nobody.')),
    Q(B('في `summarize` نحسب خمسة أشياء في حلقة واحدة. لماذا لا نكتب خمس دوال تمر كل منها على `rows`؟', '`summarize` works out five things in one loop. Why not five functions that each go through `rows`?'), [B('الثانية ستجد مولداً فارغاً', 'The second would find an empty generator'), B('الدوال الخمس أبطأ في الكتابة', 'Five functions would take longer to write'), B('لا يقبل بايثون خمس حلقات', 'Python does not take five loops'), B('كل دالة ستفتح ملفاً جديداً', 'Each would open a new file')], B('المولد يُقرأ مرة. خمس دوال تحتاج إلى قائمة، أي إلى السجل كله في الذاكرة.', 'A generator is read once. Five functions would need a list, and so the whole log in the memory.')),
    Q(B('`merge(a, b)` من `heapq` وسجل `b` غير مرتب. ماذا يحدث؟', '`merge(a, b)` from `heapq`, and the log `b` is not sorted. What happens?'), [B('ناتج غير مرتب، بلا خطأ', 'An unsorted result, and no error'), B('خطأ `ValueError` فوراً', 'A `ValueError`, at once'), B('ترتبه أولاً في الذاكرة', 'It sorts `b` in the memory first'), B('تتخطى الأسطر المتأخرة', 'It leaves out the late lines')], B('هي تقارن رأس كل مجرى فقط، وتثق أن الباقي بعده. إن شككت، فافحص الترتيب وأنت تقرأ.', 'It compares only the head of each stream, and trusts that the rest comes later. If you are in doubt, check the order while reading.'), 'from heapq import merge\nr = list(merge([1, 4], [3, 2]))\nprint("An unsorted result, and no error" if r != sorted(r) else "no")'),
    Q(B('أي هذه **لا** تعطيك مروراً ثانياً؟', 'Which of these does **not** give you a second pass?'), ['`zip(names, totals)`', '`range(1000)`', '`{"a": 1}.items()`', '`"text"`'], B('الدالة zip تعيد مكرِّراً يُقرأ مرة، مثل map وfilter والملف المفتوح. والثلاثة الأخرى تبدأ من جديد مع كل حلقة.', 'A zip is an iterator that is read once, like map, filter and an open file. The other three start again with each loop.'), 'c = [zip("a", "b"), range(1000), {"a": 1}.items(), "text"]\nn = ["zip(names, totals)", "range(1000)", "items", "text"]\nprint([name for name, x in zip(n, c) if iter(x) is x][0])'),
    Q(B('كتبت `__iter__` في الصنف تعيد `self`، والعداد في `self.place`. حلقة داخل حلقة على الكائن نفسه: ماذا يحدث؟', 'Your class has an `__iter__` that returns `self`, and the place is in `self.place`. You write a loop inside a loop over the same object. What happens?'), [B('تتقاسمان المكان فتنقص الأزواج', 'They share the place, and pairs are missing'), B('تعملان مستقلتين كما في القائمة', 'They work apart, as with a list'), B('ترفع الداخلية خطأ عند بدايتها', 'The inner one raises an error at its first step'), B('تدور الخارجية إلى ما لا نهاية', 'The outer one goes on without an end')], B('اجعل `__iter__` مولداً: كل حلقة تأخذ مكاناً خاصاً بها.', 'Make `__iter__` a generator: each loop then has a place of its own.'), 'class C:\n    def __init__(s): s.place = 0\n    def __iter__(s): return s\n    def __next__(s):\n        s.place += 1\n        if s.place > 3: raise StopIteration\n        return s.place\nc = C()\nprint("They share the place, and pairs are missing" if len([1 for a in c for b in c]) < 9 else "no")'),
    Q(B('`next((o for o in orders if o.late), None)`. ماذا تعيد إن لم يتأخر طلب؟', '`next((o for o in orders if o.late), None)`. What does it return if no order is late?'), ['`None`', '`StopIteration`', '`[]`', '`False`'], B('القيمة الثانية هي البديل. وبدونها يرتفع StopIteration.', 'The second value is the fallback. Without it, StopIteration is raised.'), 'print("" + str(next((o for o in [] if o), None)) + "")'),
    Q(B('`"A-7" in Pages(fetch)`، ولا `__contains__` في الصنف. ماذا يحدث؟', '`"A-7" in Pages(fetch)`, and the class has no `__contains__`. What happens?'), [B('يمر على الصفحات حتى يجده', 'It goes through the pages until it is found'), B('يرفع `TypeError` لأنه ليس قائمة', 'It raises a `TypeError`, because it is no list'), B('يعيد `False` دون أي طلب', 'It returns `False`, without a request'), B('يسأل الواجهة عن `A-7` وحده', 'It asks the API for `A-7` alone')], B('الكلمة in تعمل على كل ما تدور عليه for. وكل سؤال كهذا قد يكلف كل الصفحات.', 'The word in works on all that for can go through. Each question like this may cost all of the pages.'), 'n = []\nclass P:\n    def __iter__(s):\n        for i in range(5):\n            n.append(i); yield i\nprint("It goes through the pages until it is found" if 2 in P() and n == [0, 1, 2] else "no")'),
    Q(B('أين تضع `retry` مع `Pages`؟', 'Where does `retry` go with `Pages`?'), [B('حول `fetch`', 'Around `fetch`'), B('حول الحلقة كلها', 'Around the whole loop'), B('داخل `__init__`', 'Inside `__init__`'), B('بعد انتهاء الصفحات', 'After the last page')], B('فتعاد الصفحة التي فشلت وحدها. وحول الحلقة يبدأ كل شيء من الصفحة الأولى، وتتكرر العناصر.', 'Then only the page that failed is asked for again. Around the loop, all begins at the first page, and items come twice.')),
    Q(B('ذاكرة `@lru_cache` على دالة تقرأ سعر الصرف. ما المشكلة في خادم يعمل شهراً؟', 'An `@lru_cache` on a function that reads the exchange rate. What is the problem in a server that runs for a month?'), [B('يبقى السعر الأول شهراً', 'The first rate stays for a month'), B('تمتلئ الذاكرة بالأسعار', 'The memory fills with rates'), B('تُحذف القيمة كل ساعة', 'The value is removed each hour'), B('لا تعمل مع الأعداد العشرية', 'It does not work with decimal numbers')], B('لا عمر للقيم في lru_cache. تحتاج إلى ذاكرة لها مدة، أو إلى cache_clear حين يتغير السعر.', 'Values in an lru_cache have no age. You need a cache with a time, or a cache_clear when the rate changes.')),
    Q(B('`@cached_property` على `total`، ثم أضفت صنفاً إلى السلة. ما الذي تعيده `cart.total`؟', '`total` is a `@cached_property`, and then you put another item into the cart. What does `cart.total` return?'), [B('المجموع القديم', 'The old sum'), B('المجموع الجديد', 'The new sum'), B('`None` حتى تحسبه', '`None`, until you work it out'), B('خطأ، فقد تغيرت السلة', 'An error: the cart has changed')], B('حُسب مرة وحُفظ. احذفه بـ `del cart.total` بعد التغيير، أو استعمل property عادية لما يتغير.', 'It was worked out once, and kept. Remove it with `del cart.total` after a change, or use an ordinary property for what changes.'), 'from functools import cached_property\nclass C:\n    def __init__(s): s.i = [1]\n    @cached_property\n    def total(s): return sum(s.i)\nc = C(); c.total; c.i.append(5)\nprint("The old sum" if c.total == 1 else "The new sum")'),
    Q(B('سجلت في `cell` الأنواع `int` و`date` فقط. ماذا يحدث لقيمة `datetime`؟', 'Only `int` and `date` are registered in `cell`. What happens to a `datetime`?'), [B('تعمل دالة `date`، فتضيع الساعة', 'The one for `date` runs, and the time is lost'), B('يرتفع `TypeError` من الدالة العامة', 'The general one runs, and raises a `TypeError`'), B('تعمل دالة `int` بعدد الثواني', 'The one for `int` runs, with the seconds'), B('تعمل الدالتان واحدة بعد أخرى', 'Both of them run, one after the other')], B('النوع datetime نوع من date. لذلك سُجل كل منهما في المشروع.', 'A datetime is a kind of date. That is why both are registered in the project.'), 'from datetime import date, datetime\nprint("The one for date runs, and the time is lost" if issubclass(datetime, date) else "no")'),
    Q(B('الدالة العامة في `cell` ترفع `TypeError` بدلاً من `str(value)`. لماذا؟', 'The general function of `cell` raises a `TypeError`, and does not return `str(value)`. Why?'), [B('كي لا يصل `{...}` إلى التقرير بصمت', 'So that no `{...}` gets into the report in silence'), B('لأن `str` لا تعمل على كل أنواع القيم', 'Because `str` does not work on all types'), B('لأن `singledispatch` تطلب ذلك', 'Because `singledispatch` asks for it'), B('كي يعمل التقرير أسرع قليلاً', 'So that the report runs a little faster')], B('نوع لم تفكر فيه يجب أن يظهر في الاختبار، لا عند صاحب المتجر.', 'A type that you did not think of should show in a test, and not at the owner of the shop.')),
    Q(B('تريد الأكثر أخطاء أولاً، ثم الرقم تصاعدياً. أي مفتاح؟', 'You want the most errors first, and then the number, going up. Which key?'), ['`lambda p: (-p[1], p[0])`', '`lambda p: (p[1], -p[0])`', '`lambda p: (p[0], -p[1])`', '`lambda p: -p[1] + p[0]`'], B('السالب يقلب العدد وحده، والنص يبقى تصاعدياً. ولا يقبل بايثون سالب نص.', 'The minus turns only the number round, and the text still goes up. Python takes no minus in front of a text.'), 'r = sorted([("b", 2), ("a", 2), ("c", 5)], key=lambda p: (-p[1], p[0]))\nprint("lambda p: (-p[1], p[0])" if [x[0] for x in r] == ["c", "a", "b"] else "no")'),
    Q(B('اختبار `merged` يسجل ما قُرئ: `["a1", "b2"]` بعد أول `next`. ماذا يثبت؟', 'The test of `merged` keeps what was read: `["a1", "b2"]` after the first `next`. What does it prove?'), [B('لم يُقرأ إلا صف من كل سجل', 'Only one row of each log was read'), B('قُرئ السجل الأول كاملاً', 'The first log was read to its end'), B('السجلان لهما الطول نفسه', 'Both logs have the same length'), B('الترتيب صحيح إلى نهاية السجلين', 'The order is right, up to the end')], B('لو استعمل أحد sorted على الكل لبقي الناتج صحيحاً، ولفشل هذا الاختبار وحده.', 'If somebody used sorted on everything, the result would still be right, and only this test would fail.')),
    Q(B('عطلت سطراً عمداً ونجحت كل الاختبارات. ماذا يعني ذلك؟ (الأسبوع 22)', 'You broke a line on purpose, and all of the tests passed. What does that mean? (week 22)'), [B('لا اختبار يحرس هذا السطر', 'No test guards this line'), B('السطر لا يحتاج إلى اختبار', 'The line needs no test'), B('الاختبارات سريعة جداً', 'The tests are too fast'), B('بايثون أصلح السطر وحده', 'Python repaired the line itself')], B('هذا ما حدث لنا في فرع async: أربعة تغييرات مرّت، فأضفنا لها اختبارات.', 'This happened to us in the async branch: four changes passed, and so we added tests for them.')),
    T(B('أي كلمة تجعل الدالة الداخلية تغيّر متغير الدالة التي حولها؟', 'Which word lets an inner function change a variable of the function around it?'), ['nonlocal'], B('وglobal للمتغير في أعلى الملف. وتغيير ما بداخل قائمة لا يحتاج إلى أي منهما.', 'And global is for a variable at the top of the file. Changing what is inside a list needs neither.')),
    T(B('أكمل السطر الناقص:\n\n```\ndef logged(function):\n    @____(function)\n    def wrapper(*args, **kwargs):\n        print(function.__name__)\n        return function(*args, **kwargs)\n    return wrapper\n```', 'Complete the missing line:\n\n```\ndef logged(function):\n    @____(function)\n    def wrapper(*args, **kwargs):\n        print(function.__name__)\n        return function(*args, **kwargs)\n    return wrapper\n```'), ['wraps', 'functools.wraps'], B('تنقل الاسم والشرح والتوقيع إلى الغلاف، وتضع الأصلية في `__wrapped__`.', 'It passes the name, the text and the signature on to the wrapper, and puts the original into `__wrapped__`.')),
    T(B('الانتظار يبدأ بنصف ثانية ويتضاعف، و`tries=4`. كم ثانية ننتظر في المجموع إن فشلت كلها؟', 'The wait begins with half a second and doubles, and `tries=4`. How many seconds do we wait in all, if every try fails?'), ['3.5', '3.5 seconds', '3.50'], B('نصف، ثم 1، ثم 2. ولا انتظار بعد المحاولة الرابعة: فلا شيء بعدها.', 'A half, then 1, then 2. There is no wait after the fourth try, because nothing comes after it.'), null, 'print(sum(0.5 * 2 ** n for n in range(3)))'),
    T(B('ما الرقم المطبوع؟\n\n```\ndef numbers():\n    yield 1\n    yield from [2, 3]\n    return\n    yield 4\n\nprint(sum(numbers()))\n```', 'Which number is printed?\n\n```\ndef numbers():\n    yield 1\n    yield from [2, 3]\n    return\n    yield 4\n\nprint(sum(numbers()))\n```'), ['6'], B('الكلمة return تنهي المولد، فلا يصل إلى yield 4، والمجموع 1 + 2 + 3.', 'The return ends the generator, and so it never gets to the yield 4. The sum is 1 + 2 + 3.'), null, 'def numbers():\n    yield 1\n    yield from [2, 3]\n    return\n    yield 4\nprint(sum(numbers()))'),
    T(B('ما المطبوع؟ اكتب الرقمين وبينهما مسافة.\n\n```\nrows = (n for n in range(5))\nfirst = next(rows)\nprint(first, sum(rows))\n```', 'What is printed? Type both numbers, with a space between them.\n\n```\nrows = (n for n in range(5))\nfirst = next(rows)\nprint(first, sum(rows))\n```'), ['0 10', '0, 10'], B('أخذت next الصفر، ولا يعود. وبقي للجمع 1 و2 و3 و4، أي 10.', 'The next took the zero, and it does not come back. So 1, 2, 3 and 4 were left, and that is 10.'), null, 'rows = (n for n in range(5))\nfirst = next(rows)\nprint(first, sum(rows))'),
    T(B('أي دالة من `itertools` تأخذ أول خمسة صفوف من مولد دون أن تقرأ الباقي؟', 'Which function of `itertools` takes the first five rows of a generator, and does not read the rest?'), ['islice', 'itertools.islice', 'islice(rows, 5)'], B('تكتبها `list(islice(rows, 5))`. والخمسة تُقرأ فعلاً: لن تراها الحلقة التالية.', 'You write `list(islice(rows, 5))`. The five have really been read: the next loop does not see them.')),
    T(B('أي دالة خاصة تكتبها في الصنف كي تعمل عليه `for`؟', 'Which special method do you write in a class, so that `for` works on it?'), ['__iter__', '__iter__()', '__iter__(self)', 'iter'], B('واجعلها مولداً فيه yield، فتبدأ كل حلقة من البداية.', 'Make it a generator with a yield, and each loop starts at the beginning.')),
    T(B('ما الرقم المطبوع؟\n\n```\nfrom functools import lru_cache\n\ncalls = []\n\n@lru_cache\ndef price(name):\n    calls.append(name)\n    return 5\n\nfor name in ["tea", "rice", "tea", "tea"]:\n    price(name)\nprint(len(calls))\n```', 'Which number is printed?\n\n```\nfrom functools import lru_cache\n\ncalls = []\n\n@lru_cache\ndef price(name):\n    calls.append(name)\n    return 5\n\nfor name in ["tea", "rice", "tea", "tea"]:\n    price(name)\nprint(len(calls))\n```'), ['2'], B('الدالة عملت لكل اسم مرة. والنداءان الثالث والرابع جاءا من الذاكرة.', 'The function ran once for each name. The third and the fourth call came from the cache.'), null, 'from functools import lru_cache\ncalls = []\n@lru_cache\ndef price(name):\n    calls.append(name)\n    return 5\nfor name in ["tea", "rice", "tea", "tea"]:\n    price(name)\nprint(len(calls))'),
    T(B('الواجهة تعطي 10 طلبات في الصفحة، وفيها 180 طلباً، والرقم الذي تبحث عنه غير موجود. كم صفحة تُطلب؟', 'The API gives 10 orders a page and has 180 of them, and the number that you look for does not exist. How many pages are asked for?'), ['18', '18 pages'], B('لا يعرف البحث أنه غير موجود إلا بعد آخر صفحة. لهذا طلب المشروع 18.', 'The search knows that it is missing only after the last page. This is why the project asked for 18.'), null, 'print(180 // 10)'),
    O(B('رتّب ما يحدث حين يُنادى `fetch` وفوقه `@retry(tries=3)`، ويفشل مرة ثم ينجح.', 'Put in order what happens at a call of `fetch` under `@retry(tries=3)` that fails once and then works.'), [B('الغلاف ينادي `fetch`', 'The wrapper calls `fetch`'), B('يمسك `ConnectionError`', 'It catches the `ConnectionError`'), B('ينتظر', 'It waits'), B('ينادي `fetch` ثانية', 'It calls `fetch` again'), B('يعيد الناتج', 'It returns the result')], B('ومن نادى لا يعلم أن محاولة فشلت، إلا إن كتبتها في السجل.', 'The caller does not know that a try failed, unless you write it to the log.')),
    O(B('رتّب طريق سطر واحد في المشروع، من الملف إلى التقرير.', 'Put the way of one line in the project in order, from the file to the report.'), ['`read_lines`', '`parse`', '`merged`', '`summarize`', '`report`'], B('كل مرحلة تعرف ما قبلها فقط، ولذلك تستطيع أن تختبرها وحدها بقائمة صغيرة.', 'Each stage knows only the one before it, and so you can test it by itself with a small list.')),
    O(B('رتّب ما تفعله حين يستهلك تقرير ذاكرة أكثر مما تتوقع.', 'A report takes more memory than you expect. Put what you do in order.'), [B('قس الذاكرة بـ `tracemalloc`', 'Measure the memory with `tracemalloc`'), B('ابحث عن `list(` و`sorted(` على المجرى', 'Look for a `list(` or a `sorted(` on the stream'), B('حوّل المرحلة إلى مولد', 'Turn that stage into a generator'), B('قس مرة أخرى', 'Measure again'), B('أضف اختباراً يحرس الحد', 'Add a test that guards the limit')], B('قس أولاً: قد يكون السبب في مكان لا تتوقعه. والقياس الثاني يثبت أن التغيير نفع.', 'Measure first: the cause may be where you do not expect it. The second measurement proves that the change helped.'))
  ]
};
