// Python week 36, day 5 — it works while you sleep: a clock inside the program (a line for each day), a loop that one failing part cannot end and that stops politely, questions before the start, a switch and a sheet for the night, and what changes outside.
// Checked 2027-01-01 with Python 3.14.10, and the pages of Python (signal), Docker (container stop), Google Workspace (deleted users) and httpx2. No account was used.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('يعمل وأنت نائم', 'It works while you sleep'),
  goal: B('يعمل برنامجك شهوراً: يقوم بعمل السابعة صباحاً مرة واحدة ولو انقطعت الكهرباء، ويسقط جزء منه ولا يسقط الباقي، ويرفض أن يبدأ بالحساب الخطأ، ويوقفه صاحب المتجر من هاتفه، ويخبرك قبل شهر بما سينتهي.',
    'Your program works for months. It does the work of 07:00 once, even after a power cut. One part may fail, and the rest goes on. It refuses to start with the wrong account, the owner can stop it from a phone, and it tells you a month before something ends.'),
  learn: [
    L(B('السابعة صباحاً، ومرة واحدة', 'Seven in the morning, and once'),
      B('في الأسبوع 20 كان الجدول في الخارج: يشغّل cron أو Task Scheduler برنامجك، فيعمل وينتهي. هذا ما يزال أفضل لعمل مثل تقرير الشهر. لكن برنامج هذا الأسبوع **لا ينتهي**، فهو يسمع Telegram طوال النهار. فمن يخبره أن الساعة صارت السابعة؟ ينظر بنفسه.\n\nفي المثال أسبوع صعب: انقطاع قصير صباح الإثنين، وترقية يوم الثلاثاء، وانقطاع طويل يوم الأربعاء. وثلاث طرق:\n\n- **هل الساعة 07:00 الآن؟** تمر الحلقة بالدقيقة نفسها مرتين، فيصل السؤال مرتين. وإن كانت الكهرباء مقطوعة في تلك الدقيقة ضاع اليوم.\n- **هل مرّ يوم على آخر مرة؟** «آخر مرة» في الذاكرة، والذاكرة تفرغ مع كل تشغيل. زاد سؤال يوم الثلاثاء، وانزلق موعد الصباح إلى الثالثة عصراً وبقي هناك.\n- **سطر لكل يوم:** مرّت السابعة، ولم تأتِ الحادية عشرة، ولا سطر لهذا اليوم. ولا يهم متى بدأ البرنامج.\n\nهذا هو `clock.py` في آخر الصفحة، وفيه ثلاثة أشياء تؤلم من ينساها:\n\n- **الوقت وقت الناس.** خادمك غالباً على UTC، وسابعته هي العاشرة في الرياض. فاكتب اسم المنطقة: `Asia/Riyadh`. و«بعد السابعة» تنجو من التوقيت الصيفي أيضاً: في القاهرة، يوم 30 أبريل 2027، لا وجود للساعة 00:30.\n- **السطر والعمل في معاملة واحدة.** إما السطر ومعه الرسالة في `outbox`، وإما لا شيء.\n- **متى يفوت الوقت؟** «ماذا نطلب اليوم؟» لا معنى لها في الثالثة عصراً، فلها نهاية. أما تقرير الأمس فيُكتب ولو تأخر. وفي الحالين تقول لك `gaps` أي يوم مرّ بلا عمل.',
        'In week 20 the timetable was outside: cron or the Task Scheduler starts your program, it works, and it ends. That is still better for a job like the report of a month. But the program of this week **never ends**, as it listens to Telegram all day. So who tells it that it is seven? It has to look for itself.\n\nThe example has a hard week: a short power cut on Monday morning, an upgrade on Tuesday, and a long power cut on Wednesday. There are three ways:\n\n- **Is it 07:00 now?** The loop comes by twice in the same minute, so the question came twice. And if the power is off in that minute, the day is lost.\n- **Was the last time a day ago?** “The last time” is in the memory, and the memory is empty after each start. There was one question too many on Tuesday, and the morning slipped to three in the afternoon and stayed there.\n- **A line for each day:** seven is over, eleven has not come, and there is no line for today. It does not matter when the program was started.\n\nThis is `clock.py` at the end of the page. Three things in it hurt whoever forgets them:\n\n- **The time is that of the people.** Your server is mostly on UTC, and its seven o’clock is ten in Riyadh. So write the name of the zone: `Asia/Riyadh`. And “after seven” survives the summer time, too: in Cairo, on 30 April 2027, there is no 00:30.\n- **The line and the work are in one transaction.** Either there is a line, and the message in the `outbox` with it, or there is nothing.\n- **When is it too late?** “What do we order today?” makes no sense at three in the afternoon, so it has an end. The report of yesterday is written even if it is late. In both cases `gaps` tells you which day went by without it.'),
      `"""Each morning at 07:00, in a program that never ends. Three ways to do it, and a week that was not easy."""
import sqlite3
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

RIYADH = ZoneInfo("Asia/Riyadh")
OFF = {"Mon": ("06:50", "07:20"), "Tue": ("09:00", "09:05"), "Wed": ("06:00", "15:00")}      # a power cut, an upgrade, and a long power cut
db = sqlite3.connect(":memory:", autocommit=True)
db.execute("CREATE TABLE daily (day TEXT PRIMARY KEY)")


def is_it_seven(memory, here):
    return here.strftime("%H:%M") == "07:00"


def a_day_later(memory, here):
    if "last" in memory and here - memory["last"] < timedelta(hours=24):
        return False
    memory["last"] = here
    return True


def a_line_for_each_day(memory, here):
    """After seven, before eleven, and not done today. The table remembers that, and not the program."""
    if not "07:00" <= here.strftime("%H:%M") <= "11:00":
        return False
    return db.execute("INSERT OR IGNORE INTO daily VALUES (?)", (here.date().isoformat(),)).rowcount == 1


def week(way):
    """The loop looks at its clock every 40 seconds. Returns the times at which it has asked, for each day."""
    asked = {day: [] for day in ("Sun", "Mon", "Tue", "Wed", "Thu")}
    memory, here = {}, datetime(2027, 1, 3, 7, tzinfo=RIYADH)
    while here < datetime(2027, 1, 8, tzinfo=RIYADH):
        day, clock = here.strftime("%a"), here.strftime("%H:%M")
        begin, end = OFF.get(day, ("", ""))
        if begin <= clock < end:
            memory = {}                                 # the power is off: what the program knew is gone
        elif way(memory, here):
            asked[day].append(clock)
        here += timedelta(seconds=40)
    return asked


ways = (is_it_seven, a_day_later, a_line_for_each_day)
weeks = [week(way) for way in ways]
print("    ", *(f"{way.__name__:14}" for way in ways))
for day in weeks[0]:
    print(day, "", *(f"{', '.join(asked[day]) or '-':14}" for asked in weeks))`,
      B('ضُبط تقرير الصيدلية «ما تنتهي صلاحيته هذا الأسبوع» على السابعة، والخادم على UTC. كان يصل في العاشرة، بعد خروج سيارة المرتجعات بساعة. ظن الناس شهرين أن هذا موعده.', 'The report “what expires this week” of a pharmacy was set to seven, and the server was on UTC. It came at ten, an hour after the van with the returns had left. For two months people thought that this was its time.'), { run: 1 }),
    L(B('جزء يسقط، والباقي يعمل', 'One part falls, and the rest goes on'),
      B('في البرنامج ثلاثة أجزاء: يسمع الأخبار، ويكتب في جدول Google، ويرسل الرسائل. أغلقنا الجدول عشرين دقيقة، وجرّبنا ثلاث حلقات:\n\n- **بلا `try`:** سقط البرنامج كله في الدقيقة 10، ومعه الأذن التي تسمع هدى.\n- **`except: pass`:** بقي حياً، لكنه دق باباً مغلقاً 1,200 مرة، ولا سطر في السجل. هكذا تحظر الخدمات حسابك، وهكذا لا يعرف أحد.\n- **انتظار يكبر، ولكل جزء انتظاره:** 11 محاولة و11 سطراً، ولم يفت الأذن شيء. والثمن: عاد الجدول بعد عودة الخدمة بثلاث دقائق ونصف.\n\nهذا هو `stay.py`. وفيه جواب سؤال ثانٍ: **كيف يقف؟** كل ترقية توقف البرنامج. يرسل `docker stop` الإشارة `SIGTERM`، وينتظر، ثم يقتله. المهلة في توثيق Docker هي 10 ثوانٍ، لكنها كانت أقل من أربع على جهازنا مع Docker Desktop. فاكتبها أنت في `compose.yaml`: السطر `stop_grace_period: 15s` تحت الخدمة. وبعد ذلك:\n\n- **الإشارة تُكتب فقط**، والحلقة تسأل عنها بين جزء وجزء. فالرسالة التي خرجت يُحفظ رقمها قبل الوقوف، ولا يبقى صف على `sending`.\n- **لا جزء أطول من 10 ثوانٍ**، فيبقى من المهلة ما يكفي للحفظ. «أمسك الخط 50 ثانية» من اليوم الثالث لا تصلح في حلقة واحدة. اجعلها `wait=5`، وأعطِ كل خط مهلة (`timeout`) أقل من عشر.\n- **معالج الإشارة يضيف إلى قائمة ولا يلمس قفلاً.** يحذّر توثيق بايثون من ذلك، فقد يعلق البرنامج. و`threading.Event` في داخله قفل.\n\nومن يوقظ البرنامج نفسه إن سقط؟ `restart: unless-stopped` من الأسبوع 24. ومن يخبرك أن الجهاز كله مطفأ؟ عين من الخارج، كما تعلمت هناك.',
        'The program has three parts: it listens to the news, writes into the sheet at Google, and sends the messages. We closed the sheet for twenty minutes, and tried three loops:\n\n- **No `try`:** the whole program fell at minute 10, and with it the ear that hears Huda.\n- **`except: pass`:** it stayed alive, but it knocked at a closed door 1,200 times, without one line in the log. This is how services come to block your account, and how nobody finds out.\n- **A pause that grows, and each part has its own:** 11 tries, 11 lines, and the ear missed nothing. The price: the sheet was back three and a half minutes after the service was.\n\nThis is `stay.py`. It also answers a second question: **how does it stop?** Each upgrade stops the program. `docker stop` sends the signal `SIGTERM`, waits, and then kills it. The documentation of Docker says that it waits for 10 seconds, but on our computer, with Docker Desktop, it was less than four. So write the time down yourself: the line `stop_grace_period: 15s` under the service in `compose.yaml`. Then:\n\n- **The signal is only written down**, and the loop asks for it between two parts. A message that went out gets its number saved before the end, and no row stays on `sending`.\n- **No part takes longer than 10 seconds**, which leaves enough of that time for saving. “Hold the line for 50 seconds”, from day three, does not fit into one loop. Make it `wait=5`, and give each line a `timeout` below ten.\n- **The signal handler adds to a list, and touches no lock.** The documentation of Python warns of that, as the program might hang. And a `threading.Event` has a lock inside.\n\nWho wakes the program itself if it falls? `restart: unless-stopped`, from week 24. And who tells you that the whole computer is off? An eye from outside, as you learned there.'),
      `"""One hour of a program with three parts. From minute 10 to minute 30 the sheet is closed."""
from collections import Counter


def parts(clock, seen):
    """Each part does one small thing. \`clock\` is a list with one number, so this hour takes no time."""
    def sheet():
        if 600 <= clock[0] < 1800:
            seen["in vain"] += 1
            raise ConnectionError("the sheet is closed")
        if clock[0] >= 1800:
            seen.setdefault("back", clock[0])
    return {"listen": lambda: seen.update(["listened"]), "sheet": sheet, "send": lambda: None}


def no_try(clock, seen):
    while clock[0] < 3600:
        for part in parts(clock, seen).values():
            part()
        clock[0] += 1


def try_and_pass(clock, seen):
    while clock[0] < 3600:
        for part in parts(clock, seen).values():
            try:
                part()
            except Exception:
                pass
        clock[0] += 1


def a_pause_that_grows(clock, seen):
    """Each part has a pause of its own: 2, 4, 8 … seconds, and five minutes at most."""
    due, failed = Counter(), Counter()
    while clock[0] < 3600:
        for name, part in parts(clock, seen).items():
            if clock[0] < due[name]:
                continue
            try:
                part()
                failed[name] = 0
            except Exception:
                failed[name] += 1
                seen["lines in the log"] += 1
                due[name] = clock[0] + min(300, 2 ** failed[name])
        clock[0] += 1


for loop in (no_try, try_and_pass, a_pause_that_grows):
    clock, seen = [0], Counter()
    try:
        loop(clock, seen)
        end = f"the sheet is back at {seen['back'] // 60}:{seen['back'] % 60:02}"
    except ConnectionError as error:
        end = f"gone since minute {clock[0] // 60}: {error}"
    print(f"{loop.__name__}: {end}\\n   listened {seen['listened']} times, asked {seen['in vain']} times in vain, lines in the log: {seen['lines in the log']}")`,
      B('برنامج حجوزات يسأل خدمة الدفع في حلقة بلا انتظار، وفيها `except: pass`. أُغلقت الخدمة ساعتين في الليل للصيانة، فوصلها منه 400,000 طلب. في الصباح عادت الخدمة، وحساب الشركة محظور.', 'A booking program asked the payment service in a loop without a pause, and with an `except: pass`. The service was closed for two hours at night, for maintenance, and got 400,000 requests from it. In the morning the service was back, and the account of the company was blocked.'), { run: 1 }),
    L(B('قبل أن يبدأ: من أنا؟', 'Before it starts: who am I?'),
      B('نُسخ ملف `.env` من جهاز التجارب إلى الخادم. بدأ البرنامج، وسأل Telegram فأجاب، ولا سطر أحمر في السجل. لكن الرسائل تخرج من **بوت التجارب**، وهدى أسكتته منذ شهر. سؤال «هل تجيب الخدمة؟» جوابه نعم. والسؤال الصحيح: **«من أنا عندك؟»**، ومعه الجواب الذي ننتظره.\n\nهذا هو `check.py`: أسئلة، وأمام كل سؤال جوابه. والسؤال لا يغيّر شيئاً، فاسأل كما تشاء:\n\n- **من نحن** عند كل خدمة: `who` من الأيام الماضية.\n- **هل الجدول كما نظن؟** أعمدة نحتاج إليها ولا نجدها. يغيّر الناس الأسماء بحسن نية.\n- **هل ساعتنا صحيحة؟** إن أخطأت خمس دقائق رفضنا كل ضغطة من Slack، ولا تعطي Google تصريحاً لساعة خاطئة. وكل جواب من خادم يحمل وقته في الترويسة `Date`، فلا تحتاج إلى خدمة أخرى.\n\n**والجواب السيئ نوعان**، وهذا قلب الدرس:\n\n- **خطأ:** حساب آخر، أو مفتاح مرفوض، أو عمود ناقص. لا تبدأ. قل ما الخطأ، واخرج بالرمز 1. هذا هو **fail fast**: أن يسقط أمام عينيك خير من أن يعمل خطأً طوال الليل.\n- **مغلق الآن:** الخدمة لا تجيب. ابدأ، وسيأتي دورها. بعد انقطاع الكهرباء يقوم جهازك قبل الإنترنت، ومن ينتظر كل الخدمات لا يبدأ أبداً.\n\nواسأل الأسئلة نفسها كل صباح، فقد يتغيّر عمود والبرنامج يعمل.',
        'Somebody copied the `.env` of the test computer to the server. The program started, asked Telegram and got an answer, and there is no red line in the log. But the messages leave from the **test bot**, and Huda muted that one a month ago. “Does the service answer?” Yes, it does. The right question is **“who am I to you?”**, together with the answer that we expect.\n\nThis is `check.py`: questions, and next to each one its answer. A question changes nothing, so ask as often as you like:\n\n- **Who are we** at each service: `who`, from the last days.\n- **Is the sheet as we think?** Columns that we need, and do not find. People give things new names, and mean well.\n- **Is our clock right?** If it is five minutes off, we refuse each press that comes from Slack, and Google gives no pass to a clock that is wrong. Each answer of a server has its time in the header `Date`, so you need no other service for this.\n\n**There are two kinds of bad answers**, and this is the heart of the lesson:\n\n- **Wrong:** another account, a key that is refused, a missing column. Do not start. Say what is wrong, and end with the exit code 1. This is **fail fast**: to fall before your eyes is better than to do the wrong thing all night.\n- **Closed at the moment:** the service does not answer. Start, and its turn will come. After a power cut your computer is up before the internet is, and whoever waits for all services never starts.\n\nAsk the same questions each morning. A column can change while the program is running.'),
      `"""Five mornings, before the start. Everybody answers. But is it the right one who answers?"""


class Refused(Exception): ...
class Later(Exception): ...


def check(questions):
    """{what: (the question, the answer that we expect)}. Returns what is wrong, and what nobody can say at the moment."""
    wrong, closed = [], []
    for what, (question, expected) in questions.items():
        try:
            found = question()
        except Refused as error:
            wrong.append(f"{what}: {error}")
        except Later as error:
            closed.append(f"{what}: {error}")
        else:
            if found != expected:
                wrong.append(f"{what}: {found}, and not {expected}")
    return wrong, closed


def questions(telegram="price_play_bot", slack="price_assistant", columns=("sku", "name", "price", "lowest"), late=0):
    def who_in_slack():
        if slack is None: raise Later("slack.com cannot be reached")
        if slack == "": raise Refused("auth.test: invalid_auth")
        return slack
    return {"Telegram": (lambda: telegram, "price_play_bot"),
            "Slack": (who_in_slack, "price_assistant"),
            "columns that are missing": (lambda: sorted({"sku", "price", "lowest"} - set(columns)), []),
            "our clock": (lambda: "right" if abs(late) <= 60 else f"{late} seconds late", "right")}


for morning, world in {
        "Sunday": {},
        "Monday: somebody copied the .env of the test computer": {"telegram": "price_test_bot"},
        "Tuesday: Huda gave a column a nicer name": {"columns": ("sku", "name", "price (SAR)", "lowest")},
        "Wednesday: Slack is closed": {"slack": None},
        "Thursday: a new computer, and nobody set its clock": {"late": 420}}.items():
    wrong, closed = check(questions(**world))
    print(f"{morning}\\n   {'DO NOT START' if wrong else 'start'}", *wrong, *closed, sep="\\n   ")`,
      B('لم تصل تذكيرات المواعيد إلى مرضى العيادة أسبوعين، والتقرير اليومي يقول: «أُرسلت 60». كانت كلها تصل إلى قناة التجارب، ولا أحد فيها.', 'For two weeks the patients of a clinic got no reminders, and the daily report said “60 sent”. All of them had gone to the test channel, and nobody was in it.'), { run: 1 }),
    L(B('زر يوقفه، وورقة لمن يسهر', 'A switch, and a sheet for the night'),
      B('الثالثة فجراً، والبرنامج يرسل أسعاراً مجنونة. هدى مستيقظة، وأنت في طائرة. ماذا تستطيع هدى أن تفعل؟ إن لم يكن هناك زر فستُسكت البوت، ولن يُقرأ منه سؤال بعد اليوم.\n\nلذلك هناك **زر**: كلمة `/stop` للبوت فيسكت، و`/go` فيعود. اسمه **kill switch**. وأين مكانه في البرنامج؟\n\n- **بلا زر:** 8 رسائل مجنونة.\n- **في أول الحلقة:** `if paused: continue`. وقف البرنامج كله، ومعه الأذن. كتبت هدى `/go` ولم يسمعها أحد، وضاع جواب سامي.\n- **قبل الباب الأخير:** لا يخرج شيء، وما يدخل يُحفظ. عاد بكلمة، ووصلت «صباح الخير»، وسقطت الأسعار المجنونة وحدها، لأن وقتها فات.\n\nفالقاعدة: **أوقف ما يغيّر عالم الناس**، أي الرسائل والكتابة في الجدول، ولا توقف السمع. واحفظ حال الزر في القاعدة، وإلا أعادته أول ترقية. ولا يستعمله إلا من تعرفه: كتب غريب `/go` في 3:30، ولم يحدث شيء.\n\n**والورقة** هي `RUNBOOK.md` التي بدأتها في الأسبوع 24. والجديد ترتيبها: **بكلمات من يتصل بك**، لا بأسماء ملفاتك. «البوت لا يرد»، وليس «خطأ في `listen`». هذا هو **symptom**: ما يراه الناس. ثم: أين أنظر، وماذا أفعل، و**كيف أعرف أنه صار بخير؟** ينسى الجميع هذا العمود، وبدونه يُصلح الناس ما ليس مكسوراً.\n\nوعندك الآن خدمات للتجربة، فتستطيع أن تكسر ما تشاء ولا يتضرر أحد: مفتاح مُلغى، وجدول لم يعد مشاركاً، وقناة مغلقة. خمس دقائق كل شهر مع من لم يكتب البرنامج، واكتب التاريخ في آخر الورقة.',
        'It is three in the morning, and the program sends mad prices. Huda is awake, and you are on a plane. What can Huda do? If you have given nobody a switch, Huda mutes the bot, and no question of it is ever read again.\n\nSo there is a **switch**: one writes `/stop` to the bot and it is silent, and `/go` brings it back. It is called a **kill switch**. And what is its place in the program?\n\n- **No switch:** 8 mad messages.\n- **At the top of the loop:** `if paused: continue`. The whole program stood still, and the ear with it. Huda wrote `/go`, and nobody heard it. The answer of Sami was lost.\n- **Before the last door:** nothing goes out, and what comes in is kept. One word brought it back, “Good morning” arrived, and the mad prices fell away by themselves, as their time was over.\n\nSo the rule is: **stop what changes the world of people**, the messages and the writing into the sheet, and never the listening. Keep the state of the switch in the database, or the next upgrade turns it on again. And only somebody you know may use it: a stranger wrote `/go` at 3:30, and nothing happened.\n\n**The sheet** is the `RUNBOOK.md` that you began in week 24. What is new is its order: **in the words of those who call you**, and not by the names of your files. “The bot does not answer”, and not “an error in `listen`”. This is the **symptom**: what people see. Then: where do I look, what do I do, and **how do I know that it is good again?** Everybody forgets this last column, and without it people repair what is not broken.\n\nAnd now you have services for practice, so you can break what you like, and nobody is hurt: a key that was cancelled, a sheet that is no longer shared, a channel that was closed. Five minutes each month, with somebody who did not write the program, and the date goes to the end of the sheet.'),
      `"""A switch on the phone of Huda. In which place of the program does it belong?"""
NEWS = {3.0: ("Huda", "/stop"), 3.5: ("a stranger", "/go"), 4.0: ("Sami", "yes to Q-7"), 7.5: ("Huda", "/go")}     # the hour, who, and what


def night(switch):
    """One round each half hour, from 1:00 to 9:00. Until 5:00 a broken page gives a mad price each time."""
    paused, waiting, came, kept = False, [], [], []
    for half in range(2, 19):
        hour = half / 2
        if switch == "at the top" and paused:
            continue                                                    # the whole program sleeps
        if hour in NEWS:                                                # 1. listen
            who, text = NEWS[hour]
            if text not in ("/stop", "/go"):
                kept.append(f"{who}: {text}")
            elif who == "Huda" and switch != "none":
                paused = text == "/stop"
        if hour < 5:                                                    # 2. work: the text, and how long anybody needs it
            waiting.append(("Chair: 9 SAR?", hour + 2))
        if hour == 7:
            waiting.append(("Good morning", 11))
        if switch == "before the last door" and paused:
            continue                                                    # 3. send: this door is shut, and no other
        came += [(hour, text) for text, until in waiting if hour <= until]
        waiting = []
    return paused, came, kept


for switch in ("none", "at the top", "before the last door"):
    paused, came, kept = night(switch)
    print(f"{switch}:\\n   mad messages: {sum('SAR' in text for _, text in came)}, good morning at: {[hour for hour, text in came if text == 'Good morning']}",
          f"the answer of Sami: {'kept' if kept else 'LOST'}", f"at 9:00 it {'still sleeps' if paused else 'works'}", sep="\\n   ")`,
      B('خصم خاطئ في متجر: كل من ترك شيئاً في السلة وصله «خصم 90%». عرف موظف الليل الخطأ في دقيقتين، ولم يعرف كيف يوقفه. اتصل بالمبرمج 11 مرة، والهاتف صامت. خرجت في تلك الليلة 2,300 رسالة.', 'A wrong discount at a shop: everybody who had left something in the basket was told “90% off”. The night shift understood it within two minutes, and did not know how to stop it. They called the programmer 11 times, and the phone was on silent. 2,300 messages went out that night.'), { run: 1 }),
    L(B('كودك لم يتغيّر، والعالم تغيّر', 'Your code is the same, and the world is not'),
      B('نجحت كل الاختبارات يوم التسليم، ولم يلمس أحد الكود. وبعد ثمانية أشهر توقف. ما الذي تغيّر؟ واحد من أربعة:\n\n- **شيء له تاريخ:** مفتاح، أو نطاق، أو بطاقة دفع. أعطه سطراً في `ENDS.toml`، ومعه اسم إنسان وما يجب فعله. يظهر في رسالة الصباح قبل شهر، ولا يختفي حتى يكتب أحد تاريخاً جديداً. أما التذكير في هاتفك فيذهب معك يوم تترك العمل.\n- **إنسان ذهب:** لا يكتب أحد تاريخ ذلك، لكن البرنامج يرى من صمت. لم يقرر سامي شيئاً منذ 61 يوماً، ورقمه ما زال يستطيع أن يطلب 20 كرسياً. فاسأل. ولمن الجدول نفسه؟ إن كان في حساب موظف فقد يُحذف مع حسابه، إلا إن نُقل قبل ذلك.\n- **الخدمة أعلنت شيئاً:** لكل خدمة صفحة تغييرات، وعناوينها في التحدي. اقرأها مرة في الشهر، ثم اسأل الخدمة الحقيقية أسئلة اليوم الرابع.\n- **المكتبات:** يجمّدها `uv.lock`، فلا يتغيّر شيء تحتك. لكن تجميد سنة كاملة يجعل الترقية مخيفة. اجعلها في يوم ثابت كل شهر: ‏`uv lock --upgrade`، ثم الاختبارات، ثم قناة التجارب، ثم الناس.\n\n**مثال حقيقي من هذا الأسبوع.** كتب فريق Pydantic أن العمل على `httpx` قلّ، فأكمله باسم `httpx2`. هل ننتقل؟ غيّرنا في أدوات الأيام الأربعة سطراً واحداً في كل ملف، `import httpx2 as httpx`، فنجح 28 اختباراً، وطبعت برامج التجربة الأربعة الشيء نفسه. صار القرار سهلاً، لأن عندنا شكلاً صغيراً واختبارات. (وبقينا هنا على `httpx`، فهي تعمل، وهي ما ستجده في أكثر المشاريع.)',
        'All tests passed on the day of the hand-over, and nobody has touched the code. Eight months later it stopped. What has changed? One of four things:\n\n- **Something with a date:** a key, a domain, a payment card. Give it a line in `ENDS.toml`, with the name of a person and what is to be done. It shows in the morning message a month before, and does not go away until somebody has written a new date. The reminder in your phone leaves together with you.\n- **A person who has left:** nobody writes that date down, but the program can see who is silent. Sami has not decided anything for 61 days, and the id of Sami can still order 20 chairs. So ask. And whose is the sheet itself? If it is in the account of an employee, it may be deleted with the account, unless it was moved before.\n- **The service has announced something:** each service has a page of changes, and the addresses are in the challenge. Read them once a month, and then ask the real service the questions of day four.\n- **The libraries:** `uv.lock` freezes them, so nothing changes under you. But after a whole year of that, an upgrade is something to be afraid of. Do it on a fixed day each month: `uv lock --upgrade`, then the tests, then the test channel, then the people.\n\n**A real example from this week.** The team of Pydantic wrote that there was less work on `httpx`, and so they continue it under the name `httpx2`. Do we move? In the tools of the first four days we changed one line in each file, `import httpx2 as httpx`. 28 tests passed, and the four programs for practice printed the same as before. The decision became easy, as we have a small shape and tests. (Here we stay with `httpx`: it works, and it is what you will find in most projects.)'),
      `"""What ends soon, and who is still there? The program asks itself, each morning."""
import tomllib
from datetime import date

ENDS = """
[[thing]]
what = "the key of the service account at Google"
ends = 2027-04-03
who = "Sara"
todo = "KEYS.md, how to change one"

[[thing]]
what = "the address desk.example"
ends = 2027-03-10
days = 60
who = "Omar"
todo = "pay the bill, and write the new day here"
"""
PRESSED = {"Huda": [date(2027, 1, 4), date(2027, 2, 20), date(2027, 3, 28)], "Sami": [date(2027, 1, 12)]}       # who may decide, and when they did


def ending(text, today):
    """From \`days\` before the end there is a line, and it stays until somebody writes a new day."""
    lines = []
    for thing in sorted(tomllib.loads(text)["thing"], key=lambda thing: thing["ends"]):
        left = (thing["ends"] - today).days
        if left <= thing.get("days", 30):
            lines.append(f"{thing['what']}: {f'{left} days left' if left >= 0 else f'ended {-left} days ago'}. {thing['who']}: {thing['todo']}")
    return lines


def silent(pressed, today, days=60):
    """Nobody writes down the day on which a colleague leaves. But the program can see who is silent."""
    lines = []
    for name, when in pressed.items():
        past = [(today - day).days for day in when if day <= today]
        if past and min(past) >= days:
            lines.append(f"{name} may decide, and has not done so for {min(past)} days. Still with us?")
    return lines


for today in (date(2027, 1, 5), date(2027, 1, 12), date(2027, 3, 14), date(2027, 4, 5)):
    print(today, *(ending(ENDS, today) + silent(PRESSED, today) or ["nothing"]), sep="\\n   ")`,
      B('بقي نطاق المتجر عشر سنوات باسم مبرمج سابق. ذهبت رسائل التجديد إلى بريد لا يفتحه أحد، وانتهى النطاق في أول أيام العيد. توقف الموقع والبريد والبوت في ساعة واحدة.', 'For ten years the domain of a shop was in the name of a former programmer. The notices about the renewal went to a mailbox that nobody opens, and the domain ended on the first day of Eid. The website, the mail and the bot stopped within one hour.'), { run: 1 })
  ],
  practice: [
    P('في المثال الأول اجعل `is_it_seven` تنظر إلى ساعة خادم على UTC: `(here - timedelta(hours=3)).strftime("%H:%M") == "07:00"`.', 'In the first example let `is_it_seven` look at the clock of a server on UTC: `(here - timedelta(hours=3)).strftime("%H:%M") == "07:00"`.', 'العاشرة في الرياض، ومرتين، وكل يوم إلا الأربعاء. لا خطأ في الكود، والخطأ في سؤال لم يُسأل: ساعة من؟', 'Ten o’clock in Riyadh, twice, and on each day but Wednesday. There is no error in the code. The error is a question that nobody asked: whose clock?'),
    P('في المثال الثاني اجعل أطول انتظار ساعة: `min(3600, 2 ** failed[name])`.', 'In the second example let the longest pause be an hour: `min(3600, 2 ** failed[name])`.', 'عاد الجدول في 44:06 بدل 33:30، ووفّرنا محاولة واحدة. لذلك لكل انتظار يكبر حد: خمس دقائق هنا.', 'The sheet was back at 44:06 and not at 33:30, and we saved one try. That is why each pause that grows has a limit: five minutes here.'),
    P('في المثال الثالث أضف صباحاً: `"Friday: the key was cancelled": {"slack": ""}`.', 'In the third example add a morning: `"Friday: the key was cancelled": {"slack": ""}`.', '`DO NOT START` ثم `Slack: auth.test: invalid_auth`. الخدمة نفسها يوم الأربعاء لم تمنع البداية. الفرق بين `Refused` و`Later`.', '`DO NOT START`, and then `Slack: auth.test: invalid_auth`. On Wednesday the same service did not stop the start. That is the difference between `Refused` and `Later`.'),
    P('في المثال الرابع أعطِ الأسعار المجنونة نصف يوم: `hour + 12` مكان `hour + 2`.', 'In the fourth example give the mad prices half a day: `hour + 12` in place of `hour + 2`.', 'مع الزر في مكانه الصحيح: 8 رسائل مجنونة. الأربع التي أوقفها الزر خرجت كلها في 7:30. الزر يؤخّر العاصفة، و`until` يُنهيها.', 'With the switch in its right place: 8 mad messages. The four that it had held up all went out at 7:30. The switch delays the storm, and `until` ends it.'),
    P('في المثال الخامس دفع عمر الفاتورة. اكتب `ends = 2028-03-10`.', 'In the fifth example Omar has paid the bill. Write `ends = 2028-03-10`.', 'اختفى سطر النطاق من كل الأيام، ولم يكن هناك طريق آخر لإسكاته. من دفع ونسي أن يكتب، ذكّره البرنامج غداً.', 'The line about the address is gone from all days, and there was no other way to silence it. Whoever pays and forgets to write it down is reminded tomorrow.'),
    P('ضع `clock.py` و`stay.py` و`check.py` مع أدوات الأيام الأربعة. على Windows نفّذ `uv add tzdata`، ففيها أسماء المناطق الزمنية. ثم شغّل `python try_night.py`، ثم `python try_night.py --stop`، واضغط Ctrl+C وهو يقول `sending ...`.', 'Put `clock.py`, `stay.py` and `check.py` next to the tools of the four days. On Windows run `uv add tzdata`, which has the names of the time zones. Then run `python try_night.py`, then `python try_night.py --stop`, and press Ctrl+C while it says `sending ...`.', 'أربع رسائل في خمسة أيام. وصلت رسالة الثلاثاء بعد 08:10 بقليل، لأن Telegram كان مغلقاً. وعند الإيقاف: `... sent` أولاً، ثم `stopped, and nothing is half done`.', 'Four messages in five days. The one of Tuesday came a little after 08:10, as Telegram was closed. And at the stop: first `... sent`, and then `stopped, and nothing is half done`.')
  ],
  drills: [
    D(B('يُكتب تقرير الأسبوع يوم الأحد من الساعة 08:00. وإن كان الجهاز مطفأً كُتب متأخراً، في أي وقت من الأسبوع نفسه، ومرة واحدة. اكتب `weekly(done, here)`: ‏`done` مجموعة (`set`) فيها تواريخ الآحاد التي كُتب تقريرها، و`here` وقت الناس الآن (`datetime`). أعد تاريخ الأحد إن حان وقت تقريره ولم يُكتب، وإلا `None`. الأسبوع من الأحد إلى السبت.', 'The report of the week is written on Sunday, from 08:00 on. If the computer was off, it is written late, at any time in the same week, and once. Write `weekly(done, here)`: `done` is a `set` with the dates of the Sundays whose report is written, and `here` is the time of the people now (a `datetime`). Return the date of the Sunday if its report is due and not written, and otherwise `None`. A week goes from Sunday to Saturday.'),
      `def weekly(done, here):
    if here.strftime("%a %H:%M") == "Sun 08:00":
        return here.date()`,
      { test: `from datetime import date, datetime, timedelta
sunday = date(2027, 1, 3)
assert weekly(set(), datetime(2027, 1, 3, 7, 59)) is None
for here in (datetime(2027, 1, 3, 8), datetime(2027, 1, 3, 8, 0, 40), datetime(2027, 1, 4, 3), datetime(2027, 1, 9, 23, 59)):
    assert weekly(set(), here) == sunday, here
    assert weekly({sunday}, here) is None, here
assert weekly(set(), datetime(2027, 1, 10, 7)) is None, "last week is over, and this one begins at 08:00"
assert weekly({sunday}, datetime(2027, 1, 10, 8)) == date(2027, 1, 10)
found = weekly(set(), datetime(2026, 12, 28, 12))
assert type(found) is date and found == date(2026, 12, 27), found
done, written, here = {date(2026, 12, 27)}, [], datetime(2027, 1, 1)
while here < datetime(2027, 2, 1):
    if here.day not in (3, 4) and (day := weekly(done, here)):      # two days without power
        done.add(day)
        written.append(f"{here:%a %d}")
    here += timedelta(minutes=7)
assert written == ["Tue 05", "Sun 10", "Sun 17", "Sun 24", "Sun 31"], written` },
      [B('كم يوماً مضى منذ الأحد؟ ‏`(here.weekday() + 1) % 7`، لأن الإثنين عند بايثون هو 0.', 'How many days ago was Sunday? `(here.weekday() + 1) % 7`, as Monday is 0 in Python.'), B('ثم قارن `here` بـ `datetime.combine(sunday, time(8))`، وانظر في `done`.', 'Then compare `here` with `datetime.combine(sunday, time(8))`, and look into `done`.')],
      `from datetime import datetime, time, timedelta

def weekly(done, here):
    sunday = here.date() - timedelta(days=(here.weekday() + 1) % 7)
    if here < datetime.combine(sunday, time(8)) or sunday in done:
        return None
    return sunday`),
    D(B('اكتب `class Patience` لجزء يسقط. ‏`Patience(most)`. و`ready(now)` تقول هل نجرّب الآن. و`failed(now, seconds=0)` بعد كل سقوط: الانتظار 2 ثم 4 ثم 8، ضعف ما قبله، و`most` على الأكثر. وإن قالت الخدمة كم ننتظر (`seconds`) فلا ننتظر أقل من ذلك، ولو زاد على `most`. و`worked()` بعد النجاح: يبدأ العد من جديد.', 'Write `class Patience` for a part that fails. `Patience(most)`. `ready(now)` says whether we try now. `failed(now, seconds=0)` comes after each failure: the pause is 2, then 4, then 8, twice the one before, and `most` at the highest. If the service has said how long to wait (`seconds`), we do not wait for less, even if it is more than `most`. `worked()` comes after a success: the count begins again.'),
      `class Patience:
    def __init__(self, most):
        self.most = most

    def ready(self, now):
        return True

    def failed(self, now, seconds=0):
        pass

    def worked(self):
        pass`,
      { test: `part, other, tries = Patience(60), Patience(60), []
assert part.ready(0) and part.ready(5000), "nothing has failed yet"
for now in range(400):
    if part.ready(now):
        tries.append(now)
        part.failed(now)
assert tries == [0, 2, 6, 14, 30, 62, 122, 182, 242, 302, 362], tries
assert other.ready(0), "each part has a pause of its own"
assert part.ready(422)
part.worked()
assert part.ready(422)
part.failed(500)
assert not part.ready(501) and part.ready(502), "after a success the first pause is 2 again"
part.failed(502, seconds=90)
assert not part.ready(591) and part.ready(592), "the service said 90"
part.failed(592, seconds=1)
assert not part.ready(599) and part.ready(600), "the third pause is 8, even if the service says 1"
for _ in range(3000):
    part.failed(1000)
assert not part.ready(1059) and part.ready(1060)` },
      [B('احفظ شيئين: كم مرة سقط (`self.times`)، ومتى يحين دوره (`self.due`).', 'Keep two things: how often it has failed (`self.times`), and when its turn comes (`self.due`).'), B('‏`self.due = now + max(seconds, min(self.most, 2 ** self.times))`.', '`self.due = now + max(seconds, min(self.most, 2 ** self.times))`.')],
      `class Patience:
    def __init__(self, most):
        self.most = most
        self.times, self.due = 0, 0

    def ready(self, now):
        return now >= self.due

    def failed(self, now, seconds=0):
        self.times += 1
        self.due = now + max(seconds, min(self.most, 2 ** self.times))

    def worked(self):
        self.times = 0`),
    D(B('يحمل كل جواب وقت الخادم: `Date: Fri, 01 Jan 2027 04:03:15 GMT`. اكتب `ahead(headers, now)`: كم ثانية تسبق ساعتنا ساعة الخادم؟ ‏`headers` قاموس، وقد يُكتب الاسم `date` أو `DATE`. و`now` ثوانٍ كما تعطيها `time.time()`. أعد عدداً صحيحاً (`int`)، سالباً إن تأخرت ساعتنا. وأعد `None` إن غابت الترويسة أو لم تكن تاريخاً.', 'Each answer brings the time of the server: `Date: Fri, 01 Jan 2027 04:03:15 GMT`. Write `ahead(headers, now)`: by how many seconds is our clock ahead of the server? `headers` is a dictionary, and the name may be written `date` or `DATE`. `now` is in seconds, as `time.time()` gives it. Return a whole number (`int`), below zero if our clock is behind. Return `None` if the header is missing, or is not a date.'),
      `def ahead(headers, now):
    return 0`,
      { test: `from datetime import datetime, timezone
there = datetime(2027, 1, 1, 4, 3, 15, tzinfo=timezone.utc).timestamp()
answer = {"Content-Type": "text/html", "Date": "Fri, 01 Jan 2027 04:03:15 GMT"}
for off in (0, 420, -65, 86400):
    found = ahead(answer, there + off)
    assert found == off and type(found) is int, (off, found)
assert type(ahead(answer, there + 1.25)) is int
for name in ("date", "DATE"):
    assert ahead({name: answer["Date"]}, there + 5) == 5, name
for bad in ({}, {"Date": ""}, {"Date": "yesterday"}, {"Dates": answer["Date"]}):
    assert ahead(bad, there) is None, bad` },
      [B('`email.utils.parsedate_to_datetime` تقرأ هذا الشكل، وترفع `ValueError` إن لم يكن تاريخاً.', '`email.utils.parsedate_to_datetime` reads this form, and raises a `ValueError` if it is not a date.'), B('اجعل الأسماء كلها صغيرة أولاً: `{name.lower(): value for …}`.', 'First make all names small: `{name.lower(): value for …}`.')],
      `from email.utils import parsedate_to_datetime

def ahead(headers, now):
    small = {name.lower(): value for name, value in headers.items()}
    try:
        there = parsedate_to_datetime(small["date"])
    except (KeyError, TypeError, ValueError):
        return None
    return int(now - there.timestamp())`),
    D(B('اكتب `class Desk`، وفيه الزر. ‏`Desk(owners)`. و`hear(who, text)`: ‏`/stop` و`/go` من واحد في `owners` توقفه وتعيده، ومن غيره لا تفعل شيئاً. وكل نص آخر يُضاف إلى القائمة `kept` زوجاً `(who, text)`، ولو كان متوقفاً. و`write(text, until)` تضع رسالة في الانتظار. و`out(now)` تعيد قائمة النصوص التي تخرج الآن بترتيبها، ثم تنساها: لا شيء إن كان متوقفاً، ولا رسالة فات وقتها (`until < now`).', 'Write `class Desk`, with the switch in it. `Desk(owners)`. `hear(who, text)`: `/stop` and `/go` from somebody in `owners` stop it and bring it back, and from anybody else they do nothing. Any other text is added to the list `kept` as a pair `(who, text)`, even while it is stopped. `write(text, until)` lets a message wait. `out(now)` returns the list of the texts that go out now, in their order, and then forgets them: nothing while it is stopped, and no message whose time is over (`until < now`).'),
      `class Desk:
    def __init__(self, owners):
        self.owners, self.kept, self.waiting, self.stopped = owners, [], [], False

    def hear(self, who, text):
        if self.stopped:
            return
        if text == "/stop":
            self.stopped = True

    def write(self, text, until):
        self.waiting.append((text, until))

    def out(self, now):
        return [text for text, until in self.waiting]`,
      { test: `desk = Desk({"huda"})
desk.write("one", 10)
desk.write("two", 99)
assert desk.out(5) == ["one", "two"] and desk.out(6) == [], "each message goes out once"
desk.hear("huda", "/stop")
desk.write("mad", 10)
desk.write("good morning", 99)
desk.hear("sami", "yes")
desk.hear("somebody", "/go")
assert desk.out(7) == [], "only an owner can bring it back"
assert desk.kept == [("sami", "yes")], desk.kept
desk.hear("huda", "/go")
desk.hear("huda", "/go")                                            # twice does no harm
assert desk.out(20) == ["good morning"] and desk.out(21) == [], "the time of “mad” is over"
desk.write("just in time", 30)
assert desk.out(30) == ["just in time"]
desk.hear("sami", "/stop")
desk.write("still on", 99)
assert desk.out(31) == ["still on"] and desk.kept == [("sami", "yes")]` },
      [B('اسمع أولاً، مهما كان الحال: `self.stopped` لا مكان لها في أول `hear`.', 'Listen first, whatever the state is: `self.stopped` has no place at the top of `hear`.'), B('في `out`: إن كان متوقفاً فأعد `[]` **ولا تمسح** `self.waiting`.', 'In `out`: if it is stopped, return `[]`, and **do not empty** `self.waiting`.')],
      `class Desk:
    def __init__(self, owners):
        self.owners, self.kept, self.waiting, self.stopped = owners, [], [], False

    def hear(self, who, text):
        if text in ("/stop", "/go"):
            if who in self.owners:
                self.stopped = text == "/stop"
        else:
            self.kept.append((who, text))

    def write(self, text, until):
        self.waiting.append((text, until))

    def out(self, now):
        if self.stopped:
            return []
        waiting, self.waiting = self.waiting, []
        return [text for text, until in waiting if until >= now]`),
    D(B('اكتب `ending(things, today)`. كل شيء قاموس فيه `what` و`ends` (تاريخ)، وقد يكون فيه `days` (وإلا فهي 30). أعد قائمة أسطر، وأولها ما ينتهي أولاً: `"NAME: 12 days left"`، أو `"NAME: today"`، أو `"NAME: over for 3 days"`. وما بقي له أكثر من `days` لا يظهر. وإن جاء الاسم مرتين، لأن أحداً أضاف سطراً جديداً وترك القديم، فالتاريخ الأبعد وحده هو الذي يُحسب.', 'Write `ending(things, today)`. Each thing is a dictionary with `what` and `ends` (a date), and perhaps `days` (30 if it is not there). Return a list of lines, and the one that ends first is at the top: `"NAME: 12 days left"`, or `"NAME: today"`, or `"NAME: over for 3 days"`. What has more than `days` left does not show. If a name is there twice, because somebody has added a new line and left the old one, only the later date counts.'),
      `def ending(things, today):
    return [f"{thing['what']}: {(thing['ends'] - today).days} days left" for thing in things]`,
      { test: `from datetime import date
key = {"what": "key", "ends": date(2027, 4, 3)}
name = {"what": "domain", "ends": date(2027, 3, 10), "days": 60}
card = {"what": "card", "ends": date(2027, 12, 31)}
for today, right in ((date(2027, 1, 8), []), (date(2027, 1, 9), ["domain: 60 days left"]), (date(2027, 3, 3), ["domain: 7 days left"]), (date(2027, 3, 4), ["domain: 6 days left", "key: 30 days left"]), (date(2027, 3, 10), ["domain: today", "key: 24 days left"]),
                     (date(2027, 4, 6), ["domain: over for 27 days", "key: over for 3 days"])):
    found = ending([key, name, card], today)
    assert found == right, (today, found)
paid = {"what": "domain", "ends": date(2028, 3, 10), "days": 60}
for things in ([name, paid, key], [paid, key, name]):
    assert ending(things, date(2027, 3, 12)) == ["key: 22 days left"], "the bill is paid"
    assert len(things) == 3, "do not change the list"` },
      [B('اجمعها أولاً في قاموس من الاسم إلى الشيء، واترك الأبعد: `if name not in last or thing["ends"] > last[name]["ends"]`.', 'First put them into a dictionary from the name to the thing, and keep the later one: `if name not in last or thing["ends"] > last[name]["ends"]`.'), B('ثم رتّب: `sorted(last.values(), key=lambda thing: thing["ends"])`.', 'Then sort: `sorted(last.values(), key=lambda thing: thing["ends"])`.')],
      `def ending(things, today):
    last = {}
    for thing in things:
        name = thing["what"]
        if name not in last or thing["ends"] > last[name]["ends"]:
            last[name] = thing
    lines = []
    for thing in sorted(last.values(), key=lambda thing: thing["ends"]):
        left = (thing["ends"] - today).days
        if left <= thing.get("days", 30):
            lines.append(f"{thing['what']}: " + (f"{left} days left" if left > 0 else "today" if left == 0 else f"over for {-left} days"))
    return lines`)
  ],
  code: [
    C(B('`clock.py`: ما يجب أن يحدث مرة في اليوم', '`clock.py`: what has to happen once a day'), `"""clock.py: what has to happen once a day, in a program that never stops. A line in a table says that it was done."""
import sqlite3
from datetime import date, datetime, time, timedelta
from zoneinfo import ZoneInfo

TABLE = "CREATE TABLE IF NOT EXISTS daily (what TEXT NOT NULL, day TEXT NOT NULL, at REAL NOT NULL, PRIMARY KEY (what, day)) STRICT"


def due(db: sqlite3.Connection, what: str, start: time, end: time, zone: str, now: float) -> date | None:
    """Is it time for it? The day, or None: too early, done already, or too late for today. The time is that of the people, and not of the server."""
    here = datetime.fromtimestamp(now, ZoneInfo(zone))
    if not start <= here.time() <= end or db.execute("SELECT 1 FROM daily WHERE what = ? AND day = ?", (what, here.date().isoformat())).fetchone():
        return None
    return here.date()


def mark(db: sqlite3.Connection, what: str, day: date, now: float) -> None:
    """Call it inside the transaction of the work. If another copy of the program was faster, it raises an error, and our work goes back."""
    db.execute("INSERT INTO daily VALUES (?, ?, ?)", (what, day.isoformat(), now))


def gaps(db: sqlite3.Connection, what: str, today: date) -> list[str]:
    """The days before today on which it was not done, since the first time. Silence is not success."""
    done = {day for (day,) in db.execute("SELECT day FROM daily WHERE what = ?", (what,))}
    day, missing = date.fromisoformat(min(done, default=today.isoformat())), []
    while day < today:
        if day.isoformat() not in done:
            missing.append(day.isoformat())
        day += timedelta(days=1)
    return missing`, { show: 1 }),
    C(B('`stay.py`: حلقة لا يُسقطها جزء، وتقف بأدب', '`stay.py`: a loop that no part can end, and that stops politely'), `"""stay.py: a program that stays up. Each part gets its turn, a part that fails has to wait, and a stop ends the round and not the work."""
import logging
import signal
import time
from collections.abc import Callable


def stop_politely() -> Callable[[], bool]:
    """Ctrl+C, \`docker stop\` and the end of a service no longer tear the program off. They are only written down, and the loop asks: are we to stop?"""
    asked: list[int] = []                                                       # no Event here: a signal handler must not touch a lock
    for name in ("SIGINT", "SIGTERM", "SIGBREAK"):                              # SIGBREAK is Ctrl+Break, and only Windows has it
        if hasattr(signal, name):
            signal.signal(getattr(signal, name), lambda number, _: asked.append(number))
    return lambda: bool(asked)


def stay_up(parts: dict[str, Callable[[], object]], stop: Callable[[], bool], pause: float = 1,
            now: Callable[[], float] = time.monotonic, sleep: Callable[[float], object] = time.sleep) -> None:
    """A part does one small thing, and returns something true if there may be more to do. No part may take longer than a stop waits: \`stop_grace_period\` in compose.yaml."""
    due, failed = dict.fromkeys(parts, 0.0), dict.fromkeys(parts, 0)
    while not stop():
        busy = False
        for name, part in parts.items():
            if stop() or now() < due[name]:
                continue
            try:
                busy = bool(part()) or busy
                failed[name] = 0
            except Exception as error:                                          # this part waits, and the others go on
                failed[name] += 1
                wait = max(getattr(error, "seconds", 0), min(300, 2 ** min(failed[name], 9)))
                due[name] = now() + wait
                logging.warning("%s: %s: %s. Again in %.0f seconds", name, type(error).__name__, error, wait)
        if not busy:
            sleep(pause)`, { show: 1 }),
    C(B('`check.py`: أسئلة قبل البداية، وما سينتهي (يحتاج إلى `outside.py` و`sheets.py`)', '`check.py`: questions before the start, and what ends soon (it needs `outside.py` and `sheets.py`)'), `"""check.py: before each start, and once a day: is everybody there who should be, and what ends soon?"""
import tomllib
from collections.abc import Callable
from datetime import date
from email.utils import parsedate_to_datetime

import httpx

from outside import Outside, Refused, ask
from sheets import Sheets


def check(questions: dict[str, tuple[Callable[[], object], object]]) -> tuple[list[str], list[str]]:
    """{what: (the question, the answer that we expect)}. Returns what is wrong, and what nobody can say at the moment.
    Something is wrong: do not start. A service is only closed: start, and it will come back."""
    wrong, closed = [], []
    for what, (question, expected) in questions.items():
        try:
            found = question()
        except Refused as error:
            wrong.append(f"{what}: {error}")
        except Outside as error:
            closed.append(f"{what}: {error}")
        else:
            if found != expected:
                wrong.append(f"{what}: {found}, and not {expected}")
    return wrong, closed


def missing(sheets: Sheets, tab: str, needed: set[str]) -> list[str]:
    """The columns that our program needs, and that are not there. People give things new names."""
    rows = sheets.rows(tab)
    return sorted(needed - set(rows[0] if rows else []))


def clock(line: httpx.Client, now: float, most: float = 60) -> str:
    """Each answer of a server brings its own time with it. With a wrong clock we refuse each press from Slack, and Google gives us no pass."""
    off = now - parsedate_to_datetime(ask(line, "GET", "").headers["Date"]).timestamp()
    return "right" if abs(off) <= most else f"wrong by {off:+.0f} seconds"


def ending(text: str, today: date) -> list[str]:
    """ENDS.toml: all that ends on a day that we know. From \`days\` before that day there is a line, and it stays until somebody writes a new day."""
    lines = []
    for thing in sorted(tomllib.loads(text)["thing"], key=lambda thing: thing["ends"]):
        left = (thing["ends"] - today).days
        if left <= thing.get("days", 30):
            lines.append(f"{thing['what']}: {f'{left} days left' if left >= 0 else f'ended {-left} days ago'}. {thing['who']}: {thing['todo']}")
    return lines`, { show: 1 }),
    C(B('`try_night.py`: خمسة أيام في ثانية، ثم توقف حقيقي', '`try_night.py`: five days in a second, and then a stop for real'), `"""try_night.py: five days in a second, and then a stop for real.   python try_night.py"""
import logging
import sqlite3
import sys
import time as real
from datetime import datetime, time
from zoneinfo import ZoneInfo

import httpx

from clock import TABLE as DAILY
from clock import due, gaps, mark
from outbox import TABLE as MESSAGES
from outbox import post, send
from play_tg import PlayTelegram
from stay import stay_up, stop_politely
from tg import Telegram, telegram

ZONE = ZoneInfo("Asia/Riyadh")


def at(text: str) -> float:
    return datetime.fromisoformat(f"2027-01-{text}").replace(tzinfo=ZONE).timestamp()


class Watch:
    """A clock that we turn by hand, so a night takes no time."""
    now = at("03 06:00")

    def __call__(self) -> float:
        return self.now

    def sleep(self, seconds: float) -> None:
        self.now += seconds


watch = Watch()
play = PlayTelegram(started=(1001,), clock=watch)
ON = [("03 06:00", "04 06:50"), ("04 07:20", "06 06:00"), ("06 15:00", "07 23:00")]            # in between, the power is off
CLOSED = at("05 06:30"), at("05 08:10")                                                         # and here Telegram is


def line(request: httpx.Request) -> httpx.Response:
    if CLOSED[0] <= watch() < CLOSED[1]:
        raise httpx.ConnectError("closed", request=request)
    return play(request)


lines = {"telegram": Telegram(telegram("1:play", httpx.MockTransport(line)))}
db = sqlite3.connect(":memory:", autocommit=True)                                               # in a real program: a file
db.execute(DAILY)
db.execute(MESSAGES)


def morning() -> None:
    """The line for this day and the message stand in one transaction: both, or none of them."""
    if day := due(db, "morning", time(7), time(11), "Asia/Riyadh", watch()):
        db.execute("BEGIN IMMEDIATE")
        mark(db, "morning", day, watch())
        post(db, f"morning-{day}", "telegram:1001", f"Good morning. What do we order today, {day:%A}?", until=at(f"{day:%d} 11:00"))
        db.execute("COMMIT")


for start, end in ON:
    watch.now = at(start)
    stay_up({"morning": morning, "send": lambda: send(db, lines, watch())}, lambda: watch() >= at(end), 20, watch, watch.sleep)
for message in play.messages:
    print(f"{datetime.fromtimestamp(message['at'], ZONE):%a %H:%M:%S}  {message['text']}")
print("days without it:", gaps(db, "morning", datetime.fromtimestamp(watch(), ZONE).date()))

if "--stop" in sys.argv:
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(message)s")
    print("\\nNow for real. Press Ctrl+C while it is sending.")

    def slowly() -> None:
        logging.info("sending ...")
        real.sleep(3)
        logging.info("... sent")

    stay_up({"send": slowly}, stop_politely())
    logging.info("stopped, and nothing is half done")`, { show: 1 }),
    C(B('`RUNBOOK.md`: بكلمات من يتصل بك', '`RUNBOOK.md`: in the words of those who call you'), `# RUNBOOK: the price assistant. For whoever has the phone tonight. You do not need to know Python
**Stop it:** write /stop to the bot. Nothing goes out any more, and what comes in is kept. **Go on:** /go
**Who:** Huda decides about prices. Sara has the keys (KEYS.md). Omar knows the program, and the server.

| People say | Look here | Then do this | It is good again when |
|---|---|---|---|
| “The bot does not answer” | \`docker compose ps\` | Not “running”? \`docker compose up -d\`. It is running? \`docker compose logs --tail 20\` | /start gets an answer within 10 seconds |
| “No question came this morning” | the message of today in Slack, then \`python assistant.py --check\` | “Questions: 0”? Then nobody is cheaper. If not, the check says what is wrong. A key: KEYS.md. A column: give it its old name back | it says “All is well.”, and the question comes within five minutes |
| “It asks far too much” | /stop first. Then the page of the shop, with your own eyes | The page has changed? Take this shop out of the sheet, and write /go | the next question makes sense |
| “A price in the sheet is wrong” | the tab Log: who decided it, and when | Write the right one by hand. The program leaves it alone | it is still there tomorrow |
| “It is quiet in Slack” | the last lines of the log | “not_in_channel”? Write /invite @Price assistant in the channel | the message of today comes within ten minutes |

Nothing fits? /stop, write down what you see and the time, and call Omar. A wrong repair at night costs more than a quiet morning.

Practised: 2027-01-10, Sara, “the bot does not answer”, 4 minutes. What was missing: the name of the folder on the server.`, { show: 1, lang: 'text' })
  ],
  words: [
    W('grace period', 'المهلة بين طلب التوقف والقتل', 'the time between “please stop” and the kill', 'We set the grace period to 15 seconds.'),
    W('signal handler', 'دالة تُستدعى حين تصل إشارة', 'a function that is called when a signal arrives', 'The signal handler only adds a number to a list.'),
    W('fail fast', 'أن يسقط البرنامج في أوله إن كان شيء خطأً', 'to fall at the very start if something is wrong', 'Fail fast: with the wrong account the program does not start.'),
    W('kill switch', 'زر يوقف ما يخرج من البرنامج في الحال', 'a switch that stops at once what a program sends out', 'Huda used the kill switch at three in the morning.'),
    W('symptom', 'ما يراه الناس من المشكلة، وليس سببها', 'what people see of a problem, and not its cause', 'The symptom is a silent bot, and the cause is an old key.'),
    W('expiry date', 'اليوم الذي ينتهي فيه شيء', 'the day on which something ends', 'The expiry date of the domain is the tenth of March.')
  ],
  read: [
    R('Python: signal', 'https://docs.python.org/3/library/signal.html', 'اقرأ `Execution of Python signal handlers` و`Signals and threads`: متى يُستدعى المعالج، ولماذا لا يلمس قفلاً.', 'Read `Execution of Python signal handlers` and `Signals and threads`: when the handler is called, and why it must not touch a lock.'),
    R('Google SRE Book: Emergency Response', 'https://sre.google/sre-book/emergency-response/', 'اقرأ `What to Do When Systems Break`، ثم `Learn from the Past`. ثلاث حوادث عند Google، وما كُتب بعدها.', 'Read `What to Do When Systems Break`, and then `Learn from the Past`. Three emergencies at Google, and what they wrote down afterwards.')
  ],
  challenge: B('خذ برنامجاً لك يعمل كل يوم، واكتب له ثلاث أوراق. الأولى `RUNBOOK.md`: خمسة أسطر تبدأ بكلمات الناس، وفي آخر كل سطر كيف تعرف أنه صار بخير. والثانية `ENDS.toml`: كل ما له تاريخ عندك (النطاق، وبطاقة الدفع، والمفاتيح)، ومع كل شيء اسم إنسان. والثالثة موعد ثابت كل شهر: اقرأ صفحات التغييرات، وهي `docs.slack.dev/changelog` و`core.telegram.org/bots/api-changelog` و`developers.google.com/workspace/sheets/release-notes`، ثم `uv lock --upgrade`، ثم الاختبارات. وبعدها اكسره بيدك: افصل الإنترنت عشر دقائق، وغيّر اسم عمود، وأوقفه في وسط رسالة. واكتب بعد كل مرة: ماذا رأى الناس؟ وماذا قال السجل؟ وبعد كم دقيقة عرفت؟',
    'Take a program of yours that works each day, and write three papers for it. The first is a `RUNBOOK.md`: five lines that begin with the words of people, and each one ends with how you know that it is good again. The second is an `ENDS.toml`: all that you have with a date on it (the domain, the payment card, the keys), and each thing has the name of a person. The third is a fixed day each month: read the pages of changes, `docs.slack.dev/changelog`, `core.telegram.org/bots/api-changelog` and `developers.google.com/workspace/sheets/release-notes`, then `uv lock --upgrade`, then the tests. After that break it by hand: pull out the internet for ten minutes, give a column another name, and stop the program in the middle of a message. Each time write down what people saw, what the log said, and how many minutes it took until you knew.'),
  quiz: [
    Q(B('يسأل برنامجك في كل دورة: `if clock == "07:00"`. انقطعت الكهرباء من 06:50 إلى 07:20. ماذا يحدث؟', 'In each round your program asks: `if clock == "07:00"`. The power was off from 06:50 to 07:20. What happens?'),
      [B('يمر اليوم بلا عمل الصباح', 'The day goes by without the morning work'), B('يعمل فور عودة الكهرباء', 'It does the work as soon as the power is back'), B('يعمل مرتين في اليوم التالي', 'It does the work twice on the next day'), B('يتوقف برسالة خطأ واضحة', 'It stops with a clear error message')],
      B('لم ير البرنامج تلك الدقيقة. اسأل سؤالاً آخر: هل مرّت السابعة، ولا سطر لهذا اليوم؟', 'The program never saw that minute. Ask another question: is it after seven, and is there no line for today?')),
    Q(B('لماذا يُكتب سطر اليوم والرسالة في معاملة واحدة؟', 'Why are the line for the day and the message written in one transaction?'),
      [B('حتى لا يبقى أحدهما وحده', 'So that neither of them stands alone'), B('حتى تصير الكتابة أسرع', 'So that the writing takes less time'), B('لأن SQLite لا تقبل معاملتين', 'Because SQLite does not take two transactions'), B('حتى تخرج الرسالة قبل السطر', 'So that the message leaves before the line')],
      B('سطر بلا رسالة يوم ضائع مكتوب عليه «تمّ». ورسالة بلا سطر سؤال يتكرر بعد التشغيل التالي. فإما معاً وإما لا شيء.', 'A line without a message is a lost day that says “done”. A message without a line is asked again after the next start. So both of them, or neither.')),
    Q(B('يمسك جزء من حلقتك الخط مع Telegram خمسين ثانية، وفي `compose.yaml` السطر `stop_grace_period: 15s`. كتبت `docker compose stop`، فماذا يحدث؟', 'One part of your loop holds the line to Telegram for fifty seconds, and `compose.yaml` says `stop_grace_period: 15s`. You type `docker compose stop`. What happens?'),
      [B('يُقتل البرنامج بعد 15 ثانية', 'The program is killed after 15 seconds'), B('ينتظره Docker حتى ينتهي', 'Docker waits until it has finished'), B('يرفض Docker أن يوقفه', 'Docker refuses to stop it'), B('تضيع الإشارة ويكمل عمله', 'The signal is lost, and it goes on')],
      B('تنتهي المهلة المكتوبة، ثم تأتي `SIGKILL`، ولا يستطيع برنامج أن يعالجها. فاجعل كل جزء أقصر من المهلة.', 'The grace period in the file ends. Then comes `SIGKILL`, and no program can handle that. So make each part shorter than the grace period.')),
    Q(B('عند البداية: Telegram والجدول كما يجب، وSlack لا يجيب. ماذا يفعل البرنامج؟', 'At the start Telegram and the sheet are as they should be, and Slack does not answer. What does the program do?'),
      [B('يبدأ، وتنتظر رسائل Slack', 'It starts, and the messages for Slack wait'), B('لا يبدأ حتى يجيب الجميع', 'It does not start until all of them answer'), B('يبدأ، ويحذف رسائل Slack', 'It starts, and drops the messages for Slack'), B('يخرج بالرمز 1، ويخبر هدى', 'It ends with the exit code 1, and tells Huda')],
      B('الباب المغلق ليس خطأً عندنا، وسيُفتح. أما الحساب الخطأ فيمنع البداية، لأن الوقت لا يصلحه.', 'A closed door is not a mistake of ours, and it will open. A wrong account stops the start, as time does not repair it.')),
    Q(B('وضعت الزر في أول الحلقة: `if paused: continue`. كتبت هدى `/go` ولم يعد البرنامج. لماذا؟', 'You put the switch at the top of the loop: `if paused: continue`. Huda wrote `/go`, and the program did not come back. Why?'),
      [B('توقفت الأذن مع الباقي', 'The ear has stopped with the rest'), B('لا يقبل Telegram كلمة `/go`', 'Telegram does not take the word `/go`'), B('يحتاج الزر إلى دقيقة ليعمل', 'The switch needs a minute to work'), B('فات وقت الرسائل التي تنتظر', 'The time of the waiting messages is over')],
      B('من لا يسمع لا يسمع كلمة العودة أيضاً. فضع الزر قبل الباب الأخير: لا يخرج شيء، ويدخل كل شيء.', 'Whoever does not listen does not hear the word that brings it back. Put the switch before the last door: nothing goes out, and everything comes in.')),
    Q(B('جمّدت المكتبات بـ `uv.lock`، ولم ترقّها سنتين. ثم ظهرت ثغرة أمنية في إحداها. ما مشكلتك؟', 'You froze the libraries with `uv.lock`, and did not upgrade them for two years. Then a security hole was found in one of them. What is your problem?'),
      [B('ترقية سنتين في ليلة واحدة', 'Two years of upgrades in one night'), B('لا تعمل مكتبة عمرها سنتان', 'A library of that age does not work'), B('حُذفت الإصدارات القديمة من PyPI', 'The old versions were deleted from PyPI'), B('لا يقبل `uv` ملفاً بهذا العمر', '`uv` does not take a file of that age')],
      B('التجميد يحميك من المفاجأة، لا من الزمن. خطوة صغيرة كل شهر مع الاختبارات أسهل من قفزة وأنت مستعجل.', 'A freeze saves you from surprises, and not from time. A small step each month, with the tests, is easier than a big jump in a hurry.')),
    T(B('ماذا يطبع هذا؟\n\n```python\nprint([min(300, 2 ** n) for n in range(6, 11)])\n```', 'What does this print?\n\n```python\nprint([min(300, 2 ** n) for n in range(6, 11)])\n```'),
      ['[64, 128, 256, 300, 300]', '64, 128, 256, 300, 300', '64 128 256 300 300', '[64,128,256,300,300]'],
      B('ينتظر الجزء ضعف المدة في كل مرة، حتى الحد: خمس دقائق. وبعدها يسأل كل خمس دقائق، مهما طال الانقطاع.', 'The part waits twice as long each time, up to the limit of five minutes. After that it asks each five minutes, however long the cut is.'), null,
      'print([min(300, 2 ** n) for n in range(6, 11)])'),
    T(B('في أي ترويسة يحمل جواب الخادم وقته؟', 'In which header does the answer of a server bring its time?'),
      ['Date', 'Date:', 'the Date header', 'Date header'],
      B('‏`Date` مثل `Fri, 01 Jan 2027 04:03:15 GMT`. تقارنها بساعتك، فتعرف قبل البداية لماذا ستُرفض.', 'A `Date` such as `Fri, 01 Jan 2027 04:03:15 GMT`. Compare it with your clock, and you know before the start why you would be refused.')),
    O(B('اليوم يوم الترقية الشهري. رتّب الخطوات.', 'Today is the monthly day for upgrades. Put the steps in order.'),
      [B('اقرأ صفحات التغييرات عند الخدمات', 'Read the pages of changes of the services'), B('نفّذ `uv lock --upgrade`', 'Run `uv lock --upgrade`'), B('شغّل الاختبارات على خدمات التجربة', 'Run the tests with the services for practice'), B('اسأل الخدمة الحقيقية في قناة التجارب', 'Ask the real service, in the test channel'), B('شغّل النسخة الجديدة عند الناس', 'Start the new version for the people'), B('راقب السجل يوماً، واكتب التاريخ', 'Watch the log for a day, and write down the date')],
      B('من الأرخص إلى الأغلى: القراءة بلا ثمن، والاختبار دقيقة، والخطأ عند الناس يوم كامل.', 'From cheap to dear: reading costs nothing, a test costs a minute, and a mistake in front of people costs a whole day.'))
  ]
};
