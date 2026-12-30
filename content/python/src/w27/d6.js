// Python week 27, day 6 — review, the project (the morning check: a supplier with 240 prices, a queue with workers, retries, a stop and a restart, and names compared in processes), test bank.
// Checked 2026-12-30 with Python 3.14.10, pytest 9.1 and pyright 1.1.414 (strict, no errors): 24 tests, and thirty-two changes on purpose, each caught by a test.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع: فحص الصباح', 'Project: the morning check'),
  goal: B('تبني برنامجاً يسأل مورّداً بطيئاً عن مئات الأسعار في وقت قصير، ويحترم حدوده، ويكمل من حيث توقف. ثم تختبر نفسك.', 'You build a program that asks a slow supplier for hundreds of prices in a short time, respects its limits, and goes on from where it stopped. Then test yourself.'),
  review: [
    B('قِس أولاً: ينتظر أم يحسب؟ الأول خيوط أو asyncio، والثاني خوارزمية أفضل ثم عمليات.', 'Measure first: does it wait, or compute? The first needs threads or asyncio, the second a better algorithm and then processes.'),
    B('العمل لا ينتهي قبل أطول مهمة فيه، ولا أسرع من حد الخدمة.', 'The work does not end before its longest job, and is never faster than the limit of the service.'),
    B('ادخل بالمتغيرات واخرج بـ `return`. وما يُشترك فيه يُقرأ ويُكتب داخل قفل واحد.', 'Go in with parameters, and come out with `return`. What is shared is read and written inside of one lock.'),
    B('العمليات تقرأ ملفك من أوله، وتنقل البيانات بـ pickle: أرسل قليلاً، وأعد ملخصاً.', 'Processes read your file from the top, and carry data with pickle: send little, and return a summary.'),
    B('في asyncio ينتقل الدور عند `await` فقط. سطر واحد بلا `await` يوقف الجميع.', 'In asyncio the turn changes only at an `await`. A single line that waits without one stops everybody.'),
    B('البطاقة، ثم المهلة، ثم الطلب. والنوم بعد إعادة البطاقة. والحفظ بعد كل نجاح.', 'The card, then the timeout, then the request. The sleep comes after giving the card back. And save after each success.')
  ],
  project: B(`**المشروع: \`morning/\`**. متجر يبيع 240 منتجاً من مورّد واحد. كل صباح يسأل صاحبه: ما الذي تغير سعره؟ واجهة المورّد تعطي سعراً واحداً في كل طلب، وتسمح بثمانية طلبات معاً، وتتعثر، وتعلّق أحياناً. وأسماؤهم ليست أسماءنا: \`Drill Small 10 cm\` عندنا، و\`DRILL SMALL 10CM\` عندهم، وفي بعضها خطأ إملائي.

**تكتب ثلاثة أجزاء:**

1. **المكتبة \`crew/\`**: لا تعرف شيئاً عن الأسعار.
   - \`with_retry(work, limit, ...)\`: محاولات، ولكل منها مهلة، والبطاقة تُعاد قبل النوم.
   - \`work_line(items, work, ...)\`: منتج وطابور له حد وعمّال. الخطأ المتوقع يُكتب في \`failed\`، وغيره يوقف الجميع. و\`stop\` علم يوقفها بأدب.
   - \`Progress(path)\`: سطر لكل ما انتهى. ويتحمل سطراً انقطع في منتصفه.
2. **\`match.py\`**: أي اسم عندهم هو هذا الاسم عندنا؟ هذا **حساب**، فاكتبه بحيث يعمل بـ \`map\` وبـ \`pool.map\` معاً.
3. **\`morning.py\`**: \`check(ours, supplier, progress, ...)\` تجمع الاثنين وتعيد تقريراً.

**الشروط:**

- لا أكثر من ثمانية طلبات مفتوحة، ولا رد 429 واحد.
- منتج معلّق أو متعثر يُعاد. ومنتج قال المورّد إنه غير موجود **لا يُعاد**.
- أوقفه في منتصفه ثم شغّله: لا يُسأل عن سعر محفوظ مرة ثانية.
- مطابقة الأسماء لا توقف الحلقة وهي تحسب.
- منشار 80 سم ليس منشار 40 سم، مهما تشابه الاسمان.
- أربع مرات أسرع من السؤال واحداً واحداً، على الأقل.

**اعمل بهذا الترتيب:**

1. انسخ \`practice.py\` و\`demo.py\`. اقرأ المورّد: متى يرفض، ومتى يعلّق؟
2. \`match.py\` بلا async ولا عمليات. ابدأ بالمتساوي، ثم المتشابه.
3. \`with_retry\`، ثم \`work_line\`، ولكل منهما اختبار قبل أن تنتقل. للاختبار يكفي \`asyncio.run(...)\` داخل دالة عادية.
4. \`Progress\`، ثم \`check\`.
5. \`python demo.py\`. ثم افتح جدول اليوم الأول، وقارن الوقت الذي توقعته.

**وإن أردت أكثر:** اكتب صنفاً ثانياً فيه \`names\` و\`price\` يسأل واجهة حقيقية بـ httpx. لن تغير سطراً في الأجزاء الثلاثة.`,
`**The project: \`morning/\`**. A shop sells 240 products from one supplier. Each morning the owner asks: which prices have changed? The supplier’s API gives one price for each request, allows eight requests at once, stumbles, and sometimes hangs. And their names are not our names: we say \`Drill Small 10 cm\`, they say \`DRILL SMALL 10CM\`, and some have a spelling mistake.

**You write three parts:**

1. **The library \`crew/\`**: it knows nothing about prices.
   - \`with_retry(work, limit, ...)\`: several tries, each with a timeout, and the card is given back before the sleep.
   - \`work_line(items, work, ...)\`: a producer, a queue with a limit, and workers. An expected error is written into \`failed\`, any other one stops everybody. And \`stop\` is a flag that ends it politely.
   - \`Progress(path)\`: a line for each thing that is done. It bears a line that was cut off in the middle.
2. **\`match.py\`**: which of their names is this name of ours? This is **computing**, so write it to work with \`map\` and with \`pool.map\` alike.
3. **\`morning.py\`**: \`check(ours, supplier, progress, ...)\` puts the two together, and returns a report.

**The conditions:**

- Never more than eight open requests, and not a single 429.
- A product that hangs or stumbles is asked for again. One that the supplier says does not exist is **not**.
- Stop it in the middle and run it again: no saved price is asked for a second time.
- Comparing the names does not stop the loop while it computes.
- A saw of 80 cm is not a saw of 40 cm, however alike the names are.
- At least four times as fast as asking one by one.

**Work in this order:**

1. Copy \`practice.py\` and \`demo.py\`. Read the supplier: when does it refuse, and when does it hang?
2. \`match.py\`, without async and without processes. Begin with the equal names, and then the similar ones.
3. \`with_retry\`, and then \`work_line\`, each with its test before you go on. For a test, an \`asyncio.run(...)\` inside of an ordinary function is enough.
4. \`Progress\`, and then \`check\`.
5. \`python demo.py\`. Then open your table of day one, and compare it with the time that you expected.

**If you want more:** write a second class with \`names\` and \`price\` that asks a real API with httpx. You will not change a line in the three parts.`),
  data: `# ----- practice.py -----
"""A supplier for practice: slow, strict, and not always well. It counts what you do to it."""
import asyncio
from collections import Counter
from collections.abc import AsyncIterator

from morning import NoSuchProduct


class PracticeSupplier:
    def __init__(self, products: dict[str, tuple[str, int]], delay: float = 0.02, at_once: int = 8) -> None:
        self.products, self.delay, self.at_once = products, delay, at_once
        self.asked: Counter[str] = Counter()
        self.open = self.most = self.refused = 0
        self.gone: set[str] = set()
        self.stumbles: set[str] = set()
        self.hangs: set[str] = set()

    async def names(self) -> AsyncIterator[tuple[str, str]]:
        for number, (id, (name, _)) in enumerate(self.products.items()):
            if number % 100 == 0:
                await asyncio.sleep(self.delay)
            yield id, name

    async def price(self, id: str) -> int:
        self.asked[id] += 1
        self.open += 1
        self.most = max(self.most, self.open)
        try:
            if self.open > self.at_once:
                self.refused += 1
                raise ConnectionError("429: too many at once")
            await asyncio.sleep(60 if id in self.hangs and self.asked[id] == 1 else self.delay)
            if id in self.stumbles and self.asked[id] < 3:
                raise ConnectionError("503: try again")
            if id in self.gone:
                raise NoSuchProduct(id)
            return self.products[id][1]
        finally:
            self.open -= 1

# ----- demo.py -----
"""One morning: the slow way, a stop in the middle, and the rest."""
import asyncio
import tempfile
import time
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from crew import Progress
from match import match_all
from morning import check
from practice import PracticeSupplier

THINGS = ("Drill", "Saw", "Lamp", "Glove", "Ladder", "Pump", "Valve", "Cable", "Helmet", "Tape")
KINDS = ("Small", "Large", "Heavy Duty", "Cordless", "Outdoor", "Silent")
OURS = {f"{thing} {kind} {size} cm": 1000 + 10 * size for thing in THINGS for kind in KINDS for size in (10, 20, 40, 80)}


def supplier() -> PracticeSupplier:
    products: dict[str, tuple[str, int]] = {}
    for number, (name, price) in enumerate(OURS.items()):
        if number % 40 == 39:
            continue                                                # they do not sell it
        theirs = name.upper().replace(" CM", "CM")                  # DRILL SMALL 10CM
        if number % 12 == 5:
            theirs = theirs.replace("L", "LL", 1)                   # and some with a mistake
        products[f"S{number}"] = (theirs, price + 150 if number % 25 == 0 else price)
    found = PracticeSupplier(products)
    found.stumbles, found.hangs, found.gone = {"S7", "S130"}, {"S50"}, {"S99"}
    return found


async def morning(folder: Path) -> None:
    slow = supplier()
    start = time.perf_counter()
    for id in list(slow.products)[-30:]:
        await slow.price(id)
    one_by_one = (time.perf_counter() - start) / 30

    path = folder / "today.jsonl"
    first, stop = supplier(), asyncio.Event()

    async def somebody_stops_it() -> None:
        while sum(first.asked.values()) < 100:
            await asyncio.sleep(0.005)
        stop.set()

    async with asyncio.TaskGroup() as group:
        group.create_task(somebody_stops_it())
        group.create_task(check(OURS, first, Progress(path), seconds=0.3, wait=0.01, stop=stop))
    saved = Progress(path).done
    print("stopped in the middle:", 60 < len(saved) < 140, "| every answer was saved:", len(saved) >= len(first.asked) - 3)

    second = supplier()
    start = time.perf_counter()
    report = await check(OURS, second, Progress(path), seconds=0.3, wait=0.01)
    each = (time.perf_counter() - start) / len(second.asked)
    again = {name for name in saved if second.asked[f"S{list(OURS).index(name)}"]}
    print("asked again for what was saved:", len(again))
    print("most at once:", second.most, "| refused:", second.refused)
    print("at least four times as fast as one by one:", one_by_one / each > 4)

    print(f"\\nchecked {report.checked} of {len(OURS)}")
    print("changed:")
    for name, (before, now) in list(report.changed.items())[:4]:
        print(f"   {name:26}{before / 100:7.2f} -> {now / 100:.2f}")
    print("   and", len(report.changed) - 4, "more")
    print("not at this supplier:", len(report.unknown), "| the first:", report.unknown[0])
    print("failed:", report.failed)


def main() -> None:
    theirs = [name for name, _ in supplier().products.values()]
    with ProcessPoolExecutor(2) as pool:
        print("two processes find what one loop finds:", match_all(list(OURS), theirs, pool.map) == match_all(list(OURS), theirs))
    with tempfile.TemporaryDirectory() as folder:
        asyncio.run(morning(Path(folder)))


if __name__ == "__main__":
    main()

# commands
python demo.py
# expected answers
two processes find what one loop finds: True
stopped in the middle: True | every answer was saved: True
asked again for what was saved: 0
most at once: 8 | refused: 0
at least four times as fast as one by one: True

checked 233 of 240
changed:
   Drill Small 10 cm           11.00 -> 12.50
   Saw Small 20 cm             12.00 -> 13.50
   Lamp Small 40 cm            14.00 -> 15.50
   Glove Small 80 cm           18.00 -> 19.50
   and 6 more
not at this supplier: 6 | the first: Saw Cordless 80 cm
failed: {'Ladder Small 80 cm': 'NoSuchProduct: S99'}`,
  doneIf: [
    B('ناتج `demo.py` يساوي المتوقع سطراً بسطر، ثلاث مرات متتالية.', 'The output of `demo.py` is the expected one, line by line, three times in a row.'),
    B('أكبر عدد من الطلبات المفتوحة ثمانية، ولم يُرفض طلب.', 'The largest number of open requests is eight, and none was refused.'),
    B('أوقفت البرنامج بـ `Ctrl+C` في منتصفه، وأكمل في المرة التالية من حيث توقف.', 'You stopped the program with `Ctrl+C` in the middle, and the next time it went on from there.'),
    B('اختبارات `with_retry` لا تنام حقاً: `sleep` تدخل من الخارج.', 'The tests of `with_retry` do not really sleep: `sleep` comes in from outside.'),
    B('جربت `match_all` بـ `map` وبـ `pool.map`، والناتج واحد، وقست أيهما أسرع على بياناتك.', 'You tried `match_all` with `map` and with `pool.map`, the result is the same, and you measured which one is faster for your data.'),
    B('كتبت رقمين جنباً إلى جنب: ما توقعته في اليوم الأول، وما حدث.', 'You wrote two numbers next to each other: what you expected on day one, and what happened.')
  ],
  solution: B(`الحل أدناه جُرّب كما هو: 24 اختباراً في أقل من ثانيتين، و32 تغييراً مقصوداً كشف كلاً منها اختبار، و\`pyright\` في الوضع الصارم بلا ملاحظات.

**اقرأ الحل بهذا الترتيب:** \`morning.py\` (القصة كلها في دالة واحدة)، ثم \`crew/line.py\`، ثم \`crew/retry.py\`، ثم \`match.py\`.

ولاحظ:

- **أول نسخة كتبتها أخطأت في ستة أسعار.** \`Saw Cordless 80 cm\` لا يبيعه المورّد، فوجد البرنامج أقرب اسم: \`SAW CORDLESS 40CM\`، وتشابههما 93٪. والتقرير قال إن السعر نزل من 18 إلى 14. لا خطأ ولا تحذير. **الأرقام في الاسم يجب أن تتساوى**، ولهذا \`numbers\`. والدرس أعم: كل مطابقة بالتشابه تُعرض على إنسان قبل أن تُدفع بها أموال.
- **العمليات هنا غير لازمة!** المتساوي يُحل بقاموس، والباقي يُقارن بمن يبدأ بالحرف نفسه فقط. فأخذت المطابقة كلها جزءاً من مئة من الثانية، وبدء عمليتين وحده قرابة نصف ثانية. المكان جاهز لهما يوم تصير القائمة أربعين ألفاً: \`run=pool.map\`.
- **عدد العمّال ضعف عدد البطاقات.** حين ينام عامل قبل إعادة المحاولة يعمل آخر ببطاقته. والخدمة لا ترى إلا البطاقات.
- **نوعان من الفشل.** \`ConnectionError\` مؤقت فيُعاد. و\`NoSuchProduct\` جواب نهائي، ليس في \`expected\` عند \`with_retry\`، لكنه متوقع عند \`work_line\`.
- **بعد \`stop\` يُترك ما في الطابور.** لم يبدأ أحد فيه، ولم يُحفظ، فتأخذه المرة التالية.
- **\`Progress\` يعيد كتابة الملف إن وجد سطراً مكسوراً**، وإلا التصق به السطر التالي وضاع الاثنان.

**ما ليس فيه:** ملف التقدم ليوم واحد، فاجعل اسمه تاريخ اليوم. وإلا قرأ برنامج الغد أسعار اليوم وقال: لا شيء تغير.`,
`The solution below was tried as it is: 24 tests in less than two seconds, 32 changes on purpose, each caught by a test, and no remark from \`pyright\` in strict mode.

**Read the solution in this order:** \`morning.py\` (the whole story is in one function), then \`crew/line.py\`, then \`crew/retry.py\`, and then \`match.py\`.

Notice:

- **The first version that I wrote had six wrong prices.** The supplier does not sell the \`Saw Cordless 80 cm\`, so the program found the nearest name: \`SAW CORDLESS 40CM\`, which is 93% alike. The report said that the price had gone down from 18 to 14. No error, no warning. **The numbers in a name have to be equal**, and that is what \`numbers\` is for. The lesson is wider: every match by likeness is shown to a person before money is paid on it.
- **The processes are not needed here!** What is equal is found with a dictionary, and the rest is compared only with those that begin with the same letter. So the whole matching took a hundredth of a second, and just to start two processes took almost half a second. The place is ready for them on the day when the list has forty thousand: \`run=pool.map\`.
- **There are twice as many workers as cards.** While one worker sleeps before its next try, another one works with the card. The service sees nothing but the cards.
- **Two kinds of failure.** A \`ConnectionError\` passes, so it is tried again. A \`NoSuchProduct\` is a final answer: it is not in the \`expected\` of \`with_retry\`, but it is expected by \`work_line\`.
- **After a \`stop\`, what is in the queue is left there.** Nobody has begun it and it was not saved, so the next run takes it.
- **\`Progress\` writes the file again if it finds a broken line.** If not, the next line would be glued to it, and both would be lost.

**What is not in it:** the progress file is for one day, so give it the date of the day as a name. If not, the program of tomorrow reads the prices of today, and says that nothing has changed.`),
  solutionCode: `# ----- crew/__init__.py -----
"""Tools for work that waits. Nothing in here knows about shops or prices."""
from .line import Result, work_line
from .progress import Progress
from .retry import with_retry

__all__ = ["Progress", "Result", "with_retry", "work_line"]

# ----- crew/retry.py -----
import asyncio
import random
from collections.abc import Awaitable, Callable


async def with_retry[T](
    work: Callable[[], Awaitable[T]],
    limit: asyncio.Semaphore,
    *,
    tries: int = 4,
    seconds: float = 20,
    wait: float = 1,
    expected: tuple[type[Exception], ...] = (OSError, TimeoutError),
    sleep: Callable[[float], Awaitable[None]] = asyncio.sleep,
) -> T:
    """Each try holds a card of \`limit\` and has \`seconds\`. The card is given back before the sleep."""
    for attempt in range(tries):
        try:
            async with limit, asyncio.timeout(seconds):
                return await work()
        except expected:
            if attempt == tries - 1:
                raise
        await sleep(wait * 2**attempt * random.uniform(0.5, 1.5))
    raise ValueError("tries must be at least 1")

# ----- crew/line.py -----
import asyncio
from collections.abc import Awaitable, Callable, Iterable
from dataclasses import dataclass, field


@dataclass
class Result[T]:
    done: int = 0
    failed: dict[T, str] = field(default_factory=dict[T, str])


async def work_line[T](
    items: Iterable[T],
    work: Callable[[T], Awaitable[None]],
    *,
    workers: int = 5,
    size: int = 50,
    expected: tuple[type[Exception], ...] = (OSError, TimeoutError),
    stop: asyncio.Event | None = None,
) -> Result[T]:
    """A producer, a queue of \`size\`, and a fixed number of workers.

    An expected error goes into \`failed\`. Any other one stops everything, and is raised in a group.
    After \`stop\`, nobody begins anything new, and what is in hand is finished.
    """
    queue: asyncio.Queue[T] = asyncio.Queue(maxsize=size)
    result = Result[T]()

    def stopped() -> bool:
        return stop is not None and stop.is_set()

    async def producer() -> None:
        for item in items:
            if stopped():
                break
            await queue.put(item)
        queue.shutdown()

    async def worker() -> None:
        while True:
            try:
                item = await queue.get()
            except asyncio.QueueShutDown:
                return
            if stopped():
                return                         # what is left in the queue was not begun: the next run does it
            try:
                await work(item)
                result.done += 1
            except expected as error:
                result.failed[item] = f"{type(error).__name__}: {error}"

    async with asyncio.TaskGroup() as group:
        group.create_task(producer())
        for _ in range(workers):
            group.create_task(worker())
    return result

# ----- crew/progress.py -----
import json
import os
from pathlib import Path


class Progress:
    """What is done, one line for each. A line that was cut off by a power failure is dropped."""

    def __init__(self, path: Path) -> None:
        self.path = path
        self.done: dict[str, int] = {}
        if path.exists():
            self._read()

    def _read(self) -> None:
        text = self.path.read_text(encoding="utf-8")
        good: list[str] = []
        for line in text.splitlines():
            try:
                key, value = json.loads(line)
            except ValueError:
                break                          # after a broken line nothing can be trusted
            self.done[key] = value
            good.append(line + "\\n")
        if "".join(good) != text:              # or the next line would be glued to the broken one
            new = self.path.with_suffix(".new")
            new.write_text("".join(good), encoding="utf-8")
            os.replace(new, self.path)

    def add(self, key: str, value: int) -> None:
        with open(self.path, "a", encoding="utf-8") as file:
            file.write(json.dumps([key, value], ensure_ascii=False) + "\\n")
        self.done[key] = value

# ----- match.py -----
"""Which of their names is ours? This part computes: it is made for processes, and works with the ordinary map."""
import re
from collections.abc import Callable, Iterable
from difflib import SequenceMatcher

type Job = tuple[str, list[str]]
type Run = Callable[[Callable[[list[Job]], list[str | None]], list[list[Job]]], Iterable[list[str | None]]]


def simple(name: str) -> str:
    """Cordless Drill 18 V  ->  cordlessdrill18v"""
    return "".join(letter for letter in name.casefold() if letter.isalnum())


def numbers(name: str) -> list[str]:
    """A saw of 80 cm looks 95% like one of 40 cm, and is another saw: the numbers have to be the same."""
    return re.findall(r"\\d+", name)


def best_matches(jobs: list[Job]) -> list[str | None]:
    """At the top level of the file, with nothing but texts in and out: ready to travel to a process."""
    found: list[str | None] = []
    for name, choices in jobs:
        scores = [(SequenceMatcher(None, simple(name), simple(choice)).ratio(), choice) for choice in choices if numbers(choice) == numbers(name)]
        score, choice = max(scores, default=(0.0, ""))
        found.append(choice if score >= 0.85 else None)
    return found


def match_all(ours: list[str], theirs: list[str], run: Run = map, batch: int = 25) -> dict[str, str | None]:
    exact = {simple(name): name for name in theirs}
    by_letter: dict[str, list[str]] = {}
    for name in theirs:
        by_letter.setdefault(simple(name)[:1], []).append(name)

    found: dict[str, str | None] = {name: exact.get(simple(name)) for name in ours}
    jobs = [(name, by_letter.get(simple(name)[:1], [])) for name in ours if found[name] is None]
    batches = [jobs[start:start + batch] for start in range(0, len(jobs), batch)]
    answers = [answer for part in run(best_matches, batches) for answer in part]
    for (name, _), answer in zip(jobs, answers, strict=True):
        found[name] = answer
    return found

# ----- morning.py -----
"""The morning check: what does the supplier ask today for the things that we sell?"""
import asyncio
from collections.abc import AsyncIterator
from dataclasses import dataclass, field
from typing import Protocol

from crew import Progress, with_retry, work_line
from match import Run, match_all


class NoSuchProduct(Exception):
    """The supplier answered, and does not have it. To ask again is of no use."""


class Supplier(Protocol):
    def names(self) -> AsyncIterator[tuple[str, str]]:
        """(id, name) of all products, page after page"""
        ...

    async def price(self, id: str) -> int:
        """Halalas. ConnectionError when it is busy or away, NoSuchProduct when there is none."""
        ...


@dataclass
class Report:
    changed: dict[str, tuple[int, int]] = field(default_factory=dict[str, tuple[int, int]])
    unknown: list[str] = field(default_factory=list[str])
    failed: dict[str, str] = field(default_factory=dict[str, str])
    checked: int = 0


async def check(
    ours: dict[str, int],
    supplier: Supplier,
    progress: Progress,
    *,
    run: Run = map,
    at_once: int = 8,
    seconds: float = 20,
    wait: float = 1,
    stop: asyncio.Event | None = None,
) -> Report:
    """ours: name -> what we paid last time, in halalas"""
    ids = {name: id async for id, name in supplier.names()}
    matches = await asyncio.to_thread(match_all, list(ours), list(ids), run)    # it computes, so not in the loop

    limit = asyncio.Semaphore(at_once)

    async def ask(name: str) -> None:
        their_name = matches[name]
        assert their_name is not None
        progress.add(name, await with_retry(lambda: supplier.price(ids[their_name]), limit, seconds=seconds, wait=wait))

    todo = [name for name, match in matches.items() if match and name not in progress.done]
    # More workers than cards: while one sleeps before its next try, another one uses the card.
    result = await work_line(todo, ask, workers=at_once * 2, expected=(OSError, TimeoutError, NoSuchProduct), stop=stop)

    prices = {name: progress.done[name] for name in ours if name in progress.done}
    return Report(
        changed={name: (ours[name], price) for name, price in prices.items() if price != ours[name]},
        unknown=[name for name, match in matches.items() if match is None],
        failed=result.failed,
        checked=len(prices),
    )

# ----- conftest.py -----


# ----- tests/test_crew.py -----
import asyncio

import pytest

from crew import Progress, with_retry, work_line


def test_the_line_does_all_of_it_with_no_more_than_the_workers():
    state = {"open": 0, "most": 0}
    done = []

    async def work(n):
        state["open"] += 1
        state["most"] = max(state["most"], state["open"])
        await asyncio.sleep(0.001)
        state["open"] -= 1
        done.append(n)

    result = asyncio.run(work_line(range(30), work, workers=4))
    assert sorted(done) == list(range(30))
    assert (result.done, result.failed, state["most"]) == (30, {}, 4)


def test_an_expected_error_is_written_down_and_the_others_go_on():
    async def work(n):
        if n % 5 == 0:
            raise ConnectionError(f"no {n}")

    result = asyncio.run(work_line(range(11), work, workers=2))
    assert result.done == 8
    assert result.failed == {n: f"ConnectionError: no {n}" for n in (0, 5, 10)}


def test_a_mistake_in_the_code_stops_everything():
    async def work(n):
        await asyncio.sleep(0)
        raise KeyError(n)

    def endless():
        while True:
            yield 1

    async def main():
        async with asyncio.timeout(2):
            await work_line(endless(), work, workers=3, size=2)

    with pytest.raises(ExceptionGroup) as error:
        asyncio.run(main())
    assert error.group_contains(KeyError)


def test_the_producer_waits_for_the_workers():
    read, done, ahead = [], [], []

    def items():
        for n in range(40):
            read.append(n)
            ahead.append(len(read) - len(done))
            yield n

    async def work(n):
        await asyncio.sleep(0.0005)
        done.append(n)

    asyncio.run(work_line(items(), work, workers=2, size=3))
    assert max(ahead) <= 6                     # the queue, one in each hand, one that waits to go in


def test_after_a_stop_what_is_in_hand_is_finished_and_nothing_new_begins():
    begun, done = [], []

    async def main():
        stop = asyncio.Event()

        async def work(n):
            begun.append(n)
            await asyncio.sleep(0.002)
            done.append(n)
            if n == 4:
                stop.set()

        async with asyncio.timeout(2):
            return await work_line(iter(range(10_000)), work, workers=2, size=3, stop=stop)

    result = asyncio.run(main())
    assert begun == done
    assert 5 <= result.done <= 6


def retry(answers, **options):
    """Runs with_retry on a list of answers; returns what came, the sleeps, and how many cards were free during them."""
    left, sleeps, free = list(answers), [], []

    async def main():
        limit = asyncio.Semaphore(1)

        async def work():
            answer = left.pop(0)
            if answer == "hang":
                await asyncio.sleep(5)
            if isinstance(answer, Exception):
                raise answer
            return answer

        async def sleep(seconds):
            sleeps.append(seconds)
            free.append(not limit.locked())

        return await with_retry(work, limit, sleep=sleep, **options)

    try:
        got = asyncio.run(main())
    except Exception as error:
        got = error
    return got, sleeps, all(free), left


def test_it_tries_again_and_gives_the_card_back_while_it_sleeps():
    got, sleeps, free, _ = retry([ConnectionError("a"), "hang", "good"], seconds=0.02, wait=10)
    assert got == "good" and free
    assert 5 <= sleeps[0] <= 15 and 10 <= sleeps[1] <= 30


def test_the_last_error_is_raised_without_a_sleep():
    got, sleeps, _, _ = retry([ConnectionError("a"), ConnectionError("b")], tries=2)
    assert repr(got) == "ConnectionError('b')" and len(sleeps) == 1


def test_an_error_that_is_not_expected_is_not_tried_again():
    got, sleeps, _, left = retry([ValueError("bad"), "good"])
    assert isinstance(got, ValueError) and sleeps == [] and left == ["good"]


def test_the_wait_at_the_door_is_not_taken_from_the_time_of_the_request():
    async def main():
        limit = asyncio.Semaphore(1)

        async def slow():
            await asyncio.sleep(0.03)
            return "good"

        return await asyncio.gather(*(with_retry(slow, limit, tries=1, seconds=0.06) for _ in range(4)))

    assert asyncio.run(main()) == ["good"] * 4


def test_progress_is_there_after_a_restart(tmp_path):
    path = tmp_path / "done.jsonl"
    Progress(path).add("مثقاب", 1250)
    Progress(path).add("saw", 900)
    assert Progress(path).done == {"مثقاب": 1250, "saw": 900}
    assert "مثقاب" in path.read_text(encoding="utf-8")


def test_a_line_that_was_cut_off_is_dropped_and_the_next_one_is_whole(tmp_path):
    path = tmp_path / "done.jsonl"
    path.write_text('["a", 1]\\n["b", 2', encoding="utf-8")
    progress = Progress(path)
    assert progress.done == {"a": 1}
    progress.add("c", 3)
    assert Progress(path).done == {"a": 1, "c": 3}

# ----- tests/test_match.py -----
from match import best_matches, match_all, simple


def test_capitals_spaces_and_signs_do_not_matter():
    assert simple("Cordless Drill, 18 V") == simple("CORDLESS-DRILL 18V") == "cordlessdrill18v"


def test_a_small_mistake_is_forgiven_and_another_product_is_not():
    theirs = ["CORDLESS DRILLL 18V", "CORDED DRILL"]
    assert best_matches([("Cordless Drill 18 V", theirs), ("Cordless Saw", theirs), ("Nothing", [])]) == [theirs[0], None, None]


def test_another_size_is_another_product():
    assert match_all(["Saw 80 cm"], ["SAW 40CM", "SAW 800CM"]) == {"Saw 80 cm": None}


def test_the_nearest_one_wins():
    assert match_all(["Garden hose green"], ["GARDEN HOSE GREY", "GARDEN HOSE GREEEN"]) == {"Garden hose green": "GARDEN HOSE GREEEN"}


def test_what_is_equal_is_not_computed_and_only_the_same_letter_is_compared():
    seen = []

    def run(work, batches):
        seen.extend(batches)
        return map(work, batches)

    assert match_all(["Saw 10", "Lamp x", "Pump"], ["SAW 10", "LAMPP X", "TAPE"], run) == {"Saw 10": "SAW 10", "Lamp x": "LAMPP X", "Pump": None}
    assert seen == [[("Lamp x", ["LAMPP X"]), ("Pump", [])]]


def test_the_work_is_cut_into_batches():
    sizes = []

    def run(work, batches):
        sizes.extend(len(batch) for batch in batches)
        return map(work, batches)

    names = [f"a{n}" for n in range(60)]
    assert list(match_all(names, [], run)) == names
    assert sizes == [25, 25, 10]

# ----- tests/test_morning.py -----
import asyncio

import pytest

from crew import Progress
from morning import check
from practice import PracticeSupplier

OURS = {"Drill 10": 1000, "Saw 20": 2000, "Lamp 5": 500, "Tape": 100}


def supplier(**changes):
    products = {"S1": ("DRILL 10", 1000), "S2": ("SAWW 20", 2150), "S3": ("LAMP 5", 500), "S9": ("PUMP", 9)}
    return PracticeSupplier(products | changes, delay=0.002, at_once=3)


def run(their, path, **options):
    return asyncio.run(check(OURS, their, Progress(path), at_once=3, seconds=0.1, wait=0.001, **options))


@pytest.fixture
def path(tmp_path):
    return tmp_path / "today.jsonl"


def test_the_report(path):
    report = run(supplier(), path)
    assert report.changed == {"Saw 20": (2000, 2150)}
    assert report.unknown == ["Tape"]
    assert report.checked == 3 and report.failed == {}


def test_only_our_products_are_asked_for(path):
    their = supplier()
    run(their, path)
    assert their.asked == {"S1": 1, "S2": 1, "S3": 1}


def test_what_stumbles_or_hangs_is_asked_again_and_what_is_gone_is_not(path):
    their = supplier()
    their.stumbles, their.hangs, their.gone = {"S1"}, {"S2"}, {"S3"}
    report = run(their, path)
    assert their.asked == {"S1": 3, "S2": 2, "S3": 1}
    assert report.failed == {"Lamp 5": "NoSuchProduct: S3"}
    assert report.checked == 2


def test_the_limit_of_the_supplier_is_respected(tmp_path):
    ours = {f"Thing {n}": n for n in range(40)}
    their = PracticeSupplier({f"S{n}": (f"THING {n}", n) for n in range(40)}, delay=0.002, at_once=3)
    report = asyncio.run(check(ours, their, Progress(tmp_path / "p"), at_once=3))
    assert (report.checked, their.most, their.refused) == (40, 3, 0)


def test_a_second_run_asks_only_for_the_rest_and_reports_all(path):
    Progress(path).add("Drill 10", 1111)
    their = supplier()
    report = run(their, path)
    assert "S1" not in their.asked
    assert report.changed == {"Drill 10": (1000, 1111), "Saw 20": (2000, 2150)}


def test_a_stop_before_the_start_asks_for_nothing(path):
    async def main():
        stop, their = asyncio.Event(), supplier()
        stop.set()
        report = await check(OURS, their, Progress(path), stop=stop)
        return report.checked, their.asked.total()

    assert asyncio.run(main()) == (0, 0)


def test_the_computing_does_not_stop_the_loop(path):
    import time

    ticks = []

    def slow_run(work, batches):
        time.sleep(0.1)
        return map(work, batches)

    async def main():
        async def tick():
            while True:
                await asyncio.sleep(0.005)
                ticks.append(1)

        task = asyncio.create_task(tick())
        await check(OURS, supplier(), Progress(path), run=slow_run)
        task.cancel()

    asyncio.run(main())
    assert len(ticks) >= 4`,
  pitfalls: [
    B('أضفت `await asyncio.sleep(0.1)` بين الطلبات «كي لا أزعج المورّد»، ثم `gather` على الكل. نام الجميع عُشر ثانية معاً، ثم وصلوا معاً. الحد باب أو إيقاع، لا نوم.', 'You added an `await asyncio.sleep(0.1)` before each request, “so as not to disturb the supplier”, and then a `gather` over all. They all slept for a tenth of a second together, and arrived together. A limit is a door or a pace, and not a sleep.'),
    B('شغّلت مطابقة الأسماء مباشرة داخل دالة `async`. أربع ثوان لا يتحرك فيها شيء، فانتهت مهلة كل طلب مفتوح. والسجل يقول إن الشبكة سيئة.', 'You ran the comparing of the names directly inside of an `async` function. For four seconds nothing moved, and the timeout of each open request ran out. And the log said that the network was bad.'),
    B('وضعت `NoSuchProduct` مع أخطاء الشبكة. مئة منتج محذوف، وأربع محاولات لكل منها، ونوم 1 ثم 2 ثم 4 ثوان: سبعمئة ثانية من النوم من أجل أشياء لا وجود لها.', 'You put `NoSuchProduct` together with the errors of the network. A hundred deleted products with four tries each, and sleeps of 1, 2 and 4 seconds: seven hundred seconds of sleep for things that do not exist.'),
    B('ملف التقدم اسمه `done.jsonl` كل يوم. في اليوم الثاني انتهى البرنامج في ثانية، وقال: لا تغيير. وفي اليوم العاشر كذلك.', 'The progress file is called `done.jsonl` every day. On the second day the program was done in a second, and said: no change. On the tenth day as well.')
  ],
  test: [
    Q(B('برنامج وقته على الحائط 90 ثانية ووقت المعالج 88. أي أداة تنفع؟', 'A program has a wall time of 90 seconds and a processor time of 88. Which tool helps?'), [B('عمليات', 'Processes'), B('خيوط', 'Threads'), B('asyncio', 'asyncio'), B('`Session` واحدة', 'A single `Session`')], B('يحسب ولا ينتظر. الخيوط وasyncio لا تفيد من يحسب بكود بايثون. وابحث أولاً عن خوارزمية أفضل.', 'It computes, and does not wait. Threads and asyncio do nothing for computing in Python code. And look for a better algorithm first.')),
    Q(B('مئة طلب، كل منها 0.4 ثانية، بعشرين عاملاً. كم الوقت تقريباً؟', 'A hundred requests of 0.4 seconds each, with twenty workers. About how long does it take?'), [B('ثانيتان', '2 seconds'), B('40 ثانية', '40 seconds'), B('0.4 ثانية', '0.4 seconds'), B('8 ثوان', '8 seconds')], B('خمس دورات من 0.4. والخدمة يجب أن تسمح بعشرين معاً.', 'Five rounds of 0.4. And the service has to allow twenty at once.'), 'print(int(100 / 20 * 0.4), "seconds")'),
    Q(B('التقرير 50 ثانية، منها 10 لا تُقسم. ما أسرع ما يمكن أن يصير إليه؟', 'A report takes 50 seconds, of which 10 cannot be divided. What is the fastest that it can get?'), [B('10 ثوان', '10 seconds'), B('5 ثوان', '5 seconds'), B('25 ثانية', '25 seconds'), B('صفر تقريباً', 'close to zero')], B('الأربعون تقترب من الصفر مع عمّال كثيرين، والعشر تبقى.', 'The forty come close to zero with many workers, and the ten stay.'), 'print(round(10 + 40 / 10**9), "seconds")'),
    Q(B('ما الذي **لا** يحميه الـ GIL؟', 'What does the GIL **not** protect?'), [B('خطوات عملك: اقرأ ثم اكتب', 'The steps of your work: read, then write'), B('ذاكرة بايثون الداخلية من التلف', 'The inner memory of Python'), B('عدّ من يشير إلى كل كائن', 'Counting who points to each object'), B('إضافة عنصر واحد بـ `append`', 'Adding one item with `append`')], B('بين القراءة والكتابة قد يعمل خيط آخر. ولهذا تحتاج إلى Lock حول الاثنتين.', 'Between the reading and the writing another thread may run. That is why you need a Lock around both.')),
    Q(B('`results = pool.map(send, rows)`، ولم تقرأ `results`. ثلاث رسائل فشلت. ماذا يحدث؟', '`results = pool.map(send, rows)`, and you never read `results`. Three messages failed. What happens?'), [B('ينتهي البرنامج بلا أي خطأ', 'The program ends without any error'), B('يُرفع الخطأ عند السطر نفسه', 'The error is raised at that line'), B('تُعاد الرسائل الثلاث وحدها', 'The three are sent once more'), B('تُطبع الأخطاء عند نهاية `with`', 'The errors are printed at the end')], B('الخطأ ينتظر من يقرأ نتيجته. اكتب list(...) على الأقل.', 'The error waits for someone to read its result. Write at least a list(...).'), 'from concurrent.futures import ThreadPoolExecutor\ndef send(x): raise OSError(x)\nwith ThreadPoolExecutor(2) as p: r = p.map(send, [1, 2, 3])\nprint("The program ends without any error")'),
    Q(B('خمسمئة تحميل، وتريد كل ما نجح وقائمة بما فشل. ماذا تستعمل مع الخيوط؟', 'Five hundred downloads, and you want all that worked and a list of what failed. What do you use with threads?'), [B('`submit` و`as_completed`', '`submit` with `as_completed`'), B('`map` داخل `try` واحدة', '`map` inside of one `try`'), B('خيطاً لكل ملف بلا حد', 'A thread for each file, without a limit'), B('`map` مع `timeout`', '`map` with a `timeout`')], B('كل عمل له وعده، فتمسك خطأه وحده. أما map فتتوقف قراءتها عند أول خطأ.', 'Each job has a promise of its own, so you catch its error alone. With map the reading stops at the first error.')),
    Q(B('خيط علّق في طلب بلا مهلة. كيف توقفه من الخارج؟', 'A thread hangs in a request without a timeout. How do you stop it from outside?'), [B('لا تستطيع', 'You cannot'), B('`job.cancel()`', '`job.cancel()`'), B('`job.result(timeout=1)`', '`job.result(timeout=1)`'), B('`pool.shutdown(wait=False)`', '`pool.shutdown(wait=False)`')], B('cancel تلغي ما لم يبدأ فقط. والمهلة على result توقف انتظارك أنت. فضع المهلة داخل الطلب.', 'A cancel works only for what has not begun. A timeout on result stops your own waiting. So put the timeout inside of the request.')),
    Q(B('أين توضع `ProcessPoolExecutor()` في الملف؟', 'Where in the file does the `ProcessPoolExecutor()` go?'), [B('داخل دالة تُنادى تحت `if __name__`', 'In a function called under `if __name__`'), B('في أول الملف، بعد `import` مباشرة', 'At the top, right after the imports'), B('داخل الدالة التي تعمل في العمليات', 'Inside the function that the processes run'), B('في أي مكان، ما دام داخل `with`', 'Anywhere, as long as it is in a `with`')], B('كل عملية جديدة تستورد ملفك. وما هو مكتوب في أعلاه يعمل فيها أيضاً.', 'Each new process imports your file. And what stands at its top level runs there too.')),
    Q(B('أي هذه لا يستطيع pickle حمله؟', 'Which of these can pickle not carry?'), [B('اتصال `sqlite3`', 'A `sqlite3` connection'), B('`dataclass` فيه تاريخ', 'A `dataclass` with a date in it'), B('قائمة فيها ألف قاموس', 'A list of a thousand dictionaries'), B('مسار من `pathlib`', 'A path from `pathlib`')], B('الاتصال مرتبط بعمليتك وبملف مفتوح. افتح اتصالاً داخل العملية نفسها.', 'A connection belongs to your process, and to an open file. Open one inside of the other process.'), 'import pickle, sqlite3\ntry: pickle.dumps(sqlite3.connect(":memory:"))\nexcept TypeError: print("A sqlite3 connection")'),
    Q(B('الحلقة على مئة ألف نص قصير تأخذ ثانية. جعلتها عمليات فصارت دقائق. لماذا؟', 'A loop over a hundred thousand short texts takes a second. With processes it takes minutes. Why?'), [B('نقل كل نص أطول من تنظيفه', 'To carry a text takes longer than to clean it'), B('العمليات تنتظر الـ GIL', 'The processes wait for the GIL'), B('النصوص لا تنتقل بين العمليات', 'Texts cannot be carried to a process'), B('المعالج أبطأ مع أكثر من عملية', 'The processor is slower with several')], B('كل نص رحلة. و`chunksize` تجمعها، لكن ثانية واحدة لا تستحق عمليات أصلاً.', 'Each text is a trip. A `chunksize` puts them together, but a single second is not worth any processes.')),
    Q(B('تريد متوسط السعر من عشرة ملفات بعشر عمليات. ماذا تعيد كل عملية؟', 'You want the average price from ten files with ten processes. What does each process return?'), [B('المجموع والعدد', 'The sum and the count'), B('متوسط ملفها', 'The average of its file'), B('كل أسعار ملفها', 'All of the prices in its file'), B('أكبر سعر وأصغره', 'The highest and the lowest price')], B('متوسط المتوسطات خطأ حين تختلف أطوال الملفات. والأسعار كلها حمل كبير بلا فائدة.', 'The average of averages is wrong when the files differ in length. And all of the prices are a large load for nothing.'), 'a, b = [100] * 9, [200]\nwrong = (sum(a) / 9 + sum(b)) / 2\nright = (sum(a) + sum(b)) / (len(a) + len(b))\nprint("The sum and the count" if (wrong, right) == (150, 110) else "no")'),
    Q(B('كتبت `save(row)` بلا `await`، و`save` دالة `async`. ما الذي حُفظ؟', 'You wrote `save(row)` without an `await`, and `save` is an `async` function. What was saved?'), [B('لا شيء', 'Nothing'), B('الصف، لكن متأخراً', 'The row, but later'), B('الصف، بلا نتيجة', 'The row, without a result'), B('نصف الصف', 'Half of the row')], B('صُنعت coroutine ولم تُشغّل. والدليل سطر واحد في السجل: was never awaited.', 'A coroutine was made, and never run. The only sign is one line in the log: was never awaited.'), 'import asyncio, warnings\nwarnings.simplefilter("ignore")\ndone = []\nasync def save(r): done.append(r)\nasync def main():\n    save(1)\n    await asyncio.sleep(0.01)\nasyncio.run(main()); print("Nothing" if not done else "no")'),
    Q(B('أي سطر يجعل ثلاثة طلبات تعمل معاً؟', 'Which line lets three requests work together?'), ['`await gather(a(), b(), c())`', '`await a(); await b(); await c()`', '`[await f() for f in (a, b, c)]`', '`(await a(), await b(), await c())`'], B('الثلاثة الأخرى تنتظر كل طلب قبل أن تبدأ التالي، وإن كُتبت في سطر واحد.', 'The other three wait for each request before they begin the next, even though they are on a single line.'), 'import asyncio, time\nasync def f(): await asyncio.sleep(0.05)\nasync def main():\n    t = time.perf_counter(); await asyncio.gather(f(), f(), f()); x = time.perf_counter() - t\n    t = time.perf_counter(); [await g() for g in (f, f, f)]; y = time.perf_counter() - t\n    print("await gather(a(), b(), c())" if x < y / 2 else "no")\nasyncio.run(main())'),
    Q(B('`stock -= 1` بعد `stock = await read()` وقبل `await write(stock)`. هل يضيع بيع في asyncio؟', '`stock -= 1` comes after `stock = await read()` and before `await write(stock)`. Can a sale be lost in asyncio?'), [B('نعم، عند إحدى `await`', 'Yes, at one of the `await`s'), B('لا، فالخيط واحد', 'No, there is one thread'), B('لا، بفضل الـ GIL', 'No, thanks to the GIL'), B('نعم، إن زادت المعالجات', 'Yes, with more processors')], B('الدور ينتقل عند await. وبين القراءة والكتابة هنا اثنتان، فيقرأ غيرك الرقم القديم.', 'The turn changes at an await. There are two of them between the reading and the writing, and another one reads the old number.'), 'import asyncio\ns = {"n": 10}\nasync def read(): await asyncio.sleep(0); return s["n"]\nasync def write(v): await asyncio.sleep(0); s["n"] = v\nasync def sell():\n    n = await read(); n -= 1; await write(n)\nasync def main(): await asyncio.gather(sell(), sell())\nasyncio.run(main()); print("Yes, at one of the awaits" if s["n"] == 9 else "no")'),
    Q(B('صفحة العميل تحتاج إلى بياناته وطلباته معاً، ولا معنى لأحدهما وحده. ماذا تستعمل؟', 'The page of a customer needs the data and the orders, and one without the other means nothing. What do you use?'), ['`TaskGroup`', '`gather(return_exceptions=True)`', '`as_completed`', '`to_thread`'], B('عند أول فشل يلغي الآخر ويرفع الخطأ. فلا طلب يعمل لصفحة لن تُعرض.', 'At the first failure it cancels the other one, and raises the error. No request goes on working for a page that is never shown.')),
    Q(B('دالة عادية بطيئة `read_excel(path)` في برنامج `async`. كيف تناديها؟', 'An ordinary slow function `read_excel(path)` in an `async` program. How do you call it?'), ['`await asyncio.to_thread(read_excel, path)`', '`await read_excel(path)`', '`asyncio.to_thread(read_excel(path))`', '`asyncio.run(read_excel(path))`'], B('الدالة ومتغيرها منفصلان. لو ناديتها بنفسك لعملت هنا، في الحلقة، قبل أن يبدأ الخيط.', 'The function and its parameter are handed over apart. If you call it yourself, it runs here, in the loop, before any thread begins.'), 'import asyncio\ndef read_excel(p): return p\nasync def main():\n    r = await asyncio.to_thread(read_excel, "a")\n    print("await asyncio.to_thread(read_excel, path)" if r == "a" else "no")\nasyncio.run(main())'),
    Q(B('عميل httpx: أين تفتح `AsyncClient`؟', 'The httpx client: where do you open the `AsyncClient`?'), [B('مرة واحدة في `main`، ثم تمرره', 'Once in `main`, and then hand it on'), B('في كل دالة تطلب شيئاً', 'In each function that asks for something'), B('مرة لكل عنوان مختلف', 'Once for each different address'), B('في أول الملف، خارج كل دالة', 'At the top of the file, outside of all functions')], B('يحفظ الاتصالات المفتوحة. وعميل لكل طلب يعيد المصافحة المشفرة كل مرة.', 'It keeps the open connections. A client for each request does the encrypted handshake every time.')),
    Q(B('المسموح خمسة طلبات في الثانية، وكل طلب يأخذ عُشر ثانية. هل يكفي `Semaphore(5)`؟', 'Five requests a second are allowed, and each takes a tenth of a second. Is a `Semaphore(5)` enough?'), [B('لا، قد تصل إلى 50 في الثانية', 'No, it may reach 50 a second'), B('نعم، فهو خمسة في كل حال', 'Yes, it is five in any case'), B('لا، يجب أن يكون 1', 'No, it has to be 1'), B('نعم، إن أضفت مهلة', 'Yes, if you add a timeout')], B('الباب يحد المفتوح معاً، لا العدد في الثانية. تحتاج إلى إيقاع: موعد كل 0.2 ثانية.', 'The door limits how many are open, and not how many a second. You need a pace: one every 0.2 seconds.'), 'print(f"No, it may reach {round(5 / 0.1)} a second")'),
    Q(B('`async with asyncio.timeout(5), limit:`. ما عيب هذا الترتيب؟', '`async with asyncio.timeout(5), limit:`. What is wrong with this order?'), [B('الانتظار عند الباب من المهلة', 'The wait at the door counts too'), B('المهلة لا تعمل قبل البطاقة', 'The timeout does nothing here'), B('البطاقة لا تُعاد بعد الخطأ', 'The card is not given back'), B('لا شيء، فالترتيب لا يهم', 'Nothing, the order is free')], B('طلب في آخر الطابور يفشل قبل أن يُرسل. خذ البطاقة أولاً، ثم ابدأ العد.', 'A request at the end of the line fails before it was sent. Take the card first, and then start to count.')),
    Q(B('مهمة فيها `except Exception: log(...)`، وطُلب إلغاؤها. هل تتوقف؟', 'A task has an `except Exception: log(...)`, and it is cancelled. Does it stop?'), [B('نعم', 'Yes'), B('لا، تكتب في السجل وتكمل', 'No, it logs, and goes on'), B('بعد أن ينتهي العمل', 'After its work is done'), B('ترفع `TypeError`', 'It raises a `TypeError`')], B('CancelledError ليس من Exception، فيمر. وتبتلعه except العارية وBaseException.', 'A CancelledError is not an Exception, so it passes through. A bare except and a BaseException do swallow it.'), 'import asyncio\nasync def f():\n    try: await asyncio.sleep(1)\n    except Exception: pass\nasync def main():\n    t = asyncio.create_task(f()); await asyncio.sleep(0); t.cancel(); await asyncio.wait([t])\n    print("Yes" if t.cancelled() else "no")\nasyncio.run(main())'),
    Q(B('طابور بلا `maxsize`، والقارئ أسرع من العمّال. ما الذي يكبر؟', 'A queue without a `maxsize`, and a reader that is faster than the workers. What grows?'), [B('الذاكرة', 'The memory'), B('عدد العمّال', 'The number of workers'), B('سرعة العمّال', 'The speed of the workers'), B('المهلة', 'The timeout')], B('كل ما قُرئ ولم يُعالج ينتظر في الذاكرة. ومع maxsize ينتظر القارئ بدلاً منه.', 'All that was read and not handled waits in memory. With a maxsize, the reader waits instead.')),
    Q(B('عامل مات بخطأ غير متوقع، وليس عندك `TaskGroup`. والباقون كذلك. ماذا يفعل المنتج؟', 'A worker died of an unexpected error, and so did the others, and there is no `TaskGroup`. What does the producer do?'), [B('ينتظر عند طابور ممتلئ إلى الأبد', 'It waits for ever, before a full queue'), B('يبدأ عمّالاً جدداً بدلاً منهم', 'It starts new workers in their place'), B('يعالج العناصر الباقية بنفسه', 'It handles the other items by itself'), B('يتوقف فوراً مع الخطأ نفسه', 'It stops at once, with the same error')], B('لا أحد يأخذ من الطابور، ولا أحد يخبره. وTaskGroup تلغيه وترفع الخطأ أمامك.', 'Nobody takes from the queue, and nobody tells it. A TaskGroup cancels it, and raises the error in front of you.')),
    Q(B('في المشروع: لماذا العمّال ضعف البطاقات؟', 'In the project: why are there twice as many workers as cards?'), [B('ليعمل غير النائم', 'So that others work while one sleeps'), B('ليصل ضعف الطلبات إلى المورّد', 'So that twice as many requests go out'), B('لأن نصفهم يحسب والنصف ينتظر', 'Because half of them compute'), B('كي تُقرأ الأسماء أسرع', 'So that the names are read faster')], B('من ينام قبل إعادة المحاولة يعيد بطاقته، فيستعملها عامل آخر. والمورّد يرى ثمانية فقط.', 'The one that sleeps before its next try gives the card back, and another worker uses it. The supplier sees only eight.')),
    Q(B('في المشروع: لماذا `NoSuchProduct` ليس من أخطاء `with_retry`؟', 'In the project: why is `NoSuchProduct` not among the errors of `with_retry`?'), [B('الجواب لن يتغير', 'The answer will not change'), B('لأنه لا يرث `Exception`', 'It does not inherit from `Exception`'), B('كي يتوقف البرنامج كله', 'So that the whole program stops'), B('لأن المورّد يحظر من يعيد', 'The supplier bans those who repeat')], B('الإعادة لما هو مؤقت. وهذا جواب نهائي، فيُكتب في failed من أول مرة.', 'You try again after what will pass. This is a final answer, and goes into failed the first time.')),
    Q(B('في المشروع: `Saw 80 cm` و`SAW 40CM` متشابهان 90٪. ما الذي يمنع الخلط؟', 'In the project: `Saw 80 cm` and `SAW 40CM` are very much alike. What stops the mix-up?'), [B('تساوي الأرقام في الاسمين', 'The numbers have to be equal'), B('حد تشابه أعلى، 95٪', 'A higher limit, of 95%'), B('مقارنة الحرف الأول', 'Comparing the first letter'), B('حذف المسافات قبل المقارنة', 'Taking away the spaces first')], B('رقم مختلف منتج مختلف. ورفع الحد يرفض الأخطاء الإملائية الصحيحة قبل أن يمنع هذا.', 'Another number is another product. A higher limit refuses honest spelling mistakes before it stops this.'), 'import re\nn = lambda s: re.findall(r"\\d+", s)\nprint("The numbers have to be equal" if n("Saw 80 cm") != n("SAW 40CM") and n("Saw 80 cm") == n("SAW 80CM") else "no")'),
    Q(B('انقطعت الكهرباء أثناء كتابة سطر في ملف التقدم. ماذا يفعل `Progress` في المرة التالية؟', 'The power went while a line was written to the progress file. What does `Progress` do the next time?'), [B('يحذف السطر المكسور ويكمل', 'It drops the broken line, and goes on'), B('يبدأ من الصفر بملف جديد', 'It starts from zero, with a new file'), B('يرفع خطأ حتى تصلحه بيدك', 'It raises an error until you repair it'), B('يكمل بعد السطر المكسور', 'It writes on after the broken line')], B('عنصر واحد يُسأل عنه ثانية، ولا يضيع غيره. ولو كتب بعده لالتصق السطران وضاع الاثنان.', 'One item is asked for again, and nothing else is lost. If it wrote on after it, the two lines would stick together, and both would be lost.')),
    Q(B('تختبر `with_retry` التي تنتظر 1 ثم 2 ثم 4 ثوان. كيف يبقى الاختبار سريعاً؟', 'You test `with_retry`, which waits 1, 2 and then 4 seconds. How does the test stay fast?'), [B('تمرر `sleep` تجمع الأرقام', 'Hand in a `sleep` that collects the numbers'), B('تشغّله في خيط منفصل', 'Run it in a thread of its own'), B('تختبر المحاولة الأولى فقط', 'Test only the first try'), B('تقسم الثواني على ألف في الكود', 'Divide the seconds by a thousand in the code')], B('وتتأكد أيضاً أن الانتظار تضاعف، وأن لا نوم بعد آخر محاولة.', 'You also make sure that the wait doubled, and that there is no sleep after the last try.')),
    Q(B('ثلاثون طلباً مرة في اليوم، والمكتبة `requests`، والبرنامج يعمل ليلاً. ماذا تختار؟', 'Thirty requests once a day, with the `requests` library, in a program that runs at night. What do you choose?'), [B('خيوطاً، أو لا شيء', 'Threads, or nothing at all'), B('asyncio مع طابور وعمّال', 'asyncio with a queue and workers'), B('عملية لكل طلب', 'A process for each request'), B('خادماً بمعالجات أكثر', 'A server with more processors')], B('نصف دقيقة في الليل لا يراها أحد. وإن رآها فثلاثة أسطر من الخيوط تكفي.', 'Nobody sees half a minute in the night. And if somebody does, three lines with threads are enough.')),
    Q(B('خادم FastAPI: دالة فيها `requests.get`. أسهل إصلاح صحيح؟', 'A FastAPI server has a function with a `requests.get`. What is the easiest right cure?'), [B('`def` بدلاً من `async def`', '`def` in place of `async def`'), B('`await requests.get(url)`', '`await requests.get(url)`'), B('`time.sleep(0)` قبلها', '`time.sleep(0)` before it'), B('عمّال أكثر في Uvicorn', 'More workers for Uvicorn')], B('تشغّل FastAPI الدوال العادية في خيوط. أما await فلا تعمل مع دالة ليست async.', 'FastAPI runs ordinary functions in threads. And an await does not work with a function that is not async.')),
    Q(B('`counts = Counter()` عام، وثماني عمليات تنادي `counts.update(...)`. ثم تطبعه في البرنامج الرئيسي. ماذا ترى؟', 'A global `counts = Counter()`, and eight processes call `counts.update(...)`. Then you print it in the main program. What do you see?'), ['`Counter()`', B('مجموع الثماني', 'The sum of all eight'), B('نتيجة آخر عملية', 'The result of the last one'), B('خطأ من pickle', 'An error of pickle')], B('كل عملية غيّرت نسختها هي. أعد العدّاد بـ return، واجمع عندك.', 'Each process changed its own copy. Return the counter, and add them up on your side.'), 'from collections import Counter\nprint(Counter())'),
    T(B('أي دالة تقيس الوقت على الحائط بدقة، لقياس السرعة؟ ‏`time.____()`', 'Which function measures the wall time with precision, to compare speeds? `time.____()`'), ['perf_counter', 'perf_counter()', 'time.perf_counter()', 'time.perf_counter'], B('وtime.time قد تقفز حين يصحح النظام ساعته.', 'And time.time may jump when the system corrects its clock.')),
    T(B('أكمل: كلمة تضعها قبل القفل ليُطلق حتى مع الخطأ: ‏`____ lock:`', 'Complete with the word before the lock that releases it even after an error: `____ lock:`'), ['with'], B('ولـ asyncio.Lock: async with. لا تكتب acquire وrelease بيدك.', 'For an asyncio.Lock: async with. Do not write acquire and release by hand.')),
    T(B('ما الرقم المطبوع؟\n\n```\nimport asyncio\n\nopen_now = most = 0\nlimit = asyncio.Semaphore(4)\n\nasync def ask():\n    global open_now, most\n    async with limit:\n        open_now += 1\n        most = max(most, open_now)\n        await asyncio.sleep(0.01)\n        open_now -= 1\n\nasync def main():\n    await asyncio.gather(*(ask() for _ in range(3)))\n\nasyncio.run(main())\nprint(most)\n```', 'Which number is printed?\n\n```\nimport asyncio\n\nopen_now = most = 0\nlimit = asyncio.Semaphore(4)\n\nasync def ask():\n    global open_now, most\n    async with limit:\n        open_now += 1\n        most = max(most, open_now)\n        await asyncio.sleep(0.01)\n        open_now -= 1\n\nasync def main():\n    await asyncio.gather(*(ask() for _ in range(3)))\n\nasyncio.run(main())\nprint(most)\n```'), ['3'], B('الباب يسمح بأربعة، والطلبات ثلاثة فقط. الحد سقف، لا هدف.', 'The door allows four, and there are only three requests. A limit is a ceiling, and not a target.'), null, 'import asyncio\nopen_now = most = 0\nlimit = asyncio.Semaphore(4)\nasync def ask():\n    global open_now, most\n    async with limit:\n        open_now += 1\n        most = max(most, open_now)\n        await asyncio.sleep(0.01)\n        open_now -= 1\nasync def main(): await asyncio.gather(*(ask() for _ in range(3)))\nasyncio.run(main())\nprint(most)'),
    T(B('أي دالة في `asyncio` تبدأ coroutine الآن وتعطيك مهمة تنتظرها لاحقاً؟', 'Which function of `asyncio` starts a coroutine now, and gives you a task to await later?'), ['create_task', 'create_task()', 'asyncio.create_task', 'asyncio.create_task()'], B('احفظ ما تعيده في متغير، وانتظره. وداخل TaskGroup: group.create_task.', 'Keep what it returns in a variable, and await it. Inside of a TaskGroup: group.create_task.')),
    T(B('أي خطأ ترفعه بايثون في مهمة طُلب منها التوقف؟ ‏`asyncio.____`', 'Which error does Python raise in a task that was told to stop? `asyncio.____`'), ['CancelledError', 'asyncio.CancelledError'], B('نظّف في finally، ثم دعه يمر إلى من طلب الإلغاء.', 'Clean up in a finally, and then let it pass on to the one that cancelled.')),
    T(B('أكمل: مهلة خمس ثوان حول طلب: ‏`async with asyncio.____(5):`', 'Complete: a timeout of five seconds around a request: `async with asyncio.____(5):`'), ['timeout'], B('ترفع TimeoutError خارج with، بعد أن تلغي ما بالداخل.', 'It raises a TimeoutError outside of the with, after cancelling what is inside.')),
    T(B('ستة أعمال ثوانيها `[5, 1, 1, 1, 1, 1]` بعاملين، ومن فرغ أخذ التالي. بعد كم ثانية ينتهي كل شيء؟', 'Six jobs of `[5, 1, 1, 1, 1, 1]` seconds with two workers, and whoever is free takes the next. After how many seconds is all of it done?'), ['5', '5 s', '5 seconds'], B('الأول مشغول بالطويلة، والثاني ينهي الخمس القصيرة في الوقت نفسه. ولو جاءت الطويلة أخيراً لصارت سبعاً.', 'One is busy with the long one, and the other does the five short ones in the same time. With the long one last, it would take seven.'), null, 'import heapq\nf = [0, 0]\nfor j in [5, 1, 1, 1, 1, 1]: heapq.heappush(f, heapq.heappop(f) + j)\nprint(max(f))'),
    O(B('رتّب رحلة منتج واحد في المشروع.', 'Put in order the way of one product through the project.'), [B('المنتج يضعه في الطابور', 'The producer puts it into the queue'), B('عامل يأخذه', 'A worker takes it'), B('يأخذ العامل بطاقة', 'The worker takes a card'), B('يُسأل المورّد', 'The supplier is asked'), B('يُحفظ السعر في الملف', 'The price is saved to the file')], B('الطابور يحمي الذاكرة، والبطاقة تحمي المورّد، والملف يحمي عملك.', 'The queue protects the memory, the card protects the supplier, and the file protects your work.')),
    O(B('رتّب ما يحدث في `TaskGroup` فيها ثلاث مهام، والثانية تفشل.', 'Put in order what happens in a `TaskGroup` of three tasks, of which the second fails.'), [B('تبدأ الثلاث', 'All three begin'), B('ترفع الثانية خطأ', 'The second one raises an error'), B('يُطلب من الباقي التوقف', 'The others are told to stop'), B('تعمل `finally` في كل منها', 'The `finally` of each of them runs'), B('يُرفع `ExceptionGroup`', 'An `ExceptionGroup` is raised')], B('لا يُرفع شيء قبل أن تتوقف كلها. فلا مهمة تبقى في الخلفية.', 'Nothing is raised before all of them have stopped. So no task is left in the background.')),
    O(B('رتّب خطوات تسريع تقرير بطيء.', 'Put in order the steps of making a slow report faster.'), [B('ساعتان حول كل خطوة', 'Two clocks around each step'), B('اطلب أقل: مجموعات وذاكرة مؤقتة', 'Ask for less: batches and a cache'), B('خيوط أو asyncio لما ينتظر', 'Threads or asyncio for what waits'), B('عمليات لما بقي يحسب', 'Processes for what still computes'), B('قارن بما توقعت', 'Compare with what you expected')], B('الأرخص أولاً. وكثيراً ما تنتهي القصة عند الخطوة الثانية.', 'The cheapest first. Very often the story ends at the second step.'))
  ]
};
