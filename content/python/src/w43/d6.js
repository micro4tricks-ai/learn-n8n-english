// Python week 43, day 6 — review of the week, the project (the net: the learner writes the tests, and play.py puts 50 wrong programs and two other right ones in front of them), test bank for the week.
// Checked 2027-01-01 with Python 3.14.10, pytest 9.0.2 and hypothesis 6.179.0: 85 tests notice 50 of 50 mistakes, and are green with three right programs; the two mistakes at the same moment were noticed 15 times of 15.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع: الشبكة', 'Project: the net'),
  goal: B('هذه المرة لا تكتب البرنامج، بل اختباراته. ثم تأتي 50 نسخة خاطئة منه، ونرى كم تلاحظ. وبرنامجان آخران صحيحان، ونرى هل تبقى خضراء. ثم تختبر نفسك في الأسبوع كله.',
    'This time you do not write the program, but its tests. Then 50 wrong versions of it come, and we see how many you notice. And two other programs that are right, and we see whether you stay green. Then test yourself on the whole week.'),
  review: [
    B('اسأل عن كل اختبار: أي خطأ يجعله أحمر؟ التغطية تقول إن السطر عمل، ولا تقول إن أحداً نظر.', 'Ask about each test: which mistake turns it red? Coverage says that a line ran, and not that anybody looked.'),
    B('القاعدة تصح في كل حالة، والحاسوب يصنع الحالات. ضع فيها الأطراف، وصغّر ما يكسرها قبل أن تقرأه.', 'A rule is true in every case, and the computer makes the cases. Put the edges in, and shrink what breaks it before you read it.'),
    B('بديل يقول «نعم» لكل شيء لا يختبر شيئاً. افحص ما بقي، واكسر كل سهم بثلاث طرق، واقطع الكهرباء في كل مكان.', 'A stand-in that says yes to everything tests nothing. Check what is left, break each arrow in three ways, and cut the power at each place.'),
    B('اختبار أحمر مرة من مئة يعلّم الجميع أن الأحمر لا يعني شيئاً. جد البقايا، وانتظر الشيء لا الوقت، واعزل بتاريخ.', 'A test that is red once in a hundred times teaches everybody that red means nothing. Find the leftovers, wait for the thing and not for the time, and give a quarantine a date.'),
    B('كل حالة في أرخص مكان يراها. والتحضير الغالي يُبنى مرة ويُنسخ.', 'Each case in the cheapest place that sees it. And what is dear to prepare is built once and copied.'),
    B('الأسبوع كله في جملة: الاختبار الجيد أحمر مع كل خطأ، وأخضر مع كل صواب.', 'The whole week in a sentence: a good test is red for each mistake, and green for everything that is right.')
  ],
  project: B(`**الشبكة.** في المتجر بطاقات هدايا جديدة. كتب وكيل برمجي الملف \`cards.py\`، وهو صحيح. وكتب الوكيل نفسه سبعة اختبارات، وكلها خضراء. تسأل هدى سؤالاً بسيطاً: «إذا غيّر أحد هذا في الشهر القادم وكسر شيئاً، فهل سنلاحظ؟»

هذه المرة **لا** تكتب البرنامج. تكتب الاختبارات. و\`play.py\` يقلب كل شيء: يضع أمام اختباراتك 50 نسخة خاطئة من \`cards.py\`، واحدة بعد واحدة، ويعدّ كم لاحظت منها. ثم يأتي برنامجان آخران صحيحان، لكنهما مكتوبان بطريقة أخرى. معهما يجب أن تبقى اختباراتك خضراء.

في البيانات أسفل الصفحة \`cards.py\` و\`play.py\` واختبارات الوكيل السبعة. ضع الأولين في مجلد جديد، والاختبارات في \`tests/test_cards.py\`.

\`\`\`
uv init --bare
uv add --dev pytest hypothesis
uv run python play.py
\`\`\`

**ابدأ بالأمر الثالث.** الاختبارات السبعة تمر على نحو 80% من الأسطر، وتلاحظ 8 أخطاء من 50. وواحد منها أحمر مع برنامج صحيح.

**ما وعد به المتجر** (كله يمكن اختباره، ولا يجوز اختبار غيره):

| | الوعد |
|---|---|
| 1 | \`show(1205)\` تعطي \`"12.05 SAR"\`، ومع الفواصل: \`1,234,567.89 SAR\`. و\`read\` طريق العودة. وتقبل مبلغاً بلا فواصل أيضاً. وكل ما عدا ذلك \`ValueError\`: رقم واحد بعد النقطة، ومسافة زائدة، وعلامة ناقص، وأرقام غير 0 إلى 9 |
| 2 | \`issue(db, code, phone, halalas, day)\`: من 50 إلى 2,000 ريال، والحدّان مقبولان، وبلا هللات. الرمز نفسه مرتين \`ValueError\`، والبطاقة الأولى تبقى كما هي |
| 3 | البطاقة صالحة 365 يوماً بعد يوم إصدارها. واليوم الأخير ما زال محسوباً |
| 4 | \`spend(db, code, number, halalas, day)\` تأخذ الموجود، وعلى الأكثر \`halalas\`، وتعطي كم أخذت. صفر أو أقل \`ValueError\`، وكذلك بطاقة انتهت. وعندها لا يتغير شيء |
| 5 | رقم الطلب نفسه مرة ثانية لا يأخذ شيئاً، ويعطي جواب المرة الأولى. والطلب الملغى لا يُدفع من جديد: \`ValueError\` |
| 6 | \`give_back(db, number)\` تعيد ما أُخذ، وتعطي هذا المبلغ. وفي المرة الثانية تعطي 0. وتعمل مع بطاقة فارغة أيضاً. بطاقة أو طلب غير موجود: \`LookupError\` |
| 7 | عملاء كثيرون في اللحظة نفسها لا يصرفون أكثر من الموجود أبداً، ولا يرى أي منهم خطأ |
| 8 | \`remind(db, sms, day)\` ترسل رسالة واحدة لكل بطاقة ليست فارغة، من 14 يوماً قبل اليوم الأخير وحتى اليوم الأخير. في النص المبلغ كما تكتبه \`show\`، واليوم الأخير بشكل \`2028-01-18\` |
| 9 | إذا رمت \`sms.send(key, phone, text)\` خطأ \`TimeoutError\`، وصلت رسائل الآخرين مع ذلك. تعطي \`remind\` عدد ما فشل، والتشغيل التالي يجرّبه من جديد. **والخدمة تتجاهل رسالة ثانية بالمفتاح نفسه**، فيصل إلى كل عميل رسالة واحدة بالضبط، مهما حدث |
| 10 | رمز البطاقة مثل المال. لا يخرج من عندنا كاملاً أبداً: لا في التقرير، ولا في أي شيء يذهب إلى \`sms.send\` |
| 11 | \`report(db, day)\` تبدو كما وافقت عليها هدى: شغّلها مرة، واقرأها، واحفظها. مرتبة حسب اليوم الأخير ثم الرمز. البطاقات المنتهية تُحسب في العدد، ولا تُحسب في المجموع |

**ما لم يعد به أحد:** كلمات الخطأ، وبقية نص الرسالة، وترتيب الرسائل، وشكل المفتاح، وأسماء الجداول. إذا اختبرت واحداً منها، فالتجربة 3 حمراء. اسأل من الباب الأمامي: الدوال التي في الجدول فقط، و\`open_db(path)\`.

**التجارب العشر**

- 1 و2: خضراء مع البرنامج الصحيح، بترتيبك وبالترتيب المعاكس.
- 3: خضراء مع البرنامجين الآخرين الصحيحين.
- 4: أقل من 30 ثانية، وبلا \`sleep\`، وبلا ملفات متروكة.
- 5 إلى 10: الأخطاء الخمسون في ستة أبواب. يُحسب الخطأ ملاحَظاً إذا احمرّ اختبار واحد على الأقل. واختبار لا يمكن تحميله أصلاً لا يُحسب.

يقول \`play.py\` مثلاً \`w17\`، ولا يقول ما الخطأ فيها. **فكّر أولاً:** أي وعد ينتمي إلى هذا الباب، وأي كلمة فيه بلا اختبار عندك؟ إذا توقفت أكثر من ربع ساعة: \`uv run python play.py --show w17\`.

**هناك فخ يكلف أكثر من غيره:** أن تنظر إلى الخمسين كلها أولاً، وتكتب اختباراً لكل واحدة. عندها عندك شبكة لهذه الخمسين بالضبط، وتمر الحادية والخمسون. اكتب من الوعود، واجعل القائمة حكماً.

**اعمل بهذا الترتيب:**

1. اكتب الوعود في \`TESTS.md\`، ولكل منها سطر: أي خطأ يجعل هذا الاختبار أحمر؟
2. اكتب fixture فيها قاعدة بيانات فارغة في \`tmp_path\`، ودالة قصيرة تصنع بطاقة عادية. ثم الحدود (1 إلى 4).
3. اكتب \`Sms\` بنفسك: يحفظ ما وصل، ويتجاهل مفتاحاً ثانياً، ويمكن أن يكون فيه عطل.
4. الصرف والإعادة: قصص بجانب نموذج بسيط. تجد أكثر من عشرة اختبارات منفردة.
5. اثنان في اللحظة نفسها: حاجز، واتصالات حقيقية، وملف حقيقي. ثم التقرير، كنص قرأته.
6. شغّل \`play.py\`. ولكل خطأ لم يُلاحظ: هل تنقص حالة، أم ينقص وعد كامل؟`,
`**The net.** The shop has new gift cards. An agent wrote \`cards.py\`, and it is right. The same agent wrote seven tests, and all are green. Huda asks a simple question: “If somebody changes this next month and breaks something, will we notice?”

This time you do **not** write the program. You write the tests. And \`play.py\` turns everything round: it puts 50 wrong versions of \`cards.py\` in front of your tests, one after the other, and counts how many they notice. Then come two other programs that are right, but written in another way. For them your tests have to stay green.

The data below has \`cards.py\`, \`play.py\`, and the seven tests of the agent. Put the first two into a new folder, and the tests into \`tests/test_cards.py\`.

\`\`\`
uv init --bare
uv add --dev pytest hypothesis
uv run python play.py
\`\`\`

**Begin with the third command.** The seven tests cover about 80% of the lines, and notice 8 of 50 mistakes. And one of them is red for a program that is right.

**What the shop has promised** (all of it can be tested, and nothing else may be):

| | The promise |
|---|---|
| 1 | \`show(1205)\` is \`"12.05 SAR"\`, with commas: \`1,234,567.89 SAR\`. \`read\` is the way back. It also takes an amount without commas. All else is a \`ValueError\`: one digit after the point, spaces too many, a minus, other digits than 0 to 9 |
| 2 | \`issue(db, code, phone, halalas, day)\`: from 50 to 2,000 riyals, both included, and no halalas. The same code twice is a \`ValueError\`, and the first card stays as it is |
| 3 | A card is valid for 365 days after the day on which it was issued. The last day still counts |
| 4 | \`spend(db, code, number, halalas, day)\` takes what is there, at most \`halalas\`, and gives back how much that was. Zero or less is a \`ValueError\`, and so is a card that is no longer valid. Then nothing changes |
| 5 | The same order number a second time takes nothing, and gives the same answer as the first time. An order that was cancelled cannot be paid again: \`ValueError\` |
| 6 | \`give_back(db, number)\` puts back what was taken, and gives this amount. The second time it gives 0. It works for an empty card as well. A card or an order that is not there is a \`LookupError\` |
| 7 | Many customers at the same moment never spend more than there is, and none of them sees an error |
| 8 | \`remind(db, sms, day)\` sends one message for each card that is not empty, from 14 days before the last day until the last day. In the text there are the amount, as \`show\` writes it, and the last day, as \`2028-01-18\` |
| 9 | If \`sms.send(key, phone, text)\` raises a \`TimeoutError\`, the others get theirs all the same. \`remind\` gives the number of those that failed, and the next run tries them again. **The service ignores a second message with the same key**, so each customer gets exactly one, whatever happens |
| 10 | The code of a card is as good as money. It never leaves us in full: not in the report, and not in anything that goes to \`sms.send\` |
| 11 | \`report(db, day)\` looks as Huda has approved it: run it once, read it, and keep it. It is sorted by the last day, and then by code. Cards that are over count in the number, and not in the sum |

**What nobody has promised:** the words of an error, the rest of the text in a message, the order of the messages, the form of a key, and the names of tables. If you test one of these, trial 3 is red. So ask through the front door: only the functions in the table, and \`open_db(path)\`.

**The ten trials**

- 1 and 2: green with the right program, in your order and in the opposite one.
- 3: green with the two other programs that are right.
- 4: less than 30 seconds, no \`sleep\`, and no files are left behind.
- 5 to 10: the 50 mistakes, in six areas. A mistake counts as noticed if at least one test is red. A test that cannot even be loaded does not count.

\`play.py\` says \`w17\`, and not what is wrong there. **Think first:** which promise belongs to this area, and for which of its words do you have no test? If you are stuck for more than a quarter of an hour: \`uv run python play.py --show w17\`.

**There is a trap that costs the most:** to look at all 50 first, and to write one test for each. Then you have a net for exactly these 50, and the 51st goes through. Write from the promises, and use the list as a judge.

**Work in this order:**

1. Write the promises into \`TESTS.md\`, with one line for each: which mistake turns this test red?
2. Write a fixture with an empty database in \`tmp_path\`, and a short function that makes a usual card. Then the limits (1 to 4).
3. Write an \`Sms\` of your own: it keeps what has arrived, ignores a second key, and can have a fault.
4. Spending and giving back: stories next to a simple model. It finds more than ten single tests.
5. Two at the same moment: a barrier, real connections, a real file. Then the report, as a text that you have read.
6. Run \`play.py\`. For each that was not noticed: is a case missing, or a whole promise?`),
  data: `# ----- cards.py -----
"""cards.py: the gift cards of the shop. Amounts are whole halalas, a day is a date. This program is right: do not change it."""
import re
import sqlite3
from contextlib import contextmanager
from datetime import timedelta

LEAST, MOST = 5_000, 200_000
VALID, REMIND = timedelta(days=365), timedelta(days=14)


def show(halalas):
    return f"{halalas // 100:,}.{halalas % 100:02} SAR"


def read(text):
    if not re.fullmatch(r"(\\d{1,3}(,\\d{3})*|\\d+)\\.\\d\\d SAR", text, re.ASCII):
        raise ValueError(f"this is no amount: {text!r}")
    return int(re.sub("[^0-9]", "", text))


def open_db(path):
    db = sqlite3.connect(path, timeout=30, autocommit=True)
    db.execute("CREATE TABLE IF NOT EXISTS cards (id INTEGER PRIMARY KEY, code TEXT UNIQUE NOT NULL, phone TEXT NOT NULL, halalas INTEGER NOT NULL, until TEXT NOT NULL, reminded INTEGER NOT NULL DEFAULT 0)")
    db.execute("CREATE TABLE IF NOT EXISTS taken (number TEXT PRIMARY KEY, card INTEGER NOT NULL, halalas INTEGER NOT NULL, cancelled INTEGER NOT NULL DEFAULT 0)")
    return db


@contextmanager
def writing(db):
    """All of it or nothing, and nobody else writes in between."""
    db.execute("BEGIN IMMEDIATE")
    try:
        yield
    except BaseException:
        db.execute("ROLLBACK")
        raise
    db.execute("COMMIT")


def issue(db, code, phone, halalas, day):
    if not LEAST <= halalas <= MOST or halalas % 100:
        raise ValueError("from 50 to 2,000 riyals, and no halalas")
    try:
        db.execute("INSERT INTO cards (code, phone, halalas, until) VALUES (?, ?, ?, ?)", (code, phone, halalas, (day + VALID).isoformat()))
    except sqlite3.IntegrityError:
        raise ValueError("there is a card with this code") from None


def balance(db, code):
    row = db.execute("SELECT halalas FROM cards WHERE code = ?", (code,)).fetchone()
    if row is None:
        raise LookupError("no such card")
    return row[0]


def spend(db, code, number, halalas, day):
    """Takes what is there, at most \`halalas\`, and gives back how much that was."""
    if halalas <= 0:
        raise ValueError("more than nothing")
    with writing(db):
        before = db.execute("SELECT halalas, cancelled FROM taken WHERE number = ?", (number,)).fetchone()
        if before and before[1]:
            raise ValueError("this order was cancelled")
        if before:
            return before[0]
        card = db.execute("SELECT id, halalas, until FROM cards WHERE code = ?", (code,)).fetchone()
        if card is None:
            raise LookupError("no such card")
        if day.isoformat() > card[2]:
            raise ValueError("this card is not valid any more")
        take = min(card[1], halalas)
        db.execute("UPDATE cards SET halalas = halalas - ? WHERE id = ?", (take, card[0]))
        db.execute("INSERT INTO taken (number, card, halalas) VALUES (?, ?, ?)", (number, card[0], take))
        return take


def give_back(db, number):
    """The order was cancelled. Gives back how much went to the card: the second time nothing."""
    with writing(db):
        row = db.execute("SELECT card, halalas, cancelled FROM taken WHERE number = ?", (number,)).fetchone()
        if row is None:
            raise LookupError("no such order")
        if row[2]:
            return 0
        db.execute("UPDATE cards SET halalas = halalas + ? WHERE id = ?", (row[1], row[0]))
        db.execute("UPDATE taken SET cancelled = 1 WHERE number = ?", (number,))
        return row[1]


def remind(db, sms, day):
    """sms.send(key, phone, text). Gives the number of messages that did not go out: they are tried again tomorrow."""
    failed = 0
    rows = db.execute("SELECT id, phone, halalas, until FROM cards WHERE halalas > 0 AND NOT reminded AND until >= ? AND until <= ? ORDER BY until, id",
                      (day.isoformat(), (day + REMIND).isoformat())).fetchall()
    for card, phone, halalas, until in rows:
        try:
            sms.send(f"remind-{card}", phone, f"Your gift card has {show(halalas)}. The last day is {until}.")
        except OSError:
            failed += 1
            continue
        db.execute("UPDATE cards SET reminded = 1 WHERE id = ?", (card,))
    return failed


def report(db, day):
    lines, open_halalas = [f"Gift cards on {day}"], 0
    rows = db.execute("SELECT code, halalas, until FROM cards ORDER BY until, code").fetchall()
    for code, halalas, until in rows:
        valid = day.isoformat() <= until
        open_halalas += halalas if valid else 0
        lines.append(f"****{code[-4:]} {show(halalas):>13}  {f'until {until}' if valid else 'expired'}")
    return "\\n".join(lines + [f"{len(rows)} cards, {show(open_halalas)} open"]) + "\\n"

# ----- tests/test_cards.py, the seven tests of the agent -----
"""The tests as an agent wrote them. All green, and 79% of the lines are covered."""
from datetime import date
from unittest.mock import Mock

import cards

DAY = date(2027, 1, 18)


def test_show():
    assert cards.show(123400) == "1,234.00 SAR"


def test_read():
    assert cards.read("12.50 SAR") == 1250


def test_issue_and_balance():
    db = cards.open_db(":memory:")
    cards.issue(db, "GIFT00001234", "0500000001", 10_000, DAY)
    assert cards.balance(db, "GIFT00001234") == 10_000


def test_spend():
    db = cards.open_db(":memory:")
    cards.issue(db, "GIFT00001234", "0500000001", 10_000, DAY)
    assert cards.spend(db, "GIFT00001234", "A-1", 4_000, DAY) is not None
    assert cards.balance(db, "GIFT00001234") >= 0


def test_give_back():
    db = cards.open_db(":memory:")
    cards.issue(db, "GIFT00001234", "0500000001", 10_000, DAY)
    cards.spend(db, "GIFT00001234", "A-1", 4_000, DAY)
    cards.give_back(db, "A-1")
    assert cards.balance(db, "GIFT00001234") == 10_000


def test_remind():
    db, sms = cards.open_db(":memory:"), Mock()
    cards.issue(db, "GIFT00001234", "0500000001", 10_000, DAY)
    cards.remind(db, sms, date(2028, 1, 10))
    sms.send.assert_called_once_with("remind-1", "0500000001", "Your gift card has 100.00 SAR. The last day is 2028-01-18.")


def test_report():
    db = cards.open_db(":memory:")
    cards.issue(db, "GIFT00001234", "0500000001", 10_000, DAY)
    assert "1 cards" in cards.report(db, DAY)

# ----- play.py -----
"""play.py: ten trials for your tests. It does not look at your program, but at your tests: what do they notice, and when are they red for nothing?

    uv run python play.py                 all trials (one or two minutes)
    uv run python play.py --show w17      what is wrong in version w17 (look at it only when you are stuck)
"""
import difflib
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

HERE = Path(__file__).resolve().parent
RIGHT = (HERE / "cards.py").read_text("utf-8")
AREAS = {"money": "amounts as text", "cards": "new cards and their limits", "spend": "to spend and to give back", "moment": "two at the same moment", "remind": "the reminders", "report": "the report"}

WRONG = [                                                                       # area, old text, new text
    ("money", "{halalas % 100:02}", "{halalas % 100}"),
    ("money", "{halalas // 100:,}", "{halalas // 100}"),
    ("money", ", re.ASCII)", ")"),
    ("money", r"\\.\\d\\d SAR", r"\\.\\d\\d? SAR"),
    ("money", "re.fullmatch", "re.match"),
    ("money", "|\\\\d+)", ")"),
    ("cards", "not LEAST <= halalas", "not LEAST < halalas"),
    ("cards", "<= MOST", "< MOST"),
    ("cards", "not LEAST <= halalas <= MOST or", "halalas < LEAST or"),
    ("cards", " or halalas % 100", ""),
    ("cards", "INSERT INTO cards (", "INSERT OR REPLACE INTO cards ("),
    ("cards", "VALID, REMIND = timedelta(days=365)", "VALID, REMIND = timedelta(days=364)"),
    ("cards", "VALID, REMIND = timedelta(days=365)", "VALID, REMIND = timedelta(days=366)"),
    ("spend", "day.isoformat() > card[2]", "day.isoformat() >= card[2]"),
    ("spend", "        if day.isoformat() > card[2]:\\n            raise ValueError(\\"this card is not valid any more\\")\\n", ""),
    ("spend", "take = min(card[1], halalas)", "take = halalas"),
    ("spend", "        take = min(card[1], halalas)", "        if card[1] < halalas:\\n            raise ValueError(\\"not enough\\")\\n        take = halalas"),
    ("spend", "            return before[0]\\n", "            db.execute(\\"DELETE FROM taken WHERE number = ?\\", (number,))\\n"),
    ("spend", "return before[0]", "return 0"),
    ("spend", "return before[0]", "return halalas"),
    ("spend", "return before[0]", "raise ValueError(\\"this order was paid already\\")"),
    ("spend", "if halalas <= 0:", "if halalas < 0:"),
    ("spend", "    if halalas <= 0:\\n        raise ValueError(\\"more than nothing\\")\\n", ""),
    ("spend", "        if before and before[1]:\\n            raise ValueError(\\"this order was cancelled\\")\\n", ""),
    ("spend", "        return take", "        return halalas"),
    ("spend", "        if row[2]:\\n            return 0\\n", ""),
    ("spend", "(row[1], row[0]))\\n        db", "(db.execute(\\"SELECT sum(halalas) FROM taken WHERE card = ?\\", (row[0],)).fetchone()[0], row[0]))\\n        db"),
    ("spend", "        return row[1]\\n", "        return 0\\n"),
    ("spend", "UPDATE cards SET halalas = halalas + ? WHERE id = ?", "UPDATE cards SET halalas = halalas + ? WHERE id = ? AND halalas > 0"),
    ("moment", "db.execute(\\"BEGIN IMMEDIATE\\")", "db.execute(\\"BEGIN\\")"),
    ("moment", "    with writing(db):\\n        before", "    if True:\\n        before"),
    ("remind", "timedelta(days=14)", "timedelta(days=13)"),
    ("remind", "timedelta(days=14)", "timedelta(days=15)"),
    ("remind", "halalas > 0 AND NOT", "NOT"),
    ("remind", "until >= ? AND until", "until > ? AND until"),
    ("remind", "until >= ? AND until", "until > date(?, '-9 days') AND until"),
    ("remind", "        db.execute(\\"UPDATE cards SET reminded = 1 WHERE id = ?\\", (card,))\\n", ""),
    ("remind", "            failed += 1\\n            continue\\n", "            failed += 1\\n"),
    ("remind", "        except OSError:\\n            failed += 1\\n            continue\\n", "        finally:\\n            pass\\n"),
    ("remind", "    for card, phone, halalas, until in rows:\\n", "    for card, phone, halalas, until in rows:\\n        db.execute(\\"UPDATE cards SET reminded = 1 WHERE id = ?\\", (card,))\\n"),
    ("remind", "f\\"remind-{card}\\"", "f\\"remind-{card}-{day}\\""),
    ("remind", "f\\"remind-{card}\\"", "f\\"remind-{until}\\""),
    ("remind", "f\\"remind-{card}\\"", "\\"remind-\\" + db.execute(\\"SELECT code FROM cards WHERE id = ?\\", (card,)).fetchone()[0]"),
    ("remind", "has {show(halalas)}. The", "is waiting for you. The"),
    ("remind", "    return failed\\n", "    return 0\\n"),
    ("report", "****{code[-4:]}", "{code}"),
    ("report", "halalas if valid else 0", "halalas"),
    ("report", "valid = day.isoformat() <= until", "valid = day.isoformat() < until"),
    ("report", "FROM cards ORDER BY until, code", "FROM cards ORDER BY code"),
    ("report", ":>13}", "}"),
]

OTHER_WORDS = [                                                                 # right as well: what it changes was never promised
    ("there is a card with this code", "taken"), ("this card is not valid any more", "too late"), ("no such card", "?"), ("no such order", "?"), ("more than nothing", "no"), ("this order was cancelled", "no"),
    ("Your gift card has {show(halalas)}. The last day is {until}.", "Until {until} you can still spend {show(halalas)} with us."), ("ORDER BY until, id", "ORDER BY id DESC"), ("f\\"remind-{card}\\"", "f\\"card{card}end\\""),
    ("FROM taken", "FROM used"), ("INTO taken", "INTO used"), ("UPDATE taken", "UPDATE used"), ("EXISTS taken", "EXISTS used"),
]

OTHER_WAY = '''"""The same promises, kept in another way: one list of everything that happened, and no balance anywhere."""
import hashlib
import sqlite3
from datetime import date, timedelta


def show(halalas):
    riyals, rest = divmod(halalas, 100)
    return format(riyals, ",") + "." + str(rest).zfill(2) + " SAR"


def read(text):
    digits = text.removesuffix(" SAR")
    whole, _, rest = digits.partition(".")
    first, *groups = whole.split(",")
    plain = first + "".join(groups)
    fine = digits != text and len(rest) == 2 and first and (plain + rest).isascii() and (plain + rest).isdigit()
    if not fine or groups and (len(first) > 3 or any(len(group) != 3 for group in groups)):
        raise ValueError(text)
    return int(plain) * 100 + int(rest)


def open_db(path):
    db = sqlite3.connect(path, timeout=30)
    db.execute("CREATE TABLE IF NOT EXISTS story (at INTEGER PRIMARY KEY, what TEXT, code TEXT, number TEXT, halalas INTEGER, extra TEXT)")
    db.commit()
    return db


def _lines(db, **where):
    (name, value), = where.items()
    return db.execute(f"SELECT what, code, halalas, extra, number FROM story WHERE {name} = ? ORDER BY at", (value,)).fetchall()


def _add(db, *line):
    db.execute("INSERT INTO story (what, code, number, halalas, extra) VALUES (?, ?, ?, ?, ?)", line)


def _last_day(first):
    return date.fromisoformat(first[3].split()[0]) + timedelta(days=365)


def issue(db, code, phone, halalas, day):
    if halalas not in range(5000, 200001, 100):
        raise ValueError("amount")
    with db:
        db.execute("BEGIN IMMEDIATE")
        if _lines(db, code=code):
            raise ValueError("code")
        _add(db, "issue", code, None, halalas, f"{day} {phone}")


def balance(db, code):
    found = _lines(db, code=code)
    if not found:
        raise KeyError(code)
    return sum(line[2] for line in found)


def spend(db, code, number, halalas, day):
    if halalas < 1:
        raise ValueError("amount")
    with db:
        db.execute("BEGIN IMMEDIATE")
        known = _lines(db, number=number)
        if len(known) == 2:
            raise ValueError("cancelled")
        if known:
            return -known[0][2]
        have = balance(db, code)
        if day > _last_day(_lines(db, code=code)[0]):
            raise ValueError("day")
        take = halalas if halalas < have else have
        _add(db, "spend", code, number, -take, None)
    return take


def give_back(db, number):
    with db:
        db.execute("BEGIN IMMEDIATE")
        known = _lines(db, number=number)
        if not known:
            raise KeyError(number)
        if len(known) == 2:
            return 0
        _add(db, "back", known[0][1], number, -known[0][2], None)
    return -known[0][2]


def remind(db, sms, day):
    lost = []
    for code, in db.execute("SELECT code FROM story WHERE what = 'issue' ORDER BY random()").fetchall():
        found = _lines(db, code=code)
        last, have = _last_day(found[0]), sum(line[2] for line in found)
        if have and 0 <= (last - day).days <= 14 and not any(line[0] == "told" for line in found):
            try:
                sms.send(hashlib.sha256(f"{code}/{found[0][3]}".encode()).hexdigest()[:20], found[0][3].split()[1], f"{last}: {show(have)}")
            except OSError:
                lost.append(code)
            else:
                with db:
                    _add(db, "told", code, None, 0, None)
    return len(lost)


def report(db, day):
    found = sorted((_last_day(_lines(db, code=code)[0]), code) for code, in db.execute("SELECT code FROM story WHERE what = 'issue'"))
    text, total = f"Gift cards on {day.isoformat()}\\\\n", 0
    for last, code in found:
        have = balance(db, code)
        total += have * (day <= last)
        text += f"****{code[-4:]} " + show(have).rjust(13) + "  " + (f"until {last}" if day <= last else "expired") + "\\\\n"
    return text + f"{len(found)} cards, {show(total)} open\\\\n"
'''

REVERSED = "def pytest_collection_modifyitems(items):\\n    items.reverse()\\n"


def change(pairs, text=RIGHT):
    for old, new in pairs:
        assert old in text, f"cards.py was changed: {old!r} is not in it any more"
        text = text.replace(old, new, 1) if len(pairs) == 1 else text.replace(old, new)
    return text


def run(program, *options, plugin=""):
    """Your tests with this program, in a folder of their own. Gives green, RED or broken, what pytest said, the seconds, and the files that are left."""
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as folder:
        folder = Path(folder)
        shutil.copytree(HERE / "tests", folder / "tests", ignore=shutil.ignore_patterns("__pycache__", ".hypothesis", ".pytest_cache"))
        (folder / "cards.py").write_text(program, "utf-8")
        (folder / "play_plugin.py").write_text(plugin, "utf-8")
        (folder / "pytest.ini").write_text("[pytest]\\npythonpath = .\\n", "utf-8")
        before, start = {path for path in folder.rglob("*")}, time.perf_counter()
        try:
            done = subprocess.run([sys.executable, "-m", "pytest", "-q", "--tb=line", "-p", "no:cacheprovider", "-p", "no:randomly", "-p", "play_plugin", *options, "tests"], cwd=folder, capture_output=True, text=True, encoding="utf-8", errors="replace",
                                  timeout=180, env=os.environ | {"PYTHONDONTWRITEBYTECODE": "1", "PYTHONUTF8": "1", "PYTHONPATH": ""})
            code, said = done.returncode, done.stdout + done.stderr
        except subprocess.TimeoutExpired:
            code, said = 99, "more than three minutes"
        left = [str(path.relative_to(folder)) for path in folder.rglob("*") if path not in before and not {"__pycache__", ".hypothesis"} & set(path.relative_to(folder).parts)]
        return {0: "green", 1: "RED"}.get(code, "broken"), said, time.perf_counter() - start, left


def why(said):
    lines = [line for line in said.splitlines() if re.match(r"(FAILED|ERROR|E  )|.*(Error|assert)", line)]
    return "".join(f"\\n        {line[:150]}" for line in lines[:3]) or "\\n        " + said.strip()[-150:]


def main():
    if "--show" in sys.argv:
        number = int(sys.argv[-1].lstrip("w")) - 1
        new = change([WRONG[number][1:]])
        print("\\n".join(difflib.unified_diff(RIGHT.splitlines(), new.splitlines(), "right", sys.argv[-1], lineterm="", n=2)))
        return
    good = 0

    def trial(name, fine, more=""):
        nonlocal good
        good += fine
        print(f"{'ok ' if fine else 'NO '} {name}{more}", flush=True)

    colour, said, seconds, left = run(RIGHT)
    tests = re.search(r"(\\d+) passed", said)
    trial("the right program is green", colour == "green" and bool(tests), f": {tests[1]} tests" if colour == "green" and tests else why(said))
    if colour != "green":
        sys.exit("Your tests are not green with the right program, so the rest makes no sense yet.")
    other, said_other, _, _ = run(RIGHT, plugin=REVERSED)
    trial("and in the opposite order", other == "green", "" if other == "green" else why(said_other))
    versions = {"other words and other tables": change(OTHER_WORDS), "another way to keep the same promises": OTHER_WAY}
    brittle = [f"\\n      {name}:{why(said)}" for name, program in versions.items() for colour, said, _, _ in [run(program)] if colour != "green"]
    trial("two other programs that are right are green as well", not brittle, "".join(brittle))
    sleeps = [path.name for path in (HERE / "tests").rglob("*.py") if re.search(r"\\bsleep\\(", path.read_text("utf-8"))]
    trial("fast and tidy", seconds < 30 and not sleeps and not left, f": {seconds:.0f} seconds" + (f", a sleep in {sleeps}" if sleeps else "") + (f", files left behind: {left[:3]}" if left else ""))
    with ThreadPoolExecutor(max(1, min(4, (os.cpu_count() or 2) // 2))) as pool:
        results = list(pool.map(lambda one: run(change([one[1:]]), "-x"), WRONG))
    for area, title in AREAS.items():
        numbers = [number for number, one in enumerate(WRONG) if one[0] == area]
        missed = [f"w{number + 1}" for number in numbers if results[number][0] != "RED"]
        trial(title, not missed, f": {len(numbers) - len(missed)} of {len(numbers)} mistakes noticed" + (f", not noticed: {' '.join(missed)}" if missed else ""))
    noticed = sum(result[0] == "RED" for result in results)
    print(f"\\n{good} of 10 trials, {noticed} of {len(WRONG)} mistakes noticed")
    sys.exit(good < 10)


if __name__ == "__main__":
    main()

# commands
uv run python play.py
uv run python play.py --show w17
# expected answers (the number of tests and the seconds are yours)
ok  the right program is green: 85 tests
ok  and in the opposite order
ok  two other programs that are right are green as well
ok  fast and tidy: 4 seconds
ok  amounts as text: 6 of 6 mistakes noticed
ok  new cards and their limits: 7 of 7 mistakes noticed
ok  to spend and to give back: 16 of 16 mistakes noticed
ok  two at the same moment: 2 of 2 mistakes noticed
ok  the reminders: 14 of 14 mistakes noticed
ok  the report: 5 of 5 mistakes noticed

10 of 10 trials, 50 of 50 mistakes noticed

# and with the seven tests from the start:
3 of 10 trials, 8 of 50 mistakes noticed`,
  doneIf: [
    B('`play.py` يقول `10 of 10 trials, 50 of 50 mistakes noticed`.', '`play.py` says `10 of 10 trials, 50 of 50 mistakes noticed`.'),
    B('في `TESTS.md` سطر لكل وعد: أي خطأ يجعل اختباره أحمر.', 'In `TESTS.md` there is a line for each promise: which mistake turns its test red.'),
    B('لم تستعمل `--show` لأكثر من خمس نسخ، وتعرف لكل منها أي وعد فاتك.', 'You have used `--show` for five versions at most, and know for each of them which promise you had missed.'),
    B('كسرت `cards.py` بيدك في ثلاثة أماكن ليست في القائمة، ولاحظت اختباراتك ذلك. ثم أعدته.', 'You have broken `cards.py` by hand at three places that are not on the list, and your tests have noticed. Then you have put it back.'),
    B('عندك سؤالان على الأقل لهدى عن شيء لم يعد به أحد.', 'You have at least two questions for Huda about something that nobody has promised.')
  ],
  solution: B(`في حلنا 85 اختباراً في ستة ملفات، نحو 300 سطر. تحتاج إلى 4 ثوان، وتلاحظ الأخطاء كلها وعددها 50، وتبقى خضراء مع البرامج الثلاثة الصحيحة. 40 منها اختبار واحد في الحقيقة: قصة من 20 خطوة بجانب نموذج، بـ 40 بذرة.

**ماذا أخطأت نسختنا الأولى؟** شيئين، وقالهما \`play.py\`:

- **التجربة 3 كانت حمراء.** في اختبار انقطاع الكهرباء جعلنا الخدمة تنطفئ عند العميل الثاني، وتوقعنا أن الأول وصلته رسالته. لكن لم يعد أحد بترتيب للرسائل، والبرنامج الآخر يمشي من الآخر إلى الأول. الآن تنقطع الكهرباء بعد الرسالة رقم n، أياً كان صاحبها.
- **w3 لم تُلاحظ.** اختبرنا الأرقام العربية، لكن كلها معاً: \`١٢.٥٠ SAR\`. البرنامج الخاطئ يسقط معها لسبب آخر، بالحظ. ومع \`١٢.50 SAR\` يقرأ 50 هللة. الاختبار الأخضر لسبب خاطئ يبدو مثل غيره.

**أين الأسبوع في الحل؟**

| اليوم | في الحل |
|---|---|
| 1 | لكل حد الرقم نفسه وجاره: 49 و50 و2,000 و2,001 ريال، و14 و15 يوماً |
| 2 | ذهاب وعودة للمبالغ بـ Hypothesis، وقصص بجانب نموذج من قاموسين |
| 3 | \`Sms\` يحفظ ما وصل. والعطلان \`never arrived\` و\`answer lost\`، والكهرباء بعد كل رسالة |
| 4 | حاجز، و12 جولة، واتصال لكل عميل. ولا يحتاج اختبار إلى آخر |
| 5 | \`desk.card()\` هي البطاقة العادية، والتقرير نص ذهبي داخل الاختبار |

**بعض الأخطاء، ومن يلاحظها:**

- **اليوم الأخير أبكر بيوم** (\`>=\` بدل \`>\`). لا يراه إلا اختبار في اليوم الأخير نفسه. واختبارات الوكيل السبعة لم تغادر اليوم الأول.
- **الطلب نفسه مرة ثانية يعطي 0.** لا يُؤخذ شيء مرتين، فالرصيد صحيح. لكن الصندوق يقول: «دفعت البطاقة 0»، ويدفع العميل من جديد. القصص تقارن الجواب أيضاً، لا الرصيد وحده.
- **الطلب الملغى يُدفع من جديد.** نادراً ما يفكر فيه اختبار منفرد: ادفع، ألغ، ادفع. ويجده النموذج في واحدة من أولى القصص.
- **\`BEGIN\` بدل \`BEGIN IMMEDIATE\`.** لا يضيع مال. لكن بعض العملاء الستة يحصلون على \`database is locked\`. لذلك للوعد 7 نصف ثان: لا يرى أي منهم خطأ.
- **وُضعت العلامة قبل الإرسال.** كل شيء سليم في كل يوم عادي. وإذا لم تصل الرسالة، فلا أحد يجرّب من جديد.
- **اليوم داخل المفتاح.** ضاع الجواب، وفي اليوم التالي تخرج الرسالة نفسها بمفتاح آخر. فتصل إلى العميل رسالتان.
- **اليوم الأخير هو المفتاح.** مع بطاقة واحدة في الاختبار كل شيء سليم. عميلان باليوم الأخير نفسه: الثاني لا يصله شيء.
- **الرمز داخل المفتاح.** النص نظيف، والمفتاح ليس نظيفاً. انظر إلى كل ما يخرج.
- **المجموع يحسب البطاقات المنتهية.** التقرير الذهبي وحده فيه بطاقة كهذه.

**لماذا بلا Mock؟** كتب الوكيل \`sms.send.assert_called_once_with(...)\` مع النص كله. هذا أحمر مع كل كلمة جديدة، وأخضر إذا أُرسلت الرسالة كل يوم. صنف من 20 سطراً يجيب عن سؤال هدى: ماذا وصل إلى العميل؟

**ما ليس في الشبكة:** قد يصير البرنامج بطيئاً مع 100,000 بطاقة. وقد يسقط إذا امتلأ القرص. لم يعد أحد بشيء في ذلك، فأولاً سؤال لهدى، ثم اختبار. اكتب هذه الأسئلة. إنها النتيجة الثانية لهذا العمل.

**إذا كان حلك مختلفاً** والتجارب العشر خضراء، فهو جيد مثله. انظر مرة أخرى إذا كان عندك أكثر من 150 اختباراً، أو إذا احتاج اختبار إلى أكثر من شاشة: عندها فيه وعدان.`,
`Our solution has 85 tests in six files, about 300 lines. They take 4 seconds, notice all 50 mistakes, and stay green with the three right programs. 40 of them are one single test: a story of 20 steps next to a model, with 40 seeds.

**What did our first version do wrong?** Two things, and \`play.py\` said both:

- **Trial 3 was red.** In the test for the power failure we let the service go dark at the second customer, and expected that the first one had been served already. But nobody has promised an order of the messages, and the other program goes from back to front. Now the power goes after the *n*-th message, whoever gets it.
- **w3 was not noticed.** We had tested Arabic digits, but all of them at once, before the point and after it. The wrong program falls with them for another reason, by luck. With Arabic digits before the point and \`50\` after it, it reads 50 halalas. A test that is green for the wrong reason looks like any other.

**Where is the week in it?**

| The day | In the solution |
|---|---|
| 1 | each limit has the number itself and the one next to it: 49, 50, 2,000 and 2,001 riyals, 14 and 15 days |
| 2 | there and back for amounts with Hypothesis, and stories next to a model with two dictionaries |
| 3 | \`Sms\` keeps what has arrived. The faults \`never arrived\` and \`answer lost\`, and the power after each message |
| 4 | a barrier, twelve rounds, a connection for each. And no test needs another one |
| 5 | \`desk.card()\` is the usual card, and the report is a golden text in the test |

**A few of the mistakes, and who notices them:**

- **The last day is one day too early** (\`>=\` in place of \`>\`). Only a test on the last day itself sees it. The seven tests of the agent never left the first day.
- **The same order a second time gives 0.** Nothing is taken twice, so the balance is right. But the till says: “the card paid 0”, and the customer pays again. The stories compare the answer as well, and not only the balance.
- **A cancelled order can be paid again.** Single tests rarely think of it: pay, cancel, pay. The model finds it in one of the first stories.
- **\`BEGIN\` in place of \`BEGIN IMMEDIATE\`.** No money is lost. But of six customers some get \`database is locked\`. So promise 7 has a second half: none of them sees an error.
- **Marked before it was sent.** All is well on each normal day. If the message never arrives, nobody tries again.
- **The day is in the key.** The answer got lost, and the next day the same message goes out with another key. The customer gets two.
- **The last day is the key.** With one card in the test all is fine. Two customers with the same last day: the second one gets nothing.
- **The code is in the key.** The text was clean, and the key was not. Look at everything that leaves.
- **The sum counts cards that are over.** Only the golden report has such a card in it.

**Why no Mock?** The agent had \`sms.send.assert_called_once_with(...)\` with the whole text. This is red for each new word, and green if the message is sent every day. A class of 20 lines answers the question that Huda asks: what did the customer get?

**What is not in the net:** the program could become slow with 100,000 cards. It could fall if the disk is full. Nobody has promised anything about it, so first there is a question for Huda, and then a test. Write such questions down. They are the second result of this work.

**If yours is different** and all ten trials are green, it is as good. Look again if you have more than 150 tests, or if a test needs more than a screen: then two promises are in it.`),
  solutionCode: `# ----- tests/conftest.py -----
"""What all the tests need: a desk with an empty database, and an SMS service that is as strange as the real one."""
from datetime import date, timedelta

import pytest

import cards

DAY = date(2027, 1, 18)
LAST = DAY + timedelta(days=365)


class Desk:
    """A usual card in one short line. A test only says what it is about."""

    def __init__(self, path):
        self.path, self.db = path, cards.open_db(path)

    def card(self, code="GIFT00001234", halalas=10_000, day=DAY, phone="0500000001"):
        cards.issue(self.db, code, phone, halalas, day)
        return code

    def spend(self, number, halalas, code="GIFT00001234", day=DAY):
        return cards.spend(self.db, code, number, halalas, day)

    def left(self, code="GIFT00001234"):
        return cards.balance(self.db, code)


class Killed(BaseException):
    """The power is gone. No \`except Exception\` can catch it."""


class Sms:
    """Keeps what has arrived. A second message with the same key is ignored, as the real service does."""

    def __init__(self):
        self.keys, self.arrived, self.fault, self.power_goes_at = [], {}, {}, None

    def send(self, key, phone, text):
        fault = self.fault.pop(phone, None)
        if fault == "never arrived":
            raise TimeoutError
        self.keys.append(key)
        self.arrived.setdefault(key, (phone, text))
        if fault == "answer lost":
            raise TimeoutError                                   # the message has arrived, and we never hear of it
        if len(self.keys) == self.power_goes_at:
            raise Killed                                         # it has arrived as well, and now everything is dark

    def phones(self):
        return sorted(phone for phone, _ in self.arrived.values())


@pytest.fixture
def desk(tmp_path):
    desk = Desk(tmp_path / "cards.db")
    yield desk
    desk.db.close()


@pytest.fixture
def sms():
    return Sms()

# ----- tests/test_money.py -----
import pytest
from hypothesis import example, given, strategies as st

import cards


@given(st.integers(0, 10**9))
@example(1205)
@example(123456)
def test_what_is_written_can_be_read_again(halalas):
    assert cards.read(cards.show(halalas)) == halalas


@pytest.mark.parametrize("halalas, text", [(0, "0.00 SAR"), (5, "0.05 SAR"), (1205, "12.05 SAR"), (123_456_789, "1,234,567.89 SAR")])
def test_how_an_amount_looks(halalas, text):
    assert cards.show(halalas) == text


def test_the_commas_may_be_missing():
    assert cards.read("1234.50 SAR") == 123_450


@pytest.mark.parametrize("text", ["", "12 SAR", "12.5 SAR", "12.345 SAR", "12.50", "12.50 SAR ", "12.50 SAR!", "-1.00 SAR", "12,34.00 SAR", "\\u0661\\u0662.50 SAR"])        # the last one has Arabic digits
def test_anything_else_is_refused(text):
    with pytest.raises(ValueError):
        cards.read(text)

# ----- tests/test_cards.py -----
import random
from datetime import timedelta

import pytest

import cards
from conftest import DAY, LAST


# ----- a new card

@pytest.mark.parametrize("halalas", [5_000, 200_000])
def test_the_limits_themselves_are_allowed(desk, halalas):
    desk.card(halalas=halalas)
    assert desk.left() == halalas


@pytest.mark.parametrize("halalas", [0, 4_900, 200_100, 10_050, 10_001])
def test_other_amounts_are_refused(desk, halalas):
    with pytest.raises(ValueError):
        desk.card(halalas=halalas)
    with pytest.raises(LookupError):
        desk.left()


def test_a_code_is_given_once(desk):
    desk.card(halalas=10_000)
    with pytest.raises(ValueError):
        desk.card(halalas=20_000)
    assert desk.left() == 10_000


# ----- to spend, and to give back

def test_the_last_day_counts_and_the_next_one_does_not(desk):
    desk.card()
    assert desk.spend("A-1", 1_000, day=LAST) == 1_000
    with pytest.raises(ValueError):
        desk.spend("A-2", 1_000, day=LAST + timedelta(days=1))
    assert desk.left() == 9_000


@pytest.mark.parametrize("halalas", [0, -500])
def test_nothing_and_less_is_refused(desk, halalas):
    desk.card()
    with pytest.raises(ValueError):
        desk.spend("A-1", halalas)
    assert desk.left() == 10_000


def test_who_is_not_there(desk):
    for question in (lambda: desk.left(), lambda: desk.spend("A-1", 100), lambda: cards.give_back(desk.db, "A-1")):
        with pytest.raises(LookupError):
            question()


def test_a_card_that_is_over_gets_its_money_back_as_well(desk):
    desk.card()
    desk.spend("A-1", 10_000)
    assert desk.left() == 0
    assert cards.give_back(desk.db, "A-1") == 10_000
    assert desk.left() == 10_000


class Model:
    """The same desk in the simplest way: two dictionaries, and the rules in the order in which Huda says them."""

    def __init__(self): self.have, self.orders, self.cancelled = {"GIFT00001234": 10_000, "GIFT00005678": 7_000}, {}, set()

    def spend(self, number, halalas, code):
        if number in self.cancelled: return ValueError
        if number not in self.orders:
            take = min(halalas, self.have[code])
            self.orders[number], self.have[code] = (code, take), self.have[code] - take
        return self.orders[number][1]

    def give_back(self, number):
        if number not in self.orders: return LookupError
        if number in self.cancelled: return 0
        code, take = self.orders[number]
        self.cancelled.add(number)
        self.have[code] += take
        return take


@pytest.mark.parametrize("seed", range(40))
def test_stories_next_to_a_simple_model(desk, seed):
    chance, model, story = random.Random(seed), Model(), []
    for code, halalas in model.have.items():
        desk.card(code, halalas)
    for _ in range(20):
        number, halalas, code = f"A-{chance.randrange(5)}", chance.choice([1, 2_500, 7_000, 9_000]), chance.choice(list(model.have))
        spend = chance.random() < 0.6
        story.append(("spend", number, halalas, code) if spend else ("give_back", number))
        try:
            said = desk.spend(number, halalas, code) if spend else cards.give_back(desk.db, number)
        except (ValueError, LookupError) as error:
            said = ValueError if isinstance(error, ValueError) else LookupError
        assert said == (model.spend(number, halalas, code) if spend else model.give_back(number)), story
        assert {code: desk.left(code) for code in model.have} == model.have, story

# ----- tests/test_moment.py -----
from concurrent.futures import ThreadPoolExecutor
from threading import Barrier

import cards
from conftest import DAY, Desk

CUSTOMERS, ROUNDS = 6, 12


def together(desk, work):
    """Each has a connection of its own, and nobody begins before the last one is there."""
    gate = Barrier(CUSTOMERS, timeout=30)

    def one(number):
        db = cards.open_db(desk.path)
        try:
            gate.wait()
            return work(db, number)
        finally:
            db.close()

    with ThreadPoolExecutor(CUSTOMERS) as pool:
        return list(pool.map(one, range(CUSTOMERS)))


def test_the_last_riyals_are_spent_once(tmp_path):
    for number in range(ROUNDS):
        desk = Desk(tmp_path / f"{number}.db")
        desk.card(halalas=10_000)
        taken = together(desk, lambda db, number: cards.spend(db, "GIFT00001234", f"A-{number}", 6_000, DAY))
        assert sorted(taken) == [0] * (CUSTOMERS - 2) + [4_000, 6_000]
        assert desk.left() == 0
        desk.db.close()

# ----- tests/test_reminders.py -----
from datetime import timedelta

import pytest

import cards
from conftest import LAST, Killed


@pytest.mark.parametrize("days_left, told", [(15, False), (14, True), (0, True), (-1, False)])
def test_from_fourteen_days_before_until_the_last_day(desk, sms, days_left, told):
    desk.card()
    assert cards.remind(desk.db, sms, LAST - timedelta(days=days_left)) == 0
    assert bool(sms.arrived) is told


def test_what_the_message_says(desk, sms):
    desk.card(halalas=123_400)
    desk.spend("A-1", 395)
    cards.remind(desk.db, sms, LAST)
    (phone, text), = sms.arrived.values()
    assert phone == "0500000001" and "1,230.05 SAR" in text and LAST.isoformat() in text


def test_an_empty_card_is_not_worth_a_message(desk, sms):
    desk.card()
    desk.spend("A-1", 10_000)
    cards.remind(desk.db, sms, LAST)
    assert sms.arrived == {}


def test_everybody_is_told_once(desk, sms):
    for number in range(3):
        desk.card(f"GIFT0000000{number}", phone=f"050000000{number}")
    for day in (3, 2, 1):
        assert cards.remind(desk.db, sms, LAST - timedelta(days=day)) == 0
    assert sms.phones() == ["0500000000", "0500000001", "0500000002"] and len(sms.keys) == 3


@pytest.mark.parametrize("fault", ["never arrived", "answer lost"])
def test_a_fault_stops_nobody_and_is_tried_again_the_next_day(desk, sms, fault):
    for number in range(3):
        desk.card(f"GIFT0000000{number}", phone=f"050000000{number}")
    sms.fault = {"0500000001": fault}
    assert cards.remind(desk.db, sms, LAST - timedelta(days=1)) == 1
    assert {"0500000000", "0500000002"} <= set(sms.phones())
    assert cards.remind(desk.db, sms, LAST) == 0
    assert sms.phones() == ["0500000000", "0500000001", "0500000002"], "one each: the second try needs the key of the first"


@pytest.mark.parametrize("message", [1, 2, 3])
def test_the_power_goes_after_each_message(desk, sms, message):
    for number in range(3):
        desk.card(f"GIFT0000000{number}", phone=f"050000000{number}")
    sms.power_goes_at = message
    with pytest.raises(Killed):
        cards.remind(desk.db, sms, LAST)
    sms.power_goes_at = None
    sms.fault = {"0500000001": "never arrived"}                  # and the next day is no better
    for _ in range(3):
        cards.remind(desk.db, sms, LAST)
    assert sms.phones() == ["0500000000", "0500000001", "0500000002"]


def test_the_code_is_money_and_never_leaves_us(desk, sms):
    code = desk.card()
    cards.remind(desk.db, sms, LAST)
    assert code not in repr(sms.arrived)

# ----- tests/test_report.py -----
from datetime import timedelta

import cards
from conftest import DAY

GOLDEN = """\\
Gift cards on 2028-01-18
****0003  2,000.00 SAR  expired
****0002    100.00 SAR  until 2028-01-18
****0009     50.00 SAR  until 2028-01-18
****0001      0.00 SAR  until 2028-02-17
4 cards, 150.00 SAR open
"""


def test_the_report_looks_as_huda_approved_it(desk):
    desk.card("GIFT00000001", 5_000, DAY + timedelta(days=30))
    desk.card("GIFT00000009", 5_000)
    desk.card("GIFT00000002", 10_000)
    desk.card("GIFT00000003", 200_000, DAY - timedelta(days=1))
    desk.spend("A-1", 5_000, "GIFT00000001", DAY + timedelta(days=30))
    before = desk.left("GIFT00000002")
    assert cards.report(desk.db, DAY + timedelta(days=365)) == GOLDEN
    assert desk.left("GIFT00000002") == before


def test_no_cards_at_all(desk):
    assert cards.report(desk.db, DAY) == "Gift cards on 2027-01-18\\n0 cards, 0.00 SAR open\\n"`,
  pitfalls: [
    B('نظرت إلى جدول `cards` مباشرة بـ `SELECT`، لأنه أسهل. ثم جاء البرنامج الذي يحفظ قائمة بكل ما حدث، بلا أي رصيد، فاحمرّ نصف اختباراتك. هو صحيح، واختباراتك تعرف أكثر مما يجب.', 'You looked into the table `cards` with a `SELECT`, as that is easier. Then came the program that keeps a list of all that happened, with no balance anywhere, and half of your tests were red. It is right, and your tests know more than they should.'),
    B('كتبت النموذج بنسخ `spend` من `cards.py`. الآن كل خطأ في الأول موجود في الثاني أيضاً. اكتب النموذج من الوعود، والملف مغلق.', 'You wrote the model by copying `spend` from `cards.py`. Now a mistake that is in the one is in the other as well. Write the model from the promises, with the file closed.'),
    B('بقيت w30، فأضفت `sleep` بين القراءة والكتابة في `cards.py` «حتى يظهر الخطأ». الآن تختبر برنامجاً آخر. الحاجز والجولات في الاختبار، والبرنامج لا يُلمس.', 'w30 was left, so you put a `sleep` between reading and writing into `cards.py`, “so that the mistake shows”. Now you are testing another program. The barrier and the rounds belong into the test, and the program is not touched.'),
    B('خمسون من خمسين، فكتبت «لا أخطاء في البطاقات». كتبتَ شبكة لأحد عشر وعداً. ما لم يعد به أحد، كالسرعة والقرص الممتلئ، يمر منها. قل ذلك لهدى بهذه الكلمات.', 'Fifty of fifty, so you wrote “there are no mistakes in the cards”. What you have is a net for eleven promises. What nobody has promised, such as speed and a full disk, goes through it. Tell Huda so, in these words.')
  ],
  test: [
    Q(B('300 اختبار خضراء، والتغطية 95%. ماذا تعرف عن الأخطاء التي ستلاحظها؟', '300 tests are green, and the coverage is 95%. What do you know about the mistakes that they will notice?'), [
      B('شيئاً قليلاً جداً', 'very little'),
      B('ستلاحظ 95% منها', 'they will notice 95% of them'),
      B('ستلاحظ كل خطأ في الحساب', 'they will notice each wrong calculation'),
      B('لا خطأ في الكود الآن', 'there is no mistake in the code now')
    ], B('التغطية تقول أي سطر عمل. أما هل نظر أحد إلى الجواب، فتعرفه حين تكسر السطر.', 'Coverage says which line ran. Whether anybody looked at the answer you learn when you break the line.')),
    T(B('القاعدة: من 50 كيلوغراماً يحتاج الطرد إلى شخصين. كم خطأ يلاحظه هذا الاختبار؟ اكتب ما يطبعه الكود.\n\n```python\nwrong = [lambda kg: kg > 50, lambda kg: kg >= 49, lambda kg: True, lambda kg: kg >= 51]\ntest = lambda f: f(60) and not f(10)\nprint(sum(not test(f) for f in wrong))\n```', 'The rule: from 50 kilograms on a parcel needs two people. How many mistakes does this test notice? Write what the code prints.\n\n```python\nwrong = [lambda kg: kg > 50, lambda kg: kg >= 49, lambda kg: True, lambda kg: kg >= 51]\ntest = lambda f: f(60) and not f(10)\nprint(sum(not test(f) for f in wrong))\n```'), ['1'], B('60 و10 بعيدان عن الحد. يلاحظ فقط من يقول «نعم» دائماً. 50 و49 تلاحظان الأربعة.', '60 and 10 are far from the limit, so it only notices the one that always says yes. 50 and 49 notice all four.'), {}),
    Q(B('غيّر البرنامج `>` إلى `>=`، ولم يحمرّ شيء. وبحثت، فلا توجد قيمة تفرّق بينهما. ما هذا؟', 'The program changed a `>` into `>=`, and nothing was red. You searched, and no value tells the two apart. What is this?'), [
      B('تغيير بلا فرق، أتركه', 'a change without a difference, and I leave it'),
      B('اختبار ناقص يجب أن أكتبه', 'a missing test, and I have to write it'),
      B('خطأ في الأداة نفسها', 'a mistake in the tool itself'),
      B('كود زائد يُحذف السطر كله', 'a line that nobody needs, and I delete all of it')
    ], B('النسختان تعطيان الجواب نفسه لكل قيمة. لا يوجد اختبار يفرّق بينهما، ولا خطر.', 'Both versions give the same answer for each value. No test can tell them apart, and there is no danger.')),
    T(B('كم طريقاً في الدالة لم يُجرَّب؟ اكتب ما يطبعه الكود.\n\n```python\nfrom itertools import product\nways = set(product([True, False], repeat=2))       # late or not, member or not\ntried = {(True, True), (False, False)}\nprint(len(ways - tried))\n```', 'How many ways through the function were not tried? Write what the code prints.\n\n```python\nfrom itertools import product\nways = set(product([True, False], repeat=2))       # late or not, member or not\ntried = {(True, True), (False, False)}\nprint(len(ways - tried))\n```'), ['2'], B('كل سطر عمل، وكل شرط كان مرة صحيحاً ومرة خاطئاً. وبقي متأخر ليس عضواً، وعضو ليس متأخراً.', 'Each line ran, and each condition was true once and false once. Still two are left: late and no member, and a member who is not late.'), {}),
    Q(B('من أين تأخذ القيمة المتوقعة في الاختبار؟', 'Where do you take the expected value of a test from?'), [
      B('من القاعدة، محسوبة باليد', 'from the rule, worked out by hand'),
      B('من ناتج الكود بعد تشغيله', 'from the output of the code'),
      B('من الصيغة نفسها داخل الاختبار', 'from the same formula inside the test'),
      B('من اختبار قديم يشبهه', 'from an old test that looks like it')
    ], B('إذا نسخت ما يقوله الكود، فالاختبار يقول فقط: «ما زال يقول الشيء نفسه»، خطأً كان أم صواباً.', 'If you copy what the code says, the test only says: “it still says the same”, right or wrong.')),
    Q(B('أي فجوة في التغطية تغلقها أولاً؟', 'Which gap in the coverage do you close first?'), [
      B('`except` حول الدفع', 'the `except` block around a payment'),
      B('`__repr__` لصنف السلة', 'the `__repr__` of the cart'),
      B('السطر الأول في قائمة الفجوات', 'the first line on the list'),
      B('أسهلها، ليرتفع الرقم', 'the easiest, so that the number goes up')
    ], B('هذه الأسطر تعمل لأول مرة حين يكون كل شيء سيئاً. ابدأ بأغلى خطأ، لا بأعلى السطر في الملف.', 'These lines run for the first time when everything is bad. Begin with the dearest mistake, and not with the top of the file.')),
    T(B('نسخة صحيحة بطريقة أخرى. ما لون الاختبار؟ اكتب ما يطبعه الكود.\n\n```python\ndef debts():                       # the order was never promised\n    return {"Reem": 50, "Fahad": 90}\nprint("green" if str(debts()) == "{\'Fahad\': 90, \'Reem\': 50}" else "red")\n```', 'A right version, written in another way. Which colour is the test? Write what the code prints.\n\n```python\ndef debts():                       # the order was never promised\n    return {"Reem": 50, "Fahad": 90}\nprint("green" if str(debts()) == "{\'Fahad\': 90, \'Reem\': 50}" else "red")\n```'), ['red'], B('الكود صحيح، والاختبار يطلب ترتيباً. قارن القاموسين، لا النصين.', 'The code is right, and the test asks for an order. Compare the dictionaries, and not the texts.'), {}),
    O(B('رتّب ما تفعله بخطأ مصنوع لم يلاحظه أحد.', 'Put in order what you do with a mistake made on purpose that nobody noticed.'), [
      B('أقرأ السطر الذي تغيّر', 'I read the line that has changed'),
      B('أبحث عن قيمة تفرّق بين النسختين', 'I look for a value that tells the two versions apart'),
      B('أسأل القاعدة: أي الجوابين صحيح؟', 'I ask the rule: which of the two answers is right?'),
      B('أكتب الاختبار بهذه القيمة', 'I write the test with this value'),
      B('أشغّل الأداة مرة أخرى على الملف', 'I run the tool on this file again')
    ], B('القيمة قبل الاختبار. وإذا لم توجد قيمة، فلا يوجد اختبار تكتبه.', 'The value comes before the test. And if there is no such value, there is no test to write.')),
    Q(B('أي قاعدة تناسب دالة ترتّب الطلبات حسب التاريخ؟', 'Which rule fits a function that sorts orders by date?'), [
      B('الطلبات نفسها، وكل تاريخ بعد سابقه أو يساويه', 'the same orders, and no date is before the one above it'),
      B('أول طلب هو `A-1`', 'the first order is `A-1`'),
      B('عدد الطلبات أكبر من صفر', 'there are more orders than zero'),
      B('القائمة مرتبة بشكل جيد، كما طلبت هدى', 'the list is sorted well, and just as Huda has asked')
    ], B('النصفان معاً. بلا «الطلبات نفسها» تمر دالة تعطي قائمة فارغة، فهي مرتبة دائماً.', 'You need both halves. Without “the same orders” a function that gives an empty list passes, as that is always sorted.')),
    T(B('القاعدة «لا يضيع شيء»، وثلاث دوال. كم منها تقبلها القاعدة؟ اكتب ما يطبعه الكود.\n\n```python\nfair = lambda h, n: [h // n + (k < h % n) for k in range(n)]\none = lambda h, n: [h] + [0] * (n - 1)\ncut = lambda h, n: [h // n] * n\nprint(sum(sum(f(100, 3)) == 100 for f in (fair, one, cut)))\n```', 'The rule “nothing gets lost”, and three functions. How many of them does it accept? Write what the code prints.\n\n```python\nfair = lambda h, n: [h // n + (k < h % n) for k in range(n)]\none = lambda h, n: [h] + [0] * (n - 1)\ncut = lambda h, n: [h // n] * n\nprint(sum(sum(f(100, 3)) == 100 for f in (fair, one, cut)))\n```'), ['2'], B('`cut` تضيّع هللة فتُرفض. لكن `one` تجعل شخصاً واحداً يدفع كل شيء، وتُقبل. تنقص قاعدة.', '`cut` loses a halala, and is refused. But `one` lets a single person pay everything, and is accepted. A rule is missing.'), {}),
    Q(B('لماذا لم يجد المولّد `chance.randrange(10, 1000) * 10` خطأ الهللات؟', 'Why did the generator `chance.randrange(10, 1000) * 10` not find the mistake with the halalas?'), [
      B('كل أسعاره تنتهي بصفر', 'all its prices end with a zero'),
      B('أسعاره صغيرة جداً', 'its prices are far too small'),
      B('البذرة كانت ثابتة', 'the seed was always the same'),
      B('300 حالة عدد قليل', '300 cases are too few')
    ], B('مليون حالة كانت ستعطي الجواب نفسه. احسب دائماً كم حالة من كل نوع جرّبت.', 'A million cases would have given the same answer. Always count how many cases of each kind you have tried.')),
    T(B('ذهاب وعودة. اكتب ما يطبعه الكود.\n\n```python\nwrite = lambda row: ";".join(row)\nread = lambda text: text.split(";")\nrows = [["coffee", "2"], ["cup; large", "1"], ["", ""]]\nprint([read(write(row)) == row for row in rows].index(False))\n```', 'There and back. Write what the code prints.\n\n```python\nwrite = lambda row: ";".join(row)\nread = lambda text: text.split(";")\nrows = [["coffee", "2"], ["cup; large", "1"], ["", ""]]\nprint([read(write(row)) == row for row in rows].index(False))\n```'), ['1'], B('في الاسم الثاني الفاصل نفسه، فصار الصف ثلاثة أجزاء. الرموز التي يستعملها الكود تنتمي إلى كل مولّد.', 'The second name has the separator in it, so the row became three parts. The signs that the code uses belong into each generator.'), {}),
    Q(B('صغّر الحاسوب الحالة إلى سلة فيها 101 قطعة. ماذا تبحث عنه في الكود؟', 'The computer shrank the case to a cart with 101 pieces. What do you look for in the code?'), [
      B('الرقم 100', 'the number 100'),
      B('سلة فارغة', 'an empty cart'),
      B('قسمة على صفر', 'a division by zero'),
      B('عدد سالب', 'a number below zero')
    ], B('الأصغر الذي ما زال يكسر يقف بعد الحد مباشرة. 100 كانت ستمر، وإلا لنزل إليها.', 'The smallest that still breaks stands right behind a limit. 100 must have been fine, or it would have gone down to it.')),
    T(B('تصغير قائمة. اكتب ما يطبعه الكود.\n\n```python\nwrong = lambda ns: sum(ns) > 10\nns = [7, 1, 9, 2]\nat = 0\nwhile at < len(ns):\n    less = ns[:at] + ns[at + 1:]\n    if wrong(less):\n        ns = less\n    else:\n        at += 1\nprint(ns)\n```', 'A list is made small. Write what the code prints.\n\n```python\nwrong = lambda ns: sum(ns) > 10\nns = [7, 1, 9, 2]\nat = 0\nwhile at < len(ns):\n    less = ns[:at] + ns[at + 1:]\n    if wrong(less):\n        ns = less\n    else:\n        at += 1\nprint(ns)\n```'), ['[9, 2]'], B('بلا 7 يبقى 12، وبلا 1 يبقى 11. ثم لا يمكن حذف 9 ولا 2.', 'Without the 7 there are 12, and without the 1 there are 11. After that neither the 9 nor the 2 can go.'), { sp: 0 }),
    Q(B('وجدت Hypothesis حالة تفشل على جهازك. كيف يراها زميلك غداً؟', 'Hypothesis has found a case that fails on your computer. How will a colleague see it tomorrow?'), [
      B('أكتبها في `@example` فوق الاختبار', 'I write it into an `@example` above the test'),
      B('أرفع المجلد `.hypothesis` إلى Git', 'I put the folder `.hypothesis` into Git'),
      B('سيجدها حاسوبه وحده بالتأكيد', 'the computer of the colleague will surely find it too'),
      B('أزيد `max_examples` إلى مليون', 'I raise `max_examples` to a million')
    ], B('تعمل مع كل تشغيل، وعند الجميع، ويقرؤها الإنسان. المجلد ذاكرة جهازك فقط.', 'It runs each time, for everybody, and people can read it. The folder is only the memory of your own computer.')),
    Q(B('أي شيء يستحق قصصاً بجانب نموذج؟', 'What is worth stories next to a model?'), [
      B('رصيد النقاط: كسب وصرف وإعادة', 'a balance of points: earn, spend, give back'),
      B('دالة تحسب الضريبة من مبلغ واحد', 'a function that works out the VAT of an amount'),
      B('صفحة «من نحن» في الموقع', 'the page “about us” of the site'),
      B('ملف الإعدادات عند البداية', 'the file with the settings at the start')
    ], B('الخطأ هناك بين الأفعال، لا داخل واحد منها. والدالة بلا حالة تكفيها قاعدة أو جدول.', 'The mistake there is between the actions, and not inside one of them. For a function without a state a rule or a table is enough.')),
    T(B('نصف كامل من البرنامج. أي طريق جُرّب؟ اكتب ما يطبعه الكود.\n\n```python\nfrom unittest.mock import Mock\nshop = Mock()\nshop.stock.return_value = 3\nprint("sell" if shop.is_closed() is not True and shop.stock() else "wait", bool(shop.is_closed()))\n```', 'Half of the program. Which way was tried? Write what the code prints.\n\n```python\nfrom unittest.mock import Mock\nshop = Mock()\nshop.stock.return_value = 3\nprint("sell" if shop.is_closed() is not True and shop.stock() else "wait", bool(shop.is_closed()))\n```'), ['sell True'], B('لم يقل أحد ماذا تجيب `is_closed`. جوابها كائن: يُحسب «نعم» في `if`، وليس `True`. فقرّر الجواب دائماً.', 'Nobody said what `is_closed` answers. Its answer is an object: it counts as yes in an `if`, and it is not `True`. So always decide the answer.'), { cs: 1 }),
    Q(B('ماذا يفعل `create_autospec(Courier, instance=True)` ولا يفعله `Mock()`؟', 'What does `create_autospec(Courier, instance=True)` do that a `Mock()` does not?'), [
      B('يرفض اسماً ليس في الصنف', 'it refuses a name that the class does not have'),
      B('يعطي أجوبة صحيحة للأسئلة', 'it gives the right answers to all questions'),
      B('يسأل الشركة الحقيقية مرة', 'it asks the real company once, at the start'),
      B('يحفظ ما يصله في قائمة', 'it keeps what it gets in a list')
    ], B('ويفحص المعاملات أيضاً. أما الأجوبة فما زالت عليك.', 'It checks the arguments as well. The answers are still up to you.')),
    T(B('رسالة أُرسلت مرتين. أي الفحصين يلاحظ؟ اكتب ما يطبعه الكود.\n\n```python\nsent = []\nfor _ in range(2):\n    sent.append(("0500000001", "ready"))\nprint(("0500000001", "ready") in sent, sent == [("0500000001", "ready")])\n```', 'A message was sent twice. Which of the two checks notices? Write what the code prints.\n\n```python\nsent = []\nfor _ in range(2):\n    sent.append(("0500000001", "ready"))\nprint(("0500000001", "ready") in sent, sent == [("0500000001", "ready")])\n```'), ['True False'], B('`in` راضية عن مرتين وعن مئة. قارن القائمة كلها، فيظهر الزائد وحده.', '`in` is happy with two, and with a hundred. Compare the whole list, and one too many shows by itself.'), { cs: 1 }),
    Q(B('أي سطر **لا** ينتمي إلى شريط مسجّل؟', 'Which line does **not** belong on a tape?'), [
      B('`"Authorization": "Bearer 8f2…"`', '`"Authorization": "Bearer 8f2…"`'),
      B('`"on": "2026-11-03"`', '`"on": "2026-11-03"`'),
      B('`"halalas": 1900`', '`"halalas": 1900`'),
      B('`"driver_phone": "0500000000"`', '`"driver_phone": "0500000000"`')
    ], B('الملف يبقى في Git دائماً. التاريخ يجب أن يكون فيه، والرقم الأخير بديل.', 'The file stays in Git for ever. The date has to be on it, and the last number is a stand-in.')),
    Q(B('الاختبارات مع الشريط خضراء، والبرنامج الحقيقي يقف منذ الصباح. ما السبب الأقرب؟', 'The tests with the tape are green, and the real program has been down since the morning. What is the likely cause?'), [
      B('غيّرت الخدمة شكل جوابها', 'the service has changed the shape of its answer'),
      B('الشريط مسجّل مرتين', 'the tape was recorded twice'),
      B('الاختبارات أسرع من الخدمة', 'the tests are faster than the service'),
      B('التنظيف حذف حقلاً مهماً', 'the cleaning took a field out that the program needs')
    ], B('الشريط يعرف يوماً واحداً. لذلك تجربة حقيقية واحدة في الليل، تقارن الشكل.', 'A tape knows a single day. This is why there is one real trial at night that compares the shape.')),
    T(B('العطل بعد الحجز. كم طرداً؟ اكتب ما يطبعه الكود.\n\n```python\nbooked = []\n\ndef book(ours, lost):\n    if ours not in booked:\n        booked.append(ours)\n    if lost:\n        raise TimeoutError\n\nfor lost in (True, True, False):\n    try:\n        book("A-7", lost)\n    except TimeoutError:\n        pass\nprint(len(booked))\n```', 'The fault comes after the booking. How many parcels? Write what the code prints.\n\n```python\nbooked = []\n\ndef book(ours, lost):\n    if ours not in booked:\n        booked.append(ours)\n    if lost:\n        raise TimeoutError\n\nfor lost in (True, True, False):\n    try:\n        book("A-7", lost)\n    except TimeoutError:\n        pass\nprint(len(booked))\n```'), ['1'], B('ثلاث محاولات، وطرد واحد: الشركة تعرف رقمنا ولا تكرره. هذا ما تطلبه منها.', 'Three tries, and one parcel: the company knows our number, and does not book it twice. This is what you ask it for.'), {}),
    Q(B('ما الفرق بين «لم يصل الطلب» و«ضاع الجواب»، كما يراه برنامجك؟', 'What is the difference between “it never arrived” and “the answer got lost”, as your program sees it?'), [
      B('لا فرق، وهذا هو الخطر', 'none, and this is the danger'),
      B('الأول أسرع من الثاني', 'the first is faster than the second'),
      B('رقم الخطأ مختلف', 'the number of the error is different'),
      B('الثاني يأتي معه رقم الطرد', 'the second comes with the parcel number')
    ], B('الاثنان `TimeoutError`. لذلك يسأل البرنامج أولاً، أو يرسل رقماً يمنع التكرار.', 'Both are a `TimeoutError`. So the program asks first, or sends a number that stops a second one.')),
    Q(B('تقتل البرنامج بعد كل تغيير ثم تشغّله من جديد. ماذا تفحص في النهاية؟', 'You kill the program after each change, and start it again. What do you check at the end?'), [
      B('ما بقي: طرد واحد، وحالة «أُرسل»', 'what is left: one parcel, and the state “sent”'),
      B('أن البرنامج لم يرمِ خطأ في المرة الثانية', 'that the program has raised no error this time'),
      B('أنه وصل إلى السطر الأخير', 'that it has come to its last line'),
      B('كم مرة استُدعيت `book`', 'how many times `book` was called')
    ], B('برنامج ينتهي بلا خطأ قد يترك طردين. انظر إلى العالم، لا إلى البرنامج.', 'A program that ends without an error can leave two parcels. Look at the world, and not at the program.')),
    Q(B('بين «أرسلت» و«كتبت أنني أرسلت» انقطعت الكهرباء. للرسائل تختار:', 'The power went between “I sent it” and “I wrote that I sent it”. For messages you choose:'), [
      B('مرتين أحياناً، ولا تضيع أبداً', 'sometimes twice, and never lost'),
      B('ولا مرة أحياناً، ولا تتكرر', 'sometimes not at all, and never twice'),
      B('مرة بالضبط، بـ `try` أطول', 'exactly once, with a longer `try`'),
      B('لا شيء، فهذا لا يحدث في الحقيقة', 'nothing, as this does not happen')
    ], B('رسالة مكررة تزعج، ورسالة ضائعة تكلف. وللمال تطلب من الطرف الآخر رقماً يمنع التكرار.', 'A second message is a nuisance, and a lost one costs money. For payments you ask the other side for a number that stops the second one.')),
    T(B('عشرة اختبارات، وكل منها يسقط مرة من عشر. كم **بالمئة** من التشغيلات خضراء؟ اكتب ما يطبعه الكود.\n\n```python\nprint(round(100 * 0.9 ** 10))\n```', 'Ten tests, and each falls once in ten times. How many **percent** of the runs are green? Write what the code prints.\n\n```python\nprint(round(100 * 0.9 ** 10))\n```'), ['35'], B('أقل من نصفها. ولن ينظر أحد إلى الأحمر بعد أسبوع.', 'Less than half. And after a week nobody looks at the red ones.'), {}),
    Q(B('ماذا تقول «القاعدة السهلة: ثلاثة أضعاف»؟', 'What does “the easy rule: three times as many” say?'), [
      B('كان أحمر مرة من 40؟ شغّله 120 مرة', 'red once in 40 times? Run it 120 times'),
      B('أعد كل اختبار أحمر ثلاث مرات', 'run each red test three times'),
      B('ثلاثة أشخاص يراجعون الإصلاح', 'three people look at the repair'),
      B('ضاعف وقت الانتظار ثلاث مرات', 'make each wait three times as long')
    ], B('إذا بقي أخضر في هذا العدد، فاحتمال أن ذلك حظ نحو 5%.', 'If it stays green for so many runs, the chance that this was luck is about 5%.')),
    T(B('من ترك البقايا؟ اكتب ما يطبعه الكود.\n\n```python\nimport os\n\ndef test_a(): os.environ["SHOP_CITY"] = "Abha"; return True\ndef test_b(): return os.environ.get("SHOP_CITY", "Jeddah") == "Jeddah"\n\nos.environ.pop("SHOP_CITY", None)\nfirst = test_b()\ntest_a()\nprint(first, test_b())\n```', 'Who has left something? Write what the code prints.\n\n```python\nimport os\n\ndef test_a(): os.environ["SHOP_CITY"] = "Abha"; return True\ndef test_b(): return os.environ.get("SHOP_CITY", "Jeddah") == "Jeddah"\n\nos.environ.pop("SHOP_CITY", None)\nfirst = test_b()\ntest_a()\nprint(first, test_b())\n```'), ['True False'], B('`test_b` لم يتغير، والكود لم يتغير. الأول غيّر بيئة الجميع. `monkeypatch.setenv` تعيدها وحدها.', '`test_b` has not changed, and neither has the code. The other one changed the environment for all. `monkeypatch.setenv` puts it back by itself.'), { cs: 1 }),
    Q(B('الضحية حمراء بعد 256 اختباراً، وخضراء وحدها. كم تشغيلاً تقريباً لتجد المذنب؟', 'The victim is red after 256 tests, and green alone. About how many runs does it take to find the culprit?'), [
      B('8', '8'),
      B('16', '16'),
      B('128', '128'),
      B('256', '256')
    ], B('كل تشغيل يحذف نصف الباقين: 128، 64، 32، 16، 8، 4، 2، 1.', 'Each run takes away half of those who are left: 128, 64, 32, 16, 8, 4, 2, 1.')),
    T(B('كل ترتيب ممكن لعميلين. كم منها يبيع القطعة مرتين؟ اكتب ما يطبعه الكود.\n\n```python\ntwice = 0\nfor order in ("AABB", "ABAB", "ABBA", "BAAB", "BABA", "BBAA"):\n    pieces, seen, sold = 1, {}, 0\n    for who in order:\n        if who not in seen:\n            seen[who] = pieces           # the first step: read\n        elif seen[who] >= 1:\n            pieces, sold = seen[who] - 1, sold + 1\n    twice += sold == 2\nprint(twice)\n```', 'Every possible order of two customers. How many of them sell the piece twice? Write what the code prints.\n\n```python\ntwice = 0\nfor order in ("AABB", "ABAB", "ABBA", "BAAB", "BABA", "BBAA"):\n    pieces, seen, sold = 1, {}, 0\n    for who in order:\n        if who not in seen:\n            seen[who] = pieces           # the first step: read\n        elif seen[who] >= 1:\n            pieces, sold = seen[who] - 1, sold + 1\n    twice += sold == 2\nprint(twice)\n```'), ['4'], B('كل ترتيب يقرأ فيه الاثنان قبل أن يكتب أي منهما. فقط `AABB` و`BBAA` سليمان، وهما ما يراه اختبار بلا حاجز.', 'Each order in which both read before one of them writes. Only `AABB` and `BBAA` are fine, and these are the ones that a test without a barrier sees.'), {}),
    Q(B('اختبرت «اثنين في اللحظة نفسها» مع `:memory:`، وكل شيء أخضر. ما المشكلة؟', 'You tested “two at the same moment” with `:memory:`, and all is green. What is the problem?'), [
      B('كل اتصال له قاعدة وحده', 'each connection has a database of its own'),
      B('الذاكرة أسرع من القرص', 'memory is faster than a disk'),
      B('الخيوط لا تعمل مع SQLite', 'threads do not work with SQLite'),
      B('لا توجد معاملات في الذاكرة', 'there are no transactions at all in memory')
    ], B('لم يلتقيا في المكان نفسه أبداً. استعمل ملفاً في `tmp_path`، واتصالاً لكل عميل.', 'They never met at the same place. Use a file in `tmp_path`, and a connection for each customer.')),
    Q(B('لماذا لا يكلف حد من 30 ثانية في `wait_until` شيئاً؟', 'Why does a limit of 30 seconds in `wait_until` cost nothing?'), [
      B('يُدفع فقط حين لا يأتي الشيء أبداً', 'it is only paid when the thing never comes'),
      B('الساعة في الاختبار أسرع', 'the clock in a test is faster'),
      B('pytest لا يحسب وقت الانتظار', 'pytest does not count the time of waiting'),
      B('الاختبارات الأخرى تعمل في أثنائه', 'other tests are running in the meantime')
    ], B('حين يصل يمشي الاختبار فوراً، بعد أجزاء من الثانية. و`sleep(30)` تدفعها كل مرة.', 'When it is there, the test goes on at once, after parts of a second. A `sleep(30)` pays all of it each time.')),
    Q(B('أي اختبار **لا** يدخل العزل، بل يُصلح اليوم؟', 'Which test does **not** go into quarantine, but is repaired today?'), [
      B('«لا يُدفع الطلب مرتين»', '“an order is not paid twice”'),
      B('«لون الزر أخضر»', '“the button is green”'),
      B('«التقرير الشهري مرتب»', '“the monthly report is sorted”'),
      B('«الصورة تظهر في القائمة»', '“the picture shows in the list”')
    ], B('اختبار متقلب يحرس المال قد يكون على حق مرة من مئة. والعميل الذي دُفع منه مرتين لا ينتظر 30 يوماً.', 'A flaky test that guards money may be right once in a hundred times. And a customer who has paid twice does not wait for 30 days.')),
    Q(B('زر «ادفع» مختبئ خلف القائمة على الهاتف. أي اختبار يراه؟', 'The button “pay” is hidden behind the menu on a phone. Which test sees it?'), [
      B('اختبار في متصفح حقيقي', 'a test in a real browser'),
      B('اختبار لدالة الدفع', 'a test of the function that pays'),
      B('طلب إلى الخدمة بلا شبكة', 'a request to the service without a network'),
      B('قاعدة مع ألف حالة', 'a rule with a thousand cases')
    ], B('كل ما تحته سليم فعلاً. لهذا تترك بضعة اختبارات للطريق كله، لا أربعين.', 'Everything below it is really fine. This is why you keep a few tests for the whole way, and not forty.')),
    T(B('مئة اختبار، وطريقتان للتحضير. اكتب ما يطبعه الكود.\n\n```python\nrows, tests = 300, 100\nanew, copied = rows * tests, rows\nprint(anew // copied)\n```', 'A hundred tests, and two ways to prepare. Write what the code prints.\n\n```python\nrows, tests = 300, 100\nanew, copied = rows * tests, rows\nprint(anew // copied)\n```'), ['100'], B('القالب يُبنى مرة واحدة. وكل اختبار يأخذ نسخة من الملف، فيبقى نظيفاً.', 'The template is built once. Each test takes a copy of the file, so it stays clean.'), {}),
    Q(B('أي fixture آمنة بـ `scope="session"`؟', 'Which fixture is safe with `scope="session"`?'), [
      B('إعدادات يقرؤها الجميع ولا يغيّرها أحد', 'settings that all read and nobody changes'),
      B('سلة يضيف إليها كل اختبار', 'a cart that each test adds to'),
      B('مستخدم تُغيَّر كلمة مروره', 'a user whose password is changed'),
      B('قاعدة بيانات تُكتب فيها طلبات جديدة', 'a database into which orders are written')
    ], B('ما لا يتغير يُشارَك، وما يُكتب فيه يُنسخ. وإلا فأنت تصنع بقايا لليوم الرابع.', 'What does not change is shared, and what is written to is copied. Otherwise you make the leftovers of day four.')),
    T(B('عاملان، والأطول أولاً. اكتب ما يطبعه الكود.\n\n```python\nbusy = [0, 0]\nfor seconds in sorted([20, 50, 10, 40], reverse=True):\n    busy[busy.index(min(busy))] += seconds\nprint(max(busy))\n```', 'Two workers, and the longest first. Write what the code prints.\n\n```python\nbusy = [0, 0]\nfor seconds in sorted([20, 50, 10, 40], reverse=True):\n    busy[busy.index(min(busy))] += seconds\nprint(max(busy))\n```'), ['60'], B('50 و10 عند الأول، و40 و20 عند الثاني. المجموع 120، فلا يمكن أفضل من ذلك.', '50 and 10 for the first, and 40 and 20 for the second. The sum is 120, so it cannot be better than that.'), {}),
    Q(B('`order(city="Jedah")` في اختبار، بحرف ناقص. ما الذي تمنعه الدالة البانية هنا؟', 'A test says `order(city="Jedah")`, with one letter too few. What does the builder stop here?'), [
      B('لا شيء، فالخطأ في القيمة', 'nothing, as the mistake is in the value'),
      B('ترمي `TypeError` كالعادة', 'it raises a `TypeError`, as usual'),
      B('تصحح الاسم وحدها', 'it puts the name right by itself'),
      B('تستعمل المدينة العادية', 'it takes the usual city')
    ], B('هي تعرف الأسماء، لا القيم. لقائمة مدن مغلقة استعمل `Enum`، فيصير الخطأ في الاسم.', 'It knows the names, and not the values. For a fixed list of cities use an `Enum`, and then it is a mistake in a name.')),
    Q(B('ما أول شيء تفعله حين يُنشأ ملف ذهبي جديد؟', 'What is the first thing to do when a new golden file is written?'), [
      B('أقرؤه سطراً سطراً', 'I read it, line by line'),
      B('أضيفه إلى Git فوراً', 'I add it to Git at once'),
      B('أشغّل الاختبار مرة ثانية', 'I run the test once more'),
      B('أمسح منه كل الأرقام', 'I wipe out all its numbers')
    ], B('من هذه اللحظة هو «الصواب». إذا كان فيه خطأ، فالاختبار يحرس الخطأ.', 'From now on it is what is “right”. If there is a mistake in it, the test guards the mistake.')),
    Q(B('اختباران يلاحظان الأخطاء نفسها بالضبط: واحد في الدالة، وواحد في المتصفح. ماذا تفعل؟', 'Two tests notice exactly the same mistakes: one of the function, and one in the browser. What do you do?'), [
      B('أحذف الذي في المتصفح', 'I delete the one in the browser'),
      B('أحتفظ بالاثنين للأمان', 'I keep both, to be safe'),
      B('أحذف اختبار الدالة', 'I delete the one of the function'),
      B('أدمجهما في اختبار واحد', 'I make one test out of both')
    ], B('الأغلى لا يضيف شيئاً. لكن تأكد أولاً أن خطأ «غير موصول» كان بين الأخطاء التي جرّبتها.', 'The dearer one adds nothing. But first make sure that “it is not connected” was among the mistakes that you have tried.')),
    Q(B('في المشروع احمرّ اختبارك مع برنامج آخر صحيح. أين الخطأ؟', 'In the project your test is red with another program that is right. Where is the mistake?'), [
      B('في الاختبار: طلب ما لم يُوعد به', 'in the test: it asks for what was not promised'),
      B('في البرنامج الآخر: غيّر الكلمات', 'in the other program: it has changed the words'),
      B('في `play.py`: قارن البرنامجين', 'in `play.py`: it compares the two programs'),
      B('في الوعود: كان يجب أن تكون أطول', 'in the promises: they should be longer')
    ], B('وربما وجدت وعداً ناقصاً. عندها اسأل هدى، واكتبه في القائمة أولاً، ثم اختبره.', 'And perhaps you have found a promise that is missing. Then ask Huda, write it on the list first, and test it after that.')),
    T(B('المفتاح هو اليوم الأخير. كم عميلاً تصله رسالة؟ اكتب ما يطبعه الكود.\n\n```python\narrived = {}\ncards = [("0500000001", "2028-01-18"), ("0500000002", "2028-01-18"), ("0500000003", "2028-02-01")]\nfor phone, until in cards:\n    arrived.setdefault("remind-" + until, phone)     # a second message with the same key is ignored\nprint(len(arrived))\n```', 'The key is the last day. How many customers get a message? Write what the code prints.\n\n```python\narrived = {}\ncards = [("0500000001", "2028-01-18"), ("0500000002", "2028-01-18"), ("0500000003", "2028-02-01")]\nfor phone, until in cards:\n    arrived.setdefault("remind-" + until, phone)     # a second message with the same key is ignored\nprint(len(arrived))\n```'), ['2'], B('الثاني له اليوم الأخير نفسه، فتجاهلته الخدمة. مع بطاقة واحدة في الاختبار لا يظهر هذا أبداً.', 'The second has the same last day, so the service ignored it. With a single card in the test this never shows.'), {})
  ]
};
