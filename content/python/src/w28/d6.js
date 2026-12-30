// Python week 28, day 6 — review of the week and the month, the project of month 7 (dead-links: a package with a command that finds dead links in any text), test bank.
// Checked 2026-12-30 with Python 3.14.10, pytest 9.1, uv 0.12.1 and pyright 1.1.414 (strict, no errors): 39 tests, forty-seven changes on purpose, each caught by a test; the built wheel was tried on eight real links.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع الشهر: صائد الروابط الميتة', 'The project of the month: the dead link finder'),
  goal: B('تبني حزمة كاملة يثبّتها غيرك بسطر واحد: أمر في الطرفية، واختبارات، وسجل تغييرات، ونشر جاهز. وفيها كل ما تعلمته هذا الشهر. ثم تختبر نفسك.', 'You build a whole package that others install with a single line: a command in the terminal, tests, a changelog, and a release that is ready to go. All that you learned this month is in it. Then test yourself.'),
  review: [
    B('الحزمة تُختبر وهي مثبّتة: مجلد `src`، و`uv run pytest`، لا `python -m pytest`.', 'A package is tested while it is installed: the `src` folder and `uv run pytest`, not `python -m pytest`.'),
    B('افتح الـ wheel قبل أن ترسله، وجرّبه في مكان نظيف.', 'Open the wheel before you send it, and try it in a clean place.'),
    B('النتائج في stdout، والكلام في stderr، والنهاية في رمز الخروج. وUTF-8 في أول `main`.', 'The results go to stdout, the talk to stderr, and the ending into the exit code. And UTF-8 at the beginning of `main`.'),
    B('ما نُشر لا يعود: لا أسرار، ولا بريد شخصي، ورقم النسخة يُستعمل مرة واحدة.', 'What was published does not come back: no secrets, no private e-mail, and a version number is used once.'),
    B('القديم يعمل ويحذّر، ثم يُحذف في رقم كبير. و`stacklevel=2` يشير إلى من نادى.', 'The old one works and warns, and is then removed in a major number. The `stacklevel=2` points at the caller.'),
    B('الشهر كله في جملة: مزخرف للإعادة، وقيم لا تتغير، وطابور له حد، وأنواع صارمة، وباب واحد للحزمة.', 'The whole month in a sentence: a decorator to try again, values that do not change, a queue with a limit, strict types, and one door for the package.')
  ],
  project: B(`**المشروع: حزمة \`dead-links\`**. كل موقع وكل دليل فيه روابط ماتت ولا يعلم صاحبه. الأمر يقرأ أي نص (Markdown أو HTML أو ملاحظات)، ويسأل عن كل رابط فيه، ويطبع ما يحتاج إلى انتباه فقط:

\`\`\`
dead-links README.md docs/guide.md
type notes.txt | dead-links --json
\`\`\`

**ملفات الحزمة، داخل \`src/dead_links/\`:**

1. **\`text.py\`**: \`find_links(text)\`: كل رابط مرة واحدة، بترتيب ظهوره. النقطة بعد الرابط والقوس حوله ليسا منه، لكن \`x_(1)\` منه.
2. **\`result.py\`**: \`Result\` لا يتغير، وله ثلاث حالات: \`alive\` و\`dead\` و**\`unsure\`**.
3. **\`again.py\`**: مزخرف يعيد المحاولة لدوال \`async\`.
4. **\`fetch.py\`**: الملف الوحيد الذي يلمس الشبكة. يسأل بـ \`HEAD\` أولاً، وبـ \`GET\` إن لم يفهمه الموقع. تكفي \`urllib\` في \`asyncio.to_thread\`.
5. **\`core.py\`**: \`check(links, ...)\`: طابور وعمّال، وطلبان معاً لكل موقع على الأكثر، و\`tell\` تُنادى مع كل نتيجة فور وصولها.
6. **\`cli.py\`** و\`__main__.py\`، و\`__init__.py\` فيه الباب، و\`py.typed\`.

**متى يكون الرابط ميتاً؟** 404 و410 واسم موقع لا وجود له: ميت. و403 و429 و500 ومهلة انتهت: **لا ندري**. لا تقل عن رابط يعمل إنه ميت: بعد ثالث إنذار كاذب لن يقرأ أحد ناتجك.

**الشروط:**

- رمز الخروج: 0 كلها بخير، و1 فيها ميت، و2 لا شيء ليُفحص.
- stdout فيها النتائج وحدها. و\`--json\` سطر لكل رابط.
- روابط عربية في المسار تعمل، والأنبوب على ويندوز لا يكسرها.
- الاختبارات لا تخرج إلى الإنترنت. \`practice_site.py\` موقع على حاسوبك.
- \`uv build\`، ثم تجربة الـ wheel من مجلد آخر.
- \`README.md\` مثاله يُختبر آلياً، و\`CHANGELOG.md\`، ومصفوفة اختبار، و\`release.yml\` من قوالب اليومين الرابع والخامس.

**اعمل بهذا الترتيب:**

1. \`uv init --lib\` باسم فيه اسمك، ثم \`uv add --dev pytest\`.
2. \`text.py\` مع اختباراته. نصف الأخطاء هنا.
3. \`result.py\` و\`again.py\`، ثم \`core.py\` بـ \`fetch\` مزيفة في الاختبار.
4. \`fetch.py\` على موقع التجربة، ثم \`cli.py\`.
5. ضع ملفي التجربة في \`tests/\`، وشغّل \`uv run python tests/demo.py\`.
6. ابنِ، وافتح، وجرّب، واكتب السجل.

**وإن أردت أكثر:** شغّله على README مشاريعك كلها، وأصلح ما وجده. ثم اجعله يعمل كل اثنين في GitHub Actions.`,
`**The project: the package \`dead-links\`**. Every site and every guide has links that died without its owner knowing. The command reads any text (Markdown, HTML or notes), asks for each link in it, and prints only what needs attention:

\`\`\`
dead-links README.md docs/guide.md
type notes.txt | dead-links --json
\`\`\`

**The files of the package, inside of \`src/dead_links/\`:**

1. **\`text.py\`**: \`find_links(text)\`: each link once, in the order in which they appear. The full stop after a link and the bracket around it are not a part of it, but an \`x_(1)\` is.
2. **\`result.py\`**: a \`Result\` that does not change, with three states: \`alive\`, \`dead\` and **\`unsure\`**.
3. **\`again.py\`**: a decorator that tries again, for \`async\` functions.
4. **\`fetch.py\`**: the only file that touches the network. It asks with a \`HEAD\` first, and with a \`GET\` if the site does not understand that. \`urllib\` in an \`asyncio.to_thread\` is enough.
5. **\`core.py\`**: \`check(links, ...)\`: a queue and workers, at most two requests at once for each site, and a \`tell\` that is called with each result as soon as it comes.
6. **\`cli.py\`** and \`__main__.py\`, an \`__init__.py\` with the door, and a \`py.typed\`.

**When is a link dead?** A 404, a 410, and a site name that does not exist: dead. A 403, a 429, a 500, and a timeout: **we do not know**. Do not call a link dead that works: after the third false alarm nobody reads your output.

**The conditions:**

- The exit code: 0 all are fine, 1 there is a dead one, 2 nothing to check.
- stdout has the results alone. \`--json\` gives one line for each link.
- Links with Arabic letters in the path work, and a pipe on Windows does not break them.
- The tests do not go out to the internet. \`practice_site.py\` is a site on your own computer.
- An \`uv build\`, and then a trial of the wheel from another folder.
- A \`README.md\` whose example is tested by a program, a \`CHANGELOG.md\`, a test matrix, and a \`release.yml\` from the templates of days four and five.

**Work in this order:**

1. \`uv init --lib\`, with your name in the name, and then \`uv add --dev pytest\`.
2. \`text.py\` with its tests. Half of the mistakes are here.
3. \`result.py\` and \`again.py\`, and then \`core.py\` with a false \`fetch\` in the tests.
4. \`fetch.py\` on the practice site, and then \`cli.py\`.
5. Put the two practice files into \`tests/\`, and run \`uv run python tests/demo.py\`.
6. Build it, open it, try it, and write the changelog.

**If you want more:** run it on the README of all your projects, and correct what it finds. Then let it run each Monday in GitHub Actions.`),
  data: `# ----- tests/practice_site.py -----
"""A small site on your own computer, with every kind of answer. It counts what you do to it."""
import threading
import time
from collections import Counter
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer


class PracticeSite:
    def __init__(self) -> None:
        self.asked: Counter[str] = Counter()
        self.open = self.most = 0
        self.lock = threading.Lock()
        site = self

        class Handler(BaseHTTPRequestHandler):
            def answer(self) -> None:
                with site.lock:
                    site.asked[f"{self.command} {self.path}"] += 1
                    site.open += 1
                    site.most = max(site.most, site.open)
                    turn = sum(count for key, count in site.asked.items() if key.endswith(" " + self.path))
                time.sleep(0.03)
                with site.lock:                                 # before the answer, so that the count is exact
                    site.open -= 1
                if self.path == "/rude":                        # closes the door without a word
                    self.close_connection = True
                    return
                self.send_response(self.status(turn))
                if self.path == "/old":
                    self.send_header("Location", "/page/1")
                self.send_header("Content-Length", "0")
                self.end_headers()

            def status(self, turn: int) -> int:
                if self.path == "/shy":                         # does not know HEAD
                    return 405 if self.command == "HEAD" else 200
                if self.path == "/tired":                       # well again at the third try
                    return 503 if turn < 3 else 200
                return {"/old": 301, "/gone": 410, "/closed": 403, "/always-busy": 429}.get(self.path, 200 if self.path.startswith(("/page/", "/%D8")) else 404)

            do_GET = do_HEAD = answer

            def log_message(self, format: str, *args: object) -> None:
                pass

        self.server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
        self.address = f"http://127.0.0.1:{self.server.server_port}"

    def __enter__(self) -> "PracticeSite":
        threading.Thread(target=self.server.serve_forever, daemon=True).start()
        return self

    def __exit__(self, *error: object) -> None:
        self.server.shutdown()
        self.server.server_close()

# ----- tests/demo.py -----
"""The command as people run it, on a text with 27 links of a site on this computer."""
import json
import subprocess
import sys

from practice_site import PracticeSite

with PracticeSite() as site:
    text = f"""# Links of the shop
The [old page]({site.address}/old), the [price list]({site.address}/missing) and the (offer: {site.address}/gone).
Not for programs: <{site.address}/closed>. Tired: {site.address}/tired, shy: {site.address}/shy.
Always busy: {site.address}/always-busy. Again: {site.address}/old#top
""" + "\\n".join(f"- {site.address}/page/{number}" for number in range(20))

    def run(*options: str, text: str = text) -> subprocess.CompletedProcess[str]:
        command = [sys.executable, "-m", "dead_links", "--wait", "0.05", *options]
        done = subprocess.run(command, input=text, capture_output=True, encoding="utf-8")
        done.stdout, done.stderr = (part.replace(site.address, "http://shop") for part in (done.stdout, done.stderr))
        return done

    done = run()
    print(*sorted(done.stdout.splitlines()), sep="\\n")
    print("to the screen:", done.stderr.strip())
    print("exit code:", done.returncode)
    print("most at once:", site.most, "| asked for the busy one:", site.asked["HEAD /always-busy"], "times")

    rows = [json.loads(line) for line in run("--json", "--all").stdout.splitlines()]
    print("as JSON:", len(rows), "links,", sum(row["state"] == "alive" for row in rows), "of them alive")
    print("only good links:", run(text=f"{site.address}/page/1").returncode, "| no links:", run(text="nothing").returncode)

# commands
# in your package:  uv run python tests/demo.py
python tests/demo.py
# expected answers
alive  http://shop/old -> http://shop/page/1
dead   http://shop/gone (status 410)
dead   http://shop/missing (status 404)
unsure http://shop/always-busy (status 429)
unsure http://shop/closed (status 403)
to the screen: dead-links: 27 checked, 2 dead, 2 unsure
exit code: 1
most at once: 2 | asked for the busy one: 3 times
as JSON: 27 links, 23 of them alive
only good links: 0 | no links: 2`,
  doneIf: [
    B('ناتج `tests/demo.py` يساوي المتوقع سطراً بسطر.', 'The output of `tests/demo.py` is the expected one, line by line.'),
    B('الـ wheel مثبّت في بيئة نظيفة، ومن مجلد آخر، والأمر يعمل على ملف حقيقي عندك.', 'The wheel is installed in a clean environment, from another folder, and the command works on a real file of yours.'),
    B('فتحت الـ wheel: لا اختبارات فيه، ولا `.env`، وفيه `py.typed`.', 'You opened the wheel: there are no tests and no `.env` in it, and there is a `py.typed`.'),
    B('الاختبارات تنجح والإنترنت مفصول.', 'The tests pass with the internet switched off.'),
    B('المصفوفة خضراء على GitHub، على نظامين وكل نسخة وعدت بها.', 'The matrix is green on GitHub, on two systems and on each version that you promised.'),
    B('وجد رابطاً ميتاً واحداً على الأقل في مشروع لك، وأصلحته.', 'It found at least one dead link in a project of yours, and you corrected it.')
  ],
  solution: B(`الحل أدناه جُرّب كما هو: 39 اختباراً في أقل من ثلاث ثوان، و47 تغييراً مقصوداً كشف كلاً منها اختبار، و\`pyright\` في الوضع الصارم بلا ملاحظات. وبُني بـ \`uv build\`، وثُبّت في بيئة نظيفة، وجُرّب على ثمانية روابط حقيقية فأصاب فيها كلها. أضف إليه ملف \`LICENSE\`، وغيّر الاسم في \`pyproject.toml\` و\`cli.py\`.

**اقرأ الحل بهذا الترتيب:** \`__init__.py\` (ما الوعد؟)، ثم \`core.py\`، ثم \`fetch.py\`، ثم \`cli.py\`.

ولاحظ:

- **أول نسخة قالت عن كل رابط عربي إنه ميت.** \`urllib\` ترفض ما ليس ASCII، وترفع \`UnicodeEncodeError\`، وهي نوع من \`ValueError\`، وأنا أحسب \`ValueError\` «رابطاً خاطئاً». كشفها اختبار الأمر الحقيقي بنص عربي، لا اختبارات الدوال التي كانت كلها ناجحة. ومنها جاءت \`as_sent\`.
- **\`unsure\` أهم حالة.** ما يقوله البرنامج بثقة وهو لا يعرفه يُفقدك القارئ.
- **\`Busy\` خطأ نصنعه نحن.** 503 جواب عادي عند \`urllib\`. و\`fetch.py\` يحوّله إلى خطأ يُعاد معه السؤال، ولا يعرف \`core.py\` شيئاً عن أرقام الشبكة إلا عند الحكم.
- **البطاقة داخل \`ask\`، والمزخرف خارجها.** فالانتظار بين محاولتين لا يحجز الموقع.
- **\`fetch\` متغير في \`check\`.** لهذا تعمل اختبارات \`core.py\` بلا شبكة، وفي أجزاء من الثانية.
- **\`filterwarnings = ["error"]\`**: كل تحذير يُفشل الاختبارات. فتعرف بما سيُحذف قبل أن يُحذف.
- **\`practice_site.py\` في \`tests/\`**، لا بجانب \`pyproject.toml\`. لو وضعته هناك مع \`conftest.py\` لصار المجلد الأعلى مكان بحث، وعاد الخطأ الذي جاء \`src\` ليكشفه.
- **\`requires-python = ">=3.13"\`** بسبب \`Queue.shutdown\`. جرّب 3.12 وانظر كيف يفشل.

**ما ليس فيه:** لا يفحص أن \`#القسم\` موجود في الصفحة، ولا يتتبع روابط الصفحات الأخرى، ولا يقرأ \`robots.txt\`. اكتب هذا في README، كما فعل الحل.`,
`The solution below was tried as it is: 39 tests in less than three seconds, 47 changes on purpose, each caught by a test, and no remark from \`pyright\` in strict mode. It was built with \`uv build\`, installed in a clean environment, and tried on eight real links, all of which it judged rightly. Add a \`LICENSE\` file to it, and change the name in \`pyproject.toml\` and \`cli.py\`.

**Read the solution in this order:** \`__init__.py\` (what is the promise?), then \`core.py\`, then \`fetch.py\`, and then \`cli.py\`.

Notice:

- **The first version called every Arabic link dead.** \`urllib\` refuses what is not ASCII, and raises a \`UnicodeEncodeError\`, which is a kind of \`ValueError\`, and I took a \`ValueError\` for “not a link at all”. It was found by the test of the real command with an Arabic text, and not by the tests of the functions, all of which had passed. That is where \`as_sent\` comes from.
- **\`unsure\` is the most important state.** What a program says with confidence and does not know costs you the reader.
- **\`Busy\` is an error of our own.** For \`urllib\`, a 503 is an ordinary answer. \`fetch.py\` turns it into an error that is worth another try, and \`core.py\` knows nothing of the numbers of the network until it has to judge.
- **The card is inside of \`ask\`, and the decorator outside.** So the wait between two tries does not block the site.
- **\`fetch\` is a parameter of \`check\`.** That is why the tests of \`core.py\` work without a network, in fractions of a second.
- **\`filterwarnings = ["error"]\`**: each warning makes the tests fail. So you learn what will be removed before it is removed.
- **\`practice_site.py\` is in \`tests/\`**, and not next to \`pyproject.toml\`. If you put it there with a \`conftest.py\`, the top folder becomes a place to look in, and back comes the mistake that \`src\` was there to find.
- **\`requires-python = ">=3.13"\`** is because of the \`Queue.shutdown\`. Try it with 3.12, and see how it fails.

**What is not in it:** it does not check that a \`#section\` exists in the page, does not follow links into other pages, and does not read \`robots.txt\`. Write this into the README, as the solution does.`),
  solutionCode: `# ----- pyproject.toml -----
[project]
name = "your-name-dead-links"
version = "0.1.0"
description = "Finds the dead links in any text, and is polite to each site"
readme = "README.md"
requires-python = ">=3.13"
license = "MIT"
dependencies = []

[project.scripts]
dead-links = "dead_links.cli:main"

[build-system]
requires = ["uv_build>=0.12,<0.15"]
build-backend = "uv_build"

[tool.uv.build-backend]
module-name = "dead_links"

[dependency-groups]
dev = ["pytest>=9"]

[tool.pytest.ini_options]
testpaths = ["tests"]
filterwarnings = ["error"]

# ----- README.md -----
# dead-links

Finds the dead links in any text, and is polite to each site.

    dead-links README.md docs/guide.md
    type notes.txt | dead-links --json

It prints only what needs your attention. The exit code is 1 if a link is dead.

In Python:

    >>> from dead_links import find_links
    >>> find_links("See [the guide](https://example.com/guide), or https://example.com/a.")
    ['https://example.com/guide', 'https://example.com/a']

**It does not** follow links into other pages, and does not run JavaScript.
Some sites refuse all programs: those links are "unsure", and not dead.

# ----- CHANGELOG.md -----
# Changelog

## [Unreleased]

## [0.1.0] - 2026-12-30
### Added
- \`find_links()\`: the links of a text, each one once.
- \`check()\`: asks for all of them, at most two at once for each site.
- The command \`dead-links\`, with \`--all\` and \`--json\`.

# ----- src/dead_links/__init__.py -----
"""Finds the dead links in any text, and is polite to each site."""
from .core import check
from .fetch import Answer, Busy, fetch
from .result import Result, State
from .text import find_links

__all__ = ["Answer", "Busy", "Result", "State", "check", "fetch", "find_links"]

# ----- src/dead_links/__main__.py -----
import sys

from .cli import main

if __name__ == "__main__":
    sys.exit(main())

# ----- src/dead_links/text.py -----
"""Which links are in this text? Markdown, HTML, or nothing special."""
import re
from urllib.parse import quote, urlsplit, urlunsplit

_LINK = re.compile(r"""https?://(?:(?!\\]\\()[^\\s<>"'\`\\\\])+""", re.IGNORECASE)      # stops at ](, where Markdown puts the next one


def _trim(link: str) -> str:
    """The full stop after a link, and the bracket around it, are not a part of it."""
    while link:
        last = link[-1]
        if last in ".,;:!?*،؛؟" or (last in ")]}" and link.count(last) > link.count({")": "(", "]": "[", "}": "{"}[last])):
            link = link[:-1]
        else:
            break
    return link


def find_links(text: str) -> list[str]:
    """In the order in which they appear, each one once, without the part after #"""
    links = (_trim(match.group()).split("#")[0] for match in _LINK.finditer(text))
    return list(dict.fromkeys(link for link in links if link.split("://")[-1]))


def as_sent(link: str) -> str:
    """The network knows only ASCII: an Arabic path is sent as %D8%B5…, and an Arabic site as xn--…"""
    parts = urlsplit(link)
    site = parts.netloc if parts.netloc.isascii() else parts.netloc.encode("idna").decode()
    path, query = (quote(part, safe="/%:@!$&'()*+,;=~?") for part in (parts.path, parts.query))
    return urlunsplit((parts.scheme, site, path, query, ""))

# ----- src/dead_links/result.py -----
from dataclasses import dataclass
from enum import StrEnum


class State(StrEnum):
    ALIVE = "alive"
    DEAD = "dead"
    UNSURE = "unsure"           # it answered, and does not let programs in, or it is busy


@dataclass(frozen=True, slots=True)
class Result:
    link: str
    state: State
    reason: str = ""
    moved_to: str | None = None

    def __str__(self) -> str:
        moved = f" -> {self.moved_to}" if self.moved_to else ""
        reason = f" ({self.reason})" if self.reason else ""
        return f"{self.state:7}{self.link}{moved}{reason}"

# ----- src/dead_links/again.py -----
"""A decorator for async functions: try again after an error that may pass."""
import asyncio
import functools
from collections.abc import Awaitable, Callable


def again[**P, R](*on: type[Exception], tries: int = 3, wait: float = 1, sleep: Callable[[float], Awaitable[object]] = asyncio.sleep) -> Callable[[Callable[P, Awaitable[R]]], Callable[P, Awaitable[R]]]:
    if tries < 1:
        raise ValueError("at least one try")

    def decorate(function: Callable[P, Awaitable[R]]) -> Callable[P, Awaitable[R]]:
        @functools.wraps(function)
        async def wrapper(*args: P.args, **kwargs: P.kwargs) -> R:
            for turn in range(tries - 1):
                try:
                    return await function(*args, **kwargs)
                except on:
                    await sleep(wait * 2 ** turn)
            return await function(*args, **kwargs)              # the last error goes to the caller
        return wrapper
    return decorate

# ----- src/dead_links/fetch.py -----
"""The only file that touches the network."""
import asyncio
import socket
from dataclasses import dataclass
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from .text import as_sent


class Busy(ConnectionError):
    """Not now. It is worth asking again."""


@dataclass(frozen=True, slots=True)
class Answer:
    status: int
    link: str                                                   # where we arrived


def _ask(link: str, method: str, seconds: float) -> Answer:
    request = Request(as_sent(link), method=method, headers={"User-Agent": "dead-links/0.1"})
    try:
        with urlopen(request, timeout=seconds) as response:
            return Answer(response.status, response.url)
    except HTTPError as error:                                  # it did answer: 404 is an answer
        with error:
            return Answer(error.code, error.url or link)
    except URLError as error:
        if isinstance(error.reason, socket.gaierror):
            raise LookupError("no such site") from error
        raise Busy(str(error.reason)) from error
    except OSError as error:                                    # a timeout while reading, a closed connection
        raise Busy(str(error) or type(error).__name__) from error


def _fetch(link: str, seconds: float) -> Answer:
    answer = _ask(link, "HEAD", seconds)                        # only the headings: less work for the site
    if answer.status in (403, 404, 405, 501):                   # some sites do not know HEAD, or answer it wrongly
        answer = _ask(link, "GET", seconds)
    if answer.status in (429, 502, 503, 504):
        raise Busy(f"status {answer.status}")
    return answer


async def fetch(link: str, seconds: float = 20) -> Answer:
    return await asyncio.to_thread(_fetch, link, seconds)

# ----- src/dead_links/core.py -----
import asyncio
from collections import defaultdict
from collections.abc import Awaitable, Callable, Iterable
from urllib.parse import urlsplit

from .again import again
from .fetch import Answer, Busy, fetch
from .result import Result, State
from .text import as_sent


def judge(link: str, answer: Answer) -> Result:
    if answer.status in (404, 410):
        return Result(link, State.DEAD, f"status {answer.status}")
    if answer.status >= 400:
        return Result(link, State.UNSURE, f"status {answer.status}")
    moved = as_sent(answer.link).rstrip("/") != as_sent(link).rstrip("/")
    return Result(link, State.ALIVE, moved_to=answer.link if moved else None)


async def check(
    links: Iterable[str],
    *,
    fetch: Callable[[str], Awaitable[Answer]] = fetch,
    tell: Callable[[Result], None] | None = None,
    workers: int = 16,
    per_site: int = 2,
    wait: float = 1,
) -> list[Result]:
    """The results in the order of the links. tell() gets each one as soon as it is known."""
    queue: asyncio.Queue[str] = asyncio.Queue(maxsize=workers)
    sites: defaultdict[str, asyncio.Semaphore] = defaultdict(lambda: asyncio.Semaphore(per_site))
    found: dict[str, Result] = {}
    unique = list(dict.fromkeys(links))

    @again(Busy, wait=wait)
    async def ask(link: str) -> Answer:
        async with sites[urlsplit(link).netloc.lower()]:        # held for one request, and not while waiting
            return await fetch(link)

    async def result_of(link: str) -> Result:
        try:
            return judge(link, await ask(link))
        except Busy as error:
            return Result(link, State.UNSURE, str(error))
        except (LookupError, ValueError) as error:              # no such site, or not a link at all
            return Result(link, State.DEAD, str(error))

    async def produce() -> None:
        for link in unique:
            await queue.put(link)
        queue.shutdown()

    async def work() -> None:
        while True:
            try:
                link = await queue.get()
            except asyncio.QueueShutDown:
                return
            found[link] = await result_of(link)
            if tell:
                tell(found[link])

    async with asyncio.TaskGroup() as group:
        group.create_task(produce())
        for _ in range(workers):
            group.create_task(work())
    return [found[link] for link in unique]

# ----- src/dead_links/cli.py -----
"""The command. It only reads, talks, and says how it ended."""
import argparse
import asyncio
import io
import json
import os
import sys
from importlib.metadata import PackageNotFoundError, version
from pathlib import Path

from .core import check
from .result import Result, State
from .text import find_links


def _version() -> str:
    try:
        return version("your-name-dead-links")
    except PackageNotFoundError:
        return "not installed"


def _parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="dead-links", description="Finds the dead links in any text.",
                                     epilog="exit code: 0 all are fine, 1 a link is dead, 2 nothing to check")
    parser.add_argument("files", nargs="*", help="text files; without any, or with -, the text is read from stdin")
    parser.add_argument("--all", action="store_true", help="show the living links too")
    parser.add_argument("--json", action="store_true", help="one line of JSON for each link")
    parser.add_argument("--wait", type=float, default=1, help="seconds before the second try (default: %(default)s)")
    parser.add_argument("--version", action="version", version=f"%(prog)s {_version()}")
    return parser


def _show(result: Result, *, everything: bool, as_json: bool) -> None:
    if result.state is State.ALIVE and not result.moved_to and not everything:
        return
    if as_json:
        row = {"link": result.link, "state": result.state, "reason": result.reason, "moved_to": result.moved_to}
        print(json.dumps(row, ensure_ascii=False), flush=True)
    else:
        print(result, flush=True)


def _run(argv: list[str] | None) -> int:
    parser = _parser()
    args = parser.parse_args(argv)
    if not args.files and sys.stdin.isatty():
        parser.print_help(sys.stderr)
        return 2
    try:
        texts = [sys.stdin.read() if name == "-" else Path(name).read_text(encoding="utf-8") for name in args.files or ["-"]]
    except (OSError, UnicodeDecodeError) as error:
        print(f"dead-links: {error}", file=sys.stderr)
        return 2
    links = find_links("\\n".join(texts))
    if not links:
        print("dead-links: no links in it", file=sys.stderr)
        return 2
    results = asyncio.run(check(links, wait=args.wait, tell=lambda result: _show(result, everything=args.all, as_json=args.json)))
    dead = sum(result.state is State.DEAD for result in results)
    unsure = sum(result.state is State.UNSURE for result in results)
    print(f"dead-links: {len(results)} checked, {dead} dead, {unsure} unsure", file=sys.stderr)
    return 1 if dead else 0


def main(argv: list[str] | None = None) -> int:
    for stream in (sys.stdin, sys.stdout, sys.stderr):
        if isinstance(stream, io.TextIOWrapper):
            stream.reconfigure(encoding="utf-8")
    try:
        return _run(argv)
    except KeyboardInterrupt:
        return 130
    except BrokenPipeError:
        os.dup2(os.open(os.devnull, os.O_WRONLY), sys.stdout.fileno())
        return 1

# ----- tests/test_text.py -----
import doctest
from pathlib import Path

import pytest

import dead_links
from dead_links import find_links
from dead_links.text import as_sent


@pytest.mark.parametrize("text, links", [
    ("See https://a.example/x, and (https://b.example).", ["https://a.example/x", "https://b.example"]),
    ("[a](https://a.example/x_(1)) ![b](https://a.example/b.png)", ["https://a.example/x_(1)", "https://a.example/b.png"]),
    ("[https://a.example](https://b.example/y)", ["https://a.example", "https://b.example/y"]),
    ('<a href="https://a.example/?q=1&b=2">x</a>', ["https://a.example/?q=1&b=2"]),
    ("https://a.example/x#top https://a.example/x#end HTTPS://B.example", ["https://a.example/x", "HTTPS://B.example"]),
    ("راجع https://a.example/صفحة، ثم https://b.example؟", ["https://a.example/صفحة", "https://b.example"]),
    ("ftp://a.example mailto:a@example.com http:// https://. nothing", []),
])
def test_find_links(text, links):
    assert find_links(text) == links


@pytest.mark.parametrize("link, sent", [
    ("https://a.example/x_(1)?q=1&b=a+b%20c#top", "https://a.example/x_(1)?q=1&b=a+b%20c"),
    ("https://a.example/صفحة?q=جدة", "https://a.example/%D8%B5%D9%81%D8%AD%D8%A9?q=%D8%AC%D8%AF%D8%A9"),
    ("http://موقع.example:8000/a", "http://xn--4gbrim.example:8000/a"),
])
def test_as_sent(link, sent):
    assert as_sent(link) == sent


def test_the_example_in_the_readme():
    readme = Path(__file__).parent.parent / "README.md"
    if readme.exists():
        assert doctest.testfile(str(readme), module_relative=False, encoding="utf-8").failed == 0


def test_the_door():
    assert all(hasattr(dead_links, name) for name in dead_links.__all__)

# ----- tests/test_again.py -----
import asyncio

import pytest

from dead_links.again import again


def make(*turns, **options):
    left, slept = list(turns), []

    async def sleep(seconds):
        slept.append(seconds)

    @again(ConnectionError, sleep=sleep, **options)
    async def ask(name):
        """Asks."""
        turn = left.pop(0)
        if isinstance(turn, Exception):
            raise turn
        return f"{name}: {turn}"
    return ask, slept, left


def test_works_at_the_third_try():
    ask, slept, _ = make(ConnectionError(), ConnectionError(), "good", wait=0.5)
    assert asyncio.run(ask("a")) == "a: good"
    assert slept == [0.5, 1]


def test_the_last_error_and_no_sleep_after_it():
    ask, slept, _ = make(ConnectionError("1"), ConnectionError("2"), tries=2)
    with pytest.raises(ConnectionError, match="2"):
        asyncio.run(ask("a"))
    assert slept == [1]


def test_another_error_is_not_tried_again():
    ask, slept, left = make(ValueError(), "good")
    with pytest.raises(ValueError):
        asyncio.run(ask("a"))
    assert left == ["good"] and slept == []


def test_the_name_stays_and_zero_tries_are_refused():
    assert make()[0].__name__ == "ask"
    with pytest.raises(ValueError):
        again(ConnectionError, tries=0)

# ----- tests/test_core.py -----
import asyncio
from collections import Counter

import pytest

from dead_links import Answer, Busy, Result, State, check


def run(links, answers, **options):
    """answers: link -> a status, an error, or a list of them, one for each time that it is asked"""
    asked = Counter()

    async def fetch(link):
        asked[link] += 1
        await asyncio.sleep(0)
        answer = answers.get(link, 200)
        if isinstance(answer, list):
            answer = answer[asked[link] - 1]
        if isinstance(answer, Exception):
            raise answer
        return answer if isinstance(answer, Answer) else Answer(answer, link)
    return asyncio.run(check(links, fetch=fetch, wait=0, **options)), asked


@pytest.mark.parametrize("answer, state, reason", [
    (200, State.ALIVE, ""), (404, State.DEAD, "status 404"), (410, State.DEAD, "status 410"), (403, State.UNSURE, "status 403"),
    (500, State.UNSURE, "status 500"), (Busy("too long"), State.UNSURE, "too long"), (LookupError("no such site"), State.DEAD, "no such site"),
    ([Busy("x"), Busy("x"), 200], State.ALIVE, ""), (ValueError("bad port"), State.DEAD, "bad port"),
])
def test_states(answer, state, reason):
    assert run(["https://a.example/x"], {"https://a.example/x": answer})[0] == [Result("https://a.example/x", state, reason)]


def test_order_doubles_and_moved():
    links = ["https://a.example/3", "https://a.example/1", "https://a.example/3", "https://b.example", "https://c.example/"]
    answers = {"https://c.example/": Answer(200, "https://c.example"), "https://a.example/1": Answer(200, "https://new.example/1"), "https://b.example": Answer(200, "https://b.example/")}
    results, asked = run(links, answers)
    assert [(result.link, result.moved_to) for result in results] == [("https://a.example/3", None), ("https://a.example/1", "https://new.example/1"), ("https://b.example", None), ("https://c.example/", None)]
    assert set(asked.values()) == {1}


def test_an_answer_is_final_and_a_mistake_is_seen():
    assert run(["https://a.example"], {"https://a.example": 404})[1].total() == 1
    with pytest.raises(ExceptionGroup) as error:
        run(["https://a.example"], {"https://a.example": TypeError("a mistake in the code")})
    assert error.group_contains(TypeError)


def test_polite_to_each_site_and_still_fast():
    open_now, most = Counter(), Counter()

    async def fetch(link):
        site = link.split("/")[2].lower()
        for key in (site, "all"):
            open_now[key] += 1
            most[key] = max(most[key], open_now[key])
        await asyncio.sleep(0.01)
        for key in (site, "all"):
            open_now[key] -= 1
        return Answer(200, link)
    links = [f"https://{site}.example/{number}" for number in range(6) for site in ("a", "A", "b", "c")]
    asyncio.run(check(links, fetch=fetch))
    assert (most["a.example"], most["b.example"], most["all"]) == (2, 2, 6)


def test_the_card_is_free_while_it_waits():
    async def fetch(link):
        if link.endswith("busy") and not seen:
            seen.append("busy")
            raise Busy("later")
        seen.append(link[-1])
        return Answer(200, link)
    seen = []
    asyncio.run(check(["https://a.example/busy", "https://a.example/2", "https://a.example/3"], fetch=fetch, per_site=1, wait=0.05))
    assert seen == ["busy", "2", "3", "y"]


def test_told_as_soon_as_known():
    told = []

    async def fetch(link):
        await asyncio.sleep(0.2 if link.endswith("slow") else 0)
        if link.endswith("slow"):
            assert [result.link for result in told] == ["https://b.example/fast"]
        return Answer(200, link)
    results = asyncio.run(check(["https://a.example/slow", "https://b.example/fast"], fetch=fetch, tell=told.append))
    assert told == results[::-1]

# ----- tests/test_cli.py -----
"""The whole command, on a real site on this computer."""
import io
import json
import subprocess
import sys

import pytest

from dead_links.cli import main
from practice_site import PracticeSite


@pytest.fixture(scope="module")
def site():
    with PracticeSite() as site:
        yield site.address


def test_dead_alive_and_the_talk_apart(site, tmp_path, capsys):
    file = tmp_path / "a.md"
    file.write_text(f"{site}/page/1 {site}/missing {site}/shy {site}/closed روابط", encoding="utf-8")
    assert main([str(file), "--wait", "0"]) == 1
    screen = capsys.readouterr()
    assert sorted(screen.out.splitlines()) == [f"dead   {site}/missing (status 404)", f"unsure {site}/closed (status 403)"]
    assert "4 checked, 1 dead, 1 unsure" in screen.err


def test_from_a_pipe_as_json(site, monkeypatch, capsys):
    monkeypatch.setattr("sys.stdin", io.StringIO(f"{site}/page/1 {site}/old {site}/tired"))
    assert main(["--json", "--all", "--wait", "0"]) == 0
    rows = {row["link"]: row for row in map(json.loads, capsys.readouterr().out.splitlines())}
    assert {row["state"] for row in rows.values()} == {"alive"} and len(rows) == 3
    assert rows[f"{site}/old"]["moved_to"] == f"{site}/page/1"


def test_a_moved_link_is_shown_and_a_good_one_is_not(site, monkeypatch, capsys):
    monkeypatch.setattr("sys.stdin", io.StringIO(f"{site}/page/1 {site}/old"))
    assert main(["-"]) == 0
    assert capsys.readouterr().out == f"alive  {site}/old -> {site}/page/1\\n"


@pytest.mark.parametrize("content", [None, b"no links here", b"\\xff\\xfe\\x00"])
def test_nothing_to_check(content, tmp_path, capsys):
    file = tmp_path / "a.txt"
    if content is not None:
        file.write_bytes(content)
    assert main([str(file)]) == 2
    screen = capsys.readouterr()
    assert screen.out == "" and screen.err.startswith("dead-links: ")


def test_easy_on_the_site(monkeypatch, capsys):
    with PracticeSite() as site:
        monkeypatch.setattr("sys.stdin", io.StringIO(" ".join(f"{site.address}/page/{number}" for number in range(8))))
        assert main([]) == 0
        assert site.most == 2, "two at once, and not one after another"
        assert all(key.startswith("HEAD ") for key in site.asked), "the headings are enough"


def test_no_answer_is_not_dead(site, capsys, monkeypatch):
    monkeypatch.setattr("sys.stdin", io.StringIO(f"{site}/rude"))
    assert main(["--wait", "0"]) == 0
    assert capsys.readouterr().out.startswith(f"unsure {site}/rude (")


def test_the_real_command_with_arabic_text(site):
    text = f"راجع {site}/صفحة، ثم {site}/page/صفحة"
    done = subprocess.run([sys.executable, "-m", "dead_links", "--all"], input=text.encode(), capture_output=True)
    lines = sorted(done.stdout.decode().splitlines())
    assert (done.returncode, lines) == (0, sorted([f"alive  {site}/صفحة", f"alive  {site}/page/صفحة"])), done.stderr.decode()`,
  pitfalls: [
    B('حسبت كل رقم فوق 399 ميتاً. أول تشغيل على README مشروع كبير: عشرون «ميتاً»، كلها تعمل في المتصفح، لأن مواقعها ترفض البرامج. ولم يصدقك أحد في الحادي والعشرين، وكان ميتاً حقاً.', 'You counted every number above 399 as dead. The first run on the README of a large project: twenty “dead” ones, all of which work in a browser, because their sites refuse programs. Nobody believed you about the twenty-first, which really was dead.'),
    B('اختباراتك تسأل `https://example.com` الحقيقي. نجحت شهراً، ثم فشلت كلها في صباح انقطع فيه الإنترنت عند GitHub دقيقتين. الاختبار الذي يعتمد على العالم يفشل مع العالم.', 'Your tests ask the real `https://example.com`. They passed for a month, and then all of them failed on a morning when GitHub had no internet for two minutes. A test that depends on the world fails with the world.'),
    B('شغّلته على 400 رابط لموقع واحد بلا حد لكل موقع. حظر الموقع عنوان مكتبك كله، وصار كل رابط فيه «ميتاً» فعلاً، لك وحدك.', 'You ran it on 400 links of a single site, without a limit for each site. The site banned the address of your whole office, and each link in it was now really “dead”, for you alone.'),
    B('نشرت `0.1.0` من حاسوبك «لأول مرة فقط»، ومعها مجلد تجارب فيه تقرير عميل. حذفتها بعد عشر دقائق. النسخ خرجت، والرقم احترق.', 'You published `0.1.0` from your own computer, “just this first time”, and with it went a folder of trials with the report of a client. You deleted it after ten minutes. The copies are out, and the number is gone.')
  ],
  test: [
    Q(B('اختباراتك خضراء، والـ wheel المثبّت ينقصه ملف. أي إعداد كان سيكشفه؟', 'Your tests are green, and a file is missing from the installed wheel. Which setup would have found it?'), [B('`src` مع `uv run pytest`', '`src`, with `uv run pytest`'), B('`python -m pytest` من أعلى المشروع', '`python -m pytest` from the top folder'), B('اختبارات أكثر للملف نفسه', 'More tests for that same file'), B('`sys.path.append("src")` في الاختبارات', 'A `sys.path.append("src")` in the tests')], B('هكذا لا ترى الاختبارات إلا ما ثُبّت. والبقية تضيف مجلدك إلى أماكن البحث.', 'Then the tests see only what was installed. The others add your folder to the places to look in.')),
    Q(B('ما الفرق بين اسم التوزيع واسم الاستيراد؟', 'What is the difference between the distribution name and the import name?'), [B('الأول يُثبَّت، والثاني يُستورد', 'One is installed, the other imported'), B('الأول على PyPI، والثاني على TestPyPI', 'One is on PyPI, the other on TestPyPI'), B('الأول للأمر في الطرفية، والثاني للحزمة نفسها', 'One is the command, the other the package'), B('لا فرق، ويجب أن يتطابقا حرفاً بحرف', 'None, they have to be the same')], B('مثل beautifulsoup4 وbs4. والأفضل أن يتقاربا: saudi-phone وsaudi_phone.', 'Like beautifulsoup4 and bs4. It is best if they are close: saudi-phone and saudi_phone.')),
    Q(B('حزمتك تعمل مع httpx من 0.27. ماذا تكتب؟', 'Your package works with httpx from 0.27 on. What do you write?'), ['`httpx>=0.27`', '`httpx==0.27.0`', '`httpx<=0.27`', '`httpx`'], B('الحد الأدنى الذي جرّبته، والباقي مفتوح. والأرقام الدقيقة في uv.lock لمشروعك أنت.', 'The lower limit that you have tried, and the rest is open. The exact numbers are in the uv.lock of your own project.')),
    Q(B('غيّرت `[project.scripts]`، والأمر الجديد غير معروف. ما السبب؟', 'You changed `[project.scripts]`, and the new command is not known. What is the reason?'), [B('الأمر يُصنع عند التثبيت', 'The command is made at the install'), B('الطرفية تحفظ أسماء الأوامر القديمة', 'The terminal remembers the old names'), B('يجب رفع رقم النسخة أولاً', 'The version has to be raised first'), B('الاسم فيه شرطة لا تقبلها الطرفية', 'The name has a hyphen in it')], B('uv sync تصنعه. أما كود الدوال فيُقرأ من ملفاتك مباشرة.', 'An uv sync makes it. The code of the functions, though, is read straight from your files.')),
    Q(B('`x-2.0-cp313-cp313-win_amd64.whl` وحده موجود، وعندك بايثون 3.14. ماذا يحاول pip؟', 'Only an `x-2.0-cp313-cp313-win_amd64.whl` exists, and you have Python 3.14. What does pip try?'), [B('أن يبني من المصدر', 'To build it from the source'), B('أن يثبّته رغم ذلك', 'To install it anyway'), B('أن ينزّل بايثون 3.13', 'To download Python 3.13'), B('أن ينتظر ملفاً جديداً', 'To wait for a new file')], B('إن وُجد sdist. ومن هنا الجدار الأحمر عن مترجم غير موجود.', 'If there is an sdist. That is where the red wall about a missing compiler comes from.')),
    Q(B('كيف تقرأ `cities.csv` الموجود داخل حزمتك؟', 'How do you read the `cities.csv` that is inside of your package?'), ['`files("pkg").joinpath("cities.csv").read_text()`', '`open("cities.csv").read()`', '`open("src/pkg/cities.csv").read()`', '`Path.cwd().joinpath("cities.csv").read_text()`'], B('الثلاثة الأخرى تبدأ من المجلد الذي يقف فيه المستخدم، لا من الحزمة.', 'The other three start from the folder where the user stands, and not from the package.')),
    Q(B('نص الأمر المطبوع «تم فحص 27 رابطاً». أين يُكتب؟', 'The command says “27 links checked”. Where does this go?'), ['stderr', 'stdout', B('في سطر JSON أخير', 'In a last line of JSON'), B('لا يُطبع أبداً', 'It is never printed')], B('هو كلام للإنسان. ومن يأخذ stdout يريد الروابط وحدها.', 'It is talk for a person. Whoever takes the stdout wants the links alone.')),
    Q(B('الأمر وجد رابطين ميتين. ما رمز الخروج المناسب، ولماذا؟', 'The command found two dead links. Which exit code fits, and why?'), [B('1، كي يتوقف سير العمل', '1, so that a workflow stops'), B('0، لأن الأمر نفسه نجح', '0, as the command itself worked'), B('2، لأنهما رابطان', '2, as there are two of them'), B('130، لأن فيه مشكلة', '130, as there is a problem')], B('هكذا يفشل فحص GitHub ويراه أحد. والعدد يُقال في الناتج، لا في الرمز.', 'Then the check on GitHub fails, and somebody sees it. The number belongs in the output, and not in the code.')),
    Q(B('`dead-links big.md | head -3` يطبع خطأً أحمر بعد الأسطر الثلاثة. أين الإصلاح؟', '`dead-links big.md | head -3` prints a red error after the three lines. Where is it cured?'), [B('`except BrokenPipeError` في `main`', '`except BrokenPipeError` in `main`'), B('`except Exception: pass` حول كل طباعة', '`except Exception: pass` around each print'), B('`flush=False` في كل `print`', '`flush=False` in each `print`'), B('طباعة الناتج كله مرة واحدة في النهاية', 'All of the output at once, at the end')], B('في مكان واحد، ولهذا الخطأ وحده. وإخفاء كل خطأ يخفي ما يهمك.', 'In one place, and for this error alone. If you hide every error, you hide those that matter.')),
    Q(B('الأمر يقرأ العربية من أنبوب على ويندوز، فتصل `Ø§Ù„`. ما السبب؟', 'On Windows, the command reads Arabic text from a pipe and gets `Ø§Ù„`. What is the reason?'), [B('كُتب UTF-8 وقُرئ بترميز آخر', 'Written as UTF-8, read as another'), B('الأنبوب يحذف نصف الحروف', 'The pipe drops half of the letters'), B('الخط لا يعرف العربية', 'The font does not know Arabic'), B('النص مضغوط بصيغة أخرى', 'The text was compressed')], B('لا خطأ يُرفع، وهذا أخطر. stdin.reconfigure(encoding="utf-8") قبل القراءة.', 'No error is raised, which is worse. Use stdin.reconfigure(encoding="utf-8") before you read.'), 'print("Written as UTF-8, read as another" if "\\u0627\\u0644".encode().decode("cp1252") == "\\u00d8\\u00a7\\u00d9\\u201e" else "no")'),
    Q(B('لماذا اختبار واحد يشغّل `python -m dead_links` بـ `subprocess`، والباقي ينادي `main()`؟', 'Why does one test run `python -m dead_links` with a `subprocess`, while the others call `main()`?'), [B('يمر بالترميز والتشغيل الحقيقيين', 'It goes through the real start and encoding'), B('لأنه أسرع من نداء الدالة مباشرة', 'It is faster than to call the function'), B('لأن `capsys` لا تعمل مع `main`', '`capsys` does not work with `main`'), B('كي تُحسب نسبة تغطية أعلى', 'So that the coverage is higher')], B('وهو الذي وجد خطأ الروابط العربية في هذا المشروع. وواحد يكفي، لأنه بطيء.', 'It is the one that found the mistake with the Arabic links in this project. One is enough, as it is slow.')),
    Q(B('أي رابط تسميه «ميتاً»؟', 'Which link do you call “dead”?'), [B('الذي رد بـ 410', 'One that answered with a 410'), B('الذي رد بـ 403', 'One that answered with a 403'), B('الذي انتهت مهلته', 'One that had a timeout'), B('الذي رد بـ 503 ثلاث مرات', 'One with a 503, three times')], B('410 تعني «ذهب ولن يعود». والبقية قد تعمل لإنسان في متصفح، أو بعد ساعة.', 'A 410 means “gone for good”. The others may work for a person in a browser, or in an hour.')),
    Q(B('في المشروع: لماذا `HEAD` أولاً؟', 'In the project: why a `HEAD` first?'), [B('لا يُنزَّل محتوى الصفحة', 'The page itself is not downloaded'), B('كل المواقع تفهمه أكثر من `GET`', 'All sites know it better than `GET`'), B('لا يُحسب في حدود الموقع', 'It does not count for the limits'), B('لأنه يتبع التحويل و`GET` لا يفعل', 'It follows redirects, `GET` does not')], B('العناوين تكفي لمعرفة الحالة. وبعض المواقع لا تفهمه، فنسأل بـ GET بعده.', 'The headings are enough to know the state. Some sites do not understand it, so we ask with a GET after it.')),
    Q(B('في المشروع: أين يقف المزخرف `@again` بالنسبة إلى بطاقة الموقع؟', 'In the project: where does the decorator `@again` stand, compared with the card of the site?'), [B('خارجها: يأخذها لكل محاولة', 'Outside: a card for each try'), B('داخلها: بطاقة لكل المحاولات', 'Inside: one card for all the tries'), B('لا علاقة، فالطابور يحدد الترتيب', 'It makes no difference, the queue decides'), B('خارجها، لأن المزخرفات لا تعمل داخل الدوال', 'Outside, as decorators cannot be used inside')], B('هكذا يُعاد الدور للموقع أثناء الانتظار، ويعمل غيره.', 'So the card goes back while it waits, and another one works.')),
    Q(B('`check(links, fetch=fetch)`: ما فائدة أن تكون `fetch` متغيراً؟', '`check(links, fetch=fetch)`: what is the use of `fetch` being a parameter?'), [B('يُختبر `check` بلا شبكة', '`check` is tested without a network'), B('تعمل `check` أسرع بكثير', '`check` runs much faster'), B('يعرف mypy نوع الناتج', 'mypy then knows the type'), B('يستطيع المستخدم إيقافها', 'The user is able to stop it')], B('دالة مزيفة من ثلاثة أسطر تعطي أي جواب تريده، ومنها ما يصعب صنعه حقيقة.', 'A false function of three lines gives any answer that you want, even those that are hard to get for real.')),
    Q(B('نشرت مفتاحاً في `0.3.0`. ألغيته. ماذا تفعل بالنسخة؟', 'You published a key in `0.3.0`, and have cancelled it. What do you do with the version?'), [B('أسحبها وأنشر `0.3.1`', 'Yank it, and publish a `0.3.1`'), B('أستبدل ملفها بملف نظيف', 'Put a clean file in its place'), B('أحذفها وأنشر `0.3.0` ثانية', 'Delete it, and publish `0.3.0` again'), B('أتركها، فالمفتاح لم يعد يعمل', 'Leave it, as the key is dead')], B('الرقم لا يُستعمل مرتين. والسحب يمنع المثبّت من اختيارها لأحد جديد.', 'The number cannot be used twice. A yank keeps the installer from choosing it for anybody new.')),
    Q(B('شركتك عندها حزمة داخلية `acme-core`. ما الذي يحميها من حزمة غريب بالاسم نفسه على PyPI؟', 'Your company has an inner package `acme-core`. What protects it from the package of a stranger with the same name on PyPI?'), [B('ربط الاسم بفهرس الشركة وحده', 'Tie the name to the company index'), B('رفع رقم نسختها إلى `100.0`', 'Raise its version to `100.0`'), B('استعمال `--extra-index-url` دائماً', 'Always use `--extra-index-url`'), B('تصنيف `Private :: Do Not Upload` فيها', 'A `Private :: Do Not Upload` in it')], B('`[tool.uv.sources]` مع `explicit = true`. والتصنيف يمنع نشر حزمتك أنت، ولا يمنع الغريب.', 'A `[tool.uv.sources]` with `explicit = true`. The classifier stops you from publishing yours, and does not stop the stranger.')),
    Q(B('أي جزء من سير النشر يملك `id-token: write`؟', 'Which job of the release workflow has the `id-token: write`?'), [B('الذي ينشر الملف الجاهز فقط', 'The one that only publishes the box'), B('الذي يشغّل الاختبارات أولاً', 'The one that runs the tests first'), B('كلها، من أعلى الملف مباشرة', 'All, from the top of the file'), B('لا أحد، فالمفتاح في الأسرار', 'None, the key is in the secrets')], B('الاختبارات تشغّل كود غيرك، فلا يقف شيء منه بجانب إذن النشر.', 'No code of others stands next to the permission to publish.')),
    Q(B('أضفت متغيراً `strict` بلا قيمة افتراضية إلى دالة عامة. النسخة `2.3.1`. ما التالية؟', 'You added a parameter `strict` without a default to a public function. The version is `2.3.1`. What is the next?'), ['`3.0.0`', '`2.4.0`', '`2.3.2`', '`2.3.1`'], B('كل نداء قديم يرفع TypeError الآن. أعطه قيمة افتراضية، فيكفي `2.4.0`.', 'Each old call now raises a TypeError. Give it a default, and a `2.4.0` is enough.')),
    Q(B('تحذير `DeprecationWarning` من مكتبة تستعملها أنت. أين تراه بالتأكيد؟', 'A library that you use raises a `DeprecationWarning`. Where are you sure to see it?'), [B('في ناتج pytest', 'In the output of pytest'), B('في كل تشغيل للبرنامج', 'At each run of the program'), B('عند التثبيت بـ uv', 'During the install with uv'), B('في سجل التغييرات عندك', 'In your own changelog')], B('تخفيه بايثون إن جاء النداء من مكتبة. و`filterwarnings = ["error"]` تجعله فشلاً لا يُنسى.', 'Python hides it if the call comes from a library. A `filterwarnings = ["error"]` makes it a failure that nobody forgets.')),
    Q(B('`requires-python = ">=3.12"`، والمصفوفة فيها 3.14 وحدها. ما الذي تعرفه؟', '`requires-python = ">=3.12"`, and the matrix has 3.14 alone. What do you know?'), [B('أنها تعمل على 3.14 فقط', 'That it works on 3.14, and no more'), B('أنها تعمل من 3.12 فما فوق', 'That it works from 3.12 on'), B('أن المثبّت سيمنع 3.13', 'That the installer refuses 3.13'), B('أن 3.12 أبطأ من 3.14', 'That 3.12 is slower than 3.14')], B('الباقي ظن. ميزة واحدة من 3.13، مثل Queue.shutdown، تكفي لكسره.', 'The rest is a guess. One thing from 3.13, like the Queue.shutdown, is enough to break it.')),
    Q(B('سطر السجل: «أعدت كتابة المحرك الداخلي». لمن هذا السطر؟', 'A line in the changelog: “rewrote the inner engine”. Who is it for?'), [B('لك أنت، لا للمستخدم', 'For you, and not for the user'), B('لمن يستعمل الأمر في الطرفية', 'For those who use the command'), B('لمن يحدّث من نسخة قديمة جداً', 'For those with a very old version'), B('لأداة النشر التي تقرؤه', 'For the tool that publishes it')], B('المستخدم يسأل: ماذا سيتغير عندي؟ إن كان الجواب «لا شيء» فلا سطر.', 'The user asks: what changes for me? If the answer is “nothing”, there is no line.')),
    Q(B('من الشهر: دالة `async` تتعثر أحياناً. لماذا لا يعمل معها مزخرف الإعادة العادي من الأسبوع 25؟', 'From the month: an `async` function sometimes fails. Why does the ordinary retry decorator of week 25 not work for it?'), [B('الخطأ يقع عند `await` لا عند النداء', 'The error comes at the `await`, not the call'), B('المزخرفات ممنوعة على الدوال `async`', 'Decorators are not allowed on `async` functions'), B('`functools.wraps` تحذف كلمة `async`', '`functools.wraps` takes the `async` away'), B('الإعادة لا معنى لها بلا خيوط', 'To try again needs threads')], B('النداء يصنع coroutine وينجح دائماً. فالغلاف نفسه يجب أن يكون async وينتظر داخل try.', 'The call makes a coroutine, and always succeeds. So the wrapper itself has to be async, and await inside of the try.'), 'import asyncio\nasync def f(): raise OSError\ntry: c = f(); where = "The error comes at the await, not the call"\nexcept OSError: where = "no"\nc.close(); print(where)'),
    Q(B('من الشهر: `Result` صنف `frozen=True`. ما الذي يمنعه؟', 'From the month: `Result` is a class with `frozen=True`. What does this prevent?'), [B('تغيير حقل بعد الصنع', 'Changing a field after it was made'), B('صنع نسختين متساويتين', 'Making two that are equal'), B('وضعه في مجموعة `set`', 'Putting it into a `set`'), B('قراءته من أكثر من مهمة', 'Reading it from several tasks')], B('ولهذا تمرره بين المهام بلا قفل. وهو يصلح لـ set، بخلاف العادي.', 'That is why you can hand it between tasks without a lock. And it fits into a set, unlike an ordinary one.'), 'from dataclasses import dataclass\n@dataclass(frozen=True)\nclass R: x: int\nr = R(1); ok = R(1) == r and len({r, R(1)}) == 1\ntry: r.x = 2\nexcept AttributeError: print("Changing a field after it was made" if ok else "no")'),
    Q(B('من الشهر: 300 رابط في 30 موقعاً، بطلبين لكل موقع و16 عاملاً، وكل طلب نصف ثانية. كم الوقت تقريباً على الأقل؟', 'From the month: 300 links on 30 sites, two requests for each site and 16 workers, with half a second for each request. About how long does it take at least?'), [B('9.5 ثانية', '9.5 seconds'), B('2.5 ثانية', '2.5 seconds'), B('75 ثانية', '75 seconds'), B('150 ثانية', '150 seconds')], B('الحد هنا العمّال: 300 على 16 تعني 19 جولة، كل منها نصف ثانية. وبلا حد العمّال: عشرة لكل موقع بطلبين، أي 2.5.', 'The workers are the limit here: 300 by 16 is 19 rounds of half a second. Without it: ten for each site, two at a time, is 2.5.'), 'import math\nprint(math.ceil(300 / 16) * 0.5, "seconds")'),
    Q(B('من الشهر: لماذا للطابور `maxsize` والروابط كلها في قائمة أصلاً؟', 'From the month: why does the queue have a `maxsize`, when all of the links are in a list anyway?'), [B('عادة تحميك حين يصير المصدر مولّداً', 'It protects you when a generator comes'), B('لأن الطابور لا يعمل بدونه', 'A queue does not work without it'), B('كي تبدأ الطلبات بترتيب عكسي', 'So that the requests start in reverse'), B('كي لا يتجاوز الموقع طلبين', 'So that a site gets only two')], B('لا يفيد هنا كثيراً، ولا يكلف شيئاً. وغداً يأتي النص من ملف لا نهاية له. وحد الموقع عمل Semaphore.', 'It does not help much here, and costs nothing. Tomorrow the text comes from a file without an end. The limit for a site is the work of the Semaphore.')),
    Q(B('من الشهر: `again` فيها `def again[**P, R](...)`. ماذا يفيد `**P`؟', 'From the month: `again` has a `def again[**P, R](...)`. What is the `**P` for?'), [B('يحفظ متغيرات الدالة المزخرفة', 'It keeps the parameters of the function'), B('يسمح بأي عدد من المزخرفات', 'It allows any number of decorators'), B('يجعل المتغيرات اختيارية كلها', 'It makes all of the parameters optional'), B('يمرر المتغيرات بالاسم وحده', 'It hands parameters on by name alone')], B('فيعرف فاحص الأنواع أن ask بعد الزخرفة تأخذ رابطاً نصياً، كما كانت.', 'So the type checker knows that the decorated ask takes a text, just as before.')),
    Q(B('حزمة داخلية فيها أسماء عملاء. ما الذي يمنع نشرها على PyPI بالخطأ؟', 'An inner package has names of clients in it. What keeps it from being published on PyPI by mistake?'), [B('تصنيف يبدأ بـ `Private ::`', 'A classifier with `Private ::`'), B('`license = "Private"` في الملف', 'A `license = "Private"` in the file'), B('اسم حزمة يبدأ بشرطة سفلية', 'A name that begins with an underscore'), B('ترك حقل `description` فارغاً', 'An empty `description`')], B('PyPI يرفض كل ما فيه تصنيف كهذا. وإضافته سطر واحد.', 'PyPI refuses all that has such a classifier. It is one line to add.')),
    Q(B('وصلت ميزة مقترحة جميلة لكنها خارج هدف الحزمة. ما الأفضل؟', 'Somebody suggests a nice feature that is outside of what the package is for. What is best?'), [B('«لا»، مع طريق آخر لفعلها', '“No”, with another way to do it'), B('إضافتها مخفية بلا توثيق', 'Add it, hidden and undocumented'), B('ترك الرسالة بلا رد', 'Leave the message without an answer'), B('إضافتها كي لا يغضب صاحبها', 'Add it, so that nobody is angry')], B('ستصونها أنت أعواماً. والصمت أسوأ من الرفض المهذب.', 'You will look after it for years. And silence is worse than a polite refusal.')),
    Q(B('أي تجربة تثبت أن الحزمة تعمل عند غيرك؟', 'Which trial proves that the package works for others?'), [B('تثبيت الـ wheel في بيئة نظيفة', 'Install the wheel in a clean place'), B('تشغيل `uv run` في مجلد المشروع', 'An `uv run` in the project folder'), B('نجاح `uv build` بلا أخطاء', 'An `uv build` without errors'), B('استيرادها في محررك', 'An import in your editor')], B('`uv run --isolated --no-project --with dist/….whl`. والباقي يرى ملفاتك.', 'With `uv run --isolated --no-project --with dist/….whl`. The others see your own files.')),
    T(B('أكمل: يثبّت المشروع الحالي وأدواته في بيئته: ‏`uv ____`', 'Complete: it installs this project with its tools into its environment: `uv ____`'), ['sync', 'uv sync'], B('وتثبيته قابل للتعديل: تغيير الكود يظهر فوراً.', 'The install is editable: a change in the code shows at once.')),
    T(B('النسخة `1.0.0rc1`، و`uv version --bump stable`. ما الناتج؟', 'The version is `1.0.0rc1`, and you run `uv version --bump stable`. What is the result?'), ['1.0.0'], B('نسخة التجربة تأتي قبل النهائية، والرقم نفسه.', 'The version to try comes before the final one, with the same number.')),
    T(B('أي رمز خروج يعيده الأمر حين يوقفه المستخدم بـ `Ctrl+C`، بالاتفاق؟', 'Which exit code does a command return, by agreement, when the user stops it with `Ctrl+C`?'), ['130'], B('أمسك KeyboardInterrupt في main، وأعد منها هذا الرقم.', 'Catch the KeyboardInterrupt in main, and return it.')),
    T(B('أكمل: أداة pytest التي تعطيك ما طُبع: ‏`____.readouterr()`', 'Complete the pytest tool that gives you what was printed: `____.readouterr()`'), ['capsys'], B('وفي الناتج `.out` و`.err` منفصلين، فتختبر أين ذهب كل سطر.', 'It has the `.out` and the `.err` apart.')),
    T(B('ما الرقم الذي تعطيه لـ `stacklevel` كي يشير التحذير إلى من نادى دالتك؟', 'Which number do you give to `stacklevel`, so that the warning points at the caller of your function?'), ['2'], B('1 هو سطر warn نفسه، و2 من ناداه. وداخل مزخرف أو دالة مساعدة يزيد واحداً لكل طبقة.', '1 is the line of the warn itself, and 2 its caller. Inside of a helper function, add one for each layer.')),
    T(B('تحت أي عنوان في `CHANGELOG.md` تكتب «دالة clean ستُحذف في 2.0»؟', 'Under which heading of the `CHANGELOG.md` do you write “the function clean will be removed in 2.0”?'), ['Deprecated', '### Deprecated'], B('وحين تُحذف فعلاً في 2.0 تنتقل إلى العنوان Removed.', 'When it is really removed: Removed.')),
    T(B('كم سطراً يطبع هذا؟\n\n```\nlinks = ["https://a.example/x", "https://a.example/x#top", "https://a.example/y"]\nfor link in dict.fromkeys(link.split("#")[0] for link in links):\n    print(link)\n```', 'How many lines does this print?\n\n```\nlinks = ["https://a.example/x", "https://a.example/x#top", "https://a.example/y"]\nfor link in dict.fromkeys(link.split("#")[0] for link in links):\n    print(link)\n```'), ['2'], B('ما بعد # مكان داخل الصفحة نفسها، والصفحة تُسأل مرة واحدة.', 'What comes after the # is a place inside of the same page, and the page is asked for once.'), null, 'links = ["https://a.example/x", "https://a.example/x#top", "https://a.example/y"]\nprint(len(dict.fromkeys(link.split("#")[0] for link in links)))'),
    T(B('أي خيار يجعل uv يختبر بأقدم اعتمادات سمحت بها؟ ‏`uv run --isolated --resolution ____ pytest`', 'Which value makes uv test with the oldest dependencies that you allowed? `uv run --isolated --resolution ____ pytest`'), ['lowest-direct', 'lowest'], B('lowest-direct لما تعتمد عليه أنت مباشرة، وlowest لكل شيء تحته أيضاً.', 'A lowest-direct is for what you depend on yourself, and a lowest for all that is below it too.')),
    O(B('رتّب ما يحدث لرابط واحد رد موقعه بـ 503 ثم 200.', 'Put in order what happens to one link whose site answers with a 503, and then with a 200.'), [B('يأخذ العامل بطاقة الموقع', 'The worker takes the card of the site'), B('يأتي 503 فيُرفع `Busy`', 'A 503 comes, and a `Busy` is raised'), B('تُعاد البطاقة وينام المزخرف', 'The card goes back, and the decorator sleeps'), B('بطاقة ثانية، والرد 200', 'A second card, and the answer is 200'), B('تُنادى `tell` بالنتيجة `alive`', '`tell` is called with the result `alive`')], B('النوم بلا بطاقة. وما يراه المستخدم سطر واحد، أو لا شيء.', 'It sleeps without a card. What the user sees is a single line, or nothing.')),
    O(B('رتّب يوم الإصدار.', 'Put the day of a release in order.'), [B('المصفوفة خضراء', 'The matrix is green'), B('ارفع الرقم وانقل `Unreleased`', 'Raise the number, and move the `Unreleased`'), B('ادمج في `main`', 'Merge into `main`'), B('ادفع الوسم', 'Push the tag'), B('وافق على النشر', 'Approve the publishing'), B('ثبّت من PyPI وجرّب', 'Install it from PyPI, and try it')], B('الوسم على ما دُمج، لا على فرعك. والتجربة الأخيرة على ما يحصل عليه الناس.', 'The tag stands on what was merged, and not on your branch. The last trial is on what people get.')),
    O(B('رتّب الدرجات من الأخف إلى الأثقل لإيصال حزمة إلى غيرك.', 'Put the ways to bring a package to others in order, from the lightest to the heaviest.'), [B('مسار على حاسوبك', 'A path on your computer'), B('Git مع وسم', 'Git, with a tag'), B('فهرس خاص بالشركة', 'A private index of the company'), B('PyPI للجميع', 'PyPI, for everybody')], B('كل درجة تزيد من يعتمد عليك، وما تعد به. قف عند أول ما يكفي.', 'Each rung adds people who depend on you, and things that you promise. Stop at the first that is enough.'))
  ]
};
