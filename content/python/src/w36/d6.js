// Python week 36, day 6 — review of the month, the project of the month (a price assistant: Google Sheets, Telegram and Slack around one table, and ten trials that break things), test bank for the month.
// Checked 2027-01-01 with Python 3.14.10 and httpx 0.29 and 0.28: 69 tests, 74 changes on purpose, 43 wrong programs against play.py, and 500 random weeks.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع الشهر: مساعد الأسعار', 'The project of the month: the price assistant'),
  goal: B('تجمع أدوات الشهر في برنامج لا ينتهي: يقرأ ما كتبه الناس في جدول، ويسأل في Telegram سؤالاً يُجاب بضغطة، ويكتب الجواب في مكانه، ويخبر الفريق في Slack. ثم يعيش عشر تجارب من المتاعب: جدول رُتّب في وسط العمل، وتيار انقطع عند كل خطوة، وخدمة أُغلقت، وليلة لا يصدقها أحد. ثم تختبر نفسك في الشهر كله.',
    'You put the tools of the month together into a program that never ends: it reads what people have written in a table, asks a question in Telegram that takes one press, writes the answer where it belongs, and tells the team in Slack. Then it lives through ten trials of trouble: a table that was sorted in the middle of the work, a power cut at each step, a service that is closed, and a night that nobody should believe. Then test yourself on the whole month.'),
  review: [
    B('لكل خدمة في الخارج ثلاث طرق لتقول «لا»: لاحقاً، ومرفوض، ولا أعرف. اقرأ الجواب نفسه، لا رقمه وحده.', 'Each service outside has three ways to say no: later, refused, and “I do not know”. Read the answer itself, and not only its number.'),
    B('الورقة نافذة وليست قاعدة. اقرأ بأسماء الأعمدة، واكتب بـ `RAW`، وابحث عن الصف قبل الكتابة مباشرة.', 'A sheet is a window, and not a database. Read by the names of the columns, write with `RAW`, and look for the row just before you write.'),
    B('من ضغط؟ رقمه يقول، لا اسمه. وعن أي سؤال؟ وهل ما زال مفتوحاً؟ اكتب الضغطة أولاً، ثم أجب، ثم اعمل.', 'Who has pressed? The number tells you, and not the name. About which question, and is it still open? Write the press down, then answer, and then work.'),
    B('الرسالة تُكتب مع القرار في معاملة واحدة، ومعها الوقت الذي لا ينفع بعده أن تصل. ومكبح على آخر باب.', 'A message is written in one transaction with the decision, and with the time after which it is of no use. And there is a brake on the last door.'),
    B('البرنامج الذي لا ينتهي: سطر لكل يوم، ووقفة لكل جزء وحده، وزر يُسكته ولا يُصمّه، وسؤال «من أنا؟» قبل البداية.', 'A program that never ends: a line for each day, a pause for each part on its own, a switch that makes it silent and not deaf, and the question “who am I?” before the start.'),
    B('الشهر كله في جملة: متصفح يقرأ كما يقرأ الناس، وزيارة لا تؤذي أحداً، وخدمة يرى فيها كل شخص ما له، وسؤال يجيب عنه إنسان بضغطة.', 'The whole month in a sentence: a browser that reads as people read, a visit that harms nobody, a service where each person sees what is theirs, and a question that somebody can answer with one press.')
  ],
  project: B(`
**مساعد الأسعار.** في الليل يزور برنامج الأسبوع 34 المتاجر، وفي الصباح يكون دفتره ممتلئاً. لكن لا أحد يقرأ دفتراً في السابعة صباحاً. لذلك تكتب اليوم \`assistant.py\`:

- في الصباح يقارن جدولك بالدفتر. وحيث يكون متجر أرخص منا، **يصل إلى هدى سؤال في Telegram** ومعه زران.
- تكفي ضغطة واحدة. **يدخل السعر الجديد إلى الجدول**، وتقول ورقة \`Log\` من قرّر، ومتى.
- **يقرأ الفريق رسالة واحدة كل يوم في Slack**، وهي تتغير مع كل قرار.

القطع كلها عندك: اثنا عشر ملفاً من الأيام الماضية، جاهزة ومجرّبة. والجديد هو ما يحدث حين تعيش معاً أسابيع، وبينها بشر. أحدهم يرتّب الجدول وأنت تنتظر الجواب. وينقطع التيار بعد أن خرجت الرسالة، وقبل أن تكتب أنها خرجت. ويُخرج Slack تطبيقك من القناة، ولا يقول ذلك لأحد. وفي ليلة يغيّر متجر صفحته، فيقول دفترك إن كل شيء بريال واحد.

ومعك \`play.py\`: يلعب دور Google وTelegram وSlack وهدى والساعة. فلا تحتاج إلى حساب ولا إلى إنترنت، ويمر أسبوع كامل في ثانية. وفي كل تجربة من عشر يكسر شيئاً. لا يقرأ كودك، بل ينظر إلى الجدول وإلى ما يراه الناس، ويسأل: **هل السعر الصحيح في الخلية الصحيحة؟ هل وصلت رسالة إلى أحد مرتين؟ وإن حدث خلل، فهل عرف به إنسان؟**

ضع \`play.py\` في مجلد جديد مع الملفات التي تحته في القائمة. وهو يعمل في مجلد اسمه \`play\`، ويمسح هذا المجلد في كل مرة. ويحتاج إلى \`httpx\`، وعلى Windows إلى \`tzdata\` أيضاً، ففيها أسماء المناطق الزمنية. وتحتاج اختباراتك إلى \`pytest\`.

\`\`\`
uv add httpx tzdata
uv add --dev pytest
\`\`\`

**القواعد:**

1. مرة كل يوم، بين 7:00 و12:00 بتوقيت الرياض: سؤال واحد عن كل منتج سعره في المتجر أقل من سعرنا. والعبرة بآخر سعر رأيناه، إن كانت آخر زيارة خلال 8 أيام، والصفحة ما زالت موجودة، والمنتج متوفراً.
2. لا ننزل أبداً تحت العمود \`lowest\`. ومنتج كهذا، وسعر ليس رقماً، وصفحة اختفت: لا سؤال عنها، بل سطر للفريق. وما لا يحتاج إلى أحد لا يُذكر.
3. هدى وحدها تقرّر. والجواب الأول هو المعتمد، وفي يومه فقط. وبعد «لا» لا يعود السؤال نفسه حتى يتغير أحد السعرين.
4. يدخل السعر إلى الصف الذي فيه هذا الرمز (\`sku\`) في تلك اللحظة، وبشرط أن يكون السعر القديم ما زال فيه. فإن كان إنسان أسرع منك، فالحق معه.
5. إن منعك الجدول، لأن الصف موجود مرتين أو لأن العمود صار له اسم آخر، فالقرار ينتظر. ويكمل وحده حين يُصلح أحدهم الجدول، لكن ليس في اليوم التالي.
6. أكثر من عشرة أسئلة في صباح واحد، أو ليلة بلا زيارة، أو لا دفتر أصلاً: لا تسأل عن شيء، وقل ذلك. ويكمل البرنامج وحده حين يُصلح أحدهم الأمر، حتى 12:00.
7. ما ترفضه خدمة يصل إلى إنسان عن طريق خدمة أخرى: مرة واحدة، وبكلمات الخدمة نفسها. وكل عشر دقائق تجوز محاولة جديدة.
8. تستطيع هدى وسارة أن تكتبا \`/stop\` و\`/go\`. وبعد \`/stop\` لا يخرج شيء ولا يُكتب شيء، إلا جواباً قصيراً لمن كتب أو ضغط. وما يصل إليك تحفظه. وتشغيل البرنامج من جديد لا يغيّر شيئاً من ذلك. ولكل رسالة منهما جواب خلال عشر ثوانٍ يقول كيف الحال: من كتب «stop!» بلا الخط المائل يجب أن يعرف أن شيئاً لم يتوقف. أما الغريب فلا جواب له أبداً.

**ما يحتاج إليه \`play.py\`، والباقي حر:**

- \`Settings(owner, people, channel, zone, bot, app)\`: ‏\`owner\` رقم من يقرّر، و\`people\` قاموس \`{number: name}\` لكل من يجوز له أن يكتب \`/stop\`.
- \`Assistant(db, book, sheets, telegram, slack, settings, now)\`: اتصال مفتوح مع \`autocommit=True\`، ومسار \`book.sqlite\`، وأدوات الأيام الثلاث، والساعة. وهو يصنع جداوله بنفسه.
- \`.parts()\` هي القاموس الذي تأخذه \`stay_up\`. و\`.check()\` تعيد ما تعيده \`check.check\`: تسأل عن اسمي البوتين، وأعمدة \`Products\`، ووجود ورقة اسمها \`Log\`، والساعة.
- اختيارات الأزرار هي \`yes\` و\`no\`. وفي كل رسالة عن منتج رمزه \`sku\`، وفي السؤال السعران معاً.
- في رسالة الفريق سطر لكل سؤال، فيه رمز المنتج و**كلمة واحدة تقول أين وصل**:

| الكلمة | معناها |
|---|---|
| \`open\` | لم تجب هدى بعد |
| \`waits\` | قالت نعم، ولم يدخل السعر إلى الجدول بعد |
| \`yes\` | قالت نعم، والسعر في الجدول |
| \`no\` | قالت لا |
| \`late\` | لم يخرج السؤال قبل 12:00، أو انتهى يومه بلا جواب |
| \`left\` | قالت نعم، ولم يُكتب السعر: كان إنسان أسرع، أو انتهى اليوم |

**وهنا الفخ الذي يأخذ أكثر الوقت:** أن تُرسل من المكان الذي تقرّر فيه. عندها يجب على كل قرار أن يتذكر رسالتين، وانقطاع تيار بينهما. اعكس الأمر. احفظ الأسئلة في جدول واحد، ومع كل سؤال كلمة تقول أين وصل. والضغطة تغيّر هذه الكلمة فقط. ثم تصنع دالة واحدة **كل** الرسائل من الجدول، وتعيد ذلك في كل دورة. هي تنادي \`post\` بالمفاتيح نفسها، وحيث لم يتغير شيء لا تفعل \`post\` شيئاً. وهكذا لا يُنسى أي تغيير.

**اعمل بهذا الترتيب:**

1. على ورقة: الكلمات الست، وسهم لكل طريق من كلمة إلى أخرى. وبجانب كل سهم: من أو ما الذي يسببه؟
2. \`compare(rows, day)\`: الجدول والدفتر جنباً إلى جنب، وتخرج منها الأسئلة وأسطر الفريق. لا طلب فيها، فاختباراتها سريعة. اكتب الاختبارات أولاً.
3. الصباح والرسائل: \`python play.py --until 1\`.
4. ما يقوله الناس، والطريق إلى الجدول: ثم \`--until 5\`.
5. \`--until 6\`. إن سقطت التجربة عند انقطاع التيار قالت لك عند أي خطوة. اقرأ معاملاتك بصوت عالٍ: ما الذي بين \`BEGIN\` و\`COMMIT\`، وما الذي خارجهما؟
6. \`--until 8\`: من يعرف بالخلل، وعن طريق من؟
7. الباقي، ثم \`python play.py\` كاملاً.

ومع \`python play.py --show 2\` تقرأ ما رآه الناس في التجربة 2. افعل ذلك كثيراً: قد تكون الرسالة صحيحة ولا تفيد أحداً.

**إن أردت المزيد:** شغّله حقاً بحساباتك الثلاثة وبجدول فيه ثلاثة منتجات. تقرأ \`main\` المفاتيح من البيئة، وتسأل \`check()\` أولاً، ثم تنادي \`stay_up\`. أو دع هدى تجيب من Slack أيضاً: الباب في \`hear_slack.py\`، وجدولك يعرف من قبل أن الجواب الأول هو المعتمد.`,
`
**The price assistant.** At night your program of week 34 goes to the shops, and in the morning its book is full. But nobody reads a book at seven in the morning. So today you write \`assistant.py\`:

- In the morning it compares your sheet with the book. Where a shop is cheaper than we are, **Huda gets a question in Telegram**, with two buttons.
- A press is enough. **The price goes into the sheet**, and the tab \`Log\` says who decided it, and when.
- **The team reads one message a day in Slack**, and it changes with each decision.

You have all the parts: twelve files from the days before, ready and tested. What is new is what happens when they live together for weeks, with people in between. Somebody sorts the table while you wait for an answer. The power fails after the message has gone out, and before you could write that down. Slack puts your app out of the channel, and says nothing to anybody. One night a shop changes its page, and your book says that everything costs one riyal.

You get \`play.py\`. It plays Google, Telegram, Slack, Huda and the clock, so you need no account and no internet, and a week goes by in a second. In ten trials it breaks something each time. It does not read your code. It looks at the sheet, and at what people can see, and asks: **is the right price in the right cell? Did anybody get the same message twice? If something was wrong, did a person hear of it?**

Put \`play.py\` into a new folder, with the files that are listed below it. It works in a folder \`play\` and wipes that folder each time. It needs \`httpx\`, and on Windows \`tzdata\` as well, which has the names of the time zones. Your tests need \`pytest\`.

\`\`\`
uv add httpx tzdata
uv add --dev pytest
\`\`\`

**The rules:**

1. Once a day, between 7:00 and 12:00 in Riyadh: for each product whose price at the shop is lower than ours, one question. The last price that we saw counts, if the last visit was within 8 days, the page is still there, and the thing is in stock.
2. Never below the column \`lowest\`. Such a product, a price that is not a number, and a page that is gone: no question, but a line for the team. What needs nobody is not mentioned.
3. Only Huda decides. The first answer counts, and only on the same day. After a no the same question does not come back, until one of the two prices has changed.
4. The price goes into the row that has this \`sku\` at that moment, and only if the old price still stands there. If a person was faster, that person is right.
5. If the sheet does not let you, as a row is there twice or a column has a new name, the decision waits. It goes on by itself when somebody has repaired it, but not on the next day.
6. More than ten questions in one morning, no visit to the shops in the night, or no book: ask nothing, and say so. It goes on by itself when somebody has repaired it, until 12:00.
7. What a service refuses reaches a person through another one: once, and in the words of that service. Every ten minutes it may try again.
8. Huda and Sara can write \`/stop\` and \`/go\`. After \`/stop\` nothing goes out and nothing is written, except for the short answer to whoever wrote or pressed. What comes in is kept. And a new start of the program changes nothing about it. Each text of theirs gets an answer within ten seconds that says how things stand: whoever writes “stop!” without the stroke has to learn that nothing has stopped. A stranger gets no answer at all.

**What \`play.py\` needs, and the rest is free:**

- \`Settings(owner, people, channel, zone, bot, app)\`: \`owner\` is the number of the person who decides, and \`people\` is \`{number: name}\` of all who may write \`/stop\`.
- \`Assistant(db, book, sheets, telegram, slack, settings, now)\`: an open connection with \`autocommit=True\`, the path of \`book.sqlite\`, the three tools of the days before, and the clock. It makes its own tables.
- \`.parts()\` is the dictionary for \`stay_up\`. And \`.check()\` gives back what \`check.check\` gives: it asks for the names of both bots, the columns of \`Products\`, a tab with the name \`Log\`, and the clock.
- The choices of the buttons are \`yes\` and \`no\`. Each message about a product has its \`sku\`, and the question has both prices.
- In the message for the team there is one line for each question, with its \`sku\` and **one word for where it stands**:

| The word | It means |
|---|---|
| \`open\` | Huda has not answered yet |
| \`waits\` | Huda said yes, and it is not in the sheet yet |
| \`yes\` | Huda said yes, and it is in the sheet |
| \`no\` | Huda said no |
| \`late\` | the question did not go out by 12:00, or its day is over without an answer |
| \`left\` | Huda said yes, and it was not written: a person was faster, or the day was over |

**There is a trap that costs the most time:** sending from the place where you decide. Then each decision has to think of two messages, and of a power cut between them. Do it the other way round. Keep the questions in one table, with one word for where each of them stands. A press changes only this word. And one function makes **all** messages from the table, in each round again. It calls \`post\` with the same keys, and where nothing is different, \`post\` does nothing. So no change can be forgotten.

**Work in this order:**

1. On paper: the six words, and an arrow for each way from one to another. Next to each arrow: who or what causes it?
2. \`compare(rows, day)\`: the sheet and the book, side by side, and out come the questions and the lines for the team. It makes no request, so its tests are quick. Write them first.
3. The morning and the messages: \`python play.py --until 1\`.
4. What people say, and the way into the sheet: then \`--until 5\`.
5. \`--until 6\`. If a trial falls at a power cut, it says at which step. Read your transactions aloud: what stands between \`BEGIN\` and \`COMMIT\`, and what does not?
6. \`--until 8\`: who hears of it, and through whom?
7. The rest, and then the whole of \`python play.py\`.

With \`python play.py --show 2\` you read what people saw in trial 2. Do that often: a message can be right and still be of no use to anybody.

**If you want more:** run it for real, with your own three accounts and a sheet of three products. \`main\` reads the keys from the environment, asks \`check()\` first, and then calls \`stay_up\`. Or let Huda answer in Slack as well: \`hear_slack.py\` has the door, and your table already knows that the first answer decides.`),
  data: `# ----- play.py -----
"""play.py: ten trials for your price assistant. It plays Google, Telegram, Slack, Huda and the clock, and breaks things. No account, and no internet.
python play.py            only some trials: python play.py --until 3            what people saw in one of them: python play.py --show 2"""
import argparse
import copy
import logging
import shutil
import sqlite3
import sys
from collections.abc import Callable
from datetime import datetime, timedelta
from pathlib import Path
from time import monotonic
from zoneinfo import ZoneInfo

import httpx

from play_google import PlayGoogle
from play_slack import PlaySlack, reads
from play_tg import PlayTelegram
from sheets import HOME, Sheets
from slackline import Slack, slack
from stay import stay_up
from tg import Telegram, telegram

PLAY, ZONE = Path(__file__).resolve().parent / "play", ZoneInfo("Asia/Riyadh")
HUDA, SARA, STRANGER, TOKEN = 1001, 1002, 666, "1:only-for-the-play"
DUNE, PALM = "http://127.0.0.1:8401/product/", "http://127.0.0.1:8402/item/"
PRODUCTS = [["SKU", "Name", "Price", "Lowest", "Watch", "Who buys it"],
            ["P-101", "Chair", 250, 200, DUNE + "1", "Omar"], ["P-102", "Lamp <b> & shade", 1140.35, 900, PALM + "2", "Omar"],
            ["P-103", "Sofa", 1800, 1700, DUNE + "3", "Sami"], ["P-104", "Shelf", "12,50", 10, DUNE + "4", "Sami"], ["P-105", "Mirror", 120, 100, "", "Sami"],
            ["P-106", "Rug", 340, 300, DUNE + "6", "Omar"], ["P-107", "Clock", 95, 80, DUNE + "7", "Omar"], ["P-108", "Vase", 60, 50, DUNE + "8", "Omar"]]
# address: (what we saw, and when), the last visit, and when the page went away. A visit that finds nothing new leaves no row in \`seen\`.
BOOK = {DUNE + "1": ([("2026-12-30", 25500, 1), ("2027-01-04", 23900, 1)], "2027-01-04", None), PALM + "2": ([("2026-12-28", 109949, 1)], "2027-01-02", None),
        DUNE + "3": ([("2027-01-04", 165000, 1)], "2027-01-04", None), DUNE + "4": ([("2027-01-04", 1100, 1)], "2027-01-04", None), DUNE + "6": ([("2027-01-03", 31000, 0)], "2027-01-03", None),
        DUNE + "7": ([("2026-12-20", 8500, 1)], "2027-01-02", "2027-01-02"), DUNE + "8": ([("2027-01-01", 6500, 1)], "2027-01-03", None)}
SCHEMA = """CREATE TABLE product (id INTEGER PRIMARY KEY, shop TEXT NOT NULL, url TEXT NOT NULL UNIQUE, name TEXT NOT NULL, first_seen TEXT NOT NULL, last_seen TEXT NOT NULL,
    missed INTEGER NOT NULL DEFAULT 0, gone_on TEXT, etag TEXT NOT NULL DEFAULT '', every REAL NOT NULL DEFAULT 1, due TEXT NOT NULL) STRICT;
CREATE TABLE seen (product INTEGER NOT NULL REFERENCES product (id), day TEXT NOT NULL, halalas INTEGER NOT NULL, stock INTEGER NOT NULL, PRIMARY KEY (product, day)) STRICT;
CREATE TABLE event (day TEXT NOT NULL, product INTEGER NOT NULL REFERENCES product (id), what TEXT NOT NULL, before TEXT, now TEXT, PRIMARY KEY (day, product, what)) STRICT;"""


def at(text: str) -> float:
    """“04 07:00” is Monday, 4 January 2027, at seven in Riyadh."""
    return datetime.fromisoformat(f"2027-01-{text}").replace(tzinfo=ZONE).timestamp()


class PowerCut(BaseException):
    """No \`except Exception\` can catch this, as nothing catches a power cut."""


class Disk(sqlite3.Connection):
    """A database on a computer whose power can fail before each sentence that writes."""
    world: "World | None" = None

    def execute(self, sql: str, *values) -> sqlite3.Cursor:
        return self.watched(super().execute, sql, *values)

    def executemany(self, sql: str, *values) -> sqlite3.Cursor:
        return self.watched(super().executemany, sql, *values)

    def watched(self, does: Callable[..., sqlite3.Cursor], sql: str, *values) -> sqlite3.Cursor:
        if self.world and self.world.dead:
            raise PowerCut
        if not self.world or sql.lstrip()[:6].upper() not in ("INSERT", "UPDATE", "DELETE", "REPLAC", "COMMIT"):
            return does(sql, *values)
        number, before = self.world.step(), self.total_changes
        answer = does(sql, *values)
        if self.total_changes > (before if sql.lstrip()[:6].upper() != "COMMIT" else self.world.changes):
            self.world.matters.add(number)                         # a sentence that changes nothing is not worth a power cut
        if not self.in_transaction:
            self.world.changes = self.total_changes
        return answer


class World:
    """All that is outside of your program."""

    def __init__(self, name: str, products: list[list] = PRODUCTS, book: dict = BOOK, start: str = "04 06:55") -> None:
        self.time, self.folder, self.book, self.patience = at(start), PLAY / name, copy.deepcopy(book), monotonic() + 90
        self.steps, self.cut, self.dead, self.rounds, self.changes = 0, 0, False, 0, 0
        self.matters: set[int] = set()                             # the steps at which something happened
        self.closed: dict[str, float] = {}                         # who does not answer, and until when
        self.sent: list[tuple[float, str, str]] = []               # each request that changed something: when, to whom, and what
        self.questions: set[int] = set()                           # the messages that have buttons, or had some
        self.google = PlayGoogle({"Products": copy.deepcopy(products), "Log": []}, clock=self.clock)
        self.telegram = PlayTelegram(TOKEN, (HUDA, SARA), clock=self.clock)
        self.slack = PlaySlack({"C-PRICES": True}, clock=self.clock)
        self.folder.mkdir(parents=True)
        self.night("2027-01-04")
        self.start()

    def clock(self) -> float:
        return self.time

    def sleep(self, seconds: float) -> None:
        self.time += seconds

    def step(self) -> int:
        """The power may fail here. Returns the number of the step."""
        self.steps += 1
        if self.steps == self.cut:
            self.dead = True
            raise PowerCut
        return self.steps

    def line(self, name: str, play: Callable[[httpx.Request], httpx.Response]) -> httpx.MockTransport:
        def request(question: httpx.Request) -> httpx.Response:
            number = self.step()                                   # before it has left us
            self.time += 0.3
            if self.time < self.closed.get(name, 0):
                raise httpx.ConnectError("closed", request=question)
            answer = play(question)
            what = question.url.path.rsplit("/", 1)[1]
            if question.method == "POST" and what not in ("getMe", "getUpdates", "auth.test", ""):
                self.sent.append((self.time, name, what))
                self.matters |= {number, number + 1}
                self.questions |= {one["id"] for one in self.telegram.messages if one["buttons"]}
            self.step()                                            # it was done, and we never hear of it
            return answer
        return httpx.MockTransport(request)

    def night(self, day: str, **prices: int) -> None:
        """The program of week 34 was in the shops. prices: P_101=23900"""
        for sku, price in prices.items():
            address = next(row[4] for row in PRODUCTS if row[0] == sku.replace("_", "-"))
            self.book[address] = ([*self.book[address][0], (day, price, 1)], day, None)
        file = self.folder / "book.sqlite"
        file.unlink(missing_ok=True)
        db = sqlite3.connect(file)
        db.executescript(SCHEMA)
        for number, (address, (seen, last, gone)) in enumerate(self.book.items(), 1):
            shop = "dune" if address.startswith(DUNE) else "palm"
            db.execute("INSERT INTO product (id, shop, url, name, first_seen, last_seen, gone_on, due) VALUES (?, ?, ?, ?, ?, ?, ?, ?)", (number, shop, address, f"thing {number}", seen[0][0], last, gone, last))
            db.executemany("INSERT INTO seen VALUES (?, ?, ?, ?)", [(number, *one) for one in seen])
        db.execute("INSERT INTO product (shop, url, name, first_seen, last_seen, due) VALUES ('dune', ?, 'a thing that we do not sell', ?, ?, ?)", (DUNE + "999", day, day, day))
        db.commit()
        db.close()

    def start(self) -> None:
        """Your program starts, or starts again, with the database that it has left behind."""
        from assistant import Assistant, Settings
        self.dead, self.changes = False, 0
        self.db = sqlite3.connect(self.folder / "assistant.sqlite", autocommit=True, factory=Disk)
        self.db.execute("PRAGMA synchronous = OFF")                # only here, so that the play is quick
        settings = Settings(owner=str(HUDA), people={str(HUDA): "Huda", str(SARA): "Sara"}, channel="C-PRICES", zone="Asia/Riyadh", bot="price_play_bot", app="price_assistant")
        self.assistant = Assistant(self.db, self.folder / "book.sqlite", Sheets(httpx.Client(base_url=HOME, transport=self.line("google", self.google)), "play"),
                                   Telegram(telegram(TOKEN, self.line("telegram", self.telegram))), Slack(slack("xoxb-play", self.line("slack", self.slack))), settings, self.clock)
        self.db.world = self

    def stop(self) -> None:
        self.db.close()                                            # what was not committed is gone

    def run(self, until: str, pause: float = 5) -> None:
        end, self.rounds = at(until), 0

        def over() -> bool:
            self.rounds += 1
            if self.rounds > 400_000:
                raise SystemExit("\\na part of your program says again and again that there is more to do, and there is nothing")
            if monotonic() > self.patience:
                raise SystemExit("\\nthis has taken a minute and a half, and it should take seconds. Does your program make a new message in each round, as its key is never the same?")
            return self.time >= end
        stay_up(self.assistant.parts(), over, pause, self.clock, self.sleep)

    # ----- what people do, and what they see -----
    def huda(self) -> list[dict]:
        """What our bot has sent to Huda. \`text\` is what can be read on the phone."""
        return [one | {"text": PlayTelegram.shown(one)["text"].replace(",", "")} for one in self.telegram.messages if one["ours"] and one["chat"] == HUDA]

    def asked(self, sku: str) -> list[dict]:
        """The questions about a product. They are recognised by their buttons, even when these are gone again."""
        return [one for one in self.huda() if sku in one["text"] and one["id"] in self.questions]

    def press(self, sku: str, choice: str, who: int = HUDA, seconds: float = 0) -> None:
        for one in self.asked(sku)[::-1]:
            for data in one["buttons"]:
                if data.split(":")[0] == choice:
                    self.telegram.press(who, one["id"], data)
                    return
        raise LookupError(f"Huda has no button “{choice}” for {sku}")

    def cell(self, sku: str, name: str = "price") -> list[object]:
        """What stands in the sheet, in each row with this sku."""
        names, *rows = self.google.tabs["Products"]
        column = [str(one).strip().lower() for one in names].index(name)
        return [row[column] for row in rows if sku in row]

    def team(self) -> list[str]:
        return [reads(one["text"]).replace(",", "") for one in self.slack.messages]

    def word(self, sku: str) -> str:
        """Where the question stands, in the last message for the team."""
        line = next((line for line in (self.team() or [""])[-1].splitlines() if sku in line), "")
        return next((word for word in ("open", "waits", "late", "left", "yes", "no") if f" {word} " in f" {line.replace('*', ' ').replace('.', ' ').replace(':', ' ').replace(',', ' ')} "), line or "nothing")


class Trial:
    def __init__(self) -> None:
        self.wrong: list[str] = []
        self.world: World | None = None

    def check(self, right: object, message: str) -> None:
        if not right:
            self.wrong.append(message)


def others(world: World, *but: str) -> list[list]:
    """The sheet without the prices of some products, to see whether anything else has changed."""
    names, *rows = world.google.tabs["Products"]
    return [names, *([value for value, name in zip(row, names) if name != "Price"] if set(but) & set(map(str, row)) else row for row in rows)]


def trials():
    yield "1. a quiet morning"
    trial = Trial()
    world = trial.world = World("1")
    found = world.assistant.check()
    trial.check(tuple(map(list, found)) == ([], []), f"all is well, and check() says {found}")
    world.run("04 06:59")
    trial.check(not world.huda() and not world.team(), "it is not seven yet, and somebody was called")
    before = copy.deepcopy(world.google.tabs["Products"])
    world.run("04 07:03")
    for sku, ours, theirs in (("P-101", "250.00", "239.00"), ("P-102", "1140.35", "1099.49")):
        messages = world.asked(sku)
        trial.check(len(messages) == 1, f"at 07:03 Huda has {len(messages)} questions about {sku}, and not one")
        if messages:
            trial.check(ours in messages[0]["text"] and theirs in messages[0]["text"], f"{sku}: the question does not have both prices, {ours} and {theirs}: {messages[0]['text']!r}")
            trial.check({data.split(":")[0] for data in messages[0]["buttons"]} == {"yes", "no"}, f"{sku}: the buttons are {list(messages[0]['buttons'])}. Their choices should be yes and no")
            trial.check(world.word(sku) == "open", f"{sku}: nobody has answered, and the team reads “{world.word(sku)}”, and not “open”")
    trial.check("Lamp <b> & shade" in "".join(one["text"] for one in world.huda()) and "Lamp <b> & shade" in "".join(world.team()), "the name of P-102 has strange signs in it, and people do not see it as it is")
    reasons = {"P-103": "the other price is below our lowest", "P-104": "nobody can read our price", "P-105": "there is nothing to compare it with", "P-106": "it is sold out there", "P-107": "its page is gone", "P-108": "it is dearer there"}
    for sku, why in reasons.items():
        trial.check(not world.asked(sku), f"{sku}: {why}, and Huda is asked about it")
    trial.check(len(world.huda()) == 2, f"Huda has {len(world.huda())} messages, and two products have a question")
    trial.check(len(world.team()) == 1, f"the team has {len(world.team())} messages, and not one")
    for sku, why in reasons.items():
        told, needed = any(sku in text for text in world.team()), sku in ("P-103", "P-104", "P-107")
        trial.check(told == needed, f"{sku}: {why}, and the team {'does not hear of it' if needed else 'has to read about it'}")
    world.run("04 12:30", 60)
    trial.check(len(world.huda()) == 2 and len(world.team()) == 1, f"by half past twelve, Huda has {len(world.huda())} messages, and the team {len(world.team())}: nothing had happened")
    trial.check(world.google.tabs["Products"] == before, "nobody has decided anything, and the sheet is different")
    world.time = at("05 06:55")
    world.night("2027-01-05")
    world.run("05 07:03")
    trial.check(len(world.asked("P-101")) == 2, "nobody had answered, and the question did not come again the next morning")
    trial.check(not any(one["buttons"] for one in world.asked("P-101")[:1]), "the question of yesterday still has its buttons")
    world.google.tabs["Products"][0][2] = "Price SAR"
    world.telegram.me = None
    world.telegram.does["getMe"] = lambda body: PlayTelegram.yes({"id": 2, "is_bot": True, "username": "another_bot"})
    world.closed["slack"] = at("05 08:00")
    wrong, closed = world.assistant.check()
    trial.check(len(wrong) == 2 and len(closed) >= 1 and "another_bot" in "".join(wrong) and "price" in "".join(wrong), f"another bot, a column with a new name, and a Slack that is closed: check() says {(wrong, closed)}")
    yield trial

    yield "2. Huda answers"
    trial = Trial()
    world = trial.world = World("2")
    world.run("04 07:03")
    rest = others(world, "P-101")
    world.press("P-101", "yes")
    world.press("P-102", "no")
    world.run("04 07:04")
    trial.check(world.cell("P-101") == [239] and not isinstance(world.cell("P-101")[0], str), f"a minute after the yes, the price of P-101 in the sheet is {world.cell('P-101')}, and not the number 239")
    trial.check(others(world, "P-101") == rest, "something else in the sheet has changed, too")
    trial.check(len(world.telegram.notes) == 2 and all(world.telegram.notes) and not world.telegram.spinning, f"two buttons were pressed. Notes: {world.telegram.notes}, still spinning: {len(world.telegram.spinning)}")
    trial.check(not any(one["buttons"] for one in world.huda()), "both are decided, and there are still buttons")
    trial.check([world.word("P-101"), world.word("P-102")] == ["yes", "no"], f"yes and no, and the team reads {[world.word('P-101'), world.word('P-102')]}")
    trial.check(len(world.huda()) == 2 and len(world.team()) == 1, f"new messages were sent, instead of changing the old ones: {len(world.huda())} for Huda, {len(world.team())} for the team")
    line = next((row for row in world.google.tabs["Log"] if "P-101" in row), [])
    trial.check("Huda" in line and 239 in line and 250 in line, f"the tab Log does not say who has decided about P-101, with both prices: {line}")
    world.time = at("05 06:55")
    world.night("2027-01-05")
    world.run("05 07:03")
    trial.check(len(world.huda()) == 2, "yes and no were said yesterday, nothing has changed since, and Huda is asked again")
    world.time = at("06 06:55")
    world.night("2027-01-06", P_102=104900)
    world.run("06 07:03")
    trial.check(len(world.asked("P-102")) == 2, "P-102 has become even cheaper there. That is a new question, and it did not come")
    yield trial

    yield "3. three times, a stranger, and yesterday"
    trial = Trial()
    world = trial.world = World("3")
    world.run("04 07:03")
    message = (world.asked("P-101") or [{"id": 1, "buttons": {"yes:1": ""}}])[0]
    good = next(iter(message["buttons"]))
    world.press("P-101", "yes", STRANGER)
    world.telegram.writes(STRANGER, "/start", "Huda")
    world.press("P-101", "yes", SARA)
    world.run("04 07:04")
    trial.check(world.cell("P-101") == [250] and world.word("P-101") == "open", "somebody who is not Huda has decided about a price")
    trial.check(not any(one["ours"] and one["chat"] == STRANGER for one in world.telegram.messages), "a stranger has got an answer")
    for data in ("", "maybe:1", "yes", "yes:", "yes:abc", "yes:99999", "yes:-1", "yes:1:1", "no:1 OR 1=1"):
        world.telegram.press(HUDA, message["id"], data)
    world.run("04 07:05")
    trial.check(world.cell("P-101") == [250] and world.word("P-101") == "open" and world.word("P-102") == "open", "a button that you never made has decided something")
    world.telegram.press(HUDA, message["id"], good)
    world.telegram.press(HUDA, message["id"], good)
    world.telegram.press(HUDA, message["id"], good.replace("yes", "no"))
    world.run("04 07:06")
    trial.check(world.cell("P-101") == [239] and world.word("P-101") == "yes", f"yes, yes, and then no: the first one decides. The price is {world.cell('P-101')}, and the team reads “{world.word('P-101')}”. Or did a strange button stop you for good?")
    trial.check(not world.telegram.spinning - {"1", "2"}, f"{len(world.telegram.spinning - {'1', '2'})} buttons of Huda are still spinning")
    world.time = at("05 00:20")
    before = len(world.sent)
    world.press("P-102", "yes")
    world.run("05 00:30")
    trial.check(world.cell("P-102") == [1140.35], "it is after midnight, and the yes to a question of yesterday has changed a price")
    trial.check(len(world.sent) > before and not world.telegram.spinning - {"1", "2"}, "the button of yesterday is still spinning")
    yield trial

    yield "4. the table is not where it was"
    trial = Trial()
    world = trial.world = World("4")
    world.run("04 07:03")
    tab = world.google.tabs["Products"]
    tab[1:] = sorted((["", "", *row] for row in tab[1:]), key=lambda row: row[3])
    tab[0] = ["", "", *tab[0]]
    tab.insert(3, [])
    before = copy.deepcopy(tab)
    world.press("P-101", "yes")
    world.press("P-102", "yes")
    world.run("04 07:05")
    wanted = [[{"P-101": 239, "P-102": 1099.49}.get(row[2], row[4]) if len(row) > 2 and column == 4 else value for column, value in enumerate(row)] for row in before]
    trial.check([world.cell("P-101"), world.cell("P-102")] == [[239], [1099.49]], f"somebody has sorted the table and put in two columns. The prices are {world.cell('P-101')} and {world.cell('P-102')}, and not 239 and 1099.49")
    trial.check(tab == wanted, "a price went into the wrong cell")
    yield trial

    yield "5. somebody was faster"
    trial = Trial()
    world = trial.world = World("5")
    world.run("04 07:03")
    tab = world.google.tabs["Products"]
    tab[2][2] = 1120                                               # by hand, and after the question
    tab.append([*tab[1]])                                          # a new chair, and nobody has changed the sku yet
    world.press("P-101", "yes")
    world.press("P-102", "yes")
    world.run("04 07:10")
    trial.check(world.cell("P-102") == [1120] and world.word("P-102") == "left", f"a person has written 1120 meanwhile. Now it is {world.cell('P-102')}, and the team reads “{world.word('P-102')}”, and not “left”")
    trial.check(world.cell("P-101") == [250, 250] and world.word("P-101") == "waits", f"P-101 is in two rows, with the prices {world.cell('P-101')}, and the team reads “{world.word('P-101')}”, and not “waits”")
    tab.pop()
    tab[0][2] = "Price SAR"
    world.run("04 07:30", 20)
    trial.check(tab[1][2] == 250 and world.word("P-101") == "waits", f"the column with the price has another name now, and the team reads “{world.word('P-101')}”, and not “waits”")
    tab[0][2] = "Price"
    world.run("04 07:45", 20)
    trial.check(world.cell("P-101") == [239] and world.word("P-101") == "yes", f"a person has repaired the sheet. A quarter of an hour later, P-101 is {world.cell('P-101')}, and the team reads “{world.word('P-101')}”")
    world.time = at("05 06:55")
    world.night("2027-01-05", P_101=23000)
    world.run("05 07:03")
    tab.append([*tab[1]])
    world.press("P-101", "yes")
    world.run("05 07:10")
    world.time = at("06 05:00")
    world.run("06 05:01")
    tab.pop()
    world.run("06 05:30", 20)
    trial.check(world.cell("P-101") == [239], "the yes of yesterday could not be written yesterday. Today it is too old, and it was written all the same")
    yield trial

    yield "6. the power fails, at each step"
    trial = Trial()

    def evening(name: str, cut: int) -> World:
        world = World(name, [PRODUCTS[0], PRODUCTS[1], PRODUCTS[5]], start="04 06:59")
        world.cut = cut
        for until in ("04 07:07", "04 07:20"):                     # a message that was in the air when the power failed is tried again after five minutes
            while world.time < at(until):
                try:
                    world.run(until, 20)
                except PowerCut:
                    world.stop()
                    world.time += 40                               # and then the computer comes back
                    world.start()
            if until == "04 07:07":
                world.press("P-101", "yes")
        world.stop()
        return world
    world = trial.world = evening("6", 0)
    steps, twice = sorted(world.matters), 0
    for cut in steps:
        where = f"the power failed at step {steps.index(cut) + 1} of {len(steps)}"
        try:
            world = evening(f"6-{cut}", cut)
        except LookupError as error:
            trial.check(False, f"{where}, before the yes, and seven minutes later {error}")
            break
        asked, rows = len(world.asked("P-101")), sum("P-101" in row for row in world.google.tabs["Log"])
        twice += asked - 1
        right = world.cell("P-101") == [239] and world.cell("P-105") == [120] and world.word("P-101") == "yes" and not world.asked("P-101")[-1]["buttons"]
        trial.check(right and asked < 3 and len(world.team()) < 3 and rows == 1, f"{where}. At the end the price is {world.cell('P-101')}, the team reads “{world.word('P-101')}”, questions: {asked}, rows in the log: {rows}")
        if trial.wrong:
            trial.world = world
            break
        shutil.rmtree(world.folder)
    trial.check(twice <= 2, f"in {twice} of {len(steps)} cases Huda had the question twice. It cannot be helped in the one gap between the sending and the writing down, and that gap has two steps")
    yield trial

    yield "7. Telegram is closed"
    trial = Trial()
    world = trial.world = World("7")
    world.closed["telegram"] = at("04 09:00")
    world.run("04 08:59", 20)
    trial.check(len(world.team()) == 1 and world.word("P-101") == "open", "Telegram is closed, and the team in Slack does not read about this morning")
    world.run("04 09:15")
    trial.check([len(world.asked("P-101")), len(world.asked("P-102"))] == [1, 1], f"Telegram is open again for a quarter of an hour, and there are {len(world.asked('P-101'))} and {len(world.asked('P-102'))} questions, and not one each")
    world.press("P-101", "yes")
    world.run("04 09:16")
    trial.check(world.cell("P-101") == [239], "after that, a yes does not work any more")
    world = trial.world = World("7b")
    world.closed["telegram"] = at("04 13:00")
    world.run("04 13:30", 30)
    trial.check(not world.asked("P-101"), "a question of the morning came at one o'clock. By then nobody waits for it")
    trial.check(world.word("P-101") == "late", f"Huda never got the question, and the team reads “{world.word('P-101')}”, and not “late”")
    yield trial

    yield "8. somebody says no"
    trial = Trial()
    world = trial.world = World("8")
    world.slack.channels["C-PRICES"] = False                       # somebody has put our app out of the channel
    world.run("04 07:10")
    told = [one["text"] for one in world.huda() if "not_in_channel" in one["text"]]
    trial.check(len(told) == 1, f"Slack does not let us in, and Huda has {len(told)} messages with its words: not_in_channel")
    world.press("P-101", "yes")
    world.run("04 07:30", 20)
    trial.check(world.cell("P-101") == [239], "Slack says no, and so the sheet does not work either")
    tries = sum(name == "slack" for _, name, _ in world.sent)
    trial.check(tries <= 8, f"Slack has said no, and within half an hour it was asked {tries} times")
    world.slack.channels["C-PRICES"] = True
    world.run("04 07:45", 20)
    trial.check(len(world.team()) == 1 and world.word("P-101") == "yes", f"our app was invited again. A quarter of an hour later the team has {len(world.team())} messages, and reads “{world.word('P-101')}”")
    trial.check(sum("not_in_channel" in one["text"] for one in world.huda()) == 1, "Huda has heard of the same trouble more than once")
    world = trial.world = World("8b")
    world.google.shared = False
    world.run("04 07:40", 20)
    told = [one["text"] for one in world.huda() if "permission" in one["text"]]
    trial.check(len(told) == 1, f"nobody shares the sheet with us any more, and Huda has {len(told)} messages with the words of Google: permission")
    world.google.shared = True
    world.run("04 07:55", 20)
    trial.check(len(world.asked("P-101")) == 1, f"the sheet is shared again. A quarter of an hour later, Huda has {len(world.asked('P-101'))} questions about P-101")
    world = trial.world = World("8c")
    world.telegram.token = "1:a-new-one"                           # somebody has changed the key, and has not told us
    world.run("04 07:10")
    trial.check("Unauthorized" in "".join(world.team()[-1:]), "Telegram does not know our key any more. Huda cannot hear of that, and the team does not read the word of Telegram: Unauthorized")
    yield trial

    yield "9. a night that nobody should believe"
    trial = Trial()
    many = [PRODUCTS[0], *([f"Q-{n}", f"Thing {n}", 100 + n, 10, f"{DUNE}{1000 + n}", "Omar"] for n in range(400))]
    world = trial.world = World("9", many, {f"{DUNE}{1000 + n}": ([("2026-12-30", 11000 + n * 100, 1), ("2027-01-04", 5000 + n, 1)], "2027-01-04", None) for n in range(400)})
    world.run("04 08:10", 10)
    trial.check(len(world.huda()) == 1 and not world.huda()[0]["buttons"], f"400 prices fell by half in one night. Huda should get one message without buttons, and has {len(world.huda())}")
    trial.check(len(world.team()) == 1 and len(world.team()[0]) < 3000, f"the team should get one message that a person can read, and has {len(world.team())} with {sum(map(len, world.team()))} letters")
    world = trial.world = World("9b", start="05 06:55")
    world.run("05 07:10")
    trial.check(not world.asked("P-101"), "nobody was in the shops this night, and Huda is asked about the prices of yesterday")
    trial.check(len(world.huda()) == 1 and len(world.team()) == 1, f"nobody was in the shops this night. Huda has {len(world.huda())} messages about that, and the team {len(world.team())}. Each should have one")
    world.night("2027-01-05")                                      # Omar has started it by hand
    world.run("05 07:25", 20)
    trial.check(len(world.asked("P-101")) == 1 and world.word("P-101") == "open" and len(world.team()) == 1, f"ten past seven the book was there. A quarter of an hour later, Huda has {len(world.asked('P-101'))} questions about P-101, and the team reads “{world.word('P-101')}” in {len(world.team())} messages")
    yield trial

    yield "10. /stop and /go"
    trial = Trial()
    world = trial.world = World("10")
    world.run("04 07:03")
    world.telegram.writes(SARA, "Stop it, please!", "Sara")
    world.run("04 07:04")
    world.telegram.writes(SARA, "/stop", "Sara")
    world.run("04 07:05")
    answers = [one for one in world.telegram.messages if one["ours"] and one["chat"] == SARA]
    trial.check(answers and answers[0]["at"] < at("04 07:04"), "Sara has written “Stop it, please!”. That is not /stop, and nothing has stopped. Without an answer, Sara does not know that")
    trial.check(len(answers) == 2 and answers[1]["at"] - at("04 07:04") < 11 and answers[0]["text"] != answers[1]["text"], f"then Sara has written /stop, and there should be an answer within ten seconds that says so. Sara can read: {[one['text'] for one in answers]}")
    before = len(world.sent)
    world.press("P-101", "yes")
    world.telegram.writes(STRANGER, "/go", "Sara")
    world.run("04 07:10")
    world.stop()
    world.start()                                                  # somebody starts the computer again
    world.run("04 07:20", 20)
    sent = [what for _, _, what in world.sent[before:] if what != "answerCallbackQuery"]
    trial.check(world.cell("P-101") == [250] and not sent, f"it was stopped, and still: the price is {world.cell('P-101')}, and out went {sent}")
    trial.check(not world.telegram.spinning, "the button of Huda is spinning, as nobody has answered the press")
    world.telegram.writes(HUDA, "/go", "Huda")
    world.run("04 07:22")
    trial.check(world.cell("P-101") == [239] and world.word("P-101") == "yes", f"/go, and two minutes later the yes of 07:05 is not in the sheet: {world.cell('P-101')}, and the team reads “{world.word('P-101')}”")
    world = trial.world = World("10b")
    world.telegram.writes(HUDA, "/stop", "Huda")
    world.run("04 08:30", 20)
    trial.check(not world.asked("P-101") and not world.team(), "it was stopped before seven, and called people all the same")
    world.telegram.writes(HUDA, "/go", "Huda")
    world.run("04 08:35")
    trial.check(len(world.asked("P-101")) == 1, "/go at half past eight, and the question of this morning does not come")
    trial.check(TOKEN not in (PLAY / "assistant.log").read_text(encoding="utf-8"), "the token of the bot is in the log")
    yield trial


def show(world: World) -> None:
    """What people saw."""
    everything = [(one["at"], "Huda" if one["chat"] == HUDA else str(one["chat"]), "<-" if one["ours"] else "->", PlayTelegram.shown(one)["text"] + "".join(f"  [{label}]" for label in one["buttons"].values())) for one in world.telegram.messages]
    everything += [(one["at"], "the team", "<-", reads(one["text"])) for one in world.slack.messages]
    for when, who, way, text in sorted(everything, key=lambda one: one[0]):
        print(f"   {datetime.fromtimestamp(when, ZONE):%d %H:%M:%S} {who:8} {way} " + text.replace("\\n", "\\n" + " " * 27))
    for row in world.google.tabs["Log"]:
        print("   in the tab Log:", row)


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    parser = argparse.ArgumentParser()
    parser.add_argument("--until", type=int, default=10)
    parser.add_argument("--show", type=int, default=0)
    options = parser.parse_args()
    shutil.rmtree(PLAY, ignore_errors=True)
    PLAY.mkdir()
    logging.basicConfig(filename=PLAY / "assistant.log", level=logging.INFO, encoding="utf-8", format="%(levelname)s %(message)s")
    good = total = 0
    for step in trials():
        if isinstance(step, str):
            if total == max(options.until, 1):
                break
            print(f"{step:42}", end="", flush=True)
            continue
        total += 1
        good += not step.wrong
        print("good" if not step.wrong else "\\n   - " + "\\n   - ".join(step.wrong[:4]))
        if options.show == total and step.world:
            show(step.world)
    print(f"\\n{good} of {total} trials")
    sys.exit(good < total)

# outside.py: copy the one of day 1
# sheets.py: copy the one of day 1
# play_google.py: copy the one of day 1
# slackline.py: copy the one of day 2
# play_slack.py: copy the one of day 2
# tg.py: copy the one of day 3
# listen.py: copy the one of day 3
# play_tg.py: copy the one of day 3
# outbox.py: copy the one of day 4
# clock.py: copy the one of day 5
# stay.py: copy the one of day 5
# check.py: copy the one of day 5
# commands
python play.py
# expected answers
1. a quiet morning                        good
2. Huda answers                           good
3. three times, a stranger, and yesterday good
4. the table is not where it was          good
5. somebody was faster                    good
6. the power fails, at each step          good
7. Telegram is closed                     good
8. somebody says no                       good
9. a night that nobody should believe     good
10. /stop and /go                         good

10 of 10 trials`,
  doneIf: [
    B('`play.py` يقول `10 of 10 trials`.', '`play.py` says `10 of 10 trials`.'),
    B('اختباراتك تعمل بلا شبكة في ثوانٍ، وفيها واحد لكل من هذه: رمز في صفين، ونص مكان السعر، وصفحة اختفت، وسعر تحت `lowest`.', 'Your tests need no network and take seconds, and there is one for each of these: a sku in two rows, a text in place of a price, a page that is gone, and a price below `lowest`.'),
    B('قطعت التيار بيدك في اختبار، بعد أن دخل السعر إلى الورقة وقبل أن تكتب ذلك عندك: كُتب السعر مرة واحدة، وصارت الكلمة `yes`.', 'In a test you cut the power yourself, after the price had gone into the sheet and before you had noted it: the price was written once, and the word became `yes`.'),
    B('لا كلمة عن Slack أو Telegram في `compare`، ولا في المكان الذي تتغير فيه كلمة السؤال.', 'There is no word about Slack or Telegram in `compare`, or in the place where the word of a question changes.'),
    B('أعطيت مخرجات `--show 8` لشخص لا يبرمج، وسألته: ماذا حدث، وماذا ستفعل الآن؟ فعرف الجواب.', 'You gave what `--show 8` prints to somebody who does not write programs, and asked: what has happened, and what would you do now? That person knew.'),
    B('بجانب الكود `RUNBOOK.md` و`KEYS.md`، وقد جرّب شخص آخر سطراً من الأول بلا مساعدتك.', 'Next to the code there are a `RUNBOOK.md` and a `KEYS.md`, and somebody else has tried one line of the first without your help.')
  ],
  solution: B(`الحل أدناه جُرّب كما هو: 69 اختباراً في ثوانٍ، ثم \`play.py\` كاملاً: 10 تجارب من 10. ثم غيّرنا الكود عمداً 74 مرة، تغييراً واحداً في كل مرة، فكُشفت كلها. وبعد ذلك عاش 500 أسبوع صنعها النرد: أسعار، وضغطات، وجداول يرتّبها أحدهم، وخدمات تُغلق، و1,123 انقطاعاً للتيار. لم يدخل الجدول سعر لم توافق عليه هدى في اليوم نفسه، وكان ما يقرؤه الناس دائماً هو ما في القاعدة.

**اقرأه بهذا الترتيب:** الجدول \`question\` أولاً، ومعه كلماته الست. ثم \`compare\`: عمَّ نسأل؟ ثم \`press\`، وهي تغيّر كلمة واحدة، ثم \`write\`، وهي تُدخل السعر إلى الورقة. ثم \`tell\`، وهي القلب: كل الرسائل تُصنع فيها. وأخيراً \`parts\` و\`turn\`: من يعمل بعد \`/stop\`، ومن لا يعمل؟

ولاحظ:

- **الضغطة تغيّر كلمة واحدة، لا أكثر.** أما الرسالة، وسطر الفريق، والخلية، وورقة \`Log\`، فكلها تتبع القاعدة، وكل منها في وقته. فإن كان Slack مغلقاً لم يعطّل ذلك الورقة.
- **\`tell\` تصنع كل الرسائل في كل دورة**، ومنها رسائل الشهر الماضي. و\`post\` تقارن، ولا تفعل شيئاً إن كانت الرسالة كما هي. ومع 290 سؤالاً يستغرق ذلك 9 أجزاء من ألف من الثانية.
- **الصباح معاملة واحدة:** الأسئلة، وأسطر الفريق، والسطر الذي يقول «تمّ عمل اليوم». والورقة تُقرأ قبل أن تبدأ المعاملة.
- **\`write\` تسأل سؤالين في آخر لحظة:** أين الصف الآن، وماذا فيه؟ السعر القديم: اكتب. السعر الجديد موجود من قبل: كنا هنا قبل أن ينقطع التيار. شيء آخر: كان إنسان أسرع.
- **القرار الذي لا يمر يتنحى جانباً.** يأخذ موعداً بعد خمس دقائق، ويأتي دور الذي بعده.
- **\`turn\` تتذكر ما سمعه كل جزء ما دام الأمر كذلك.** و\`tell\` تصنع منه تنبيهاً واحداً لكل سبب، وفيه قائمة بكل ما يوقفه هذا السبب.
- **الأجوبة القصيرة لا تمر من \`outbox\`.** هناك من ينتظرها، حتى بعد \`/stop\`. وانقطاع التيار يضيّع جواباً كهذا، ولا ضرر: من ينتظر يكتب مرة ثانية.
- **\`halalas\` لا تأخذ إلا رقماً، وتقرّبه.** فالحاسوب يرى أن 1140.35 × 100 يساوي 114034.99999999999، و\`int\` تجعله 114034.

**وما لم نره حتى لعبنا به.** كانت الاختبارات كلها ناجحة، وكان \`play.py\` يقول 10 من 10. ثم قرأنا بـ \`--show\` ما رآه الناس، وجلسنا أمام البوت مرة في مكان هدى ومرة في مكان سارة. فوجدنا في حلنا نحن خمسة أشياء ليست جيدة:

1. كتبت سارة «stop» بلا الخط المائل. لم يتوقف شيء، ولم يقل البوت شيئاً. والآن لكل رسالة جواب: «I am at work. To stop me, write /stop».
2. بعد \`/stop\` من سارة ضغطت هدى زراً، فقرأت فقط أن سارة أوقفت البوت. فهل وصلت الضغطة؟ الآن تبدأ الملاحظة بكلمة «Thank you».
3. لم يجد \`--check\` أي خلل، فطبع سطراً فارغاً. أهذا جيد أم سيئ؟ الآن يقول «All is well.»
4. لم تعد الورقة مشتركة معنا. سمع ذلك جزءان من البرنامج، فوصل إلى هدى تنبيهان لسبب واحد.
5. فشل برنامج الليل، وشغّله أحدهم من جديد في الثامنة. لكن صباحنا كان قد كتب في السابعة «تمّ عمل اليوم». والآن ينتظر الدفتر حتى الظهر.

لا خطأ في الحساب في أي من هذه الخمسة. كلها عن إنسان ينتظر ولا يعرف. ولن تجد أشياء كهذه إلا حين تجلس في مكانه.

**من البرامج الخاطئة، وما قاله \`play.py\` فيها:**

- **يحفظ رقم الصف في الصباح.** «رتّب أحدهم الجدول وأضاف عمودين. دخل سعر إلى الخلية الخطأ.» كتب البرنامج السعر فوق رمز منتج.
- **يكتب ولا ينظر إلى ما في الخلية.** كان أحدهم قد كتب 1120، وبعد دقيقة صار فيها 1099.49، وقرأ الفريق «yes».
- **يكتب السعر، ولا يسأل بعد انقطاع التيار هل هو هناك.** «انقطع التيار عند الخطوة 26 من 42. السعر 239، والفريق يقرأ \`left\`.» ظن البرنامج أن ما كتبه هو بنفسه كتبه إنسان.
- **يضيف سطراً إلى \`Log\` بدل أن يصنعها من القاعدة.** «انقطع التيار عند الخطوة 29 من 42.» قرار واحد، وسطران عنه.
- **يقبل الضغطة من أي أحد.** «قرّر في السعر شخص ليس هدى.» كان الزر يعمل، ولم يسأل أحد من ضغطه.
- **يأخذ اليوم من ساعة الخادم.** كانت الواحدة بعد منتصف الليل في الرياض، وما زال الخادم في الأمس، فقُبلت «نعم» عن سؤال الأمس وتغيّر السعر.
- **يصدّق كل ليلة.** نزلت 400 سعر إلى النصف في ليلة، فوصل إلى هدى 40 سؤالاً في 70 دقيقة. ولولا المكبح من اليوم الرابع لوصل 400.
- **لا يفهم إلا \`/stop\`.** كتبت سارة «Stop it, please!»، فلم يتوقف شيء، ولم يقل لها أحد ذلك.

ولم تكن التجارب نفسها جيدة من أول مرة. نجح أمامها برنامج يكتب \`int(price * 100)\`، لأن أسعارنا كلها كانت من النوع السهل. لذلك ثمن المصباح الآن 1140.35. وبرنامج آخر كان يصنع في كل دورة رسالة بمفتاح جديد، فظلت \`play.py\` تدور بلا نهاية. والآن تتوقف بعد دقيقة ونصف وتقول لماذا. فمن يكتب تجربة عليه أن يجرّبها على برامج خاطئة.

**ما ليس فيه:** إن انقطع التيار في اللحظة التي تلي خروج السؤال وصل إلى هدى مرتين، لأن الجدول يقول \`sending\` ولا أحد يعرف أكثر. وبين \`find\` و\`write\` قد يكون إنسان أسرع منا بطرفة عين. وإن كانت في خلية السعر معادلة حلّ محلها رقم. وشخص واحد يقرّر، فقبل الإجازة يكتب أحدهم رقماً آخر في \`settings.json\`. والبرنامج يتبع غيره فقط: لا يعرف كم يكلّف التوصيل عند المتجر الآخر، ولا هل تتسابقان في خفض السعر حتى لا يربح أحد. لهذا يضغط إنسان على الزر، ولهذا وُجد العمود \`lowest\`.`,
`The solution below was tried as it is: 69 tests in a few seconds, and then the whole of \`play.py\`: 10 trials of 10. Then we changed the code on purpose 74 times, one change at a time, and each of them was found. After that it lived through 500 weeks that were made with dice: prices, presses, tables that somebody sorts, services that close, and 1,123 power cuts. No price came into the sheet to which Huda had not said yes on the same day, and what people read was always what stood in the database.

**Read it in this order:** the table \`question\` first, with its six words. Then \`compare\`: what do we ask? Then \`press\`, which changes one word, and \`write\`, which brings the price into the sheet. Then \`tell\`, the heart of it: all messages are made there. And at last \`parts\` and \`turn\`: who works after a \`/stop\`, and who does not?

Notice:

- **A press changes one word, and that is all.** The message, the line for the team, the cell and the tab \`Log\` follow from the database, each in its own time. So a Slack that is closed does not hold up the sheet.
- **\`tell\` makes all messages in each round**, those of the last month, too. \`post\` compares, and does nothing if a message looks as before. With 290 questions this takes 9 thousandths of a second.
- **The morning is one transaction:** the questions, the lines for the team, and the line that says “today is done”. The sheet is read before it begins.
- **\`write\` asks two things at the last moment:** where is the row now, and what stands in it? The old price: write. The new one already: we were here before the power failed. Something else: a person was faster.
- **A decision that does not get through steps aside.** It gets a new time, five minutes later, and the next one has its turn.
- **\`turn\` remembers what a part has heard, as long as it is so.** \`tell\` makes one alarm of it for each cause, with a list of all that it stops.
- **The answers to people do not go through the \`outbox\`.** Somebody is waiting for them, even after a \`/stop\`. A power cut loses such an answer, and that does no harm: whoever is waiting writes again.
- **\`halalas\` takes nothing but a number, and rounds it.** For a computer 1140.35 × 100 is 114034.99999999999, and \`int\` makes 114034 of it.

**What we did not see until we played with it.** All of the tests were good, and \`play.py\` said 10 of 10. Then we read with \`--show\` what people had seen, and sat down in front of the bot, once as Huda and once as Sara. Five things in our own solution were not good:

1. Sara wrote “stop”, without the stroke. Nothing stopped, and the bot said nothing. Now each text gets an answer: “I am at work. To stop me, write /stop”.
2. After the \`/stop\` of Sara, Huda pressed a button, and read only that Sara had stopped the bot. Had the press arrived? Now the note says “Thank you” first.
3. \`--check\` had found nothing, and printed an empty line. Is that good, or bad? Now it says “All is well.”
4. The sheet was not shared with us any more. Two parts of the program heard it, and Huda got two alarms for one cause.
5. The program of the night had failed, and somebody ran it again at eight. But our morning had written “today is done” at seven. Now it waits for the book, until noon.

There is no wrong sum in any of these five. They are about a person who is waiting, and does not know. You find such things only when you sit down in the chair of that person.

**Some of the wrong programs, and what \`play.py\` said about them:**

- **It saves the number of the row in the morning.** “Somebody has sorted the table and put in two columns. A price went into the wrong cell.” The program had written a price over the sku of a product.
- **It writes, and does not look at what is in the cell.** Somebody had written 1120. A minute later the cell had 1099.49 in it, and the team read “yes”.
- **It writes the price, and after a power cut it does not ask whether it is there.** “The power failed at step 26 of 42. The price is 239, the team reads \`left\`.” The program took its own work for that of a person.
- **It adds a line to \`Log\`, and does not make the tab from the database.** “The power failed at step 29 of 42.” One decision, and two lines about it.
- **It takes a press from anybody.** “Somebody who is not Huda has decided about a price.” The button worked, and nobody asked who had pressed it.
- **It takes the day from the clock of the server.** In Riyadh it was after midnight, and the server was still in yesterday, so a yes to a question of yesterday changed a price.
- **It believes any night.** 400 prices fell by half in one night, and within 70 minutes Huda had 40 questions. Without the brake of day four there would have been 400.
- **It understands nothing but \`/stop\`.** Sara wrote “Stop it, please!”. Nothing stopped, and nobody told Sara.

The trials themselves were not good the first time. A program with \`int(price * 100)\` got through, as all of our prices were of the easy kind. That is why the lamp costs 1140.35 now. Another program made a message with a new key in each round, and \`play.py\` went on and on. Now it stops after a minute and a half, and says why. Whoever writes a trial has to try it on programs that are wrong.

**What is not in it:** if the power fails in the moment after a question has gone out, Huda gets it twice, as the table says \`sending\` and nobody knows more. Between \`find\` and \`write\` a person may still be faster, by the blink of an eye. If there is a formula in the cell of the price, a number takes its place. Only one person decides, so before a holiday somebody writes another number into \`settings.json\`. And the program only follows: it does not know what the delivery costs at the other shop, or whether the two of you run down the price until nobody earns anything. That is why a person presses the button, and why there is a column \`lowest\`.`),
  solutionCode: `# ----- assistant.py -----
"""assistant.py: the price assistant. In the morning it compares our sheet with the book of the night, and asks Huda in Telegram where a shop is cheaper than we are.
What Huda decides goes into the sheet, and the team has one message for each day in Slack.
python assistant.py            stays up                    python assistant.py --check            changes nothing, and says what is wrong"""
import json
import logging
import os
import sqlite3
import sys
import time
from collections.abc import Callable, Iterator
from contextlib import closing, contextmanager
from dataclasses import dataclass
from datetime import date, datetime, timedelta
from datetime import time as hour
from functools import partial
from pathlib import Path
from zoneinfo import ZoneInfo

import check
import clock
import listen
import outbox
import slackline
import tg
from outside import Later, Refused
from sheets import Sheets, google
from stay import stay_up, stop_politely

TABLES = (clock.TABLE, outbox.TABLE, listen.TABLE, """CREATE TABLE IF NOT EXISTS question (
    number INTEGER PRIMARY KEY, day TEXT NOT NULL, sku TEXT NOT NULL, name TEXT NOT NULL, shop TEXT NOT NULL, ours INTEGER NOT NULL, theirs INTEGER NOT NULL,
    state TEXT NOT NULL DEFAULT 'open' CHECK (state IN ('open', 'waits', 'yes', 'no', 'late', 'left')),
    who TEXT NOT NULL DEFAULT '', at TEXT NOT NULL DEFAULT '', note TEXT NOT NULL DEFAULT '', due REAL NOT NULL DEFAULT 0, UNIQUE (day, sku)) STRICT""",
          "CREATE TABLE IF NOT EXISTS remark (day TEXT NOT NULL, text TEXT NOT NULL, PRIMARY KEY (day, text)) STRICT",
          "CREATE TABLE IF NOT EXISTS kept (name TEXT PRIMARY KEY, value TEXT NOT NULL) STRICT")
NEEDED = {"sku", "name", "price", "lowest", "watch"}
FROM, TO, MANY, FRESH = hour(7), hour(12), 10, 8                   # when we ask, how many questions a person answers, and how many days a price is good for


@dataclass(frozen=True)
class Settings:
    owner: str                                                     # gets the questions, and is the only one who decides
    people: dict[str, str]                                         # may stop it and start it: {"1001": "Huda", "1002": "Sara"}
    channel: str
    zone: str = "Asia/Riyadh"
    bot: str = "price_play_bot"                                    # who we should be, at Telegram and at Slack
    app: str = "price_assistant"


def halalas(value: object) -> int | None:
    """250 → 25000. None, if there is no number in the cell."""
    return round(value * 100) if isinstance(value, int | float) and not isinstance(value, bool) and value > 0 else None


def riyals(amount: int) -> str:
    return f"{amount / 100:,.2f}"


def words(one: sqlite3.Row, safe: Callable[[str], str], bold: str) -> str:
    """One question, and where it stands. Huda reads it, and the team does."""
    then = {"open": f"Do we take {riyals(one['theirs'])}, too?", "late": "There was no answer in time.", "no": f"{one['who']}, {one['at']}.", "yes": f"{one['who']}, {one['at']}. It is in the sheet.",
            "waits": f"{one['who']}, {one['at']}: yes. But {one['note'] or 'it is not in the sheet yet'}.", "left": f"{one['who']}, {one['at']}: yes. But {one['note']}."}[one["state"]]
    return f"{bold.format(safe(one['sku']))} {safe(one['name'])}: {riyals(one['ours'])} here, {riyals(one['theirs'])} at {safe(one['shop'])}. {bold.format(one['state'])}. {safe(then)}"


@contextmanager
def together(db: sqlite3.Connection) -> Iterator[None]:
    """All of it, or nothing."""
    db.execute("BEGIN IMMEDIATE")
    try:
        yield
        db.execute("COMMIT")
    except BaseException:
        db.execute("ROLLBACK")
        raise


class Assistant:
    def __init__(self, db: sqlite3.Connection, book: Path, sheets: Sheets, telegram: tg.Telegram, slack: slackline.Slack, settings: Settings, now: Callable[[], float] = time.time) -> None:
        self.db, self.book, self.sheets, self.telegram, self.slack, self.settings, self.now = db, book, sheets, telegram, slack, settings, now
        self.replies: list[Callable[[], object]] = []              # short answers for a person who is waiting
        self.refused: dict[str, str] = {}                          # {part: what it heard}, as long as it is so
        self.tried = 0.0
        for table in TABLES:
            db.execute(table)

    def parts(self) -> dict[str, Callable[[], object]]:
        """For stay_up. After /stop only the first three get their turn: they listen and write down, and nothing leaves the house but a short answer."""
        always = {"listen": self.listen, "reply": self.reply, "tell": self.tell}
        running = {"morning": self.morning, "write": self.write, "log": self.log, "send": self.send}
        return {name: partial(self.turn, name, part, name in always) for name, part in (always | running).items()}

    def turn(self, name: str, part: Callable[[], object], always: bool) -> object:
        if not always and self.kept("stopped"):
            return None
        try:
            done = part()
        except Refused as error:                                   # only a person can repair this, so a person has to hear of it
            self.refused[name] = str(error)
            raise
        self.refused.pop(name, None)
        return done

    def check(self) -> tuple[list[str], list[str]]:
        return check.check({"Telegram": (self.telegram.who, self.settings.bot), "Slack": (self.slack.who, self.settings.app),
                            "the tab Products": (lambda: check.missing(self.sheets, "Products", NEEDED), []), "the tab Log": (lambda: check.missing(self.sheets, "Log", set()), []),
                            "the clock": (lambda: check.clock(self.slack.line, self.now()), "right"), "the book": (self.book.exists, True)})

    # ----- small things -----
    def here(self) -> datetime:
        """The time of the people, and not of the server."""
        return datetime.fromtimestamp(self.now(), ZoneInfo(self.settings.zone))

    def kept(self, name: str) -> str:
        return (self.db.execute("SELECT value FROM kept WHERE name = ?", (name,)).fetchone() or ("",))[0]

    def keep(self, name: str, value: str) -> None:
        self.db.execute("INSERT OR REPLACE INTO kept VALUES (?, ?)", (name, value))

    def questions(self, where: str, *values: object) -> list[sqlite3.Row]:
        cursor = self.db.cursor()
        cursor.row_factory = sqlite3.Row
        return cursor.execute(f"SELECT * FROM question WHERE {where}", values).fetchall()

    # ----- in the morning: what do we ask? -----
    def morning(self) -> None:
        day = clock.due(self.db, "morning", FROM, TO, self.settings.zone, self.now())
        if day is None:
            return
        questions, remarks = self.compare(self.sheets.rows("Products"), day)
        with together(self.db):                                    # the line for this day, and all that belongs to it
            clock.mark(self.db, "morning", day, self.now())
            self.db.executemany("INSERT INTO question (day, sku, name, shop, ours, theirs) VALUES (?, ?, ?, ?, ?, ?)", [(day.isoformat(), *question) for question in questions])
            self.db.executemany("INSERT OR IGNORE INTO remark VALUES (?, ?)", [(day.isoformat(), remark) for remark in remarks])

    def compare(self, rows: list[dict], day: date) -> tuple[list[tuple], list[str]]:
        """Our sheet and the book of the night, side by side. Returns the questions, and what the team should know. Refused: a person has to repair something first."""
        if gone := NEEDED - set(rows[0] if rows else []):
            raise Refused(f"the tab Products has no column {', '.join(sorted(gone))}")
        if not self.book.exists():
            raise Refused(f"there is no {self.book.name}")
        questions, remarks, skus = [], [], [str(row["sku"]).strip() for row in rows]
        with closing(sqlite3.connect(self.book)) as book:
            last = book.execute("SELECT max(last_seen) FROM product").fetchone()[0]
            if last != day.isoformat():
                raise Refused(f"nobody was in the shops this night, and the book ends on {last}")
            for sku, row in zip(skus, rows):
                ours, lowest, watch = halalas(row["price"]), halalas(row["lowest"]), str(row["watch"]).strip()
                seen = book.execute("""SELECT shop, halalas, stock FROM product JOIN seen ON seen.product = product.id
                    WHERE url = ? AND gone_on IS NULL AND last_seen >= ? ORDER BY day DESC LIMIT 1""", (watch, (day - timedelta(days=FRESH)).isoformat())).fetchone()
                if skus.count(sku) > 1 or not sku:
                    remarks.append(f"{sku or 'no sku'}: {skus.count(sku)} rows")
                elif ours is None or lowest is None:
                    remarks.append(f"{sku}: I cannot read {row['price']!r} and {row['lowest']!r} as prices")
                elif watch and seen is None:
                    remarks.append(f"{sku}: no fresh price at {watch}")
                elif not watch or not seen[2] or seen[1] >= ours or self.questions("sku = ? AND ours = ? AND theirs = ? AND state = 'no'", sku, ours, seen[1]):
                    continue                                       # nobody to compare with, or sold out there, or not cheaper, or Huda has said no to just this
                elif seen[1] < lowest:
                    remarks.append(f"{sku}: {seen[0]} has {riyals(seen[1])}, and our lowest is {riyals(lowest)}")
                else:
                    questions.append((sku, str(row["name"]), seen[0], ours, seen[1]))
        if len(questions) > MANY:
            raise Refused(f"more than {MANY} prices are below ours after one night. I do not believe it. Look at the shops and at the book")
        return questions, [f"Products: {len(rows)}. Questions: {len(questions)}.", *remarks]

    # ----- what people say -----
    def listen(self) -> int:
        return listen.listen(self.telegram, self.db, self.hear, 5, self.now)

    def hear(self, db: sqlite3.Connection, news: dict[str, str]) -> None:
        """One piece of news, inside of the transaction of listen.py. It changes our tables, and notes down the answer."""
        name, word = self.settings.people.get(news["who"]), news["text"].strip().lower()
        if name is None:
            logging.warning("a stranger: %s", news["who"])         # who hears nothing
        elif news["answer"]:
            self.replies.append(partial(self.telegram.thanks, news["answer"], self.press(news, name)))
        else:                                                      # every text gets an answer: whoever writes “stop!” has to learn that nothing has stopped
            if word in ("/stop", "/go"):
                self.keep("stopped", f"{name} has stopped me at {self.here():%H:%M}. To go on, write /go" if word == "/stop" else "")
            self.replies.append(partial(self.telegram.say, news["who"], self.kept("stopped") or "I am at work. To stop me, write /stop"))

    def press(self, news: dict[str, str], name: str) -> str:
        """The first answer decides, and only on its own day. Returns the note for the person who has pressed."""
        if news["who"] != self.settings.owner or news["choice"] not in ("yes", "no"):
            return "This button does nothing."
        done = self.db.execute("UPDATE question SET state = ?, who = ?, at = ? WHERE number = ? AND day = ? AND state = 'open'",
                               ("waits" if news["choice"] == "yes" else "no", name, f"{self.here():%H:%M}", news["about"], self.here().date().isoformat())).rowcount
        return f"Thank you. {self.kept('stopped')}".strip() if done else "Too late: it was decided before, or its day is over."

    def reply(self) -> None:
        """They do not go through the outbox, so they come even when all else is stopped. A power cut loses them: whoever waits writes again."""
        while self.replies:
            answer = self.replies.pop(0)
            try:
                answer()
            except Later:
                self.replies.insert(0, answer)
                raise

    # ----- what becomes of it -----
    def write(self) -> bool:
        """One decision goes into the sheet. Where is the cell, and what stands in it at this moment? People work there, too."""
        today = self.here().date().isoformat()
        one = next(iter(self.questions("state = 'waits' AND day = ? AND due <= ? ORDER BY due, number", today, self.now())), None)
        if one is None:
            return False
        state, note = "yes", ""
        try:
            place, found = self.sheets.find("Products", "sku", one["sku"], "price")
            if halalas(found) == one["ours"]:
                self.sheets.write("Products", {place: one["theirs"] / 100})
            elif halalas(found) != one["theirs"]:                  # the new price is there already? Then we were here before the power failed
                state, note = "left", f"somebody has written {found}"
        except Refused as error:                                   # a row twice, a column with another name: a person can repair it, and then it goes on
            state, note = "waits", str(error)
        self.db.execute("UPDATE question SET state = ?, note = ?, due = ? WHERE number = ?", (state, note, self.now() + 300, one["number"]))
        return True

    def log(self) -> None:
        """The tab Log is made from our table, and only when something in it is different."""
        lines = [["day", "sku", "before", "after", "who", "at", "answer", "note"]]
        lines += [[one["day"], one["sku"], one["ours"] / 100, one["theirs"] / 100, one["who"], one["at"], one["state"], one["note"]]
                  for one in self.questions("state IN ('yes', 'no', 'left') ORDER BY number DESC LIMIT 500")]
        text = json.dumps(lines)
        if text != self.kept("log"):
            self.sheets.replace("Log", lines)
            self.keep("log", text)

    def tell(self) -> None:
        """Each message is made from the tables, in every round again. Where it looks as before, \`post\` does nothing. So no change can be forgotten, and no power cut can lose one."""
        here, today = self.here(), self.here().date().isoformat()
        month, yesterday = ((here.date() - timedelta(days=days)).isoformat() for days in (30, 1))
        with together(self.db):
            self.db.execute("UPDATE question SET state = 'late' WHERE state = 'open' AND (day < ? OR 'question-' || number IN (SELECT key FROM message WHERE state = 'late'))", (today,))
            self.db.execute("UPDATE question SET state = 'left', note = CASE note WHEN '' THEN 'the day was over' ELSE note END WHERE state = 'waits' AND day < ?", (today,))
            for one in self.questions("day >= ? ORDER BY number", month):
                noon = datetime.combine(date.fromisoformat(one["day"]), TO, here.tzinfo).timestamp()
                buttons = {"yes": f"Yes, {riyals(one['theirs'])}", "no": "No"} if one["state"] == "open" else None
                outbox.post(self.db, f"question-{one['number']}", f"telegram:{self.settings.owner}", words(one, tg.safe, "<b>{}</b>"), buttons, str(one["number"]), until=noon)
            wrong: dict[str, list[str]] = {}                       # {what a service said: the parts and the messages that have heard it}
            for name, text in [*self.refused.items(), *(line.split(": ", 1) for line in outbox.trouble(self.db, self.now()) if line.startswith(("question-", "day-")))]:
                wrong.setdefault(text, []).append(name)
            for text, names in wrong.items():                      # only a person can repair it. One message for each cause, and not for each thing that suffers from it
                outbox.post(self.db, f"alarm-{today}-{text}", f"telegram:{self.settings.owner}", tg.safe(f"Please look at this: {text}. It stops: {', '.join(names)}"))
            days = {day for (day,) in self.db.execute("SELECT day FROM daily WHERE what = 'morning' AND day >= ?", (yesterday,))} | ({today} if "morning" in self.refused else set())
            for day in sorted(days):
                lines = [words(one, slackline.safe, "*{}*") for one in self.questions("day = ? ORDER BY number", day)]
                remarks = [text for (text,) in self.db.execute("SELECT text FROM remark WHERE day = ? ORDER BY rowid", (day,))]
                remarks += [f"{text}. It stops: {', '.join(names)}" for text, names in wrong.items() if day == today and not names[0].startswith("day-")]
                more = [f"... and {len(remarks) - 12} more"] if len(remarks) > 12 else []
                outbox.post(self.db, f"day-{day}", f"slack:{self.settings.channel}", "\\n".join([f"*Prices of {day}*", *lines, *map(slackline.safe, remarks[:12]), *more]))

    def send(self) -> object:
        """One message, if one is due. What was refused may try again every ten minutes: somebody may have repaired it."""
        if self.now() - self.tried >= 600:
            self.tried = self.now()
            for (key,) in self.db.execute("SELECT key FROM message WHERE state = 'refused'").fetchall():
                outbox.settle(self.db, key)
        return outbox.send(self.db, {"telegram": self.telegram, "slack": self.slack}, self.now())


def main() -> int:
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
    settings = Settings(**json.loads(Path("settings.json").read_text(encoding="utf-8")))
    lines = [google("google.json"), tg.telegram(os.environ["TELEGRAM_TOKEN"]), slackline.slack(os.environ["SLACK_TOKEN"])]
    for line in lines:
        line.timeout = 8                                           # a stop has to wait for this: stay below \`stop_grace_period\`
    db = sqlite3.connect("assistant.sqlite", autocommit=True, timeout=30)
    assistant = Assistant(db, Path("book.sqlite"), Sheets(lines[0], os.environ["SHEET"]), tg.Telegram(lines[1]), slackline.Slack(lines[2]), settings)
    wrong, closed = assistant.check()
    print("\\n".join([f"wrong:  {line}" for line in wrong] + [f"closed: {line}" for line in closed]) or "All is well.")
    if wrong or "--check" in sys.argv:
        return 1 if wrong else 0
    stay_up(assistant.parts(), stop_politely())
    return 0


if __name__ == "__main__":
    sys.exit(main())

# ----- tests/conftest.py -----
"""A small world for the tests: the play of Google, Telegram and Slack, a clock that we turn by hand, and a book with one night in it."""
import sqlite3
import sys
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

import httpx
import pytest

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from assistant import Assistant, Settings  # noqa: E402
from play import SCHEMA  # noqa: E402
from play_google import PlayGoogle  # noqa: E402
from play_slack import PlaySlack, reads  # noqa: E402
from play_tg import PlayTelegram  # noqa: E402
from sheets import HOME, Sheets  # noqa: E402
from slackline import Slack, slack  # noqa: E402
from tg import Telegram, telegram  # noqa: E402


class Room:
    def __init__(self, folder: Path) -> None:
        self.folder, self.time = folder, datetime(2027, 1, 4, 7, 1, tzinfo=ZoneInfo("Asia/Riyadh")).timestamp()
        clock = lambda: self.time
        self.google = PlayGoogle({"Products": [["sku", "name", "price", "lowest", "watch"], ["A", "Chair", 250, 200, "a"], ["B", "Lamp", 80, 50, "b"]], "Log": []}, clock=clock)
        self.telegram, self.slack = PlayTelegram(started=(1, 2), clock=clock), PlaySlack({"C": True}, clock=clock)
        self.write_book(a=(23900, 1), b=(9000, 1))
        self.start()

    def write_book(self, last: str = "2027-01-04", gone: str | None = None, **prices: tuple[int, int]) -> None:
        (self.folder / "book.sqlite").unlink(missing_ok=True)
        db = sqlite3.connect(self.folder / "book.sqlite")
        db.executescript(SCHEMA)
        for number, (address, (halalas, stock)) in enumerate(prices.items(), 1):
            db.execute("INSERT INTO product (id, shop, url, name, first_seen, last_seen, gone_on, due) VALUES (?, 'dune', ?, '', '', ?, ?, '')", (number, address, last, gone))
            db.executemany("INSERT INTO seen VALUES (?, ?, ?, ?)", [(number, "2026-12-01", 1, 1), (number, "2026-12-31", halalas, stock)])
        db.commit()
        db.close()

    def start(self) -> None:
        self.db = sqlite3.connect(self.folder / "assistant.sqlite", autocommit=True)
        line = lambda play: httpx.MockTransport(play)
        self.assistant = Assistant(self.db, self.folder / "book.sqlite", Sheets(httpx.Client(base_url=HOME, transport=line(self.google)), "x"), Telegram(telegram("1:play", line(self.telegram))),
                                   Slack(slack("xoxb-play", line(self.slack))), Settings(owner="1", people={"1": "Huda", "2": "Sara"}, channel="C"), lambda: self.time)

    def turn(self, *names: str, seconds: float = 0) -> None:
        """Each part gets its turn, or only some of them."""
        for name, part in self.assistant.parts().items():
            if not names or name in names:
                part()
        self.time += seconds

    def round(self, times: int = 4) -> None:
        for _ in range(times):
            self.turn(seconds=11)

    def press(self, data: str, who: int = 1) -> None:
        self.telegram.press(who, 1, data)
        self.turn("listen", "reply")

    def states(self) -> dict[str, str]:
        return dict(self.db.execute("SELECT sku, state FROM question ORDER BY number"))

    def price(self, sku: str = "A") -> list[object]:
        return [row[2] for row in self.google.tabs["Products"] if row[0] == sku]

    def huda(self) -> list[str]:
        return [one["text"] for one in self.telegram.messages if one["ours"] and one["chat"] == 1]

    def team(self) -> list[str]:
        return [reads(one["text"]) for one in self.slack.messages]


@pytest.fixture
def room(tmp_path):
    room = Room(tmp_path)
    yield room
    room.db.close()

# ----- tests/test_assistant.py -----
"""No account, no internet, and no waiting: the clock is ours."""
import sqlite3

import pytest

from assistant import halalas, riyals, words
from outside import Later, Refused
from tg import safe


@pytest.mark.parametrize("value, wanted", [(250, 25000), (19.99, 1999), (1149.99, 114999), ("250", None), ("12,50", None), ("", None), (0, None), (-5, None), (True, None)])
def test_only_a_number_is_a_price(value, wanted):
    assert halalas(value) == wanted


def test_money_for_people():
    assert riyals(114999) == "1,149.99"


# ----- in the morning -----
def compare(room, **other):
    """What comes out for the chair, if something about it is different."""
    row = {"row": 2, "sku": "A", "name": "Chair", "price": 250, "lowest": 200, "watch": "a"} | other
    questions, remarks = room.assistant.compare([row], room.assistant.here().date())
    return questions, remarks[1:]


def test_cheaper_there_is_a_question(room):
    assert compare(room) == ([("A", "Chair", "dune", 25000, 23900)], [])
    assert compare(room, sku=101)[0][0][0] == "101"                    # the sheet has made a number of it


@pytest.mark.parametrize("other", [{"price": 239}, {"price": 100}, {"watch": ""}])
def test_nothing_to_say(room, other):
    assert compare(room, **other) == ([], [])


@pytest.mark.parametrize("other, word", [({"price": "12,50"}, "12,50"), ({"lowest": ""}, "cannot read"), ({"lowest": 239.01}, "239.01"), ({"watch": "elsewhere"}, "elsewhere"), ({"sku": " "}, "no sku")])
def test_something_for_a_person(room, other, word):
    questions, remarks = compare(room, **other)
    assert questions == [] and len(remarks) == 1 and word in remarks[0]


def test_lowest_is_still_allowed(room):
    assert len(compare(room, lowest=239)[0]) == 1


def test_sold_out_gone_and_old(room):
    room.write_book(a=(23900, 0))
    assert compare(room) == ([], [])
    room.write_book(gone="2027-01-02", a=(23900, 1), b=(1, 1))
    assert "no fresh price" in compare(room)[1][0]
    room.write_book(a=(23900, 1))
    db = sqlite3.connect(room.folder / "book.sqlite")
    db.execute("INSERT INTO product (shop, url, name, first_seen, last_seen, due) VALUES ('dune', 'z', '', '', '2027-01-04', '')")
    for last, questions in (("2026-12-27", 1), ("2026-12-26", 0)):     # eight days is the longest pause of week 34
        db.execute("UPDATE product SET last_seen = ? WHERE url = 'a'", (last,))
        db.commit()
        assert len(compare(room)[0]) == questions
    db.close()


def test_a_sku_twice(room):
    room.google.tabs["Products"].append(["A", "Chair, red", 260, 200, "a"])
    room.turn("morning")
    assert room.states() == {}
    assert room.db.execute("SELECT count(*) FROM remark WHERE text LIKE 'A: 2 rows'").fetchone() == (1,)


@pytest.mark.parametrize("break_it, word", [(lambda room: room.write_book(last="2027-01-03", a=(1, 1)), "2027-01-03"), (lambda room: (room.folder / "book.sqlite").unlink(), "book.sqlite"),
                                            (lambda room: room.google.tabs["Products"][0].__setitem__(3, "Least"), "lowest"), (lambda room: room.google.tabs["Products"].clear(), "price"),
                                            (lambda room: room.google.tabs["Products"].extend([f"X{n}", "", 250, 1, "a"] for n in range(10)), "more than 10")])
def test_a_night_that_we_do_not_believe(room, break_it, word):
    break_it(room)
    with pytest.raises(Refused, match=word):
        room.turn("morning")
    assert room.states() == {}
    room.turn("tell", "send")
    assert word in room.huda()[0] and word in room.assistant.refused["morning"]
    room.turn("send")
    assert word in room.team()[0]


def test_ten_questions_are_still_asked(room):
    room.google.tabs["Products"] = [room.google.tabs["Products"][0], *([f"X{n}", "", 250, 1, "a"] for n in range(10))]
    room.turn("morning")
    assert len(room.states()) == 10


def test_once_a_day_and_again_tomorrow(room):
    room.round()
    assert room.states() == {"A": "open"} and len(room.huda()) == len(room.team()) == 1
    room.write_book(last="2027-01-05", a=(23900, 1))
    room.time += 86_400
    room.round()
    assert [state for (state,) in room.db.execute("SELECT state FROM question ORDER BY number")] == ["late", "open"]
    assert [bool(one["buttons"]) for one in room.telegram.messages] == [False, True]
    assert "late" in room.team()[0] and "late" not in room.team()[1]


def test_the_morning_is_all_or_nothing(room):
    room.db.execute("INSERT INTO question (day, sku, name, shop, ours, theirs) VALUES ('2027-01-04', 'A', '', '', 1, 1)")
    with pytest.raises(sqlite3.IntegrityError):
        room.turn("morning")
    assert room.db.execute("SELECT (SELECT count(*) FROM daily), (SELECT count(*) FROM remark)").fetchone() == (0, 0)


def test_the_team_reads_only_the_first_remarks(room):
    room.google.tabs["Products"] += [[f"X{n}", "", "?", 1, "a"] for n in range(20)]
    room.round()
    assert room.team()[0].count("cannot read") == 11 and room.team()[0].endswith("... and 9 more")


def test_no_is_kept_until_a_price_changes(room):
    room.round()
    room.press("no:1")
    assert compare(room)[0] == []
    assert len(compare(room, price=260)[0]) == 1
    room.write_book(a=(23800, 1))
    assert len(compare(room)[0]) == 1


# ----- who decides -----
@pytest.mark.parametrize("data, who", [("yes:1", 2), ("yes:1", 666), ("maybe:1", 1), ("yes:", 1), ("yes:abc", 1), ("yes:2", 1), ("", 1)])
def test_this_decides_nothing(room, data, who):
    room.round()
    room.press(data, who)
    assert room.states() == {"A": "open"}
    assert [bool(note) for note in room.telegram.notes] == [True] * (who != 666)        # whoever we know reads why, and the stranger hears nothing
    assert len(room.telegram.spinning) == (who == 666)


def test_the_first_answer_decides(room):
    room.round()
    for data in ("yes:1", "yes:1", "no:1"):
        room.press(data)
    assert room.states() == {"A": "waits"}
    assert room.telegram.notes[0] == "Thank you." and len({*room.telegram.notes[1:]}) == 1 and "Too late" in room.telegram.notes[1]


def test_after_midnight_it_is_too_late(room):
    room.round()
    room.time += 17 * 3600
    room.press("yes:1")
    assert room.states() == {"A": "open"}


def test_a_yes_of_yesterday_is_not_written_today(room):
    room.round()
    room.press("yes:1")
    room.time += 17 * 3600
    room.turn("write")
    room.turn("tell")
    assert room.price() == [250] and room.states() == {"A": "left"}
    assert room.db.execute("SELECT note FROM question").fetchone() == ("the day was over",)


# ----- the sheet -----
def test_the_price_is_written_where_the_row_is_now(room):
    room.round()
    room.google.tabs["Products"][1:] = room.google.tabs["Products"][:0:-1]
    room.press("yes:1")
    room.round()
    assert room.google.tabs["Products"][1:] == [["B", "Lamp", 80, 50, "b"], ["A", "Chair", 239.0, 200, "a"]]
    assert room.states() == {"A": "yes"}
    assert room.google.tabs["Log"][1:] == [["2027-01-04", "A", 250.0, 239.0, "Huda", "07:01", "yes", ""]]


def test_a_person_was_faster(room):
    room.round()
    room.google.tabs["Products"][1][2] = 245
    room.press("yes:1")
    room.round()
    assert room.price() == [245] and room.states() == {"A": "left"}
    assert "245" in room.huda()[0] and "245" in room.team()[0]


def test_the_price_is_there_already(room):
    room.round()
    room.google.tabs["Products"][1][2] = 239
    room.press("yes:1")
    asked = len(room.google.asked)
    room.turn("write")
    assert room.states() == {"A": "yes"} and len(room.google.asked) == asked + 1


def test_a_refused_decision_waits_and_the_next_goes_on(room):
    room.write_book(a=(23900, 1), b=(7000, 1))
    room.round()
    room.google.tabs["Products"].append(["A", "Chair, red", 260, 200, "a"])
    room.press("yes:1")
    room.time += 1
    room.press("yes:2")
    room.turn("write")
    room.turn("write")
    assert room.states() == {"A": "waits", "B": "yes"}
    asked = len(room.google.asked)
    room.turn("write", seconds=301)
    assert len(room.google.asked) == asked                              # not again at once
    room.google.tabs["Products"].pop()
    room.turn("write")
    assert room.states() == {"A": "yes", "B": "yes"} and room.price() == [239]


def test_google_is_closed_and_nothing_is_lost(room):
    room.round()
    room.press("yes:1")
    room.google.a_minute = 0
    with pytest.raises(Later):
        room.turn("write")
    assert room.states() == {"A": "waits"}


def test_the_log_is_written_only_when_it_is_different(room):
    room.round()
    asked = len(room.google.asked)
    room.turn("log")
    assert len(room.google.asked) == asked and len(room.google.tabs["Log"]) == 1      # only the names of the columns
    room.press("no:1")
    room.turn("log")
    room.turn("log")
    assert len(room.google.asked) == asked + 2


# ----- what people see -----
def test_messages_change_and_do_not_multiply(room):
    room.round()
    assert [*room.telegram.messages[0]["buttons"]] == ["yes:1", "no:1"]
    room.press("yes:1")
    room.round()
    assert len(room.huda()) == len(room.team()) == 1 and not room.telegram.messages[0]["buttons"]
    assert "yes" in room.huda()[0] and "yes" in room.team()[0]


def test_names_from_the_sheet_are_only_text(room):
    room.google.tabs["Products"][1][1] = "Chair <b>new</b> & <!channel>"
    room.round()
    assert "Chair &lt;b&gt;new&lt;/b&gt; &amp; &lt;!channel&gt;" in room.huda()[0] and "Chair <b>new</b> & <!channel>" in room.team()[0]


@pytest.mark.parametrize("state, note, word", [("open", "", "Do we take 239.00"), ("waits", "", "not in the sheet yet"), ("waits", "two rows", "But two rows"), ("yes", "", "in the sheet"), ("no", "", "Huda"), ("late", "", "no answer"), ("left", "245", "245")])
def test_words_for_each_state(state, note, word):
    one = {"sku": "A", "name": "Chair", "shop": "dune", "ours": 25000, "theirs": 23900, "state": state, "note": note, "who": "Huda", "at": "07:03"}
    text = words(one, safe, "<b>{}</b>")
    assert f"<b>{state}</b>" in text and word in text and "250.00" in text and "239.00" in text


def test_a_question_that_did_not_go_out_by_noon(room):
    room.telegram.does["sendMessage"] = lambda body: room.telegram.no(429, "slowly", {"retry_after": 7200})
    room.round()
    assert room.states() == {"A": "open"}
    room.time += 6 * 3600
    room.round()
    assert room.states() == {"A": "late"} and "late" in room.team()[0]


def test_slack_says_no_until_somebody_repairs_it(room):
    room.slack.channels["C"] = False
    room.round()
    assert sum("not_in_channel" in text for text in room.huda()) == 1 and room.team() == []
    room.slack.channels["C"] = True
    room.round()
    assert room.team() == []                                            # not before ten minutes have gone by
    room.time += 600
    room.round()
    assert len(room.team()) == 1 and "not_in_channel" not in room.team()[0]
    assert sum("not_in_channel" in text for text in room.huda()) == 1


def test_telegram_says_no_and_the_team_reads_it(room):
    room.telegram.token = "another"
    for _ in range(4):
        for name in ("listen", "tell", "morning", "send"):
            try:
                room.turn(name, seconds=5)
            except Refused:
                pass
    assert "getUpdates: Unauthorized. It stops: listen" in room.team()[0] and "sendMessage: Unauthorized). It stops: question-1" in room.team()[0] and "alarm-" not in room.team()[0]


def test_one_cause_is_one_alarm(room):
    room.google.shared = False
    for name in ("morning", "log", "tell", "send"):                     # two parts hear the same words of Google
        try:
            room.turn(name, seconds=11)
        except Refused:
            pass
    assert len(room.huda()) == 1 and "403" in room.huda()[0] and "morning, log" in room.huda()[0]
    del room.assistant.refused["morning"]                               # it is shared again, and the morning was the first to find out
    room.turn("tell")
    for _ in range(3):
        room.turn("send", seconds=11)
    assert len(room.huda()) == 1


def test_a_part_that_works_again_is_no_longer_named(room):
    room.google.shared = False
    with pytest.raises(Refused):
        room.turn("morning")
    assert "permission" in room.assistant.refused["morning"]
    room.google.shared = True
    room.turn("morning")
    assert room.assistant.refused == {}


# ----- /stop and /go -----
def test_stop_lasts_over_a_restart(room):
    room.round()
    room.telegram.writes(2, "/Stop ")
    room.round(1)
    sent, asked = len(room.telegram.messages), len(room.google.asked)
    assert "Sara" in room.telegram.messages[-1]["text"] and "/go" in room.telegram.messages[-1]["text"]
    room.press("yes:1")
    assert "Thank you." in room.telegram.notes[-1] and "Sara" in room.telegram.notes[-1]
    room.db.close()
    room.start()
    room.round()
    assert len(room.telegram.messages) == sent and room.telegram.messages[0]["buttons"] and len(room.google.asked) == asked
    room.telegram.writes(1, "/go")
    room.round()
    assert room.states() == {"A": "yes"} and room.price() == [239]


@pytest.mark.parametrize("text", ["/start", "/stop", "/go"])
def test_a_stranger_hears_nothing(room, text):
    room.telegram.writes(666, text)
    room.round(1)
    assert not any(one["ours"] and one["chat"] == 666 for one in room.telegram.messages) and room.assistant.kept("stopped") == ""


def test_start_says_how_it_is(room):
    room.telegram.writes(2, "/start")
    room.turn("listen", "reply")
    assert "at work" in room.telegram.messages[-1]["text"]
    room.time += 2
    room.telegram.writes(2, "please stop!")                             # that is not /stop, and whoever wrote it has to know
    room.turn("listen", "reply")
    assert room.telegram.messages[-1]["ours"] and "at work" in room.telegram.messages[-1]["text"]


def test_an_answer_waits_for_a_second(room):
    room.telegram.writes(2, "/start")
    room.telegram.writes(2, "/start")
    with pytest.raises(Later):
        room.turn("listen", "reply")
    room.time += 2
    room.turn("reply")
    assert sum(one["ours"] for one in room.telegram.messages) == 2


# ----- before the start -----
def test_check(room):
    assert room.assistant.check() == ([], [])
    (room.folder / "book.sqlite").unlink()
    del room.google.tabs["Log"]
    room.google.tabs["Products"][0][2] = "Price SAR"
    room.telegram.does["getMe"] = lambda body: room.telegram.yes({"username": "another_bot"})
    room.slack.token = "another"
    wrong, closed = room.assistant.check()
    assert [line.split(":")[0] for line in wrong] == ["Telegram", "Slack", "the tab Products", "the tab Log", "the clock", "the book"][:4] + ["the book"] and closed == []`,
  pitfalls: [
    B('حفظت مع السؤال رقم الصف، لأن المنتج كان في الصف 2 في السابعة. وفي العاشرة رتّب أحدهم الجدول، فصار سعر المكتب على المصباح. احفظ الرمز `sku`، واسأل `find` قبل الكتابة مباشرة.', 'With the question you saved the number of the row, as the product was in row 2 at seven. At ten somebody sorted the table, and then the lamp had the price of the desk. Save the `sku`, and ask `find` just before you write.'),
    B('أرسلت الرسائل من داخل الدالة التي تسمع الضغطة: واحدة لهدى، وواحدة للفريق، ثم السعر. وانقطع التيار بين الثانية والثالثة: الفريق يقرأ «نعم»، والسعر القديم في الورقة إلى الأبد. غيّر كلمة واحدة، ودع الباقي يتبعها.', 'You sent the messages from inside the function that hears the press: one to Huda, one to the team, and then came the price. The power failed between the last two: the team reads “yes”, and the old price stays in the sheet for ever. Change one word, and let the rest follow it.'),
    B('قالت هدى «نعم» والورقة مغلقة، فكتب برنامجك السعر صباح اليوم التالي. لكن المتجر الآخر كان قد رفع سعره في الليل، فبعتم أرخص من الجميع بلا سبب. الموافقة عن سؤال اليوم، وتنتهي معه.', 'Huda said yes while the sheet was closed, and your program wrote the price on the next morning. But the other shop had gone up again at night, so you sold for less than anybody, for no reason. A yes belongs to the question of that day, and ends with it.'),
    B('أُغلق باب واحد فأرسل كل جزء فشل بسببه تنبيهاً، وأعاد ذلك كل دقيقة. كتمت هدى البوت في اليوم الثاني، ومعه أسئلة الأسعار. رسالة واحدة لكل سبب، وفيها ما الذي يوقفه.', 'One door was closed, and each part that failed because of it sent an alarm, each minute again. On the second day Huda muted the bot, and the questions about prices with it. One message for each cause, which says what it stops.')
  ],
  test: [
    Q(B('بعد الضغط على «حفظ» تنتقل الصفحة إلى `/done`، وفيها رقم الطلب. ماذا تكتب قبل أن تقرأه؟', 'After a click on “Save” the page goes on to `/done`, where the number of the order is. What do you write before you read it?'), [B('`expect(page).to_have_url("/done")`', '`expect(page).to_have_url("/done")`'), B('`page.wait_for_timeout(5000)`', '`page.wait_for_timeout(5000)`'), B('`page.locator("body").click()`', '`page.locator("body").click()`'), B('`print(page.url, page.title())`', '`print(page.url, page.title())`')], B('ينتظر حتى تصير الصفحة هناك، ثم يكمل في اللحظة نفسها. أما الوقت الثابت فيضيع في اليوم السريع، ولا يكفي في اليوم البطيء.', 'It waits until the page is there, and goes on at that moment. A fixed time is wasted on a fast day, and not enough on a slow one.')),
    Q(B('روبوت البوابة يدخل بحساب موظف، وهذا الموظف يترك الشركة آخر الشهر. ماذا كان يجب أن يكون للروبوت من البداية؟', 'The robot at the portal signs in with the account of an employee, who leaves at the end of the month. What should the robot have had from the start?'), [B('حساب له وحده، بأقل الحقوق', 'An account of its own, with few rights'), B('كلمة سر لا تنتهي مدتها أبداً', 'A password that never comes to its end'), B('ملف جلسة جديد لكل يوم', 'A new session file for each day'), B('حساب المدير، فهو باقٍ', 'The account of the manager, who stays')], B('يخرج الموظف ولا يتوقف شيء، ويظهر في السجل من فعل ماذا: إنسان أم برنامج. وهذا ما فعلناه في Google بحساب الخدمة.', 'The employee leaves, and nothing stops. And the log shows who did what: a person, or a program. It is what we did at Google with the service account.')),
    Q(B('ليلة فشلت، وتسجيلها في `night.zip`. وتريد أن ترسله إلى مبرمج خارج الشركة ليساعدك. ما أول ما تفكر فيه؟', 'A night has failed, and its trace is in `night.zip`. You want to send it to a programmer outside the company, who can help you. What do you think of first?'), [B('فيه بيانات زبائننا كما ظهرت', 'The data of our customers is in it'), B('حجمه قد يكون أكبر من حد البريد', 'It may be too large for a mail'), B('يلزم إصدارنا نفسه من Playwright', 'It needs our version of Playwright'), B('فيه صور فقط، بلا أي كود', 'It has pictures only, and no code')], B('التسجيل يحفظ كل صفحة رآها البرنامج، بأسمائها وأرقامها. أعد الفشل نفسه على بوابة التدريب، وأرسل ذلك التسجيل بدلاً منه.', 'A trace keeps each page that the program saw, with its names and numbers. Make the same failure on the practice portal, and send that trace in its place.')),
    T(B('في الجدول 12 طلباً، والبرنامج يلغي واحداً منها. أكمل لينتظر حتى يختفي: `expect(rows).to_have_count(____)`', 'There are 12 orders in the table, and the program cancels one of them. Complete it, to wait until that one is gone: `expect(rows).to_have_count(____)`'), ['11'], B('ننتظر الحالة التي نريدها، لا عدداً من الثواني. فإن لم تأتِ قال الخطأ كم صفاً في الجدول، فتعرف أن الإلغاء لم يحدث.', 'We wait for the state that we want, and not for some seconds. If it does not come, the error says how many rows there are, and you know that nothing was cancelled.')),
    Q(B('الجدول في ثلاث صفحات. بحث البرنامج عن `PO-3001` في الصفحة الأولى ولم يجده. ماذا يعرف الآن؟', 'The table has three pages. The program has looked for `PO-3001` on the first one, and did not find it. What does it know now?'), [B('لا شيء بعد: بقيت صفحتان', 'Nothing yet, with two pages left'), B('الطلب لم يُدخل، فليُدخله', 'It was not entered, so enter it'), B('إنسان ألغى هذا الطلب', 'A person has cancelled this order'), B('الجلسة انتهت في وسط البحث', 'The session has ended meanwhile')], B('«لم أجده» لا تعني «غير موجود» إلا بعد أن تنظر في كل مكان، وإلا أدخلت الطلب مرة ثانية. ومربع البحث في البوابة أقصر طريق.', '“I did not find it” means “it is not there” only when you have looked everywhere. If not, you enter the order a second time. The search box of the portal is the shortest way.')),
    Q(B('نزور كل منتج مرة في كل ثمانية أيام على الأكثر. وفي الدفتر منتج آخر مرة رأيناه فيها، `last_seen`، قبل ثلاثة أسابيع. ماذا تفعل بسعره؟', 'We visit each product at least once in eight days. In the book there is one whose `last_seen` is three weeks ago. What do you do with its price?'), [B('لا أستعمله، وأقول ذلك لإنسان', 'I do not use it, and tell a person'), B('أستعمله، فلا سعر أحدث منه', 'I use it, as there is no newer one'), B('آخذ متوسط آخر ثلاثة أسعار', 'I take the average of the last three'), B('أحذف المنتج من الدفتر', 'I delete the product from the book')], B('قد يكون السعر كما كان، وقد لا يكون، ولا أحد يعرف. فسطر واحد يكفي: هذا المنتج لم يُرَ منذ ثلاثة أسابيع، فانظروا إلى صفحته.', 'The price may be as it was, or it may not, and nobody knows. One line is enough: this product was not seen for three weeks, so please look at its page.')),
    T(B('أربعة متاجر، في كل منها 600 صفحة، ويتحمل كل منها طلبين في الثانية. تزورها كلها معاً، ولكل متجر طريقه. كم دقيقة يستغرق ذلك؟', 'Four shops have 600 pages each, and each of them bears two requests a second. You visit all of them at once, with a lane for each shop. How many minutes does it take?'), ['5', 'five', '5 minutes', '5 min'], B('600 على 2 يساوي 300 ثانية لكل متجر، والأربعة تسير معاً. ولو زرتها واحداً بعد الآخر لاحتجت إلى 20 دقيقة، ولم يسترح أي متجر بذلك.', '600 divided by 2 is 300 seconds for each shop, and the four go side by side. One after the other would take 20 minutes, and no shop would be better off.')),
    Q(B('`robots.txt` في متجر لا يمنعك من شيء، وفي شروطه: «لا نسمح بالبرامج». ماذا تفعل؟', 'The `robots.txt` of a shop does not forbid you anything, and its terms say: “no programs here”. What do you do?'), [B('أسأله، وأنتظر جوابه', 'I ask them, and wait for the answer'), B('أزوره ببطء، فالملف يسمح', 'I go slowly, as the file allows it'), B('أزوره ليلاً، فلا يتأثر أحد', 'I go at night, when it harms nobody'), B('أغيّر اسم برنامجي أولاً', 'I change the name of my program first')], B('الملف يخاطب البرامج، والشروط تخاطبك أنت، فإن قال أحدهما «لا» فالجواب «لا». اسأل: قد يكون عندهم ملف أسعار يعطونك إياه.', 'The file speaks to programs, and the terms speak to you. If one of them says no, it is a no. Ask: perhaps they have a file of prices that they can give you.')),
    Q(B('الليلة نزلت أسعار 300 منتج في متجر واحد إلى النصف معاً، ونسبة القراءة 100%. ما أول ما تفعله؟', 'Tonight the prices of 300 products in one shop fell to the half, all at once, and the parse rate is 100%. What do you do first?'), [B('أفتح صفحة محفوظة وأنظر بعيني', 'I open a saved page, and look at it'), B('أرسل 300 سؤال قبل أن ينتهي العرض', 'I send 300 questions, before it is over'), B('أزور المتجر كله مرة ثانية', 'I visit the whole shop a second time'), B('أحذف المتجر من القائمة', 'I take the shop off the list')], B('قد يكون عرضاً كبيراً، وقد يكون القارئ أخذ سعر القسط. صفحة واحدة تكفي لتعرف، ولا تحتاج إلى أي طلب، فالصفحات محفوظة كما جاءت.', 'It may be a big sale, or the reader may have taken the price of an instalment. One page is enough to tell, and it needs no request, as the pages were kept as they came.')),
    O(B('رتّب طريق سعر جديد، من صفحة المتجر الآخر إلى الخلية في ورقتنا.', 'Put the way of a new price in order, from the page of the other shop to the cell in our sheet.'), [B('تُحفظ الصفحة كما جاءت', 'The page is saved as it came'), B('يُقرأ السعر، ويُكتب في الدفتر لأنه تغيّر', 'The price is read, and goes into the book, as it has changed'), B('في الصباح يُقارن بسعرنا', 'In the morning it is compared with ours'), B('تجيب هدى: نعم', 'Huda says yes'), B('نبحث عن الصف الآن، ونكتب', 'We look for the row now, and write')], B('في كل موضع يمكن أن ينقطع التيار ولا يضيع شيء: الصفحة في ملف، والسعر في الدفتر، والقرار في القاعدة. ومن يعود يكمل من حيث وقف.', 'The power may fail at each of these places, and nothing is lost: the page is in a file, the price in the book, and the decision in the database. Whoever comes back goes on from there.')),
    T(B('أرسل متجر وزن الطرد هكذا: `"grams": "heavy"`، ودالتك تريد عدداً. ما الرمز الذي يعود قبل أن تعمل دالتك أصلاً؟', 'A shop sent the weight of a parcel like this: `"grams": "heavy"`, and your function wants a whole number. Which code goes back, before your function even runs?'), ['422', '422 Unprocessable Content', '422 Unprocessable Entity'], B('FastAPI يفحص الشكل قبل أن ينادي دالتك. أما `404` و`409` فترفعها أنت، لأسباب من عملك أنت: لا طرد بهذا الرقم، أو سُلّم من قبل.', 'FastAPI checks the shape before it calls your function. A `404` or a `409` comes from you, for reasons of your own work: there is no such parcel, or it was delivered before.')),
    Q(B('اختبار العامل يستغرق دقيقة كاملة، لأنه ينتظر بين محاولتين. ماذا تعطيه في الاختبار؟', 'A test of the worker takes a whole minute, as it waits between two tries. What do you hand to it in the test?'), [B('ساعة أحركها بيدي', 'A clock that I move by hand'), B('مهلة أطول للاختبار', 'A longer limit for the test'), B('محاولة واحدة بدل اثنتين', 'One try, in place of two'), B('حاسوباً أسرع من هذا', 'A computer that is faster')], B('الوقت ضيف مثل قاعدة البيانات: يدخل من الباب، فتستطيع أن تبدّله. وبساعة من عندك يمر يوم كامل في لحظة، وهكذا تعمل `play.py`.', 'The time is a guest, like the database: it comes in by the door, so you can replace it. With a clock of your own a whole day goes by in a moment, and `play.py` works like that.')),
    Q(B('تصريح الدخول في كوكي معها `SameSite=Lax`، وصفحة في موقع غريب ترسل نموذج `POST` إلى مكتبك. ماذا يصل إليه؟', 'The pass is in a cookie with `SameSite=Lax`, and a page of a strange site sends a `POST` form to your desk. What arrives there?'), [B('الطلب، بلا الكوكي', 'The request, without the cookie'), B('الطلب، ومعه الكوكي', 'The request, and the cookie with it'), B('لا شيء: المتصفح أوقفه', 'Nothing: the browser has stopped it'), B('الكوكي وحدها، بلا نموذج', 'The cookie only, without the form')], B('فيرى مكتبك زائراً لا يعرفه، ويجيب بـ `401`. المتصفح لا يمنع الطلب، بل يمنع عنه ما يثبت من أنت. ومع `None` كان سيرسله معه.', 'So your desk sees a visitor that it does not know, and answers with a `401`. The browser does not stop the request. It keeps back what proves who you are. With `None` it would have sent it along.')),
    Q(B('ما الذي يجمع صفاً في جدول `job` من الأسبوع 35 وصفاً في `outbox` من هذا الأسبوع؟', 'What do a row in the table `job` of week 35 and a row in the `outbox` of this week have in common?'), [B('كُتب مع القرار في معاملة واحدة', 'It came in one transaction with the decision'), B('يُحذف فور أن ينتهي عمله', 'It is deleted as soon as its work is done'), B('يأخذه عاملان معاً ليسرع', 'Two workers take it at once, to be faster'), B('لا يُعاد إن فشل مرة واحدة', 'It is not tried again if it fails once')], B('هذا هو السر في الاثنين: إما القرار ومعه ما سيحدث بسببه، وإما لا شيء. ثم يأتي من ينفذ بعد ذلك، ولو بعد انقطاع التيار.', 'This is the heart of both: either the decision and what follows from it, or nothing. Somebody comes later and does the work, even after a power cut.')),
    T(B('طبقة `a` حول طبقة `b`، وداخلهما الدالة `F`. ماذا يطبع هذا؟\n\n```python\ndef layer(name, inner):\n    def run():\n        return name.upper() + inner() + name\n    return run\n\nprint(layer("a", layer("b", lambda: "F"))())\n```', 'The layer `a` is around the layer `b`, and the function `F` is inside of both. What does this print?\n\n```python\ndef layer(name, inner):\n    def run():\n        return name.upper() + inner() + name\n    return run\n\nprint(layer("a", layer("b", lambda: "F"))())\n```'), ['ABFba'], B('الطبقة الخارجية أول من يرى الطلب، وآخر من يرى الجواب. لذلك تقيس الوقت كله، وتلك التي في الداخل لا ترى ما رُفض قبلها.', 'The outer layer is the first to see the request, and the last to see the answer. That is why it can measure the whole time, and an inner one never sees what was refused before it.')),
    O(B('زبون يقرأ لك بالهاتف رقم الطلب من رسالة خطأ. رتّب ما تفعله.', 'On the phone a customer reads you the number of the request from an error. Put what you do in order.'), [B('أبحث عن الرقم في السجل', 'I look for the number in the log'), B('أقرأ الخطأ كاملاً هناك', 'I read the whole error there'), B('أكتب اختباراً يفشل مثله', 'I write a test that fails in the same way'), B('أصلح الكود حتى ينجح الاختبار', 'I repair the code, until the test passes'), B('أخبر الزبون أنه صار بخير', 'I tell the customer that it is well again')], B('الاختبار قبل الإصلاح يثبت أنك وجدت السبب، لا شيئاً يشبهه. ويبقى بعدك، فلا يعود الخطأ نفسه بعد سنة بيد شخص آخر.', 'The test before the repair proves that you have found the cause, and not something like it. And it stays, so the same mistake does not come back in a year by another hand.')),
    Q(B('ورقة فيها الأعمدة `sku` و`name` و`price` و`stock`، والناس يضيفون إليها أعمدة. أي سطر يجد السعر في كل صف؟', 'A tab has the columns `sku`, `name`, `price` and `stock`, and people add columns to it. Which line finds the price in each row?'), [B('`row["price"]`', '`row["price"]`'), B('`row[2]`', '`row[2]`'), B('`row[-2]`', '`row[-2]`'), B('`row[:3][-1]`', '`row[:3][-1]`')], B('العدّ من البداية يكسره أول عمود جديد. والعدّ من النهاية يكسره أول صف بلا مخزون، لأن الفارغ في آخر الصف لا يأتي. والاسم لا يتحرك.', 'To count from the beginning breaks with the first new column. To count from the end breaks with the first row without a stock, as what is empty at the end does not come. The name does not move.')),
    Q(B('رمز المنتج في الورقة `00123`. قرأتها بـ `get_all_records()` بلا شيء بين القوسين، ثم لم تجد المنتج في قاعدتك. لماذا؟', 'The sku of a product is `00123` in the sheet. You read it with `get_all_records()`, with nothing in the brackets, and then did not find the product in your database. Why?'), [B('صار العدد 123 في الطريق', 'It became the number 123 on the way'), B('كان الصف فارغاً في آخره', 'The row was empty at its end'), B('الحساب لا يرى هذا العمود', 'The account does not see this column'), B('الورقة تخفي كل نص يبدأ بصفر', 'The sheet hides a text that begins with a zero')], B('تحوّل gspread كل نص يشبه العدد لتساعدك. أوقف ذلك بـ `numericise_ignore=["all"]`: الرمز نص، ولو كان كله أرقاماً.', 'The library gspread turns each text that looks like a number into one, to help you. Stop it with `numericise_ignore=["all"]`: an id is a text, even if it has digits only.')),
    Q(B('كتب زبون في خانة الاسم `=IMPORTXML(…)`، وتريد أن يظهر في الورقة كما كتبه بالضبط. ماذا تختار؟', 'In the field for the name a customer typed `=IMPORTXML(…)`, and you want it to stand in the sheet just as it was typed. What do you choose?'), [B('`RAW`', '`RAW`'), B('`USER_ENTERED`', '`USER_ENTERED`'), B('`FORMATTED_VALUE`', '`FORMATTED_VALUE`'), B('`UNFORMATTED_VALUE`', '`UNFORMATTED_VALUE`')], B('مع `RAW` تبقى الحروف حروفاً. ومع `USER_ENTERED` تصير معادلة تعمل في ملفك، وقد ترسل ما في الخلية المجاورة إلى موقع غريب. والكلمتان الأخريان للقراءة.', 'With `RAW` letters stay letters. With `USER_ENTERED` it is a formula at work in your file, and it may send the cell next to it to a strange site. The other two words are for reading.')),
    T(B('كتب برنامجك أمس 40 صفاً في ورقته. واليوم يكتب 35 صفاً من الصف الأول، ولا يمسح شيئاً. كم صفاً من أمس يبقى تحتها؟', 'Yesterday your program wrote 40 rows into its tab. Today it writes 35 from the first row on, and clears nothing. How many rows of yesterday are left below them?'), ['5', 'five', '5 rows'], B('الكتابة لا تمس إلا الخلايا التي أرسلتها. فاكتب نصوصاً فارغة فوق الباقي في الطلب نفسه، كما تفعل `replace`، وإلا قرأ الناس خمسة أسعار قديمة.', 'Writing touches only the cells that you have sent. So write empty texts over the rest in the same request, as `replace` does, or people read five old prices.')),
    Q(B('`add` كانت تضيف صف بيع إلى الورقة، ثم رفعت `Unknown`. ما الخطوة التالية؟', '`add` was adding the row of a sale to the sheet, and then raised `Unknown`. What is the next step?'), [B('أبحث عن رقم البيع في الورقة', 'I look for the number of the sale there'), B('أضيفه مرة ثانية بعد دقيقة', 'I add it a second time, after a minute'), B('أكتب في قاعدتي أنه وصل', 'I note in my database that it arrived'), B('أمسح آخر صف ثم أضيفه', 'I delete the last row, and then add it')], B('ربما كُتب الصف وضاع الجواب وحده، فالإضافة من جديد تجعل البيع بيعين. اقرأ أولاً. أما الكتابة في خلية معروفة فلا تضر مرتين.', 'Perhaps the row was written and only the answer was lost, so to add it again turns one sale into two. Read first. To write into a known cell twice does no harm.')),
    Q(B('أجاب Slack: `{"ok": false, "error": "internal_error"}`. أي كلمة من كلماتنا هذه؟', 'Slack has answered: `{"ok": false, "error": "internal_error"}`. Which of our words is that?'), [B('`Unknown`', '`Unknown`'), B('`Refused`', '`Refused`'), B('`Later`', '`Later`'), B('`done`', '`done`')], B('الخطأ عندهم، وربما ظهرت الرسالة قبله. فليست `Later`، لأنها تعد بأن شيئاً لم يحدث. ووثائقهم نفسها تقول ذلك.', 'The error is on their side, and the message may have come out before it. So it is not `Later`, as that one promises that nothing was done. Their documentation says the same.')),
    Q(B('كتبت في رسالتك `<@U-SARA>` لتُنادى سارة، ثم وضعت `safe` على الرسالة كلها. ماذا يحدث؟', 'You wrote `<@U-SARA>` into your message, so that Sara is called, and then put `safe` on the whole message. What happens?'), [B('يظهر الرمز، ولا يُنادى أحد', 'The code shows, and nobody is called'), B('تُنادى سارة مرتين', 'Sara is called two times'), B('يرفض Slack الرسالة كلها', 'Slack refuses the whole message'), B('يُنادى كل من في القناة', 'Everybody in the channel is called')], B('`safe` يبطل علاماتك أنت أيضاً. ضعه على كلمات غيرك فقط، مثل اسم المنتج وملاحظة الزبون، ثم ركّب رسالتك حولها.', '`safe` takes the power from your own signs, too. Put it only on the words of others, such as the name of a product or the note of a customer, and then build your message around them.')),
    T(B('رسالة الليلة رقمها `1798.000100`، وتحتها تفصيل رقمه `1798.000200`. ماذا تضع في `thread_ts` للتفصيل التالي؟', 'The message of the night has the number `1798.000100`, and a detail below it has `1798.000200`. What do you put into `thread_ts` for the next detail?'), ['1798.000100', '"1798.000100"'], B('رقم الرسالة الأولى دائماً، لا رقم جواب تحتها. وهو نص بأصفاره كلها: من حوّله إلى عدد فقد صفرين، ولم يجد رسالته.', 'Always the number of the first message, and not that of an answer below it. And it is a text with all of its zeros: whoever turns it into a number loses two of them, and does not find the message.')),
    Q(B('ساعة خادمك تسبق الوقت بسبع دقائق. ماذا يحدث للضغطات التي تأتي من Slack؟', 'The clock of your server is seven minutes fast. What happens to the presses that come from Slack?'), [B('يرفضها فحصك كلها', 'Your check refuses all of them'), B('تصل إليك بعد سبع دقائق', 'They reach you seven minutes late'), B('تُقبل، ومعها المسروق القديم', 'They are taken, and old stolen ones, too'), B('لا شيء، فلا وقت في التوقيع', 'Nothing, as a signature has no time')], B('التوقيع سليم، لكن وقته يبدو قديماً بسبع دقائق، وحدّنا خمس. لذلك يقارن `check.py` ساعتك بالترويسة `Date` قبل أن يبدأ البرنامج.', 'The signature is good, but its time looks seven minutes old, and our limit is five. That is why `check.py` compares your clock with the header `Date` before the program starts.')),
    Q(B('منذ أمس يضيع بعض ضغطات هدى، ويصل الباقي. وأمس جرّبت البوت على حاسوبك المحمول أيضاً. أين تنظر أولاً؟', 'Since yesterday some of Huda’s presses have been lost, and the rest arrive. Yesterday you also tried the bot on your laptop. Where do you look first?'), [B('حاسوبي: هل ما زال يعمل عليه؟', 'My laptop: does it still run there?'), B('هاتف هدى: هل شبكته ضعيفة؟', 'The phone of Huda: is the network weak?'), B('المفتاح: هل انتهت مدته؟', 'The key: has its time run out?'), B('القاعدة: هل امتلأ القرص؟', 'The database: is the disk full?')], B('نسختان تسألان بالمفتاح نفسه، فيأخذ حاسوبك بعض الأخبار قبل الخادم. والخبر الذي سأل أحدهما عما بعده لا يعود إلى الآخر.', 'Two copies ask with the same key, so your laptop takes some of the news before the server does. And once one of them has asked for what comes after it, a piece of news does not come back to the other.')),
    Q(B('ناديت `editMessageText`، فسمعت: `message is not modified`. ماذا يفعل البرنامج؟', 'You called `editMessageText`, and heard: `message is not modified`. What does the program do?'), [B('يكتب عنده أن التغيير تم', 'It notes that the change is done'), B('يحاول مرة أخرى بعد دقيقة', 'It tries again a minute later'), B('يرسل رسالة جديدة بدلاً منها', 'It sends a new message in its place'), B('ينادي إنساناً لينظر إليها', 'It calls a person to look at it')], B('الرسالة تبدو الآن كما تريد، وهذا هو الهدف. يحدث ذلك حين يضيع جواب أول محاولة، فتصل الثانية بالنص نفسه.', 'The message looks as you want it, and that was the aim. It happens when the answer to the first try was lost, and the second one comes with the same text.')),
    Q(B('أول رسالة من البوت إلى عمر عادت بـ `403`. المفتاح سليم، ورقم عمر صحيح. ما الذي ينقص؟', 'The first message of the bot to Omar came back with a `403`. The key is fine, and so is the number of Omar. What is missing?'), [B('أن يضغط عمر Start أولاً', 'Omar has to press Start first'), B('أن يُدعى البوت إلى القناة', 'An invitation into the channel'), B('أن تمر دقيقة بين رسالتين', 'A minute between two messages'), B('أن نضع `text` مع الأزرار', 'A `text` next to the buttons')], B('البوت لا يستطيع أن يبدأ الكلام. أرسل إلى عمر رابط الدعوة بطريق آخر: بضغطة واحدة يصل إليك الرقم ومعه الإذن.', 'A bot cannot speak first. Send Omar the link with the invitation in another way: one press on it brings you the number, and the permission with it.')),
    T(B('شخص لا نعرفه كتب إلى البوت. ماذا يطبع هذا؟\n\n```python\npeople = {1001: "Huda", 1002: "Sara"}\nsender = {"id": 666, "first_name": "Huda"}\nprint(people.get(sender["id"], "nobody"))\n```', 'Somebody whom we do not know has written to the bot. What does this print?\n\n```python\npeople = {1001: "Huda", 1002: "Sara"}\nsender = {"id": 666, "first_name": "Huda"}\nprint(people.get(sender["id"], "nobody"))\n```'), ['nobody', '"nobody"'], B('الاسم يختاره صاحبه، والرقم لا يختاره أحد. فمن سمّى نفسه Huda غريب عندنا، ولا يسمع من البوت شيئاً.', 'People choose their name, and nobody chooses their number. So whoever took the name Huda is a stranger to us, and hears nothing from the bot.')),
    Q(B('لصقت سجلاً في منتدى وفيه مفتاح البوت، ثم حذفته بعد دقيقتين. ماذا تفعل الآن؟', 'You pasted a log into a forum with the key of the bot in it, and deleted it two minutes later. What do you do now?'), [B('أطلب مفتاحاً جديداً من @BotFather', 'I ask @BotFather for a new key'), B('أراقب البوت يوماً كاملاً، ثم أقرر', 'I watch the bot for a day, and then decide'), B('لا شيء، فدقيقتان وقت قصير', 'Nothing, as two minutes are short'), B('أغيّر اسم البوت ورابطه', 'I change the name of the bot')], B('هناك برامج تبحث عن المفاتيح في الصفحات العامة، ولن تعرف من رآه. المفتاح الجديد دقيقة عمل، ثم جرّب القديم: يجب أن تسمع `401`.', 'There are programs that search public pages for keys, and you will not learn who has seen it. A new key is a minute of work. Then try the old one: you should hear a `401`.')),
    Q(B('يرسل الكود إلى خدمة الدفع `round(price * 100)`. مع أي سعر يدفع الزبون مبلغاً خاطئاً؟', 'The code sends `round(price * 100)` to a payment service. With which of these prices does the customer pay a wrong amount?'), [B('4.500 KWD', '4.500 KWD'), B('19.99 SAR', '19.99 SAR'), B('1140.35 SAR', '1140.35 SAR'), B('0.29 SAR', '0.29 SAR')], B('`round` يصلح خطأ `float` في الريال. لكن الدينار الكويتي فيه 1000 فلس، فيصير المبلغ 450 فلساً، وهو عُشر الثمن. العملة تسافر مع المبلغ دائماً.', '`round` repairs the mistake of the `float` for riyals. But a dinar of Kuwait has 1000 fils, so the amount becomes 450 fils, a tenth of the price. The currency always travels with the amount.')),
    T(B('المكبح يسمح بـ 20 رسالة جديدة في الساعة لكل مكان. في الثالثة فجراً تنتظر 50 رسالة لهدى و10 للقناة. كم رسالة تخرج في الساعة الأولى؟', 'The brake lets 20 new messages an hour through for each place. At three in the morning 50 are waiting for Huda, and 10 for the channel. How many go out in the first hour?'), ['30', 'thirty'], B('20 لهدى و10 للقناة: لكل مكان عدّاده، فالليلة المجنونة عند أحدهما لا توقف رسائل الآخر. والباقي ينتظر، ويصلك عنه سطر واحد.', '20 for Huda and 10 for the channel: each place has a count of its own, so a mad night in one of them does not hold up the other. The rest waits, and one line tells you of it.')),
    Q(B('في `outbox` صف ينتظر ونصه «السعر 100». ثم ناديت `post` بالمفتاح نفسه والنص «السعر 90»، وSlack ما زال مغلقاً. ماذا يصل حين يُفتح؟', 'A row waits in the `outbox` with the text “price 100”. Then `post` is called with the same key and the text “price 90”, while Slack is still closed. What arrives when it opens?'), [B('رسالة واحدة فيها 90', 'One message, with 90 in it'), B('رسالة واحدة فيها 100', 'One message, with 100 in it'), B('رسالتان: 100 ثم 90', 'Two messages: 100, and then 90'), B('لا شيء، فالمفتاح مستعمل', 'Nothing, as the key is taken')], B('الصف لا يقول «أرسل هذا»، بل «هكذا يجب أن تبدو الرسالة». فما تغيّر قبل الخروج يخرج بنصه الجديد، ولا يرى أحد القديم.', 'The row does not say “send this”, but “this is how the message should look”. What has changed before it goes out goes out with the new text, and nobody sees the old one.')),
    Q(B('`test_channels.py` ينجح مع البديل، ويفشل يوم الأحد مع Slack الحقيقي: نص فارغ مرفوض هناك. ما الذي تصلحه أولاً؟', '`test_channels.py` passes with the stand-in, and fails on Sunday with the real Slack: an empty text is refused there. What do you repair first?'), [B('البديل: يجب أن يرفضه أيضاً', 'The stand-in: it must refuse it, too'), B('الاختبار: أحذف منه هذا السؤال', 'The test: I take this question out'), B('البرنامج: يرسل مسافة بدل الفراغ', 'The program: it sends a space instead'), B('الموعد: أسأل يوم الاثنين', 'The day: I ask on Mondays')], B('عندها تفشل اختبارات برنامجك في كل موضع يرسل نصاً فارغاً، فتراها كلها. ومن أصلح البرنامج وحده ترك البديل يكذب في المرة القادمة.', 'Then the tests of your program fail in each place that sends an empty text, and you see all of them. Whoever repairs only the program lets the stand-in lie again the next time.')),
    O(B('للبوت مفتاح واحد، وتريد أن تبدّله. رتّب الخطوات.', 'A bot has only one key, and you want to change it. Put the steps in order.'), [B('أختار ساعة هادئة', 'I choose a quiet hour'), B('أطلب المفتاح الجديد من @BotFather', 'I ask @BotFather for the new key'), B('أضعه في بيئة البرنامج', 'I put it into the environment of the program'), B('أشغّل البرنامج من جديد', 'I start the program again'), B('أخيراً أجرّب القديم، فأسمع `401`', 'At last I try the old one, and hear a `401`')], B('حين يولد الجديد يموت القديم، فيصمت البوت حتى يبدأ من جديد. لا يضيع شيء: الأخبار تنتظر عند Telegram، ورسائلك تنتظر في الجدول.', 'The old key dies as the new one is made, so the bot is silent until it starts again. Nothing is lost: the news waits at Telegram, and your messages wait in the table.')),
    Q(B('باب لك يقبل من الشركاء مفتاحين: القديم، والجديد الذي وزّعته قبل تسعة أيام. متى توقف القديم؟', 'A door of yours takes two keys from your partners: the old one, and the new one that you gave out nine days ago. When do you stop the old one?'), [B('حين لا يوقّع به أحد أياماً', 'When nobody has used it for days'), B('في الموعد الذي كتبته لهم', 'On the date that I wrote to them'), B('فور أن يبدأ أول شريك', 'As soon as the first partner changes'), B('بعد 90 يوماً بالضبط', 'After exactly 90 days')], B('بابك يكتب أي مفتاح استُعمل ومتى، فتعرف من بقي على القديم وتكلّمه. والموعد وحده كان سيغلق الباب في وجه من بدّل متأخراً.', 'Your door writes down which key was used, and when. So you know who is still on the old one, and can talk to them. A date alone would shut the door on whoever changed late.')),
    T(B('الخادم على UTC، والسؤال يجب أن يصل في السابعة صباحاً بتوقيت الرياض. كم الساعة على الخادم عندها؟', 'The server is on UTC, and the question has to arrive at seven in the morning in Riyadh. What is the time on the server then?'), ['4', '04', '4:00', '04:00', '4 am', '4am', '4:00 am', '04:00 UTC'], B('الرياض تسبق UTC بثلاث ساعات طوال السنة. لكن لا تكتب 4 في الكود: اكتب `Asia/Riyadh`، فيصح الوقت أينما وُضع الخادم.', 'Riyadh is three hours ahead of UTC all through the year. But do not write a 4 into your code: write `Asia/Riyadh`, and the time is right wherever the server is.')),
    Q(B('ليلاً غيّر أحدهم اسم العمود `price` إلى `Price SAR`. ثم انقطع التيار وعاد، والبرنامج يبدأ من جديد. ماذا يقول فحص البداية؟', 'At night somebody gave the column `price` the name `Price SAR`. Then the power failed and came back, and the program starts again. What does its check say?'), [B('«خطأ»، ولا يبدأ', '“wrong”, and it does not start'), B('«مغلق»، ويبدأ', '“closed”, and the program starts'), B('لا شيء، ويقرأ العمود الثالث', 'Nothing, and it reads the third column'), B('لا شيء، والأسعار كلها صفر', 'Nothing, and all prices are zero')], B('الورقة أجابت، وليس فيها ما نحتاج إليه، والانتظار لا يغيّر ذلك: يلزم إنسان. أما «مغلق» فلخدمة لا تجيب الآن، وسيأتي دورها.', 'The sheet has answered, and what we need is not in it. Waiting does not change that: it takes a person. “Closed” is for a service that does not answer at the moment, and its turn will come.')),
    Q(B('أي هذه أول سطر جيد في `RUNBOOK.md`، لمن يرد على الهاتف ليلاً؟', 'Which of these is a good first line in `RUNBOOK.md`, for whoever answers the phone at night?'), [B('«البوت لا يجيب»', '“The bot does not answer”'), B('«`Refused` في `listen.py`»', '“`Refused` in `listen.py`”'), B('«قيمة `offset` قديمة»', '“The `offset` is too old”'), B('«راجع السجل من أوله»', '“Read the log from its start”')], B('هكذا يتكلم من يتصل، فيجد القارئ السطر من أول جملة يسمعها. ثم يأتي: أين أنظر، وماذا أفعل، وكيف أعرف أنه صار بخير.', 'This is how the caller speaks, so the reader finds the line from the first sentence. Then comes: where do I look, what do I do, and how do I know that it is well again.')),
    Q(B('لماذا تكتفي الدالة التي تسمع `SIGTERM` بإضافة كلمة إلى قائمة؟', 'Why does the function that hears `SIGTERM` do no more than add a word to a list?'), [B('قد تعمل في وسط أي سطر', 'It may run in the middle of any line'), B('القائمة أسرع من القاعدة', 'A list is faster than the database'), B('يقرأ Docker هذه القائمة', 'Docker reads this list afterwards'), B('تأتي الإشارة مرتين دائماً', 'The signal always comes two times')], B('وقد يكون ذلك السطر ممسكاً بقفل، فمن يطلبه مرة ثانية يقف إلى الأبد. نكتب أن الإشارة جاءت، والحلقة تسأل عنها بين جزء وجزء.', 'And that line may be holding a lock: whoever asks for it a second time stands still for ever. We write down that the signal came, and the loop asks for it between two parts.')),
    Q(B('في 7:10 وافقت هدى على 1,140. وفي 7:12 كتب سامي 1,100 في الخلية بيده. وفي 7:13 جاء البرنامج ليكتب. ماذا يفعل؟', 'At 7:10 Huda said yes to 1,140. At 7:12 Sami wrote 1,100 into the cell by hand. At 7:13 the program comes to write. What does it do?'), [B('يترك 1,100، ويقول ذلك', 'It leaves the 1,100, and says so'), B('يكتب 1,140، فالقرار لهدى', 'It writes 1,140, as Huda decides'), B('يسأل هدى مرة ثانية', 'It asks Huda a second time'), B('ينتظر حتى تفرغ الخلية', 'It waits until the cell is empty')], B('كان القرار عن خلية فيها سعر آخر. ومن كتب بعده قد يعرف شيئاً لا نعرفه، فلا نمحو ما كتب. والرسالة تقول من قرر، وماذا وجدنا.', 'The decision was about a cell with another price in it. Whoever wrote after it may know something that we do not, so we do not wipe it out. The message says who decided, and what we found.')),
    Q(B('في المشروع تصنع `tell` كل الرسائل من الجداول في كل جولة، ومعظمها كما كان. ماذا نكسب؟', 'In the project `tell` makes all of the messages from the tables in each round, and most of them are as before. What do we gain?'), [B('لا يضيع تغيير في الطريق', 'No change gets lost on the way'), B('تصل الرسائل أسرع من قبل', 'The messages arrive faster than before'), B('يكفي مفتاح واحد بدل اثنين', 'One key is enough, in place of two'), B('تبقى القاعدة أصغر', 'The database stays smaller')], B('من يرسل عند كل قرار ينسى موضعاً، أو ينقطع التيار بين القرار والإرسال. هنا الجداول هي الحقيقة، والرسالة صورة لها، و`post` لا يفعل شيئاً إن لم تتغير.', 'Whoever sends at each decision forgets one place, or the power fails between the decision and the sending. Here the tables are the truth, and a message is a picture of them. `post` does nothing where nothing has changed.')),
    O(B('رتّب صباح المساعد، من السابعة حتى تخرج أول رسالة.', 'Put the morning of the assistant in order, from seven o’clock until the first message leaves.'), [B('لا يجد سطراً لليوم', 'It finds no line for today'), B('يقرأ ورقة الناس', 'It reads the tab of the people'), B('يقارنها بدفتر الليل', 'It compares it with the book of the night'), B('يكتب الأسئلة وسطر اليوم معاً', 'It writes the questions and the line for today together'), B('يرسل أول رسالة', 'It sends the first message')], B('القراءة قبل المعاملة، فلا تنتظر القاعدة شبكة بطيئة. والإرسال بعدها، فالرسالة لا تعود. وما يُكتب بينهما: كله أو لا شيء.', 'The reading comes before the transaction, so the database does not wait for a slow network. The sending comes after it, as a message does not come back. And what is written in between: all of it, or nothing.')),
    Q(B('سعرنا 1,250، وأقل سعر نقبله 1,200، وفي متجر آخر 1,199. ماذا يفعل المساعد؟', 'We sell for 1,250, the lowest price that we accept is 1,200, and another shop has 1,199. What does the assistant do?'), [B('سطر للفريق، بلا سؤال', 'A line for the team, and no question'), B('يسأل هدى عن 1,199', 'It asks Huda about 1,199'), B('يسأل هدى عن 1,200 بدلاً منه', 'It asks Huda about 1,200 in its place'), B('لا شيء، فالفرق ريال واحد', 'Nothing, as it is a single riyal')], B('الحد كتبه إنسان وهو هادئ، وسؤال في السابعة صباحاً قد يكسره بضغطة واحدة. يعرف الفريق، ومن أراد غيّر الحد في الورقة بنفسه.', 'A person wrote the limit down in a calm hour, and a question at seven in the morning may break it with one press. The team knows of it, and can change the limit in the sheet.')),
  ]
};
