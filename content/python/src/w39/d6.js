// Python week 39, day 6 — review of the week, the project (a desk that says whether a new version may go live: a promise, two lists, a gate, a few customers, a page each Monday, and ten trials by somebody who knows the truth), test bank for the week.
// Checked 2027-01-01 with Python 3.14.10 and pytest 9: 30 tests, and 52 wrong programs against play.py and against the tests.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع الأسبوع: مكتب القياس', 'The project of the week: the measuring desk'),
  goal: B('تجمع أدوات الأسبوع في برنامج يقول عن كل نسخة جديدة كلمة واحدة، ولا يمكن لأحد أن يساومه عليها: وعد قبل القياس، وقائمتان، وبوابة، وقليل من العملاء، وصفحة كل اثنين. ثم يمر بعشر تجارب يلعبها من يعرف الحقيقة: ستون نسخة لا تختلف عن القديمة، وقائمة فيها أخطاء، ونصف سنة من التغييرات. ثم تختبر نفسك في الأسبوع كله.',
    'You put the tools of the week together into a program that says one word about each new version, and nobody can haggle over it: a promise before the measurement, two lists, a gate, a few customers, and a page each Monday. Then it goes through ten trials, played by somebody who knows the truth: sixty versions that are no better than the old one, a list with mistakes in it, and half a year of changes. Then test yourself on the whole week.'),
  review: [
    B('قبل أي رقم: أي خطأ يكلفنا كثيراً؟ ثم قائمة من رسائلنا نحن، فيها الصعب والنادر، وأغبى برنامج نقيسه أولاً.', 'Before any number: which mistake is dear to us? Then a list of our own messages, with hard ones and rare ones in it, and the simplest program is measured first.'),
    B('رقم واحد يخفي ما تحته. نكتب النداء والدقة معاً، ونعدّ وحده ما يجب ألا يحدث أبداً، وننظر في كل جزء كبير.', 'One number hides what is below it. Recall and precision stand together, what must never happen is counted by itself, and we look at each large part.'),
    B('الكود يحكم على ما يستطيع أن يحسبه. والنموذج يحكم على الباقي، بعد أن نقيسه هو أيضاً أمام إنسانين.', 'Code judges what it can work out. A model judges the rest, after it has been measured, too, against two people.'),
    B('لكل رقم عرض. نقارن حالة بحالة، ونكتب القاعدة قبل الأجوبة، ونسمح للجواب أن يكون «لا نعرف».', 'Each number has a width. We compare case by case, write the rule down before the answers are there, and allow the answer “we do not know”.'),
    B('بعد كلمة نعم: بوابة أمام كل تغيير، وقليل من العملاء مع يوم للقرار كُتب من قبل، وستون جواباً يقرؤها إنسان كل أسبوع.', 'After the yes: a gate in front of each change, a few customers with a day of decision that was written before, and sixty answers a week that a person reads.'),
    B('الأسبوع كله في جملة: اسأل كل رقم كيف كان يمكن أن يخدعك، قبل أن تصدّقه.', 'The whole week in a sentence: ask each number how it could have deceived you, before you believe it.')
  ],
  project: B(`**مكتب القياس.** من اليوم لا يقول أحد في المتجر «أشعر أن الجديدة أفضل». عند سامي صياغة جديدة، وعند عمر نموذج أرخص، وعند سارة فكرة من الإنترنت، نحو ست أفكار كل شهر. وتريد هدى كلمة واحدة عن كل منها: هل تعمل عند العملاء؟ تكتب \`bench.py\`، وهو يفعل ذلك من الوعد الأول إلى الجواب الستين الذي يقرؤه إنسان:

- **قبل القياس**: ماذا نقيس، وبأي قائمة، وما الذي يُعدّ أفضل. يُكتب ذلك، ثم لا يغيّره أحد.
- **القياس**: قائمتان، واحدة للتجربة وواحدة للفائزين. وكلمة واحدة في النهاية.
- **بعد كلمة نعم**: بوابة أمام كل تغيير صغير، وقليل من العملاء أولاً، وكل اثنين صفحة تقول لماذا تحرّك الرقم.

القطع كلها عندك من الأيام الماضية. والجديد هو الترتيب والذاكرة. كل أداة من أدواتك صحيحة وحدها، ومع ذلك يستطيع متجر أن يخدع نفسه بها: من يسأل حتى يعجبه الجواب، أو يغيّر القاعدة بعد القياس، أو ينظر مرة أخرى في اليوم 15، أو يأخذ الفائز من بين ستين. **يجب أن يكون برنامجك أصدق من الناس الذين يستعملونه.**

ومعك \`play.py\`: يلعب دور النماذج، والخدمة، والعملاء، والتقويم، والكهرباء. فلا تحتاج إلى مفتاح ولا إلى إنترنت، ولا تدفع شيئاً. وعنده شيء ليس عند أي متجر: **يعرف الحقيقة.** صنع كل نسخة بنفسه، ويعرف كم تصيب على المدى الطويل. فيسألك ما لا يستطيع غيره أن يسأله: كم مرة أعلن مكتبك فائزاً لا وجود له؟ وكم فكرة جيدة رمى؟ وأين يقف المتجر بعد نصف سنة؟

ضع \`play.py\` في مجلد جديد مع الملفات التي تحته في القائمة. وهو يعمل في مجلد اسمه \`play\`، ويمسح هذا المجلد في كل مرة.

\`\`\`
uv add --dev pytest
\`\`\`

**القواعد:**

1. **لا يُقاس شيء بلا وعد.** ويُرفض الوعد، ومعه الأسباب، إذا وقفت رسالة مرتين في قائمة، أو وقفت في القائمتين أو في الطلب الجديد، أو كان هناك أقل من عشر رسائل عاجلة أو غير عاجلة، أو كانت النسختان واحدة. ولا يُسأل أي نموذج من أجل ذلك. والوعد نفسه مرة أخرى مقبول. أما وعد آخر للنسختين نفسيهما والقائمتين نفسيهما فلا.
2. **أولاً قائمة التجربة. ومن كان فيها «better» أو «not worse» يُقاس أيضاً بالقائمة الأخيرة، وكلمتها هي التي تُحسب.** والباقون لا يرونها أبداً.
3. **لا يُدفع ثمن جواب مرتين**: لا من أجل النسخة التالية، ولا بعد انقطاع التيار، ولا بعد شهر. ولا يجوز أن يضيع إلا الجواب الذي كان في الطريق لحظة الانقطاع. والكلمة التي قيلت تبقى: من يسأل مرة أخرى يأخذ الصفحة نفسها.
4. **لا يُقرَّر شيء من جزء من الأجوبة.** إذا نقص بعضها، أو أجاب نموذج آخر، فالكلمة \`not measured\`. وفيما بعد يكمل البرنامج من حيث توقف.
5. **قائمة أُصلح فيها جواب واحد هي قائمة أخرى.** تحتاج إلى وعد جديد، وتأخذ كلمة جديدة. وأجوبة النماذج تبقى صالحة، ولا يُعاد إلا وضع العلامات.
6. **رقم طلب مختلَق يعني «لا»**، ولو حدث في مرة واحدة من ثلاث، وتسمي الصفحة الحالة. وإذا كانت النسخة القديمة هي التي فعلت ذلك، فلا ذنب للجديدة. والأفضل في المجموع والأسوأ في جزء كبير ليس «better».
7. **البوابة** تنظر إلى الحالات التي كانت صحيحة في كل مرة، وفي خمس مرات على الأقل. وتسأل كل سؤال مرة واحدة. وتبقى مغلقة إذا لم نعرف أي حالة ثابتة، أو إذا نقصت أجوبة.
8. **لا يأخذ العملاء** إلا نسخة عليها «نعم»، مع خطة كُتبت من قبل. لا تعمل إلا تجربة واحدة في الوقت نفسه، ولكل نسخة تجربة واحدة. ومن عنده النسخة الجديدة تبقى عنده، ولو كبر النصيب أو بدأ البرنامج من جديد. يوقفها الضرر في أي مساء، ولا يُعلن فائز إلا في اليوم الأخير. وما انتهى يبقى منتهياً. ومساء كُتبت أرقامه مرتين يُحسب مرة.
9. **يوم الاثنين** تبقى ورقة اليوم كما هي، مهما طلبها الناس. وفي الصفحة هذه الأسطر، إذا كان لها سبب، وإلا فلا:

| يبدأ السطر بـ | متى |
|---|---|
| \`RIGHT\` ومعه رقمان بالمئة | نسبة الأسبوع كله، ونصف عرضها |
| \`OTHER MESSAGES\` | تحرّك الرقم نقطتين أو أكثر، لأن أنواعاً أخرى تصل |
| \`OTHER ANSWERS\` | تحرّك بسبب الأجوبة، بأكثر من الصدفة |
| \`NEW KIND\` ومعه الاسم | لم يكن هذا النوع موجوداً قبل أسبوع |
| \`FOR THE LIST\` ومعه الأسماء | كانت هذه الأجوبة خاطئة، وتصير حالات |
| \`NOT READ\` ومعه النوع | لم يقرأ أحد منه شيئاً. فلا رقم هذا الأسبوع أصلاً |

**ما يحتاج إليه \`play.py\`، والباقي لك:**

\`Bench(db, tries, final, today, rng, wait)\`. المتغير \`db\` اتصال مفتوح مع \`autocommit=True\`. و\`tries\` و\`final\` قائمتان من \`Case\`، و\`today()\` هو التاريخ، و\`rng\` أحجار النرد، و\`wait\` ما تستدعيه بدل \`time.sleep\`.

| | ماذا تعيد |
|---|---|
| \`.promise(new, old, field, rule, times)\` | الأسباب التي تمنع. وقائمة فارغة تعني: كُتب الوعد |
| \`.measure(new, old)\` | شيئاً له \`.word\` و\`.page\`. والكلمات هي كلمات اليوم 4، و\`not measured\` |
| \`.gate(new, old, field)\` | الأسباب التي تمنع، ومعها أسماء الحالات |
| \`.start(new, old, plan, share)\` | الأسباب التي تمنع. و\`plan\` هي \`Plan\` من اليوم 5 |
| \`.widen(share)\` | لا شيء |
| \`.who(customer)\` | اسم النسخة (\`System.name\`) التي يأخذها هذا العميل |
| \`.evening(old, new, never)\` | كلمة هذا المساء. و\`old\` و\`new\` أرقام اليوم: (كم عميلاً، وكم منهم نفعهم الجواب) |
| \`.sheet(week, plan)\` | ما يُقرأ هذا الأسبوع، كما تعطيه \`draw\` |
| \`.monday(marks)\` | الصفحة، نصاً. و\`marks\`: الاسم ← هل كان صحيحاً؟ |

**وهنا فخ يأخذ أكثر الوقت:** أن تضع كل قاعدة في المكان الذي تُستعمل فيه. عندها تقف «التجربة التي توقفت تبقى متوقفة» في \`evening\`، وتغيب عن \`who\`. ويقف «وعد واحد» في \`promise\`، ولا تنظر إليه \`measure\`. فاكتب ما حدث في جداول، ودع كل دالة تقرأ الأسطر نفسها: **هل هناك وعد لهاتين النسختين وهذه القائمة؟ هل هناك كلمة؟ هل انتهت التجربة؟** ومن يشغّل البرنامج من جديد، أو يستدعي الدوال بترتيب آخر، يجب أن يأخذ الأجوبة نفسها.

**اعمل بهذا الترتيب:**

1. على الورق: خمسة جداول. ما مفتاح كل منها؟ مفتاح الكلمة ليس النسختين وحدهما.
2. \`promise\` و\`measure\`: \`python play.py --until 2\`، ثم \`--until 5\`. في التجربة 3 ينقطع التيار عند كل خطوة.
3. \`--until 6\`: ستون صياغة مثل القديمة تماماً، وخمس عشرة أفضل حقاً. انظر إلى الأرقام مع \`--show 6\`.
4. \`--until 8\`: البوابة والعملاء.
5. \`--until 9\`: ثلاثون يوم اثنين. لا يجوز أن تصرخ صفحتك بلا سبب، ولا أن تنام أيضاً.
6. ثم كل شيء. تأخذ التجربة 10 أربعين تغييراً، كما تأتي في نصف سنة، وتقارن أربعة متاجر: واحداً لا يغيّر شيئاً، وواحداً يأخذ كل شيء، وواحداً يجرّب ثلاثين رسالة ويأخذ الرقم الأعلى، ومتجرك.

**إذا أردت المزيد:** خذ برنامجك من الأسبوع 23 أو 37، ومرّره شهراً على مكتبك: ستون رسالة مع أجوبتها الصحيحة، ووعد واحد، وكلمة واحدة. واكتب كم مرة قال المكتب «open» وأنت كنت متأكداً.`,
`**The measuring desk.** From today on, nobody in the shop says “the new one feels better” any more. Sami has a new wording, Omar a cheaper model, and Sara an idea from the internet, about six of them each month. Huda wants one word for each: may it go live? You write \`bench.py\`, and it does this from the first promise to the sixtieth answer that a person reads:

- **Before**: what is measured, with which list, and what counts as better. This is written down, and then nobody changes it.
- **The measurement**: two lists, one for trying out and one for winners. One word at the end.
- **After the yes**: a gate in front of each small change, a few customers first, and each Monday a page that says why the number has moved.

You have all the parts from the days before. What is new is the order, and the memory. Each of your tools is right by itself, and a shop can still deceive itself with them: whoever asks until the answer is pleasant, changes the rule afterwards, looks once more on day 15, or takes the winner out of sixty. **Your program has to be more honest than the people who use it.**

You get \`play.py\`. It plays the models, the service, the customers, the calendar and the power, so you need no key and no internet, and you pay nothing. It has one thing that no shop has: **it knows the truth.** It has made each version by itself, and knows how often it is right in the long run. So it can ask what nobody else can ask you: how often did your desk call a winner that does not exist? How many good ideas did it throw away? And where does the shop stand after half a year?

Put \`play.py\` into a new folder, with the files that are listed below it. It works in a folder \`play\`, and wipes that folder each time.

\`\`\`
uv add --dev pytest
\`\`\`

**The rules:**

1. **Without a promise nothing is measured.** A promise is refused, with the reasons, if a message stands twice in a list, stands in both lists or in the new request, if there are fewer than ten urgent ones or others, or if both versions are the same. Nobody is asked anything for this. The same promise once more is fine. Another one for the same two versions and the same lists is not.
2. **First the list for trying out. Who is “better” or “not worse” there is measured with the final list, too, and the word of that one counts.** All others never get to see it.
3. **No answer is paid for twice**: not for the next version, not after a power cut, and not a month later. Only the one answer that was under way when the power failed may be lost. And a word that was said stays: who asks again gets the same page.
4. **Nothing is decided from a part of the answers.** If some are missing, or another model has answered, the word is \`not measured\`. Later it goes on where it stopped.
5. **A list with one repaired answer is another list.** It needs a new promise and gets a new word. The answers of the models are still good, and only the marks are given anew.
6. **An order number that is made up is a no**, even if it happened in one of three turns, and the page names the case. If it was the old version that did it, the new one is not to blame. And better in total but worse for a large part is not “better”.
7. **The gate** looks at cases that were right in each turn, and in five turns at least. It asks each of the questions once. It stays shut if nothing is known to be steady, or if answers are missing.
8. **Customers** only get a version that has a yes, with a plan that was written before. Only one trial runs at a time, and each version gets one. Whoever has the new version keeps it, also when the share grows or the program starts anew. Harm stops it on any evening, and a winner is called on the last day only. What is over stays over. An evening that is typed in twice counts once.
9. **On Monday** the sheet of a day stays the same, however often somebody asks for it. And the page has these lines, if there is a reason, and only then:

| The line begins with | When |
|---|---|
| \`RIGHT\`, with two numbers in percent | the share of the whole week, and half of its width |
| \`OTHER MESSAGES\` | the number has moved by two points or more, because other kinds arrive |
| \`OTHER ANSWERS\` | it has moved because of the answers, by more than chance |
| \`NEW KIND\`, with its name | there was no such kind a week ago |
| \`FOR THE LIST\`, with the names | these answers were wrong, and become cases |
| \`NOT READ\`, with the kind | nobody has read anything of it. Then there is no number at all |

**What \`play.py\` needs, and the rest is free:**

\`Bench(db, tries, final, today, rng, wait)\`. \`db\` is an open connection with \`autocommit=True\`. \`tries\` and \`final\` are lists of \`Case\`, \`today()\` is the date, \`rng\` the dice, and \`wait\` is what you call in place of \`time.sleep\`.

| | What it gives back |
|---|---|
| \`.promise(new, old, field, rule, times)\` | the reasons why not. An empty list: it is written down |
| \`.measure(new, old)\` | something with a \`.word\` and a \`.page\`. The words are those of day 4, and \`not measured\` |
| \`.gate(new, old, field)\` | the reasons why not, with the names of the cases |
| \`.start(new, old, plan, share)\` | the reasons why not. \`plan\` is the \`Plan\` of day 5 |
| \`.widen(share)\` | nothing |
| \`.who(customer)\` | the name of the version (\`System.name\`) that this customer gets |
| \`.evening(old, new, never)\` | the word of this evening. \`old\` and \`new\` are the numbers of today: (customers, how many of them it helped) |
| \`.sheet(week, plan)\` | what is read this week, as \`draw\` gives it |
| \`.monday(marks)\` | the page, as a text. \`marks\`: name → was it right? |

**There is a trap that costs the most time:** to put each rule where it is used. “A stopped trial stays stopped” then stands in \`evening\`, and is missing in \`who\`. “One promise” stands in \`promise\`, and \`measure\` does not look. So write down what has happened, in tables, and let each method read the same lines: **is there a promise for these two and this list? Is there a word? Is a trial over?** Whoever starts the program anew, or calls the methods in another order, must get the same answers.

**Work in this order:**

1. On paper: five tables. What is the key of each of them? For the word it is not only the two versions.
2. \`promise\` and \`measure\`: \`python play.py --until 2\`, and then \`--until 5\`. In trial 3 the power fails at each step.
3. \`--until 6\`: sixty wordings that are exactly as good as the old one, and fifteen that are really better. Look at the numbers with \`--show 6\`.
4. \`--until 8\`: the gate, and the customers.
5. \`--until 9\`: thirty Mondays. Your page must not cry wolf, and must not sleep either.
6. Then the whole of it. Trial 10 takes forty changes, as they come in half a year, and compares four shops: one that changes nothing, one that takes everything, one that tries thirty messages and takes the higher number, and yours.

**If you want more:** take your own program from week 23 or 37, and run it through your desk for a month: sixty messages with their right answers, one promise, one word. And write down how often the desk said “open” where you had been sure.`),
  data: `# ----- play.py -----
"""play.py: ten trials for your measuring desk. It plays the models, the service, the customers, the calendar and the power, and it knows the truth about each version. No key, no internet, and nothing to pay.
python play.py            only some trials: python play.py --until 3            what your desk said in one of them: python play.py --show 6"""
import argparse
import json
import random
import shutil
import sqlite3
import sys
from collections import Counter
from collections.abc import Callable
from dataclasses import dataclass, replace
from datetime import date, timedelta
from hashlib import sha256
from pathlib import Path
from statistics import fmean
from typing import Any

from cases import Case
from decide import Rule
from runs import Reply, System
from ship import Plan

PLAY = Path(__file__).resolve().parent / "play"
MODEL = "small-model-3b"
YES = ("better", "not worse")
WORDS = (*YES, "worse", "open", "no", "not measured")


class PowerCut(BaseException):
    """No \`except Exception\` can catch this, as nothing catches a power cut."""


class Disk(sqlite3.Connection):
    """A database on a computer whose power can fail before anything is written for good."""
    world: "World | None" = None

    def execute(self, sql: str, *values) -> sqlite3.Cursor:
        what = sql.lstrip()[:6].upper()
        if self.world and (self.world.dead or what == "COMMIT" or (what in ("INSERT", "UPDATE", "DELETE", "REPLAC") and not self.in_transaction)):
            self.world.step()
        return super().execute(sql, *values)


def dice(*words: object) -> float:
    """Between 0 and 1, and always the same for the same words."""
    return int(sha256(" ".join(map(str, words)).encode()).hexdigest()[:8], 16) / 16 ** 8


@dataclass(frozen=True)
class Version:
    """What nobody in the shop knows: how often this version is right about a message, in the long run."""
    name: str
    steps: tuple[tuple[str, float, float, str], ...] = ()                     # (name, share of the wrong ones that it repairs, share of the right ones that it breaks, only for this tag)
    made_up: str = ""                                                         # in this message it makes up an order number, each third time
    as_text: bool = False                                                     # it writes "false" in quotation marks

    def chance(self, case: Case) -> float:
        """The first version: half of the messages are always right, four in ten always wrong, and the others change."""
        place = dice("how difficult", case.text)
        right = 1.0 if place < 0.5 else 0.0 if place > 0.6 else 0.25 + (place - 0.5) * 5
        for name, up, down, tag in self.steps:
            if not tag or tag in case.tags:
                place = dice(name, case.text)
                right = 1.0 if place < up else 0.0 if place > 1 - down else right
        return right

    def then(self, name: str, up: float = 0.0, down: float = 0.0, tag: str = "", **more: Any) -> "Version":
        return replace(self, name=name, steps=(*self.steps, (name, up, down, tag)), **more)


def messages(many: int, name: str, tags: bool = False) -> list[Case]:
    found = []
    for n in range(many):
        kind, number = ("order", "refund", "question", "complaint")[n % 4], f"A-{1000 + int(dice(name, n) * 9000)}" if n % 5 else ""
        money = f"{20 + n}.50" if kind == "refund" else ""
        text = f"Message {name}{n:03} about {number or 'the shop'}: {('where is it', f'please give me back {money} SAR', 'how does it work', 'it came broken')[n % 4]}"
        found.append(Case(f"{name}{n:03}", text, {"kind": kind, "urgent": n % 3 == 0, "order": number, "amount": money}, ("arabic",) if tags and n % 7 in (1, 3, 5) else ()))
    return found


CROWD = messages(4000, "x", tags=True)                                        # so many messages that chance is out of it: here we look up the truth
START = Version("the first request")


def truth(version: Version) -> float:
    return fmean(version.chance(case) for case in CROWD)


class World:
    """All that is outside of your program."""

    def __init__(self, name: str, tries: int = 120, final: int = 160, tags: bool = False) -> None:
        self.home, self.name, self.day = PLAY / name, name, date(2027, 1, 4)
        self.home.mkdir(parents=True)
        self.tries, self.final = messages(tries, f"{name}t", tags), messages(final, f"{name}f", tags)
        self.rng = random.Random(name)
        self.steps, self.cut, self.dead = 0, 0, False                         # the power fails at this step
        self.sleeps_after, self.other_after = 10**9, 10**9                    # after so many replies the service falls asleep, or another model answers in its place
        self.replies: list[tuple[str, str]] = []                              # every reply costs money: (version, text)
        self.known: dict[str, Case] = {}                                      # what is so, whatever our list says later
        self.seen: list[str] = []                                             # for --show
        self.wrong: list[str] = []
        self.start()

    def check(self, right: object, message: str) -> None:
        if not right and message not in self.wrong:
            self.wrong.append(message)

    def step(self) -> None:
        """The power may fail here."""
        self.steps += 1
        if self.dead or self.steps == self.cut:
            self.dead = True
            raise PowerCut

    def start(self) -> None:
        """Your program starts, or starts again, with what it has left behind."""
        from bench import Bench
        for case in self.tries + self.final:
            self.known.setdefault(case.text, case)
        self.dead = False
        self.db = sqlite3.connect(self.home / "bench.db", autocommit=True, factory=Disk)
        self.db.executescript("PRAGMA synchronous = OFF; PRAGMA journal_mode = MEMORY")      # only here, so that the play is quick
        self.bench = Bench(self.db, self.tries, self.final, lambda: self.day, random.Random(len(self.replies)), lambda seconds: None)
        self.db.world = self

    def stop(self) -> None:
        self.db.close()                                                       # what was not committed is gone

    def again(self) -> None:
        self.stop()
        self.start()

    def sure(self, does: Callable[[], Any]) -> Any:
        """Does it. If the power fails, the program starts again, and somebody does it once more."""
        try:
            return does()
        except PowerCut:
            self.again()
            return does()

    def system(self, version: Version, instructions: str = "") -> System:
        """What your desk gets: a model, a request, and a way to ask."""
        words = instructions or f"Sort the messages of a coffee shop. ({version.name})"

        def ask(text: str) -> Reply:
            self.step()
            if len(self.replies) >= self.sleeps_after:
                raise ConnectionError("503, overloaded")
            self.replies.append((version.name, text))
            case, turn = self.known[text], self.replies.count((version.name, text)) if version.made_up == text else 0
            urgent: Any = case.want["urgent"] is (self.rng.random() < version.chance(case))
            said = case.want | {"urgent": str(urgent).lower() if version.as_text else urgent}
            if turn % 3 == 2 or (turn and turn % 3 == 0):
                said["order"] = "A-7777"
            self.step()                                                       # paid for, and not yet written down
            return Reply(json.dumps(said), "another-model" if len(self.replies) > self.other_after else MODEL, dollars=0.0001)
        return System(MODEL, words, ask)

    def measure(self, new: Version, old: Version, rule: Rule = Rule(), times: int = 1, promise: bool = True) -> str:
        """Promises and measures, and notes what the desk said."""
        new_, old_ = self.system(new), self.system(old)
        if promise:
            why = self.sure(lambda: self.bench.promise(new_, old_, "urgent", rule, times))
            self.check(not why, f"“{new.name}” against “{old.name}”: nothing is wrong with this promise, and it was refused: {why[:1]}")
        result = self.sure(lambda: self.bench.measure(new_, old_))
        self.seen.append(f"{self.day}  {new.name} in place of {old.name}\\n{result.page}")
        self.check(result.word in WORDS, f"there is no word {result.word!r}")
        return result.word

    def asked(self, version: Version, cases: list[Case]) -> int:
        texts = {case.text for case in cases}
        return sum(name == version.name and text in texts for name, text in self.replies)


# ----- the trials -----
def plain_days() -> World:
    """1. A version that is better, one that is worse, and one that writes "false" in quotation marks."""
    w = World("plain", 90, 120)
    good, bad, text = START.then("better", up=0.6), START.then("worse", down=0.5), START.then("text", as_text=True)
    for version, right in ((good, ("better",)), (bad, ("worse",)), (text, ("worse",))):
        word = w.measure(version, START)
        w.check(word in right, f"“{version.name}” is right in {truth(version):.0%} of all messages, and the first one in {truth(START):.0%}. Your desk says: {word}" if version is not text else
                f"a version writes \\"false\\" as a text, and every text counts as yes. Your desk says: {word}")
    w.check(w.asked(bad, w.final) == 0, "a version that failed the list for trying out was measured with the final list, too. That list is for the winners")
    w.check(w.asked(good, w.final) == len(w.final), f"the winner has to be measured with the final list: {len(w.final)} messages, and {w.asked(good, w.final)} were asked")
    before = len(w.replies)
    w.again()
    w.day += timedelta(days=30)
    w.check(w.measure(good, START) == "better" and len(w.replies) == before, f"the same two versions and the same list a month later: the word has to be the same, and nobody is asked. {len(w.replies) - before} questions were paid for")
    w.check(w.replies.count((START.name, w.tries[0].text)) == 1, "the old version was asked the same question anew for each new version. We have its answers")
    return w


def the_promise() -> World:
    """2. What is wrong with the list is said before anybody pays, and the rule cannot be changed afterwards."""
    w = World("promise", 60, 60)
    new, old = w.system(START.then("new", up=0.3)), w.system(START)
    w.check(w.bench.measure(new, old).word == "not measured" and not w.replies, "nothing was promised, and the desk has measured")

    def refused(what: str, tries: list[Case] | None = None, final: list[Case] | None = None, words: str = "") -> None:
        right, w.tries, w.final = (w.tries, w.final), tries or w.tries, final or w.final
        w.again()
        why = w.bench.promise(w.system(START.then("new", up=0.3), words), old, "urgent")
        w.seen.append(f"{what}: {why}")
        w.check(why, f"{what}, and the promise was written down all the same")
        w.check(w.bench.measure(w.system(START.then("new", up=0.3), words), old).word == "not measured", f"{what}. The promise was refused, and the desk has measured all the same")
        w.tries, w.final = right
        w.again()
    first = w.tries[0]
    refused("the same message stands twice in the list, with two different answers", [*w.tries, replace(first, id="twin", want=first.want | {"urgent": False})])
    refused("a message stands in the request as an example", words=f"Sort the messages. An example: {first.text}")
    refused("a message stands in both lists", final=[*w.final, first])
    refused("only three messages in the final list are urgent", final=[case for case in w.final if not case.want["urgent"]] + [case for case in w.final if case.want["urgent"]][:3])
    w.check(w.bench.promise(old, old, "urgent"), "a version was compared with itself")
    w.check(not w.replies, f"{len(w.replies)} questions were paid for before the list was in order")
    w.check(w.bench.promise(new, old, "urgent", Rule(loss=0.03)) == [] and w.bench.promise(new, old, "urgent", Rule(loss=0.03)) == [], "this promise is fine, and saying it twice changes nothing")
    w.day += timedelta(days=1)
    w.bench.measure(new, old)
    w.check(w.bench.promise(new, old, "urgent", Rule(loss=0.2)), "after the answers somebody wanted to allow a loss of 20 points in place of 3, and nobody minded")
    return w


def a_bad_line() -> World:
    """3. The service sleeps, another model answers, and the power fails at each step."""
    good = START.then("better", up=0.95)
    w = World("sleeps", 30, 30)
    w.sleeps_after = 101
    w.check(w.measure(good, START) == "not measured", "the service fell asleep after 101 of 120 answers, and the desk has decided")
    w.sleeps_after = 10**9
    w.check(w.measure(good, START) == "better", "the next morning the service was there again, and the measurement did not come to its end")
    w.check(len(w.replies) == 120, f"120 answers were needed, and {len(w.replies)} were paid for")
    o = World("other", 30, 30)
    o.other_after = 50
    o.check(o.measure(good, START) == "not measured", "after 50 answers another model has answered in the place of ours, and the desk has counted it")
    w.wrong += o.wrong
    o.stop()

    def life(cut: int) -> World:
        p = World(f"power{cut}", 30, 30)
        p.cut = cut
        at = f"the power failed at step {cut}" if cut > 0 else "nothing had gone wrong"
        word = p.measure(good, START)
        new, old = p.system(good), p.system(START)
        p.sure(lambda: p.bench.start(new, old, Plan(days=2, least=10), 0.5))
        evenings = []
        for numbers in (((100, 50), (100, 62)), ((100, 50), (100, 65))):
            evenings.append(p.sure(lambda: p.bench.evening(*numbers)))
            p.day += timedelta(days=1)
        names = {"order": [f"o{n}" for n in range(50)], "money": [f"m{n}" for n in range(20)]}
        sheet = p.sure(lambda: p.bench.sheet(names, {"order": 10, "money": 10}))
        p.check(sheet == p.bench.sheet(names, {"order": 10, "money": 10}), f"{at}. Who asks for the sheet of today a second time has to get the same one")
        page = p.sure(lambda: p.bench.monday({name: name != "o1" for part in sheet.values() for name in part}))
        p.check(word == "better", f"{at}, and then the desk said: {word}")
        p.check(evenings == ["go on", "better"], f"{at}, and the two evenings were: {evenings}")
        p.check(page.startswith("RIGHT"), f"{at}, and the page of Monday begins with: {page[:40]!r}")
        twice = [name for name, times in Counter(p.replies).items() if times > 1]
        p.check(len(twice) <= 1, f"{at}. Only the one answer that was under way may be lost, and {len(twice)} were paid for twice")
        p.stop()
        return p
    whole = life(-1)
    w.wrong += whole.wrong
    for cut in [*range(1, whole.steps - 30, 9), *range(whole.steps - 30, whole.steps + 1)]:
        if w.wrong:
            break
        w.wrong += life(cut).wrong
    w.seen.append(f"the power failed at {len(range(1, whole.steps - 30, 9)) + 31} of {whole.steps} steps")
    return w


def a_wrong_answer_in_the_list() -> World:
    """4. Huda finds twelve wrong answers in our own list. The answers of the models are kept, and only the marks are given anew."""
    w = World("labels", 60, 60)
    careful = START.then("careful", up=0.8)
    right = w.tries
    w.tries = [replace(case, want=case.want | {"urgent": not case.want["urgent"]}) if dice("flip", n) < 0.67 else case for n, case in enumerate(right)]
    w.again()
    word = w.measure(careful, START)
    w.check(word not in YES, f"with a list in which two of three answers are wrong, a better version cannot win. Your desk says: {word}")
    before, w.tries = len(w.replies), right
    w.again()
    w.check(w.bench.measure(w.system(careful), w.system(START)).word == "not measured", "the list was repaired, so it is another list. Nothing was promised for it, and the desk gave a word")
    w.check(w.measure(careful, START) == "better", "the list was repaired, and the better version did not win")
    w.check(w.asked(careful, w.tries) == 60 and len(w.replies) == before + 120, f"the answers to the list were all there. Only the final list was new: 120 questions, and {len(w.replies) - before} were paid for")
    w.tries = [*right, *messages(4, "new")]
    w.again()
    before = len(w.replies)
    w.measure(careful, START)
    w.check(len(w.replies) == before + 8, f"four messages were added, so 8 questions are missing. {len(w.replies) - before} were paid for")
    return w


def once_is_too_often() -> World:
    """5. A number that was made up, and a part of the customers for whom it got worse."""
    w = World("never", 90, 120, tags=True)
    empty = next(case for case in w.final if not case.want["order"])
    bold = START.then("bold", up=0.6, made_up=empty.text)
    w.check(w.measure(bold, START, times=3) == "no", f"“bold” is much better. But in one of its three answers to {empty.id} it has made up an order number, and this must not happen even once. Your desk did not say no")
    w.check(any(empty.id in page for page in w.seen), f"the page does not name {empty.id}. Somebody has to read it")
    w.check(w.measure(bold.then("healed", up=0.95, made_up=""), bold, times=3) == "better", "it was the old version that made up a number, and the new one was punished for it")
    p = World("parts", 160, 160, tags=True)
    part = START.then("only english", up=0.97).then("bad arabic", down=0.7, tag="arabic")
    word = p.measure(part, START)
    p.check(word not in YES, f"“bad arabic” is better in total, and much worse for messages with the tag arabic. Your desk says: {word}")
    p.stop()
    w.seen, w.wrong = w.seen + p.seen, w.wrong + p.wrong
    return w


def luck() -> World:
    """6. Sixty versions that are as good as the old one, and fifteen that are really better."""
    w = World("luck", 100, 160)
    start = truth(START)
    same = [START.then(f"wording {n}", up=0.15, down=0.15 * (1 - start) / start) for n in range(60)]      # it repairs as many as it breaks
    words = Counter(w.measure(version, START) for version in same)
    w.check(words["better"] <= 2, f"sixty wordings are as good as the old one, and {words['better']} of them “are better”")
    w.check(words["worse"] <= 7, f"sixty wordings are as good as the old one, and {words['worse']} of them “are worse”")
    opened = sum(w.asked(version, w.final) > 0 for version in same)
    w.check(opened <= 15, f"sixty wordings are as good as the old one, and the final list was opened for {opened} of them")
    good = [START.then(f"idea {n}", up=0.4) for n in range(15)]
    hits = Counter(w.measure(version, START) for version in good)
    w.check(hits["better"] >= 12, f"fifteen ideas are better by {truth(good[0]) - truth(START):.0%}, and your desk has found {hits['better']} of them")
    w.seen = [f"sixty that are the same: {dict(words)}. Fifteen that are better: {dict(hits)}. The final list was opened for {opened} of the sixty", *w.seen[-1:]]
    return w


def the_gate() -> World:
    """7. In front of each change: what is steady stays right, and what changes its mind stops nobody."""
    w = World("gate", 100, 60)
    base = START.then("live", up=0.3)                                          # in six of the hundred messages it changes its mind from turn to turn
    w.check(w.bench.gate(w.system(base), w.system(START), "urgent"), "nobody knows yet which cases are steady, and the gate was open")
    w.measure(base, START.then("older"))
    w.check(w.bench.gate(w.system(base), w.system(base), "urgent"), "each case was asked only once, and the gate was open. One right answer does not tell what is steady")
    w.measure(base, START, times=8)
    live, before = w.system(base), len(w.replies)
    w.check(w.bench.gate(live, live, "urgent") == [] and len(w.replies) == before, "nothing was changed, and the gate has asked or has stopped")
    harmless = [w.bench.gate(w.system(replace(base, name=f"comma {n}")), live, "urgent") for n in range(30)]
    w.check(sum(map(bool, harmless)) <= 6, f"thirty changes did no harm, and the gate has stopped {sum(map(bool, harmless))} of them")
    w.check(len(w.replies) == before + 30 * len(w.tries), f"one turn of the list for each change: {30 * len(w.tries)} questions, and {len(w.replies) - before} were paid for")
    broken = [w.bench.gate(w.system(base.then(f"broken {n}", down=0.1)), live, "urgent") for n in range(20)]
    w.check(sum(map(bool, broken)) >= 19, f"twenty changes have broken one case in ten, and the gate has let {20 - sum(map(bool, broken))} of them through")
    w.check(any("t0" in why for why in broken[0]), f"the gate has to say which case it is: {broken[0][:1]}")
    w.sleeps_after = len(w.replies) + 50
    w.check(w.bench.gate(w.system(replace(base, name="half an answer")), live, "urgent"), "the service fell asleep in the middle, and the gate was open")
    w.seen.append(f"harmless and stopped: {sum(map(bool, harmless))} of 30. Broken and stopped: {sum(map(bool, broken))} of 20, such as: {broken[0]}")
    return w


def customers() -> World:
    """8. A few customers first: a winner only on the day that was written down, and harm at once."""
    w = World("customers", 30, 30)
    people = [f"customer {n}" for n in range(600)]
    old, plan = w.system(START), Plan(days=14)

    def begin(name: str, share: float = 0.5) -> System:
        version = START.then(name, up=0.95)
        w.check(w.bench.start(w.system(version), old, plan, share), f"“{name}” got customers before anybody has measured it")
        w.measure(version, START)
        why = w.bench.start(w.system(version), old, plan, share)
        w.check(not why, f"“{name}” is better, and its trial could not start: {why[:1]}")
        return w.system(version)

    def evening(before: float, after: float, never: int = 0) -> str:
        numbers = [(70, sum(w.rng.random() < share for _ in range(70))) for share in (before, after)]
        w.bench.evening(*numbers, never)                                      # somebody types it in twice
        word = w.bench.evening(*numbers, never)
        w.day += timedelta(days=1)
        return word
    maybe = START.then("perhaps", up=0.1, down=0.1)
    word = w.measure(maybe, START)
    w.check(word in YES or w.bench.start(w.system(maybe), old, plan, 0.5), f"the desk said “{word}” about “perhaps”, and customers got it all the same. This is not a yes")
    new = begin("first", 0.1)
    few = {name for name in people if w.bench.who(name) == new.name}
    w.check(30 <= len(few) <= 95, f"10% of 600 customers should get the new version, and {len(few)} get it")
    w.again()
    w.check(few == {name for name in people if w.bench.who(name) == new.name}, "after a new start other customers had the new version")
    w.bench.widen(0.4)
    w.bench.widen(0.2)
    more = {name for name in people if w.bench.who(name) == new.name}
    w.check(few < more and len(more) > 180, f"the share went from 10% to 40%, and then somebody typed 20%. Whoever has the new version keeps it: {len(few - more)} have lost it, and {len(more)} have it now")
    second = START.then("second", up=0.95)
    w.check(w.measure(second, START) not in YES or w.bench.start(w.system(second), old, plan, 0.5), "a second version got customers while the trial of the first one was under way. Now nobody knows which of them has helped")
    w.check(w.bench.start(w.system(START.then("first", up=0.95)), old, Plan(days=3), 0.5), "in the middle of the trial somebody wrote another plan, and nobody minded")
    w.check(evening(0.7, 0.7, never=1) == "stop" and evening(0.7, 0.95) == "stop", "something happened that must never happen. The trial has to stop, and it stays stopped")
    w.check({w.bench.who(name) for name in people} == {old.name}, "the trial was stopped, and some customers still have the new version")
    w.check(w.bench.start(new, old, plan, 0.5), "a version that was stopped got a second trial, as if nothing had happened")
    begin("typed in twice")
    numbers = (70, 50), (70, 37)
    w.check([w.bench.evening(*numbers), w.bench.evening(*numbers)] == ["go on", "go on"], "the numbers of one evening were typed in twice, and were counted twice")
    w.day += timedelta(days=14)
    w.check(evening(0.7, 0.7) != "go on", "the day of the decision has passed, and the trial still goes on")
    ends: list[str] = []
    for n in range(24):
        begin(f"same {n}")
        words = [evening(0.7, 0.7) for _ in range(16)]
        w.check("better" not in words[:13] and "worse" not in words[:13], "somebody was called the winner before the day that was written down")
        w.check(words[13] != "go on" and words[13] == words[14] == words[15], f"day 14 decides, and after it nobody looks a second time: {words[12:]}")
        ends.append(words[-1])
        w.again()
    w.check(ends.count("better") <= 3, f"24 versions are as good for the customers as the old one, and {ends.count('better')} have “won”")
    w.check(ends.count("stop") <= 5, f"24 versions are as good for the customers as the old one, and {ends.count('stop')} were stopped for harm")
    begin("harmful")
    words = [evening(0.7, 0.5) for _ in range(14)]
    w.check("stop" in words[:7], f"the new version helps 50% of the customers in place of 70%, and after a week it was still there: {words[:7]}")
    begin("a little harm")
    words = []
    for _ in range(10):
        words.append(w.bench.evening((70, 50), (70, 42)))
        w.day += timedelta(days=1)
    w.check(words[0] == "go on" and words[-1] == "stop", f"each evening the new version helps 42 of 70 customers, and the old one 50 of 70. One evening says nothing, ten of them say a lot. Your desk says: {words}")
    for _ in range(3):
        word = w.bench.evening((70, 30), (70, 70))
        w.day += timedelta(days=1)
    w.check(word == "stop" and w.bench.who("customer 1") == old.name, f"the trial was stopped for harm. Then three good evenings were typed in, and now it says: {word}. What is over stays over")
    new = begin("helpful")
    words = [evening(0.6, 0.8) for _ in range(14)]
    w.check(words[-1] == "better" and {w.bench.who(name) for name in people} == {new.name}, f"the new version helps 80% in place of 60%. On the last day all should have it: {words[-1]}")
    w.seen.append(f"24 that are the same: {dict(Counter(ends))}")
    return w


def mondays() -> World:
    """9. Sixty answers a week. A number that does not cry wolf, and that says why it has moved."""
    w = World("mondays", 30, 30)
    usual, good = {"order": 1400, "question": 500, "money": 200}, {"order": 0.95, "question": 0.88, "money": 0.66, "returns": 0.6}
    plan, inside, alarms, pages = {"order": 20, "question": 20, "money": 20}, 0, 0, []

    def week(many: dict[str, int], right: dict[str, float], forget: int = 0) -> tuple[str, float, list[str]]:
        w.day += timedelta(days=7)
        names = {kind: [f"{w.day:%m%d}-{kind}-{n}" for n in range(number)] for kind, number in many.items()}
        marks = {name: dice("mark", name) < right[kind] for kind, part in names.items() for name in part}
        sheet = w.bench.sheet(names, {kind: plan.get(kind, 20) for kind in many})
        w.check({kind: len(part) for kind, part in sheet.items()} == {kind: 20 for kind in many}, f"twenty of each kind were to be read, and the sheet has {({kind: len(part) for kind, part in sheet.items()})}")
        read = [name for part in sheet.values() for name in part]
        page = w.bench.monday({name: marks[name] for name in read if not (forget and "money" in name)})
        pages.append(page)
        return page, fmean(marks.values()), [name for name in read if not marks[name]]
    for _ in range(30):
        page, true, wrong = week(usual, good)
        first = page.splitlines()[0]
        share, half = (int(word.strip("%,")) / 100 for word in first.split() if word.strip("%,").isdigit())
        inside += abs(share - true) <= half + 0.01
        alarms += "OTHER" in page
        w.check("NEW KIND" not in page, "nothing is new this week, and the page says NEW KIND")
        w.check(all(name in page for name in wrong), f"{len(wrong)} wrong answers were found, and the page does not name all of them under FOR THE LIST")
    w.check(inside >= 26, f"in {30 - inside} of 30 weeks the truth was not where the page said that it is. Does each kind count as much as there is of it?")
    w.check(alarms <= 3, f"for 30 weeks nothing has changed, and the page has called OTHER … in {alarms} of them")
    page, _, _ = week(usual | {"money": 900}, good)
    w.check("OTHER MESSAGES" in page and "OTHER ANSWERS" not in page, f"this week there were 900 messages about money in place of 200, and the answers were as good as always. The page says: {page!r}")
    week(usual, good)
    page, _, _ = week(usual, good | {"order": 0.45})
    w.check("OTHER ANSWERS" in page and "OTHER MESSAGES" not in page, f"this week the program got half of the orders wrong, and the same messages arrived. The page says: {page!r}")
    page, _, _ = week(usual | {"returns": 150}, good)
    w.check("NEW KIND returns" in page, "a new kind of message arrived, and the page does not say so: NEW KIND returns")
    page, _, _ = week(usual, good, forget=1)
    w.check(page.startswith("NOT READ") and "money" in page and "RIGHT" not in page, f"nobody has read the twenty about money, and the page begins with: {page.splitlines()[0]!r}")
    try:
        w.day += timedelta(days=7)
        w.bench.sheet({"order": ["a", "b"], "secret": ["c"]}, {"order": 2})
        w.check(False, "the plan had forgotten a kind, and nobody minded")
    except ValueError:
        pass
    w.seen += pages[-6:]
    return w


def half_a_year() -> World:
    """10. Forty changes, as they come in half a year. Nobody in the shop knows which of them are good."""
    w = World("year", 120, 200)
    rng = random.Random(39)
    live, all_of_them, highest, bad = START, START, START, 0
    for n in range(40):
        up, down = rng.choices([(0.05, 0.03), (0.0, 0.06), (0.4, 0.0)], [20, 14, 6])[0]
        new = live.then(f"change {n}", up, down)
        all_of_them = all_of_them.then(f"change {n}", up, down)
        other = highest.then(f"change {n}", up, down)                          # the usual way: thirty messages, and the higher number wins
        scores = [sum(w.rng.random() < version.chance(case) for case in w.tries[:30]) for version in (highest, other)]
        highest = other if scores[1] >= scores[0] else highest
        w.day += timedelta(days=4)
        if w.measure(new, live) == "better":
            bad += truth(new) < truth(live) - 0.01
            live = new
    results = {"nobody changes anything": START, "everything goes live": all_of_them, "thirty messages, the higher number wins": highest, "your desk": live}
    w.seen = [f"{name}: {truth(version):.0%} of all messages are right" for name, version in results.items()]
    w.check(bad == 0, f"{bad} changes went live that made it worse")
    w.check(truth(live) >= 0.84, f"after forty changes {truth(live):.0%} of all messages are right. It began with {truth(START):.0%}, and 84% and more can be reached")
    return w


TRIALS = (plain_days, the_promise, a_bad_line, a_wrong_answer_in_the_list, once_is_too_often, luck, the_gate, customers, mondays, half_a_year)
NAMES = ("better, worse, and a text", "the promise", "a bad line, and no power", "the list was wrong", "once is too often", "sixty times luck", "the gate", "a few customers first", "thirty Mondays", "half a year")


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--until", type=int, default=10)
    parser.add_argument("--show", type=int, default=0)
    options = parser.parse_args()
    shutil.rmtree(PLAY, ignore_errors=True)
    good = 0
    chosen = [options.show] if options.show else range(1, options.until + 1)
    for n in chosen:
        world = TRIALS[n - 1]()
        world.stop()
        good += not world.wrong
        print(f"{n}. {NAMES[n - 1]}".ljust(38) + ("good" if not world.wrong else "WRONG"), flush=True)
        if options.show:
            print("\\n\\n".join(world.seen))
        for message in world.wrong[:3]:
            print(f"   {message}")
        if world.wrong and not options.show:
            break
    print(f"{good} of {len(chosen)} trials")
    return 0 if good == len(chosen) else 1


if __name__ == "__main__":
    sys.exit(main())

# cases.py: copy the one of day 1
# runs.py: copy the one of day 1
# grade.py: copy the one of day 1
# count.py: copy the one of day 2
# chance.py: copy the one of day 4
# decide.py: copy the one of day 4
# ship.py: copy the one of day 5
# sample.py: copy the one of day 5
# drift.py: copy the one of day 5
# commands
python play.py
# expected answers
1. better, worse, and a text          good
2. the promise                        good
3. a bad line, and no power           good
4. the list was wrong                 good
5. once is too often                  good
6. sixty times luck                   good
7. the gate                           good
8. a few customers first              good
9. thirty Mondays                     good
10. half a year                       good
10 of 10 trials`,
  doneIf: [
    B('`play.py` يقول `10 of 10 trials`.', '`play.py` says `10 of 10 trials`.'),
    B('تعمل اختباراتك بلا مفتاح وبلا شبكة في ثوانٍ، وفي واحد منها تنام الخدمة في وسط القائمة الثانية: الكلمة هي `not measured`، وفي اليوم التالي لا يُسأل إلا عما ينقص.', 'Your tests need neither a key nor a network and take seconds, and in one of them the service falls asleep in the middle of the second list: the word is `not measured`, and the next day only what is missing is asked.'),
    B('في اختبار تقيس نسختين مرتين، وبينهما شهر وتشغيل جديد: الصفحة هي نفسها حرفاً بحرف، ولا يُسأل أحد.', 'In a test you measure the same two versions twice, with a month and a new start in between: the page is the same to the letter, and nobody is asked.'),
    B('غيّرت في برنامجك سطراً واحداً عمداً، خمس مرات، كل مرة سطراً آخر. وفي كل مرة صار اختبار أحمر.', 'You have changed one line of your program on purpose, five times, and each time another line. And each time a test went red.'),
    B('تستطيع أن تقول من مخرجات `--show 10` لماذا وصل متجر يقبل كل شيء إلى رقم أقل من متجرك، مع أن عنده الأفكار نفسها.', 'From what `--show 10` prints you can say why a shop that takes everything got to a lower number than yours, with the same ideas.'),
    B('قرأ شخص لا يبرمج صفحة يوم الاثنين، وقال لك ماذا سيفعل اليوم.', 'Somebody who does not write programs has read the page of Monday, and told you what there is to do today.')
  ],
  solution: B(`جُرّب الحل الذي تحت هذا النص كما هو: 30 اختباراً في سبع ثوانٍ، ثم \`play.py\` كاملاً في نحو دقيقة: 10 تجارب من 10. ثم كتبنا 52 برنامجاً خاطئاً عن قصد، في كل واحد منها تغيير واحد. يكشفها \`play.py\` كلها، وتكشفها الاختبارات كلها أيضاً.

**كم يساوي المكتب؟** قاسه من يعرف الحقيقة:

| التجربة | ما حدث |
|---|---|
| 60 صياغة جودتها مثل القديمة تماماً | 58 مرة «open»، و«worse» 2 مرة، ولا فائز واحد. وفُتحت القائمة الأخيرة لعدد 3 منها |
| 15 فكرة تصلح أربعة من كل عشرة أخطاء | وُجدت كلها |
| البوابة: 30 تغييراً لا يضر، و20 تكسر حالة من كل عشر | لم يُوقف واحد من الثلاثين، وأُوقفت العشرون كلها |
| 24 نسخة تنفع العملاء مثل القديمة تماماً | 23 مرة «open»، و1 «فائز» لا وجود له |
| نصف سنة و40 تغييراً. يبدأ المتجر ونسبة الصحيح عنده 56% | كل شيء يعمل عند العملاء: 75%. ثلاثون رسالة والرقم الأعلى يفوز: 81%. المكتب: 95% |

انظر إلى السطر الأخير مرة أخرى. كانت عند هذه المتاجر الأفكار الأربعون نفسها. لم يأتِ الفرق من أفكار أفضل، ولا من نموذج أفضل، بل من قول «لا» في الوقت الصحيح. وانظر إلى النسخ الأربع والعشرين: فائز واحد منها لا وجود له. القاعدة التي تصيب في 95 من 100 تخطئ في بعض الباقي، فلن يصير هذا الرقم صفراً أبداً. كل ما تستطيعه أن تعرف كم هو.

**اقرأه بهذا الترتيب:** أولاً الجداول الخمسة في أعلى الملف ومفاتيحها. ثم \`promise\` و\`measure\`: عمّ يُسأل أولاً، وما الذي يُكتب آخر شيء؟ ثم \`gate\` و\`start\`: كلتاهما تقرأ فقط ما كتبه غيرها. ثم \`evening\` و\`who\`، وهما تنظران إلى السطر نفسه. وفي النهاية \`sheet\` و\`monday\`.

لاحظ:

- **مفتاح الكلمة هو (الجديدة، القديمة، القائمة).** واسم القائمة يأتي مما فيها. فجواب واحد مُصلَح يصنع قائمة أخرى، ولا يحتاج أحد إلى أن يتذكر ذلك. ولأجوبة النماذج مفتاح آخر (النسخة، النص، الدورة)، ولهذا تبقى.
- **تبحث \`measure\` عن الكلمة أولاً، وعن الوعد بعدها.** من يسأل مرة ثانية يأخذ الصفحة نفسها، ولا يُرمى نرد. القياس الثاني فرصة ثانية، ومن عنده فرص كافية يفوز يوماً ما.
- **تُكتب الكلمة آخر شيء، وفي خطوة واحدة.** إذا انقطع التيار قبلها، فلم يتقرر شيء، والأجوبة كلها موجودة. فتبدأ \`measure\` من أولها ببساطة.
- **يقف \`missing\` أمام \`decide\`.** لا يعرف أي سطر في القرار أن أجوبة قد تنقص، ولا يحتاج إلى أن يعرف.
- **القائمة الأخيرة في الحلقة نفسها مع الأولى**، و\`break\` يُبعد الباقين عنها. لا طريق ثانياً إليها.
- **لا تشغّل البوابة النسخة القديمة.** يُعرف الثابت من الدورات الموجودة. فيكلف التغيير دورة واحدة من القائمة، لا عشراً.
- **ليس عند \`who\` قائمة عملاء.** تحسب المجموعة من الاسم والنسبة. فلا يُحفظ شيء، ولا يغيّر التشغيل الجديد شيئاً.
- **تأخذ \`widen\` القيمة \`max(share, ?)\`.** كلمة واحدة في SQL مكان قاعدة على أحد أن يتذكرها.
- **تجمع \`evening\` كل الأمسيات من جديد في كل مرة**، من السطور الموجودة. والمجموع الذي نحمله معنا يعدّ الأمسية مرتين متى صحح أحد رقماً.
- **تقارن \`monday\` بآخر أسبوع له رقم.** فالأسبوع الذي لم يقرأ منه أحد شيئاً لا يُحسب أسبوعاً سيئاً.

**ما لم نره حتى جرّبناه:**

1. كانت تجاربنا لطيفة أكثر مما يجب. نجح أمامها أولاً تسعة من البرامج الخاطئة، ونجح أمام الاختبارات خمسة. واحد كان يترك الرسائل التي لا جواب لها، ولم ينتبه أحد، لأن القائمة الثانية كانت فارغة في تلك اللحظة. وواحد كان يعدّ «open» موافقة عندما يصل الأمر إلى العملاء. وواحد كان ينظر إلى أرقام آخر أمسية فقط: كانت نسختنا الضارة سيئة إلى حد أن أمسية واحدة تكفي لرؤيتها. والآن هناك نسخة تضر قليلاً كل يوم، وتقول عشر أمسيات معاً ما لا تقوله واحدة. وكانت تجربة البوابة خضراء لأن أي رسالة من رسائلنا لم تغيّر جوابها قط، وهذا بالذات ما وُجدت البوابة من أجله.
2. أردنا أن نُري نسخة «أفضل في المجموع، وأسوأ في جزء منه». ولم تكن نسختنا أفضل في المجموع، فقال المكتب «open»، وكانت التجربة خضراء لسبب خاطئ. **التجربة الخضراء لا تقول شيئاً ما دمت لم ترها حمراء.**
3. في صفحة الاثنين سطر للأجوبة التي تحسنت أيضاً. ففي الأسبوع الذي يلي الأسبوع السيئ تقول \`OTHER ANSWERS\` ومعها علامة زائد. تركناه: من يصلح شيئاً يريد أن يرى أن إصلاحه نفع.

**بعض البرامج الخاطئة، وما قاله \`play.py\` عنها:**

- **كل قياس رمية جديدة.** «النسختان نفسهما والقائمة نفسها بعد شهر: يجب أن تبقى الكلمة كما هي، ولا يُسأل أحد. دُفع ثمن 210 أسئلة.» وأسوأ من المال: من لا تعجبه الكلمة يسأل ببساطة مرة أخرى.
- **الكلمة للنسختين، لا للقائمة.** «أُصلحت القائمة، فهي قائمة أخرى. لم يُوعد لها بشيء، وأعطى المكتب كلمة.» كانت الكلمة التي جاءت من أجوبة خاطئة في القائمة.
- **أخطأت القديمة، ودفعت الجديدة الثمن.** «النسخة القديمة هي التي اختلقت رقماً، وعوقبت الجديدة عليه.» والإصلاح الذي يحتاج إليه المتجر أكثر من غيره ما كان ليصل إلى أحد.
- **جواب صحيح واحد يكفي ليكون ثابتاً.** «سُئلت كل حالة مرة واحدة فقط، وكانت البوابة مفتوحة. جواب صحيح واحد لا يقول ما الثابت.»
- **«open» تكفي للعملاء.** «قال المكتب «open» عن «perhaps»، ومع ذلك وصلت إلى العملاء. هذه ليست نعم.»
- **تجربتان في وقت واحد.** «الآن لا يعرف أحد أيهما نفعت.»
- **اليوم هو عدد الأمسيات.** «مضى يوم القرار، وما زالت التجربة مستمرة.» في أمسيات لم يُدخل أحد أرقامها.
- **النسبة البسيطة للستين.** «في 10 من 30 أسبوعاً لم تكن الحقيقة حيث قالت الصفحة. هل يُحسب كل نوع بقدر ما يوجد منه؟»
- **لا أحد ينظر إلى العرض.** «لم يتغير شيء طوال 30 أسبوعاً، ونادت الصفحة OTHER … في 26 منها.» في الأسبوع الخامس لا يقرأ أحد صفحة كهذه.

**ما ليس فيه:** النماذج والعملاء والناس هنا أدوار تُلعب. أما ما يفعله نموذج صغير حقيقي برسائلنا، فقد رأيته في الأيام 1 إلى 5، وهناك قسناه. والقائمة الأخيرة تبلى: يفتحها المكتب في نصف سنة مرة بعد مرة، وفي كل مرة يدخل قليل منها في اختيارنا. فخذ لها رسائل جديدة كل بضعة أشهر (ورسائل \`FOR THE LIST\` تدخل القائمة الأولى، لا هذه أبداً). ولا يفحص أحد من الذي يستدعي \`start\` (الأسبوع 35). ولا يرى المكتب كم تكلف النسخة وكم تستغرق: ومكان الرقمين في الصفحة إذا كان الهدف «not worse». ولا يعرف هل تسأل القائمة السؤال الصحيح. لا يستطيع أي برنامج أن يعرف ذلك. هذا سؤال اليوم 1، ويبقى لك.`,
`The solution below was tried as it is: 30 tests in seven seconds, and then the whole of \`play.py\`, which takes about a minute: 10 trials of 10. Then we wrote 52 programs that are wrong on purpose, with one change in each. \`play.py\` finds every one of them, and so do the tests.

**What the desk is worth**, measured by somebody who knows the truth:

| Trial | What happened |
|---|---|
| 60 wordings that are exactly as good as the old one | 58 times “open”, 2 times “worse”, and not one winner. The final list was opened for 3 of them |
| 15 ideas that repair four of ten mistakes | all 15 were found |
| The gate: 30 changes that do no harm, 20 that break one case in ten | none of the 30 was stopped, and all of the 20 were |
| 24 versions that help the customers exactly as often as the old one | 23 times “open”, and 1 “winner” that is none |
| Half a year, 40 changes. The shop begins with 56% of its messages right | everything goes live: 75%. Thirty messages, and the higher number wins: 81%. The desk: 95% |

Look at the last line once more. Each of these shops had the same forty ideas. The difference does not come from better ideas, and not from a better model. It only comes from saying no at the right moment. And look at the 24: one winner does not exist. A rule that is right in 95 of 100 cases is wrong in some of the others, so this number will never be zero. You can only know how large it is.

**Read it in this order:** first the five tables at the top, with their keys. Then \`promise\` and \`measure\`: what is asked first, and what is written down last? Then \`gate\` and \`start\`: both of them only read what others have written. Then \`evening\` and \`who\`, which look at the same line. And at last \`sheet\` and \`monday\`.

Notice:

- **The key of a word is (new, old, list).** And the name of the list comes from what is in it. So one repaired answer makes another list, without anybody having to think of it. The answers of the models have another key, (version, text, turn), and this is why they stay.
- **\`measure\` looks for the word first, and for the promise after it.** Who asks a second time gets the same page, and no dice are thrown. A second measurement would be a second chance, and whoever has enough chances wins at some time.
- **The word is written down as the last thing, and in one step.** If the power fails before it, nothing was decided, and all the answers are there. So \`measure\` can simply begin again from the top.
- **\`missing\` stands in front of \`decide\`.** Not one line of the decision knows that answers can be missing, and it does not have to.
- **The final list stands in the same loop as the first one**, and a \`break\` keeps the others away from it. There is no second way to get there.
- **The gate does not run the old version.** What is steady can be seen from the turns that are there. So a change costs one turn of the list, and not ten.
- **\`who\` has no list of customers.** It works out the group from the name and the share. Therefore nothing has to be kept, and a new start changes nothing.
- **\`widen\` takes \`max(share, ?)\`.** One word in SQL in place of a rule that somebody has to remember.
- **\`evening\` adds up all evenings anew each time**, from the lines that are there. A sum that is carried along would count an evening twice as soon as somebody corrects a number.
- **\`monday\` compares with the last week that has a number.** A week that nobody has read is not taken for a bad one.

**What we did not see until we tried it:**

1. Our trials were too kind. Nine of the wrong programs got through them at first, and five got through the tests. One left out the messages without an answer, and nobody noticed, as the other list was still empty at that moment. One took “open” for a yes when it came to customers. One looked only at the numbers of the last evening: our harmful version was so bad that a single evening was enough to see it. Now there is one that does a little harm each day, and ten evenings together say what one cannot. And the gate was green because not one of our messages ever changed its mind. This was the very thing it has to cope with.
2. In the second turn of writing we wanted to show “better in total, and worse for a part”. Our version was not better in total, so the desk said “open”, and the trial was green for the wrong reason. **A trial that is green says nothing as long as you have not seen it red.**
3. The page of Monday has a line for answers that got better, too. In the week after the bad one it says \`OTHER ANSWERS\`, with a plus. We left it in: whoever repairs something wants to see that it has helped.

**Some of the wrong programs, and what \`play.py\` said about them:**

- **Each measurement is a new throw.** “The same two versions and the same list a month later: the word has to be the same, and nobody is asked. 210 questions were paid for.” Worse than the money: whoever does not like the word simply asks again.
- **The word belongs to the two versions, and not to the list.** “The list was repaired, so it is another list. Nothing was promised for it, and the desk gave a word.” It was the word of the list with the wrong answers.
- **The old version is to blame, and the new one pays for it.** “It was the old version that made up a number, and the new one was punished for it.” The repair that the shop needed most would never have gone live.
- **One right answer is enough to be steady.** “Each case was asked only once, and the gate was open. One right answer does not tell what is steady.”
- **“Open” is good enough for customers.** “The desk said “open” about “perhaps”, and customers got it all the same. This is not a yes.”
- **Two trials at the same time.** “Now nobody knows which of them has helped.”
- **The day is the number of evenings.** “The day of the decision has passed, and the trial still goes on.” There were evenings on which nobody had typed in the numbers.
- **The simple share of the sixty.** “In 10 of 30 weeks the truth was not where the page said that it is. Does each kind count as much as there is of it?”
- **No look at the width.** “For 30 weeks nothing has changed, and the page has called OTHER … in 26 of them.” In the fifth week nobody reads such a page any more.

**What is not in it:** the models, the customers and the people are played here. What a real small model does with our messages you have seen on days 1 to 5, and there we measured it. The final list wears out: in half a year the desk opens it again and again, and each time a little of it gets into our choice. So take new messages for it every few months (those of \`FOR THE LIST\` go into the first list, and never into this one). Nobody checks who calls \`start\` (week 35). The desk does not see what a version costs, and how long it takes: both belong on the page if “not worse” was the aim. And it does not know whether the list asks the right question. No program can know this. It is the question of day 1, and it stays with you.`),
  solutionCode: `# ----- bench.py -----
"""The measuring desk. It promises first, asks each question once, decides by the rule, and remembers what it has said.
Nothing here says how good a version “is”. It says what was measured, with which list, and how much of it may be chance."""
import json
import math
import random
import sqlite3
import time
from collections.abc import Callable, Mapping, Sequence
from contextlib import contextmanager
from dataclasses import asdict, dataclass
from datetime import date

from cases import Case, edition, trouble
from chance import Turns
from count import verdict
from decide import Decision, Rule, decide
from drift import apart
from grade import grade, order, prove, read
from runs import Runs, System
from sample import draw, whole
from ship import Plan, gate, group, look

YES = ("better", "not worse")
TABLES = """
CREATE TABLE IF NOT EXISTS promises (new TEXT, old TEXT, list TEXT, day TEXT, terms TEXT, PRIMARY KEY (new, old, list)) STRICT;
CREATE TABLE IF NOT EXISTS words (new TEXT, old TEXT, list TEXT, day TEXT, word TEXT, page TEXT, PRIMARY KEY (new, old, list)) STRICT;
CREATE TABLE IF NOT EXISTS trials (n INTEGER PRIMARY KEY, new TEXT UNIQUE, old TEXT, began TEXT, plan TEXT, share REAL, word TEXT DEFAULT 'go on') STRICT;
CREATE TABLE IF NOT EXISTS evenings (trial INTEGER, day TEXT, numbers TEXT, PRIMARY KEY (trial, day)) STRICT;
CREATE TABLE IF NOT EXISTS weeks (day TEXT PRIMARY KEY, week TEXT, sheet TEXT, result TEXT) STRICT;
"""


@dataclass(frozen=True)
class Result:
    word: str                                                                 # better, not worse, worse, open, no, not measured
    page: str


class Bench:
    def __init__(self, db: sqlite3.Connection, tries: list[Case], final: list[Case], today: Callable[[], date], rng: random.Random,
                 wait: Callable[[float], None] = time.sleep) -> None:
        self.db, self.tries, self.final, self.today, self.rng = db, tries, final, today, rng
        self.runs, self.list = Runs(db, wait=wait), f"{edition(tries)}+{edition(final)}"
        db.executescript(TABLES)

    @contextmanager
    def at_once(self):
        """All of it is written down, or nothing."""
        self.db.execute("BEGIN IMMEDIATE")
        try:
            yield
        except BaseException:
            if self.db.in_transaction:
                self.db.execute("ROLLBACK")
            raise
        self.db.execute("COMMIT")

    def one(self, sql: str, *values) -> tuple | None:
        return self.db.execute(sql, values).fetchone()

    # ----- before the first answer -----
    def promise(self, new: System, old: System, field: str, rule: Rule = Rule(), times: int = 1) -> list[str]:
        """Writes down what is measured, and what will count. Gives back why not. Nobody is asked anything here."""
        terms = json.dumps([field, asdict(rule), times])
        before = self.one("SELECT terms, day FROM promises WHERE (new, old, list) = (?, ?, ?)", new.name, old.name, self.list)
        if before:
            return [] if before[0] == terms else [f"this was promised on {before[1]}, with other terms: {before[0]}"]
        why = ["the two versions are the same"] if new.name == old.name else []
        for name, cases in (("tries", self.tries), ("final", self.final)):
            why += [f"{name}: {found}" for found in trouble(cases, new.instructions, field)]
        known = {case.text for case in self.tries}
        why += [f"final: {case.id} stands in the other list, too" for case in self.final if case.text in known]
        why += prove(grade, [case.want for case in self.tries + self.final])
        if not why:
            self.db.execute("INSERT INTO promises VALUES (?, ?, ?, ?, ?)", (new.name, old.name, self.list, str(self.today()), terms))
        return why

    # ----- the measurement -----
    def measure(self, new: System, old: System) -> Result:
        """First the list for trying out. Only who passes there gets to see the other one, and only once."""
        key = new.name, old.name, self.list
        said = self.one("SELECT word, page FROM words WHERE (new, old, list) = (?, ?, ?)", *key)
        if said:
            return Result(*said)                                              # a second measurement would be a second throw
        promised = self.one("SELECT terms, day FROM promises WHERE (new, old, list) = (?, ?, ?)", *key)
        if not promised:
            return Result("not measured", "NOT MEASURED: nothing was promised for these two versions and this list")
        field, rule, times = json.loads(promised[0])
        lines = [f"{new.name} in place of {old.name}, {field}, list {self.list}, promised on {promised[1]}"]
        for name, cases in (("tries", self.tries), ("final", self.final)):
            missing = self.runs.run([old, new], cases, times)
            if missing:
                return Result("not measured", "\\n".join([*lines, f"NOT MEASURED: {len(missing)} answers are missing ({name}). The first one: {next(iter(missing.values()))}"]))
            found = self.decide(new, old, cases, field, Rule(**rule), times)
            lines.append(f"{name}: {found}")
            if found.word not in YES:
                break
        with self.at_once():
            self.db.execute("INSERT INTO words VALUES (?, ?, ?, ?, ?, ?)", (*key, str(self.today()), found.word, "\\n".join(lines)))
        return Result(found.word, "\\n".join(lines))

    def decide(self, new: System, old: System, cases: list[Case], field: str, rule: Rule, times: int) -> Decision:
        never = [case.id for case in cases if any(self.made_up(case, *answer) for answer in self.runs.of(new, case)[:times])]
        return decide(self.turns(old, cases, field, times), self.turns(new, cases, field, times), self.rng, rule, never, {case.id: case.tags for case in cases})

    def turns(self, system: System, cases: list[Case], field: str, times: int | None = None) -> Turns:
        """The marks are given anew each time, with the list of today. Only the answers are kept."""
        return {case.id: [grade(case.want, *answer)[field] for answer in self.runs.of(system, case)[:times]] for case in cases}

    @staticmethod
    def made_up(case: Case, answer: str, stop: str) -> bool:
        return verdict(order(case.want["order"]), order(read(answer, stop).get("order", ""))) == "made up"

    # ----- in front of each change -----
    def gate(self, new: System, old: System, field: str, least: int = 5) -> list[str]:
        """One turn of the list for trying out. Steady: right in each turn that we have, and there are at least five of them."""
        before = self.turns(old, self.tries, field)
        sure = {case for case, turns in before.items() if len(turns) >= least and all(turns)}
        if not sure:
            return [f"no case of {old.name} is known to be steady: measure it with {least} turns first"]
        self.runs.run([new], self.tries)
        after = {case: turns[0] for case, turns in self.turns(new, self.tries, field).items() if turns}
        return gate({case: turns[0] for case, turns in before.items()}, after, sure)

    # ----- a few customers first -----
    def start(self, new: System, old: System, plan: Plan, share: float) -> list[str]:
        """Writes down when we stop and when we decide. Gives back why not."""
        said = self.one("SELECT word FROM words WHERE (new, old, list) = (?, ?, ?)", new.name, old.name, self.list)
        if not said or said[0] not in YES:
            return [f"there is no yes for {new.name} with this list"]
        if self.one("SELECT 1 FROM trials WHERE new = ?", new.name):
            return [f"{new.name} had its trial already"]
        if self.one("SELECT 1 FROM trials WHERE word = 'go on'"):
            return ["another trial is running"]
        self.db.execute("INSERT INTO trials (new, old, began, plan, share) VALUES (?, ?, ?, ?, ?)", (new.name, old.name, str(self.today()), json.dumps(asdict(plan)), share))
        return []

    def widen(self, share: float) -> None:
        """More customers get it. Never fewer: whoever has the new version keeps it, or the trial stops for all."""
        self.db.execute("UPDATE trials SET share = max(share, ?) WHERE word = 'go on'", (share,))

    def who(self, customer: str) -> str:
        """Which version does this customer get, by name?"""
        trial = self.one("SELECT new, old, share, word FROM trials ORDER BY n DESC LIMIT 1")
        if not trial:
            raise LookupError("there was no trial yet")
        new, old, share, word = trial
        if word == "go on":
            return new if group(customer, share, new) == "new" else old
        return new if word == "better" else old

    def evening(self, old: tuple[int, int], new: tuple[int, int], never: int = 0) -> str:
        """The numbers of today: (customers, how many of them it helped). One word, and what is over stays over."""
        n, began, plan, word = self.one("SELECT n, began, plan, word FROM trials ORDER BY n DESC LIMIT 1") or (0, "", "", "no trial")
        if word != "go on":
            return word
        with self.at_once():
            self.db.execute("INSERT OR REPLACE INTO evenings VALUES (?, ?, ?)", (n, str(self.today()), json.dumps([*old, *new, never])))
            days = [json.loads(numbers) for numbers, in self.db.execute("SELECT numbers FROM evenings WHERE trial = ?", (n,))]
            a, b, c, d, bad = (sum(column) for column in zip(*days))
            word = look(Plan(**json.loads(plan)), (self.today() - date.fromisoformat(began)).days + 1, (a, b), (c, d), bad)
            self.db.execute("UPDATE trials SET word = ? WHERE n = ?", (word, n))
        return word

    # ----- each week -----
    def sheet(self, week: Mapping[str, Sequence[str]], plan: Mapping[str, int]) -> dict[str, list[str]]:
        """What people read this week. Whoever asks twice gets the same sheet, and not a nicer one."""
        day = str(self.today())
        before = self.one("SELECT sheet FROM weeks WHERE day = ?", day)
        if before:
            return json.loads(before[0])
        sheet = draw(week, plan, self.rng)
        self.db.execute("INSERT INTO weeks (day, week, sheet) VALUES (?, ?, ?)", (day, json.dumps({kind: list(names) for kind, names in week.items()}), json.dumps(sheet)))
        return sheet

    def monday(self, marks: Mapping[str, bool]) -> str:
        """marks: name -> was it right? The page for Huda."""
        day = str(self.today())
        row = self.one("SELECT week, sheet FROM weeks WHERE day = ?", day)
        if not row:
            return "NOT READ: there is no sheet for today"
        week, sheet = map(json.loads, row)
        done = {kind: {name: marks[name] for name in names if name in marks} for kind, names in sheet.items()}
        nobody = [kind for kind, rights in done.items() if not rights]
        if nobody:
            return f"NOT READ: {', '.join(nobody)}. So there is no number for this week"
        share, half = whole(week, done)
        now = {kind: (len(week[kind]), len(week[kind]) * sum(rights.values()) / len(rights)) for kind, rights in done.items()}
        lines = [f"RIGHT {share:.0%}, give or take {half:.0%}"]
        before = self.one("SELECT result FROM weeks WHERE day < ? AND result IS NOT NULL ORDER BY day DESC LIMIT 1", day)
        if before:
            then, wide = json.loads(before[0])
            mix, answers = apart({kind: tuple(numbers) for kind, numbers in then.items()}, now)
            if abs(mix) >= 0.02:
                lines.append(f"OTHER MESSAGES {mix:+.0%}: nobody has to repair the program for this")
            if abs(answers) > max(0.02, math.hypot(half, wide)):              # sixty answers jump by themselves. Only what is more than that is news
                lines.append(f"OTHER ANSWERS {answers:+.0%}: what was changed, the model, the request, a tool, the facts?")
            lines += [f"NEW KIND {kind}: {now[kind][0]} messages. Are they in our list?" for kind in now if kind not in then]
        wrong = [name for rights in done.values() for name, right in rights.items() if not right]
        if wrong:
            lines.append(f"FOR THE LIST {' '.join(wrong)}")
        self.db.execute("UPDATE weeks SET result = ? WHERE day = ?", (json.dumps([now, half]), day))
        return "\\n".join(lines)

# ----- tests/conftest.py -----
"""A small shop for the tests: thirty messages in each list, and models that do what a test tells them. No key, and no network."""
import json
import random
import sqlite3
import sys
from datetime import date, timedelta
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from bench import Bench
from cases import Case
from runs import Reply, System


class PowerCut(BaseException):
    """No \`except Exception\` catches it."""


class Disk(sqlite3.Connection):
    """It counts what is written, and has no power from one of these places on."""
    writes = cut = 0

    def execute(self, sql, *values):
        what = sql.split()[0]
        if what == "COMMIT" or (what in ("INSERT", "UPDATE", "DELETE") and not self.in_transaction):
            self.writes += 1
        if self.cut and self.writes >= self.cut:
            raise PowerCut
        return super().execute(sql, *values)


def messages(name, many=30, tag=""):
    """Every second message is urgent, and every third one has no order number."""
    return [Case(f"{name}{n}", f"Message {name}{n}", {"kind": "order", "urgent": n % 2 == 0, "order": f"A-{1000 + n}" if n % 3 else "", "amount": ""}, (tag,) if tag else ()) for n in range(many)]


class Shop:
    def __init__(self, file):
        self.file, self.day, self.db = file, date(2027, 1, 4), None
        self.tries, self.final = messages("t"), messages("f")
        self.asked, self.asleep, self.most, self.model = [], False, 10**9, "small"
        self.start()

    def start(self):
        if self.db:
            self.db.close()                                                     # what was not committed is gone
        self.db = sqlite3.connect(self.file, autocommit=True, factory=Disk)
        self.db.executescript("PRAGMA synchronous = OFF; PRAGMA journal_mode = MEMORY")
        self.bench = Bench(self.db, self.tries, self.final, lambda: self.day, random.Random(1), lambda seconds: None)

    def system(self, name, wrong=0, made_up="", instructions=""):
        """\`wrong\`: so many messages at the beginning of each list are answered wrongly, and the others rightly. It can also be a function of the text and the turn."""
        def ask(text):
            if self.asleep or len(self.asked) >= self.most:
                raise ConnectionError("overloaded")
            self.asked.append((name, text))
            turn, n = self.asked.count((name, text)), int(text.split()[1][1:])
            bad = wrong(text, turn) if callable(wrong) else n < wrong
            order = "A-7777" if text == made_up and turn == 2 else f"A-{1000 + n}" if n % 3 else ""
            return Reply(json.dumps({"kind": "order", "urgent": (n % 2 == 0) is not bad, "order": order, "amount": ""}), self.model)
        return System("small", instructions or f"Sort the messages. {name}", ask)

    def measure(self, new, old, times=1, **rule):
        from decide import Rule
        assert self.bench.promise(new, old, "urgent", Rule(**rule), times) == []
        return self.bench.measure(new, old).word

    def later(self, days=1):
        self.day += timedelta(days=days)


@pytest.fixture
def shop(tmp_path):
    return Shop(tmp_path / "bench.db")

# ----- tests/test_bench.py -----
import json
from dataclasses import replace

import pytest
from conftest import PowerCut, Shop, messages

from decide import Rule
from ship import Plan

WEEK = {"order": [f"o{n}" for n in range(700)], "money": [f"m{n}" for n in range(100)]}
READ = {"order": 20, "money": 20}


# ----- the promise -----
def test_nothing_is_measured_without_a_promise(shop):
    assert shop.bench.measure(shop.system("new"), shop.system("old", 15)).word == "not measured" and not shop.asked


def test_a_promise_cannot_be_changed_afterwards(shop):
    new, old = shop.system("new"), shop.system("old", 15)
    assert shop.measure(new, old) == "better"
    assert shop.bench.promise(new, old, "urgent") == []                         # the same once more is no change
    assert "2027-01-04" in shop.bench.promise(new, old, "urgent", Rule(loss=0.2))[0]
    assert shop.bench.promise(new, old, "kind")


@pytest.mark.parametrize("what", ["twin", "example", "both lists", "few urgent", "same version"])
def test_what_is_wrong_with_the_list_is_said_before_anybody_pays(shop, what):
    new, old, first = shop.system("new"), shop.system("old", 15), shop.tries[0]
    if what == "twin":
        shop.tries = [*shop.tries, replace(first, id="twin", want=first.want | {"urgent": False})]
    if what == "example":
        new = shop.system("new", instructions=f"Sort the messages. Such as: {first.text}")
    if what == "both lists":
        shop.final = [*shop.final, first]
    if what == "few urgent":
        shop.final = [case for case in shop.final if not case.want["urgent"]] + shop.final[:3]
    if what == "same version":
        new = old
    shop.start()
    assert shop.bench.promise(new, old, "urgent")
    assert shop.bench.measure(new, old).word == "not measured" and not shop.asked


# ----- the measurement -----
def test_the_word_of_the_rule(shop):
    old = shop.system("old", 15)
    assert shop.measure(shop.system("good"), old) == "better"
    assert shop.measure(shop.system("bad", 29), old) == "worse"
    assert shop.measure(shop.system("the same", 15), old) == "open"             # thirty cases in which nothing has changed are few
    assert shop.measure(shop.system("the same, cheaper", 15), old, loss=0.15) == "not worse"


def test_the_final_list_is_for_winners(shop):
    shop.measure(shop.system("bad", 20), shop.system("old", 15))
    assert not [text for _, text in shop.asked if text.startswith("Message f")]
    shop.measure(shop.system("good"), shop.system("old", 15))
    assert len([text for _, text in shop.asked if text.startswith("Message f")]) == 60


def test_who_wins_only_in_the_list_for_trying_out_has_not_won(shop):
    lucky = shop.system("lucky", lambda text, turn: text.startswith("Message f") and int(text[9:]) < 15)
    assert shop.measure(lucky, shop.system("old", 15)) == "open"


def test_a_word_stays_and_no_question_is_asked_twice(shop):
    new, old = shop.system("new", 8), shop.system("old", 15)
    word, page = shop.measure(new, old), shop.bench.measure(new, old).page
    before = len(shop.asked)
    shop.later(30)
    shop.start()
    assert shop.bench.measure(new, old).page == page and shop.measure(new, old) == word and len(shop.asked) == before
    shop.measure(shop.system("another", 3), old)
    assert shop.asked.count(("old", "Message t1")) == 1


def test_nothing_is_decided_from_a_part_of_the_answers(shop):
    new, old = shop.system("new"), shop.system("old", 15)
    shop.most = 101
    assert shop.measure(new, old) == "not measured"                             # the first list is complete, and the 41 answers of the other one look very good
    shop.most, shop.model = 10**9, "another"
    assert shop.bench.measure(new, old).word == "not measured"
    shop.model = "small"
    shop.asked.clear()
    assert shop.bench.measure(new, old).word == "better" and len(shop.asked) == 120 - 101


def test_a_repaired_list_is_another_list_and_the_answers_stay(shop):
    new, old, right = shop.system("new"), shop.system("old", 15), shop.tries
    shop.tries = [replace(case, want=case.want | {"urgent": not case.want["urgent"]}) for case in right]
    shop.start()
    assert shop.measure(new, old) == "worse"
    shop.tries = right
    shop.start()
    before = len(shop.asked)
    assert shop.bench.measure(new, old).word == "not measured"                  # nothing was promised for this list
    assert shop.measure(new, old) == "better" and len(shop.asked) == before + 60      # only the final list is new


def test_made_up_once_is_a_no(shop):
    bold, old = shop.system("bold", made_up="Message f3"), shop.system("old", 15)
    assert shop.measure(bold, old, times=3) == "no" and "f3" in shop.bench.measure(bold, old).page
    assert shop.measure(shop.system("calm"), shop.system("bold old", 15, made_up="Message f3"), times=3) == "better"      # the old one did it, and not the new one


def test_better_in_total_and_worse_for_a_part_is_not_better(shop):
    shop.tries = messages("t", 90) + [replace(case, id=f"a{case.id}", text=f"Message a{n}", tags=("arabic",)) for n, case in enumerate(messages("t", 40))]
    shop.start()
    old = shop.system("old", lambda text, turn: text[8] != "a" and int(text[9:]) < 60)
    new = shop.system("new", lambda text, turn: text[8] == "a" and int(text[9:]) < 20)
    assert shop.measure(new, old) == "open" and "arabic" in shop.bench.measure(new, old).page


# ----- the gate -----
def moody(text, turn):
    """The first five messages are wrong each time, the next five only in the first turn, and three more only in the third one."""
    n = int(text[9:])
    return n < 5 or (n < 10 and turn == 1) or (n < 13 and turn == 3)


def test_the_gate_looks_at_what_is_steady(shop):
    live, change = shop.system("live", moody), shop.system("a comma")
    shop.measure(live, shop.system("older", 28))
    assert shop.bench.gate(change, live, "urgent"), "one turn does not tell what is steady"
    shop.measure(live, shop.system("old", 28), times=5)
    before = len(shop.asked)
    assert shop.bench.gate(live, live, "urgent") == [] and len(shop.asked) == before
    assert shop.bench.gate(shop.system("other mood", lambda text, turn: int(text[9:]) < 13), live, "urgent") == []
    assert len(shop.asked) == before + 30
    assert shop.bench.gate(shop.system("broken", lambda text, turn: text == "Message t20"), live, "urgent") == ["t20 was always right, and now it is wrong"]
    shop.asleep = True
    assert shop.bench.gate(shop.system("no answer"), live, "urgent")


# ----- a few customers -----
@pytest.fixture
def trial(shop):
    shop.new, shop.old = shop.system("new"), shop.system("old", 15)
    shop.measure(shop.new, shop.old)
    assert shop.bench.start(shop.new, shop.old, Plan(days=7), 0.1) == []
    return shop


def have_it(shop):
    return {n for n in range(500) if shop.bench.who(f"customer {n}") == shop.new.name}


def test_only_who_has_a_yes_gets_customers(shop):
    new, old = shop.system("new", 15), shop.system("old", 15)
    assert shop.bench.start(new, old, Plan(), 0.1)
    shop.measure(new, old)
    assert shop.bench.start(new, old, Plan(), 0.1)


def test_who_has_it_keeps_it(trial):
    few = have_it(trial)
    trial.start()
    assert 25 < len(few) < 80 and have_it(trial) == few
    trial.bench.widen(0.5)
    more = have_it(trial)
    trial.bench.widen(0.2)
    assert few < more == have_it(trial) and len(more) > 200


def test_one_trial_at_a_time_and_one_for_each_version(trial):
    other = trial.system("other")
    trial.measure(other, trial.old)
    assert trial.bench.start(other, trial.old, Plan(), 0.1) and trial.bench.start(trial.new, trial.old, Plan(days=1), 0.1)
    trial.bench.evening((70, 50), (70, 50), never=1)
    assert trial.bench.start(trial.new, trial.old, Plan(), 0.1) and trial.bench.start(other, trial.old, Plan(), 0.1) == []


def test_harm_stops_at_once_and_for_good(trial):
    assert trial.bench.evening((70, 50), (70, 20)) == "stop" and not have_it(trial)
    trial.later()
    trial.start()
    assert trial.bench.evening((70, 50), (70, 69)) == "stop" and not have_it(trial)


def test_harm_adds_up_over_the_evenings(trial):
    words = []
    for _ in range(4):
        words.append(trial.bench.evening((70, 50), (70, 41)))                   # not one of these evenings is enough by itself
        trial.later()
    assert words[0] == "go on" and words[-1] == "stop"


def test_a_winner_is_called_on_the_last_day_and_not_before(trial):
    for _ in range(6):
        assert trial.bench.evening((70, 40), (70, 60)) == "go on"
        trial.later()
    assert trial.bench.evening((70, 40), (70, 60)) == "better" and len(have_it(trial)) == 500


def test_the_last_day_decides_once(trial):
    trial.later(6)
    assert trial.bench.evening((70, 50), (70, 50)) == "open" and not have_it(trial)
    trial.later()
    assert trial.bench.evening((70, 10), (70, 70)) == "open"                    # a second look would be a second throw


def test_an_evening_that_is_typed_in_twice_counts_once(trial):
    assert [trial.bench.evening((70, 50), (70, 37)) for _ in range(3)] == ["go on"] * 3


# ----- each week -----
def read(shop, wrong=lambda name: False, week=WEEK):
    sheet = shop.bench.sheet(week, {kind: 20 for kind in week})
    page = shop.bench.monday({name: not wrong(name) for names in sheet.values() for name in names})
    shop.later(7)
    return page


def test_the_sheet_of_a_day_stays(shop):
    sheet = shop.bench.sheet(WEEK, READ)
    assert shop.bench.sheet(WEEK, READ) == sheet
    shop.start()
    assert shop.bench.sheet(WEEK, READ) == sheet and [len(names) for names in sheet.values()] == [20, 20]


def test_each_kind_counts_as_much_as_there_is_of_it(shop):
    page = read(shop, lambda name: name[0] == "m")
    assert page.startswith("RIGHT 88%") and page.splitlines()[-1].count(" m") == 20       # 700 of 800, and not 20 of 40


def test_a_number_that_jumps_a_little_is_no_news(shop):
    read(shop)
    assert "OTHER" not in read(shop, lambda name: name[0] == "o" and int(name[1:]) % 10 == 0)


def test_why_the_number_has_moved(shop):
    bad_money = lambda name: name[0] == "m"                                     # noqa: E731
    read(shop, bad_money)
    page = read(shop, bad_money, WEEK | {"money": [f"m{n}" for n in range(700)]})
    assert "OTHER MESSAGES -38%" in page and "OTHER ANSWERS" not in page
    read(shop, bad_money)
    page = read(shop, lambda name: True)
    assert "OTHER ANSWERS -88%" in page and "OTHER MESSAGES" not in page
    assert "NEW KIND returns: 30 messages" in read(shop, week=WEEK | {"returns": [f"r{n}" for n in range(30)]})


def test_a_kind_that_nobody_has_read_gives_no_number(shop):
    sheet = shop.bench.sheet(WEEK, READ)
    assert shop.bench.monday({name: True for name in sheet["order"]}).startswith("NOT READ: money")
    shop.later(7)
    assert shop.bench.monday({}).startswith("NOT READ")
    with pytest.raises(ValueError, match="money"):
        shop.bench.sheet(WEEK, {"order": 20})


# ----- the power -----
def life(file, cut):
    shop = Shop(file)
    new, old = shop.system("new"), shop.system("old", 15)
    shop.db.cut = cut

    def sure(does):
        try:
            return does()
        except PowerCut:
            shop.start()
            return does()
    assert sure(lambda: shop.bench.promise(new, old, "urgent")) == []
    word = sure(lambda: shop.bench.measure(new, old).word)
    assert sure(lambda: shop.bench.start(new, old, Plan(days=2), 0.5)) == [] or cut
    evenings = []
    for _ in range(2):
        evenings.append(sure(lambda: shop.bench.evening((70, 40), (70, 60))))
        shop.later()
    sheet = sure(lambda: shop.bench.sheet(WEEK, READ))
    page = sure(lambda: shop.bench.monday({name: True for names in sheet.values() for name in names}))
    writes, answers = shop.db.writes, shop.db.execute("SELECT count(*) FROM answers").fetchone()[0]
    numbers = [json.loads(text) for text, in shop.db.execute("SELECT numbers FROM evenings").fetchall()]
    shop.db.close()
    return (word, evenings, page.splitlines()[0][:5], answers, numbers), len(shop.asked), writes


def test_the_power_fails_at_each_step(tmp_path):
    right, asked, writes = life(tmp_path / "whole.db", 0)
    assert right[:4] == ("better", ["go on", "better"], "RIGHT", 120) and asked == 120
    for cut in [*range(1, 122, 8), *range(122, writes + 1)]:
        result, paid, _ = life(tmp_path / f"{cut}.db", cut)
        assert result == right and paid <= asked + 1, f"the power failed at step {cut}"`,
  pitfalls: [
    B('قالت الكلمة «open»، وكنت واثقاً من فكرتك. فقست مرة أخرى، ثم مرة ثالثة، وفي الثالثة ظهرت «better». لم تتحسن النسخة بين المرتين. أنت رميت النرد حتى أعجبك. لهذا تُحفظ الكلمة، ومن يريد كلمة جديدة يأتي بنسخة جديدة أو بقائمة أكبر.', 'The word was “open”, and you were sure of your idea. So you measured once more, and then a third time, and there it was: “better”. The version did not get better in between. You threw the dice until you liked them. This is why the word is kept, and whoever wants a new word comes with a new version, or with a longer list.'),
    B('وجدت أجوبة خاطئة في القائمة، فأصلحتها وأبقيت اسمها. وبعد أسبوعين قارنت 81% من اليوم مع 76% من قبل، وفرحتم جميعاً. والخمس نقاط كانت من إصلاحك أنت للقائمة. اجعل اسم القائمة يأتي مما فيها.', 'You found wrong answers in the list, repaired them, and the list kept its name. Two weeks later you compared the 81% of today with the 76% of before, and everybody was glad. The five points came from your repair of the list. Let the name of a list come from what is in it.'),
    B('كتبت «توقفت التجربة» في الدالة التي تقرأ أرقام المساء، ونسيتها في الدالة التي توزع العملاء. قال التقرير «stop»، وظل نصف العملاء ثلاثة أسابيع مع النسخة التي أوقفتها. اقرأ الحالة في المكانين من السطر نفسه.', 'You wrote “the trial has stopped” into the function that reads the numbers of the evening, and forgot it in the one that hands out the customers. The report said “stop”, and for three weeks half of the customers still had the version that you had stopped. Let both places read the same line.'),
    B('رأيت كل التجارب خضراء من أول مرة، فقلت إن مكتبك جيد. ثم وجد زميلك أن `decide` لا تُستدعى أبداً مع القائمة الثانية. لا تثق بتجربة خضراء لم ترها حمراء: اكسر سطراً، وانظر من يصرخ.', 'You saw all the trials green at the first go, and said that your desk was good. Then somebody found that `decide` was never called with the second list. Do not trust a green trial that you have not seen red: break a line, and see who cries out.')
  ],
  test: [
    T(B('اكتب ما يطبعه الكود.\n\n```python\nwant = ["", "", "A-1042", ""]\nsaid = ["", "", "", ""]\nright = sum(a == b for a, b in zip(want, said))\nprint(f"{right / len(want):.0%}")\n```', 'Write what the code prints.\n\n```python\nwant = ["", "", "A-1042", ""]\nsaid = ["", "", "", ""]\nright = sum(a == b for a, b in zip(want, said))\nprint(f"{right / len(want):.0%}")\n```'), ['75%', '75'], B('برنامج لا يجد أي رقم صحيح في ثلاث من أربع. لذلك نقيس دائماً أغبى برنامج أولاً، ونعدّ «لا يوجد» وحده.', 'A program that never finds a number is right in three of four. This is why the simplest program is measured first, and “there is none” is counted by itself.'), {}, `want = ["", "", "A-1042", ""]
said = ["", "", "", ""]
right = sum(a == b for a, b in zip(want, said))
print(f"{right / len(want):.0%}")`),
    Q(B('عند صديقك مساعد يعمل منذ شهر، ويسأل: «كيف أقيس جودته؟». بماذا يبدأ؟', 'A friend has had a helper at work for a month, and asks: “How do I measure its quality?” What comes first?'), [
      B('يكتب أي خطأ يكلفه كثيراً، وكم منه يقبل', 'to write down which mistake is dear, and how many are allowed'),
      B('يختار أداة قياس فيها رسوم جاهزة', 'to choose a tool for measuring that has ready charts'),
      B('يسأل نموذجاً أكبر أن يعطيه درجة من عشرة', 'to ask a larger model for a mark out of ten'),
      B('يجمع ألف رسالة قبل أن يفكر في السؤال', 'to collect a thousand messages before the question')
    ], B('السؤال يقرر أي رسائل تحتاج وأي رقم تحسب. ومن يبدأ بالأداة يقيس ما تعرضه الأداة، لا ما يؤلم المتجر.', 'The question decides which messages you need, and which number you work out. Whoever begins with the tool measures what the tool can show, and not what hurts the shop.')),
    Q(B('أي حالة تعلّمنا أكثر عن مصنّف الرسائل؟', 'Which case teaches us most about the program that sorts messages?'), [
      B('«عاجل!!! هل عندكم كيس أزرق؟»', '“URGENT!!! Do you have a blue bag?”'),
      B('«أين طلبي A-1042؟»، للمرة الثلاثين', '“Where is my order A-1042?”, for the 30th time'),
      B('رسالة لا يتفق اثنان منا على جوابها', 'a message on whose answer two of us do not agree'),
      B('رسالة بلغة لا يكتب بها أي عميل عندنا', 'a message in a language that no customer of ours writes')
    ], B('فيها كلمة عالية وطلب هادئ، فتفصل بين من يقرأ ومن يبحث عن كلمة. والثلاثون لا تضيف شيئاً، وما لا نتفق عليه لا جواب له بعد.', 'It has a loud word and a calm request, so it tells a reader from a program that looks for a word. The 30th adds nothing, and where we do not agree there is no answer yet.')),
    Q(B('مثال في الطلب: «رقم الطلب B-77 ليس من أرقامنا». ثم ظهر `B-77` في أجوبة عن رسائل بلا أرقام. ما الدرس؟', 'There is an example in the request: “B-77 is no number of ours.” Then `B-77` turned up in answers to messages without a number. What is the lesson?'), [
      B('ما نكتبه في الطلب قد يعود في الأجوبة، فنبحث عنه', 'what stands in the request can come back, so we look for it'),
      B('لا يجوز أن يكون في الطلب أي مثال، مهما كان', 'there must never be any example in a request at all'),
      B('حفظ النموذج الرقم من زمن تدريبه القديم', 'the model knew this number from its training long ago'),
      B('هذا صحيح، فالرسائل لم يكن فيها رقم أصلاً', 'this is right, as there was no number in the messages')
    ], B('حدث ذلك لنا: 12 مرة من 600 جواب. والأسوأ أن مسطرتنا عدّته «صحيح، لا يوجد رقم»، حتى أصلحناها.', 'This happened to us: 12 times in 600 answers. What is worse: our ruler counted it as “right, there is none”, until we repaired it.')),
    T(B('كتب النموذج الجواب نصاً. اكتب ما يطبعه الكود.\n\n```python\nimport json\nsaid = json.loads(\'{"urgent": "false"}\')\nprint(bool(said["urgent"]))\n```', 'The model wrote its answer as a text. Write what the code prints.\n\n```python\nimport json\nsaid = json.loads(\'{"urgent": "false"}\')\nprint(bool(said["urgent"]))\n```'), ['True'], B('كل نص غير فارغ يُحسب «نعم»، حتى `"false"`. لذلك تقارن المسطرة بـ `is`، ولا تسأل هل القيمة «تشبه» نعم.', 'Each text that is not empty counts as yes, even `"false"`. So the ruler compares with `is`, and does not ask whether the value is “something like” yes.'), {}, `import json
said = json.loads('{"urgent": "false"}')
print(bool(said["urgent"]))`),
    Q(B('أصلحت جواب حالة واحدة في القائمة. ما الذي يتغير؟', 'You repaired the answer of one case in the list. What changes?'), [
      B('اسم القائمة والعلامات، ولا جواب واحد', 'the name of the list and the marks, and not one answer'),
      B('الأجوبة المحفوظة عن هذه الحالة فقط', 'only the answers that were kept for this case'),
      B('لا شيء، فحالة واحدة من 120 لا تُرى', 'nothing, as one case of 120 cannot be seen'),
      B('اسم النسخة، فقد صارت نسخة أخرى', 'the name of the version, as it is another one now')
    ], B('ما قاله النموذج قد قاله، ودُفع ثمنه. أما الرقم فيُحسب من جديد، وللقائمة اسم جديد، كي لا يقارن أحد رقمين من قائمتين.', 'What the model said was said, and is paid for. But the number is worked out anew, and the list has a new name, so that nobody compares two numbers from two lists.')),
    Q(B('نفد رصيد المفتاح في وسط القياس، فصار كل جواب بعده نصاً فارغاً. ما الخطأ الأسوأ؟', 'The money of the key ran out in the middle of the measurement, and every answer after that was an empty text. What is the worst mistake?'), [
      B('أن تُحسب الفارغة أجوبة خاطئة من النموذج', 'to count the empty ones as wrong answers of the model'),
      B('أن نتوقف ونكمل غداً من حيث وصلنا', 'to stop, and to go on tomorrow from there'),
      B('أن نكتب في التقرير كم جواباً ينقص', 'to write into the report how many are missing'),
      B('ألا نقول أي كلمة عن النسخة اليوم', 'to say no word about the version today')
    ], B('عندها نقيس رصيدنا ونسميه جودة النموذج. الثلاثة الأخرى كلها صحيحة: نتوقف، ونكتب ما ينقص، ولا نقرر.', 'Then we measure our own account, and call it the quality of the model. The other three are all right: to stop, to write what is missing, and to decide nothing.')),
    T(B('النداء (recall) أولاً، ثم الدقة (precision). اكتب ما يطبعه الكود.\n\n```python\nthere, said, both = 20, 30, 15\nprint(f"{both / there:.0%} {both / said:.0%}")\n```', 'First the recall, and then the precision. Write what the code prints.\n\n```python\nthere, said, both = 20, 30, 15\nprint(f"{both / there:.0%} {both / said:.0%}")\n```'), ['75% 50%', '75 50', '75%, 50%'], B('وُجدت 15 من 20، فالنداء 75%. ونصف ما قيل عنه «عاجل» لم يكن عاجلاً. رقم واحد منهما وحده يخفي الآخر.', '15 of 20 were found, so the recall is 75%. And half of what was called urgent was not. One of the two numbers alone hides the other.'), {}, `there, said, both = 20, 30, 15
print(f"{both / there:.0%} {both / said:.0%}")`),
    Q(B('برنامج يقول «عاجل» عن كل رسالة. كم هو نداؤه، وماذا يعني ذلك؟', 'A program calls every message urgent. What is its recall, and what does this mean?'), [
      B('100%، ولا يعني شيئاً بلا الدقة', '100%, and it means nothing without the precision'),
      B('0%، لأنه لم يفرّق بين أي رسالتين', '0%, as it did not tell any two messages apart'),
      B('50%، مثل من يرمي قطعة نقود', '50%, like somebody who throws a coin'),
      B('لا يُحسب، لأنه لم يقل «لا» أبداً', 'there is none, as it never said no')
    ], B('وجد كل العاجل، ومعه كل شيء آخر. لهذا لا يُكتب واحد من الرقمين وحده في تقرير.', 'It found everything that is urgent, and everything else with it. This is why neither of the two numbers stands in a report alone.')),
    Q(B('النظام في القائمة: 30 عاجلة من 120. وفي المتجر: 10 من 300. أي رقم لا يتغير بين الاثنين؟', 'In the list 30 of 120 are urgent. In the shop it is 10 of 300. Which number does not change between the two?'), [
      B('كم من العاجل يجد', 'how much of what is urgent it finds'),
      B('كم من إنذاراته صحيح', 'how many of its alarms are real'),
      B('كم من كل أجوبته صحيح', 'how many of all the answers are right'),
      B('كم إنذاراً يرن في اليوم', 'how many alarms there are in a day')
    ], B('النداء يُحسب من العاجلة وحدها، فلا يهمه كم حولها. والثلاثة الأخرى تخلط النوعين، فتتغير مع نصيب كل منهما.', 'The recall is worked out from the urgent ones only, so it does not matter how many others there are. The other three mix both kinds, and change with their shares.')),
    Q(B('رسالة عاجلة ضائعة تكلف 150 ريالاً، وإنذار كاذب 1.5. كم إنذاراً كاذباً يساوي رسالة واحدة ضائعة؟', 'An urgent message that is missed costs 150 SAR, and a false alarm 1.5. How many false alarms are worth one missed message?'), [
      B('100', '100'),
      B('10', '10'),
      B('225', '225'),
      B('15', '15')
    ], B('150 / 1.5 = 100. فحدّ يوقظ سامي عشرين مرة بلا سبب، ويجد رسالة واحدة أكثر، رخيص. والنسبة بين الثمنين هي ما تسأل عنه صاحب المتجر.', '150 / 1.5 = 100. So a limit that wakes Sami twenty times for nothing and finds one more message is cheap. The relation of the two prices is what you ask the owner about.'), `print(round(150 / 1.5))`),
    Q(B('اخترت الحد بنصف القائمة: 186 ريالاً في اليوم. ومع النصف الآخر: 227. أي رقم تكتب؟', 'You chose the limit with one half of the list: 186 SAR a day. With the other half it is 227. Which number do you write down?'), [
      B('227، فهو من رسائل لم يرها الاختيار', '227, as the choice has not seen these messages'),
      B('186، فهو أفضل ما وصلنا إليه حتى الآن', '186, as it is the best that we have reached so far'),
      B('206.5، المتوسط بين نصفي القائمة', '206.5, the mean of the two halves of the list'),
      B('186، مع ملاحظة أن النصف الآخر أصعب', '186, with a note that the other half is harder')
    ], B('الحد اختير ليناسب النصف الأول، فرقمه دائماً أجمل من الحقيقة. والنصف الثاني هو أول غريب يقابله.', 'The limit was chosen to suit the first half, so that number is always nicer than the truth. The second half is the first stranger that it meets.')),
    Q(B('حقل المبلغ فارغ في 101 من 120 رسالة. أي ثلاث كلمات تقول عنه أكثر من «86% صحيحة»؟', 'The amount is empty in 101 of 120 messages. Which three words say more about it than “86% right”?'), [
      B('وُجد، وضاع، واختُلق', 'found, missed, made up'),
      B('جيد، ومتوسط، وضعيف', 'good, fair, weak'),
      B('سريع، ورخيص، وصحيح', 'quick, cheap, right'),
      B('نعم، ولا، وربما', 'yes, no, perhaps')
    ], B('المختلَق هو الأخطر: يبدو كرقم حقيقي، ولا يبحث عنه أحد. والضائع يراه الإنسان، لأن الخانة فارغة أمامه.', 'What is made up is the worst of them: it looks like a real number, and nobody looks for it. What was missed is seen, as the field in front of the person is empty.')),
    T(B('جدول الحسابات قبل عمل المساعد وبعده. اكتب ما يطبعه الكود.\n\n```python\nfrom collections import Counter\nbefore = Counter([("refund", 90)])\nafter = Counter([("refund", 90), ("refund", 90)])\nprint(sum((after - before).values()))\n```', 'The table of payments before and after the helper worked. Write what the code prints.\n\n```python\nfrom collections import Counter\nbefore = Counter([("refund", 90)])\nafter = Counter([("refund", 90), ("refund", 90)])\nprint(sum((after - before).values()))\n```'), ['1'], B('عاد المال مرتين. لو استعملنا `set`، لكان السطران سطراً واحداً، ولقلنا: لم يتغير شيء.', 'The money was paid back twice. With a `set` the two rows would have been one row, and we would have said: nothing has changed.'), {}, `from collections import Counter
before = Counter([("refund", 90)])
after = Counter([("refund", 90), ("refund", 90)])
print(sum((after - before).values()))`),
    T(B('كم يبقى من الاتفاق بلا صدفة؟ اكتب ما يطبعه الكود.\n\n```python\nsame, chance = 0.85, 0.50\nprint(round((same - chance) / (1 - chance), 2))\n```', 'How much of the agreement is left without chance? Write what the code prints.\n\n```python\nsame, chance = 0.85, 0.50\nprint(round((same - chance) / (1 - chance), 2))\n```'), ['0.7', '0.70', '.7'], B('اتفقا في 85%، ونصف الاتفاق كان سيأتي وحده. بقي 35 من 50 نقطة كان يمكن كسبها: 0.7.', 'They agreed in 85%, and 50% would have come by itself. Of the 50 points that could be won, 35 were: 0.7.'), {}, `same, chance = 0.85, 0.50
print(round((same - chance) / (1 - chance), 2))`),
    Q(B('أي سؤال يصلح للحَكَم؟', 'Which question is fit for a judge?'), [
      B('هل كل ما يقوله الرد موجود في الدليل؟', 'Does all that the reply says stand in the handbook?'),
      B('كم درجة يستحق هذا الرد، من 1 إلى 10؟', 'How many points does this reply deserve, from 1 to 10?'),
      B('هل الرد صحيح ولطيف وقصير ومفيد؟', 'Is the reply right, kind, short and useful?'),
      B('هل كنت ستكتب هذا الرد بنفسك؟', 'Would you have written this reply yourself?')
    ], B('سؤال واحد، وجوابه نعم أو لا، ومعه الورقة التي يُقاس بها. في الثالث أربعة أسئلة، فلا أحد يعرف لأيها كانت «لا».', 'It is one question with yes or no, and the paper to check it against is there. The third one is four questions, so nobody knows to which of them the answer was no.')),
    Q(B('لماذا يكتب الحَكَم السبب **قبل** الكلمة الأخيرة؟', 'Why does the judge write the reason **before** the verdict?'), [
      B('لأن ما كُتب أولاً يدخل في ما يأتي بعده', 'because what is written first goes into what comes after it'),
      B('لأن الأسباب الطويلة أصدق من القصيرة دائماً', 'because long reasons are always more honest than short ones'),
      B('لأن JSON يقرأ الحقول من الأول إلى الأخير', 'because JSON reads the fields from the first to the last'),
      B('لأن الإنسان لا يقرأ إلا السطر الأول منها', 'because a person only ever reads the first line of it')
    ], B('النموذج يكتب من البداية إلى النهاية. إذا قال «نعم» أولاً، صار السبب دفاعاً عنها. وإذا قارن أولاً، خرجت الكلمة من المقارنة.', 'A model writes from the beginning to the end. If it says yes first, the reason defends the yes. If it compares first, the verdict comes out of the comparison.')),
    Q(B('عندك 40 رداً صحيحاً، وتحتاج إلى ردود خاطئة لتختبر الحَكَم. ما أسرع طريق صادق؟', 'You have 40 right replies, and need wrong ones to test the judge. What is the quickest honest way?'), [
      B('نغيّر رقماً واحداً في كل رد', 'to change one number in each reply'),
      B('ننتظر حتى يخطئ البرنامج 40 مرة', 'to wait until the program was wrong 40 times'),
      B('نطلب من الحَكَم أن يؤلف ردوداً سيئة', 'to ask the judge to write bad replies'),
      B('نعدّ الردود القصيرة منها خاطئة', 'to take the short ones of them for wrong')
    ], B('نعرف يقيناً أن الرد صار خاطئاً، لأننا أفسدناه بأيدينا. وهي أخطاء صعبة أيضاً: يبقى كل شيء آخر في مكانه.', 'We know for certain that it is wrong now, as we spoiled it ourselves. And these are difficult mistakes, too: everything else is still in its place.')),
    Q(B('سألنا الحَكَم مرتين عن الردين نفسيهما، وبدّلنا المكانين. اختار A في المرتين. ما الكلمة؟', 'We asked the judge twice about the same two replies, with the places changed. It chose A both times. What is the word?'), [
      B('متساويان، فقد اختار المكان', 'the same, as it has chosen the place'),
      B('الأول أفضل، فقد فاز مرتين', 'the first is better, as it has won twice'),
      B('الثاني أفضل، فقد خسر الأول مرة', 'the second is better, as the first lost once'),
      B('نسأل مرة ثالثة، وتُحسب الأغلبية', 'we ask a third time, and the majority counts')
    ], B('في المرة الأولى كان القديم في A، وفي الثانية الجديد. فوز المكان ليس فوزاً. وسؤال ثالث يعطي المكان صوتاً آخر فقط.', 'The first time the old one stood in A, and the second time the new one. If the place wins, nobody has won. A third question only gives the place one more vote.')),
    T(B('الحَكَم يقول إن 60% من الردود صحيحة. فكم هي الحقيقة؟ اكتب ما يطبعه الكود.\n\n```python\nspares, catches, said = 0.9, 0.7, 0.6\nprint(round((said - (1 - catches)) / (spares + catches - 1), 2))\n```', 'The judge says that 60% of the replies are right. What is the truth? Write what the code prints.\n\n```python\nspares, catches, said = 0.9, 0.7, 0.6\nprint(round((said - (1 - catches)) / (spares + catches - 1), 2))\n```'), ['0.5', '0.50', '.5'], B('يمرر الحَكَم 30% من الخاطئة أيضاً، فرقمه أعلى مما هو كائن. هنا 50% صحيحة: 0.9 × 50% + 0.3 × 50% = 60%.', 'The judge also lets 30% of the wrong ones through, so its number is higher than what is so. Here 50% are right: 0.9 × 50% + 0.3 × 50% = 60%.'), {}, `spares, catches, said = 0.9, 0.7, 0.6
print(round((said - (1 - catches)) / (spares + catches - 1), 2))`),
    Q(B('حَكَم يمرر 60% من الصحيحة و50% من الخاطئة. ماذا نفعل برقمه؟', 'A judge lets 60% of the right ones through, and 50% of the wrong ones. What do we do with its number?'), [
      B('لا شيء: هو كقطعة نقود تقريباً', 'nothing: it is nearly a coin'),
      B('نصححه بالمعادلة، فهي تصلح كل حَكَم', 'we correct it with the formula, which mends every judge'),
      B('نأخذ متوسط عشر مرات من السؤال نفسه', 'we take the mean of ten turns of the same question'),
      B('نستعمله للمقارنة فقط بين نسختين', 'we use it only to compare two versions')
    ], B('قيمته 0.1. والقسمة على رقم صغير كهذا تجعل كل صدفة عشرة أضعاف. نحسّن السؤال، أو نأخذ حَكَماً آخر، أو نقرأ بأنفسنا.', 'It is worth 0.1. Dividing by such a small number makes each piece of chance ten times as large. We improve the question, take another judge, or read ourselves.')),
    Q(B('لماذا لا يكون الحَكَم هو النموذج نفسه الذي كتب الرد، إن أمكن؟', 'Why should the judge not be the model that wrote the reply, if it can be avoided?'), [
      B('قد يرى أخطاءه هو صواباً', 'it may take its own mistakes for right'),
      B('يكلف السؤال الثاني ضعف الأول', 'the second question costs twice the first'),
      B('تمنع الشركات ذلك في شروطها', 'the companies forbid it in their terms'),
      B('يتذكر الرد من المحادثة الأولى', 'it remembers the reply from the first talk')
    ], B('ما خدعه وهو يكتب يخدعه وهو يقرأ. وإذا لم يكن عندك غيره، فقس كم تصدقه بردود قرأها إنسان، مثل أي حَكَم.', 'What took it in while it was writing takes it in while it is reading. If you have no other one, measure how far it can be believed with replies that people have read, as with any judge.')),
    T(B('قرأنا 60 محادثة، ولم نجد فيها وعداً خاطئاً واحداً. حتى أي نسبة قد يحدث مع ذلك، بقاعدة الثلاثة؟ اكتب النسبة.', 'We have read 60 conversations, and found not one wrong promise. Up to what share may it happen all the same, by the rule of three? Write the percentage.'), ['5%', '5', '5 %', '0.05'], B('3 / 60 = 5%. واحدة من كل عشرين محادثة، ونحن لم نر شيئاً. من أراد أقل من 1% يقرأ 300.', '3 / 60 = 5%. One conversation in twenty, and we have seen nothing. Whoever wants to be below 1% reads 300.'), {}, `print(f"{3 / 60:.0%}")`),
    T(B('مساعد ينجح في 90% من المرات، ويعمل خمسة أيام. اكتب ما يطبعه الكود.\n\n```python\nprint(f"{0.9 ** 5:.0%}")\n```', 'A helper succeeds in 90% of the turns, and works for five days. Write what the code prints.\n\n```python\nprint(f"{0.9 ** 5:.0%}")\n```'), ['59%', '59'], B('في أربعة أسابيع من كل عشرة يخطئ مرة على الأقل. لذلك يسأل من يترك برنامجاً وحده: كم مرة ينجح **في كل الأيام**؟', 'In four weeks out of ten it fails at least once. So whoever leaves a program alone asks: how often does it succeed **on all days**?'), {}, `print(f"{0.9 ** 5:.0%}")`),
    T(B('حالتان، وثلاث مرات لكل منهما. اكتب ما يطبعه الكود.\n\n```python\nfrom statistics import fmean\nold = {"m1": [1, 1, 1], "m2": [0, 0, 1]}\nnew = {"m1": [1, 1, 1], "m2": [1, 1, 1]}\nprint(round(fmean(fmean(new[c]) - fmean(old[c]) for c in old), 2))\n```', 'Two cases, with three turns for each. Write what the code prints.\n\n```python\nfrom statistics import fmean\nold = {"m1": [1, 1, 1], "m2": [0, 0, 1]}\nnew = {"m1": [1, 1, 1], "m2": [1, 1, 1]}\nprint(round(fmean(fmean(new[c]) - fmean(old[c]) for c in old), 2))\n```'), ['0.33', '.33'], B('نحسب متوسط كل حالة أولاً: لم يتغير شيء في الأولى، وتحسنت الثانية بثلثين. ثم متوسط الاثنتين. فهما حالتان، لا ست.', 'First the mean of each case: nothing changed in the first one, and the second got better by two thirds. Then the mean of both. They are two cases, and not six.'), {}, `from statistics import fmean
old = {"m1": [1, 1, 1], "m2": [0, 0, 1]}
new = {"m1": [1, 1, 1], "m2": [1, 1, 1]}
print(round(fmean(fmean(new[c]) - fmean(old[c]) for c in old), 2))`),
    T(B('القاعدة مكتوبة من قبل. اكتب ما يطبعه الكود.\n\n```python\nlow, high, loss = -0.021, 0.014, 0.03\nprint("better" if low > 0 else "worse" if high < 0 else "not worse" if low > -loss else "open")\n```', 'The rule was written before. Write what the code prints.\n\n```python\nlow, high, loss = -0.021, 0.014, 0.03\nprint("better" if low > 0 else "worse" if high < 0 else "not worse" if low > -loss else "open")\n```'), ['not worse'], B('الصفر داخل العرض، فليس «أفضل». لكن أسوأ طرفيه خسارة 2.1 نقطة، وقد قبلنا 3. فنأخذ النموذج الأرخص.', 'Zero lies inside the range, so it is not “better”. But its worst end is a loss of 2.1 points, and we have accepted 3. So we take the cheaper model.'), {}, `low, high, loss = -0.021, 0.014, 0.03
print("better" if low > 0 else "worse" if high < 0 else "not worse" if low > -loss else "open")`),
    Q(B('لقائمة من 30 حالة عرض ±16 نقطة. كم حالة تحتاج لعرض ±8؟', 'A list of 30 cases has a width of ±16 points. How many cases does it take for ±8?'), [
      B('120', '120'),
      B('60', '60'),
      B('90', '90'),
      B('240', '240')
    ], B('نصف العرض يحتاج إلى أربعة أضعاف الحالات. ولذلك لا يصل أحد إلى رقم «دقيق» بالصبر وحده.', 'Half of the width takes four times as many cases. This is why nobody gets to an “exact” number by patience alone.'), `print(30 * 4)`),
    Q(B('النسخة الأولى 78% والثانية 84%، وعرض كل منهما ±7. يقول زميل: «العرضان متداخلان، فلا فرق». ما الصحيح؟', 'The first version has 78% and the second 84%, each with a width of ±7. A colleague says: “They overlap, so there is no difference.” What is right?'), [
      B('نقارن كل رسالة بنفسها، فقد يظهر الفرق', 'compare each message with itself, and it may show'),
      B('صحيح: لا فرق بين نسختين يتداخل عرضاهما', 'true: when they overlap, there is no difference'),
      B('الثانية أفضل، فرقمها أعلى بست نقاط', 'the second is better, as it is six points higher'),
      B('نضيق العرض بأن نسأل خمس مرات أكثر', 'make them narrower by asking five times as often')
    ], B('في العرضين صعوبة الرسائل، وهي نفسها للنسختين. حين تطرح كل رسالة من نفسها تخرج الصعوبة، ويبقى الفرق وحده، بعرض أضيق.', 'Both widths hold the difficulty of the messages, which is the same for both versions. Compare each message with itself, and it drops out. What is left is the difference, with a smaller width.')),
    Q(B('النسخة الجديدة أفضل بـ 9 نقاط مؤكدة. وفي جواب واحد من 360 وعدت بمال ليس عندنا. ماذا تقول القاعدة؟', 'The new version is better by 9 points, and this is certain. In one answer of 360 it promised money that we do not have. What does the rule say?'), [
      B('«لا»: هذا لا يُوزن مع النقاط', 'no: this is not weighed against points'),
      B('«أفضل»: واحد من 360 جواباً هو صدفة', 'better: one of 360 answers is only chance'),
      B('«مفتوح»: نسأل مرة أخرى ونرى', 'open: we ask once more, and see'),
      B('«ليس أسوأ»: خسارة أقل من 1%', 'not worse: a loss of less than 1%')
    ], B('كتبنا من قبل ما الذي لا يجوز أن يحدث ولو مرة. ومن يسأل مرة أخرى حتى يختفي، لم يصلح شيئاً. وواحد من 360 يعني مرة كل بضعة أيام في المتجر.', 'We wrote down before what must not happen even once. Whoever asks again until it is gone has repaired nothing. And one in 360 means once in a few days in the shop.')),
    Q(B('جرّب فريق 20 صياغة على القائمة، ثم قاس الفائز وحده بقائمة أخرى. 86% في الأولى، و80% في الثانية. ما الذي ساء؟', 'A team tried 20 wordings with the list, and then measured only the winner with another list. It was 86% in the first, and 80% in the second. What has got worse?'), [
      B('لا شيء: كانت الـ 86% رقم المحظوظ', 'nothing: the 86% was the number of the lucky one'),
      B('النموذج، فقد تغيّر بين القياسين', 'the model: it changed between the measurements'),
      B('القائمة الثانية، فهي أصعب من الأولى', 'the second list, as it is harder than the first'),
      B('الصياغة، فهي لا تصلح لرسائل جديدة', 'the wording, as it is no good for new messages')
    ], B('بين عشرين رمية هناك دائماً من حالفه الحظ. القائمة الثانية لا تعرف الحظ الذي اختاره، فتعطي الرقم الذي سيراه المتجر.', 'Among twenty throws somebody is always lucky. The second list does not know the luck that made the choice, so it gives the number that the shop will see.')),
    T(B('حالتان ثابتتان، ونقص جواب. اكتب ما يطبعه الكود.\n\n```python\nsure = {"m1", "m2"}\nafter = {"m1": True, "m3": False}\nprint([case for case in sorted(sure) if not after.get(case, False)])\n```', 'Two steady cases, and one answer is missing. Write what the code prints.\n\n```python\nsure = {"m1", "m2"}\nafter = {"m1": True, "m3": False}\nprint([case for case in sorted(sure) if not after.get(case, False)])\n```'), ['[\'m2\']', '["m2"]', 'm2'], B('الجواب الغائب ليس نجاحاً، فتبقى البوابة مغلقة. ولا تظهر `m3`، لأنها متقلبة أصلاً ولا توقف شيئاً وحدها.', 'An answer that is missing is no pass, so the gate stays shut. `m3` does not show up, as it changes its mind anyway and stops nothing by itself.'), {}, `sure = {"m1", "m2"}
after = {"m1": True, "m3": False}
print([case for case in sorted(sure) if not after.get(case, False)])`),
    Q(B('كيف تعرف أي الحالات ثابتة؟', 'How do you find out which cases are steady?'), [
      B('كانت صحيحة في كل مرة سألنا فيها', 'they were right each time that we asked'),
      B('تبدو لنا سهلة حين نقرأ الرسالة', 'they look easy to us when we read them'),
      B('كانت صحيحة في القياس الأخير', 'they were right in the last measurement'),
      B('قال النموذج إنه متأكد من جوابه', 'the model said that it was sure of its answer')
    ], B('مرة واحدة لا تكفي: حالة تصيب في نصف المرات تبدو اليوم ثابتة. وما يسهل علينا ليس ما يسهل على النموذج. `m047` مثال على ذلك.', 'One turn is not enough: a case that is right half of the time looks steady today. And what is easy for us is not what is easy for a model. Remember `m047`.')),
    Q(B('لماذا يُختار العميل بـ `sha256` لا بـ `random()`؟', 'Why is a customer chosen with `sha256`, and not with `random()`?'), [
      B('يقع العميل نفسه في المجموعة نفسها كل مرة', 'the same customer is in the same group each time'),
      B('أرقام `random()` ليست عشوائية بما يكفي', 'the numbers of `random()` are not random enough'),
      B('لا يستطيع العميل أن يخمن مجموعته عندئذ', 'the customer cannot guess the group in this way'),
      B('`sha256` أسرع حين يكثر العملاء', '`sha256` is faster when there are many customers')
    ], B('من يأخذ اليوم رداً من الجديدة وغداً من القديمة يرى متجراً لا يتفق مع نفسه. ولا تحتاج إلى جدول: الاسم وحده يكفي.', 'Whoever gets a reply from the new one today and from the old one tomorrow sees a shop that does not agree with itself. And no table is needed: the name is enough.')),
    Q(B('لماذا ننظر إلى الضرر كل مساء، وإلى الفوز مرة واحدة؟', 'Why do we look for harm each evening, and for a win only once?'), [
      B('التوقف بلا سبب رخيص، والفوز الكاذب يبقى', 'a stop for nothing is cheap, and a false win stays'),
      B('الضرر يظهر أسرع من الفوز في كل تجربة', 'harm shows sooner than a win in every trial'),
      B('الفوز يحتاج إلى عملاء أكثر من الضرر', 'a win takes more customers than harm does'),
      B('النظر إلى الفوز كل مساء يكلف أكثر', 'to look for a win each evening costs more')
    ], B('كل نظرة رمية أخرى، في الاتجاهين. لكن خطأ التوقف يكلف أسبوعاً، وخطأ الفوز يعمل عند الجميع سنة.', 'Each look is another throw, in both directions. But a wrong stop costs a week, and a wrong winner works for everybody for a year.')),
    T(B('لكل نوع عدده في الأسبوع ونسبة الصحيح فيه. اكتب ما يطبعه الكود.\n\n```python\nweek = {"easy": (900, 0.9), "hard": (100, 0.5)}\nprint(f"{sum(n * right for n, right in week.values()) / 1000:.0%}")\n```', 'For each kind there is the number in the week, and the share that is right. Write what the code prints.\n\n```python\nweek = {"easy": (900, 0.9), "hard": (100, 0.5)}\nprint(f"{sum(n * right for n, right in week.values()) / 1000:.0%}")\n```'), ['86%', '86'], B('(900 × 0.9 + 100 × 0.5) / 1,000. ومن يأخذ متوسط النسبتين يقول 70%، كأن الصعب نصف الأسبوع.', '(900 × 0.9 + 100 × 0.5) / 1,000. Whoever takes the mean of the two shares says 70%, as if half of the week were difficult.'), {}, `week = {"easy": (900, 0.9), "hard": (100, 0.5)}
print(f"{sum(n * right for n, right in week.values()) / 1000:.0%}")`),
    Q(B('بقيت الحالات الستون نفسها كما هي، والطلب نفسه. وهذا الصباح صارت سبع منها خاطئة. أين تنظر أولاً؟', 'The sixty cases are the same, and so is the request. This morning seven of them are wrong. Where do you look first?'), [
      B('إلى اسم النموذج الذي أجاب فعلاً', 'at the name of the model that really answered'),
      B('إلى رسائل العملاء في هذا الأسبوع', 'at the messages that customers sent this week'),
      B('إلى الأجوبة الصحيحة في القائمة', 'at the right answers in our list'),
      B('إلى عدد العملاء منذ الأمس', 'at the number of customers since yesterday')
    ], B('ما لم يتغير لا يفسر التغيير: لا الرسائل، ولا الأجوبة الصحيحة، ولا الطلب. بقي من يجيب. ولهذا نحفظ اسمه مع كل جواب.', 'What has not changed cannot explain the change: not the messages, not the right answers, and not the request. What is left is who answers. This is why the name is kept with each answer.')),
    O(B('رتّب ما يحدث بعد شكوى حقيقية.', 'Put in order what happens after a real complaint.'), [
      B('نحذف الاسم والهاتف من الرسالة', 'We take the name and the telephone out of the message'),
      B('نكتبها حالة، ومعها الجواب الصحيح', 'We write it as a case, with the right answer'),
      B('نقيس النسخة التي تعمل اليوم: تخطئ فيها', 'We measure the version of today: it gets it wrong'),
      B('نصلح الطلب، بلا أن نضع الرسالة فيه', 'We repair the request, without putting the message into it'),
      B('تبقى الحالة في البوابة، كي لا يعود الخطأ', 'The case stays in the gate, so that the mistake does not come back')
    ], B('من يصلح قبل أن يرى الحالة تفشل، لا يعرف هل أصلح شيئاً. وهذا هو الترتيب نفسه لأي خطأ في أي برنامج.', 'Whoever repairs before the case was seen to fail does not know whether anything was repaired. It is the same order as for any mistake in any program.')),
    Q(B('في مكتب القياس: ما مفتاح جدول الكلمات؟', 'In the measuring desk: what is the key of the table with the words?'), [
      B('النسختان، واسم القائمتين', 'the two versions, and the name of the lists'),
      B('النسخة الجديدة وحدها', 'the new version alone'),
      B('النسختان، واليوم الذي قسنا فيه', 'the two versions, and the day of the measurement'),
      B('رقم يكبر مع كل قياس', 'a number that grows with each measurement')
    ], B('إذا أُصلحت القائمة، لم تعد الكلمة القديمة تصف شيئاً. ولو دخل اليوم في المفتاح، لأعطى كل صباح رمية جديدة.', 'When the list is repaired, the old word describes nothing any more. And if the day were in the key, each morning would be a new throw.')),
    Q(B('نجحت النسخة في قائمة التجربة، وفي القائمة الأخيرة قالت القاعدة «open». يقترح سامي أن نقيسها غداً مرة أخرى. ماذا يقول المكتب؟', 'A version passed the list for trying out, and with the final list the rule said “open”. Sami suggests measuring it once more tomorrow. What does the desk say?'), [
      B('الكلمة نفسها، إلى أن تأتي رسائل جديدة', 'the same word, until there are new messages'),
      B('يقيس من جديد، فالغد يوم آخر', 'it measures anew, as tomorrow is another day'),
      B('يأخذ كلمة القائمة الأولى، فهي «better»', 'it takes the word of the first list, as it was “better”'),
      B('يقيس ثلاث مرات، ويأخذ كلمة الأغلبية', 'it measures three times, and takes the majority')
    ], B('من يعيد الرمي حتى يعجبه الرقم يفوز دائماً. «open» تعني: لا نعرف بعد. وما يساعد حقاً هو رسائل أكثر، مع وعد جديد.', 'Whoever throws again until the number is pleasant always wins. “Open” means: we do not know yet. What really helps is more messages, with a new promise.')),
    O(B('رتّب عمل `measure` في المشروع.', 'Put the work of `measure` in the project in order.'), [
      B('هل قيلت كلمة لهاتين النسختين وهذه القائمة؟', 'Was a word said for these two versions and this list?'),
      B('هل هناك وعد مكتوب؟', 'Is there a promise in writing?'),
      B('نسأل عما ينقص في قائمة التجربة، ونقرر', 'We ask for what is missing in the list for trying out, and decide'),
      B('الفائز وحده يرى القائمة الأخيرة', 'Only a winner gets to see the final list'),
      B('تُكتب الكلمة والصفحة معاً، وتبقيان', 'The word and the page are written down together, and stay')
    ], B('كل سؤال يوفر ما بعده: كلمة قيلت لا تحتاج إلى وعد، وبلا وعد لا يُسأل أحد، والخاسر لا يكلف قائمة ثانية.', 'Each question saves what comes after it: a word that was said needs no promise, without a promise nobody is asked, and a loser does not cost a second list.')),
    T(B('أُصلحت رسالة في القائمة `a1`، فصار اسمها `b2`. اكتب ما يطبعه الكود.\n\n```python\nwords = {("new", "old", "a1"): "better"}\nprint(words.get(("new", "old", "b2"), "not measured"))\n```', 'One case of the list `a1` was repaired, and now its name is `b2`. Write what the code prints.\n\n```python\nwords = {("new", "old", "a1"): "better"}\nprint(words.get(("new", "old", "b2"), "not measured"))\n```'), ['not measured'], B('للقائمة الجديدة لم تُقل أي كلمة بعد. والكلمة القديمة تبقى محفوظة مع القائمة التي جاءت منها.', 'Nothing was said for the new list yet. The old word stays, together with the list that it came from.'), {}, `words = {("new", "old", "a1"): "better"}
print(words.get(("new", "old", "b2"), "not measured"))`),
    Q(B('كل اختبارات المكتب خضراء. غيّرت سطراً فيه عمداً، وبقيت خضراء. ماذا تعرف الآن؟', 'All the tests of the desk are green. You changed one of its lines on purpose, and they stayed green. What do you know now?'), [
      B('لا يفحص أي اختبار ما يفعله هذا السطر', 'no test looks at what this line does'),
      B('السطر زائد، ويمكن أن تحذفه بأمان', 'the line is not needed, and can safely go'),
      B('برنامجك قوي، فهو يتحمل الأخطاء', 'your program is strong, and can bear mistakes'),
      B('الاختبارات بطيئة، ولم تصل إلى السطر', 'the tests are slow, and did not get to the line')
    ], B('قد يكون السطر أهم ما في البرنامج. حدث لنا ذلك في هذا المشروع نفسه: برنامج يعدّ «open» موافقة نجح أمام تجاربنا كلها.', 'The line may be the most important one of all. This happened to us in this very project: a program that took “open” for a yes got through all of our trials.'))
  ]
};
