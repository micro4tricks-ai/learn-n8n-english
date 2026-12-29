// Python week 20, day 3 — dates for reports: due dates, “last month” without mistakes, time zones, working days and holidays, and code whose clock you can set in a test.
// Checked 2026-12-30 on Python 3.14.10; the time zone example also in the page (it needs tzdata there and on Windows).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('التاريخ والوقت في التقارير', 'Dates and times in reports'),
  goal: B('تحسب «الشهر الماضي» و«بعد ثلاثين يوماً» و«خمسة أيام عمل» صحيحة، وتعرف في أي توقيت أنت، وتختبر كوداً يعتمد على اليوم.',
    'You work out “last month”, “in thirty days” and “five working days” correctly, know which time zone you are in, and test code that depends on today.'),
  learn: [
    L(B('حساب الأيام', 'Counting days'),
      B('**`date`** يوم، و**`datetime`** يوم وساعة، و**`timedelta`** مدة. تجمع وتطرح وتقارن:\n\n- `date.today() + timedelta(days=30)` موعد الاستحقاق.\n- `(due - today).days` كم يوماً بقي. وبالسالب إن فات.\n- `today > due` هل تأخرت؟\n\n**ولا يوجد `timedelta(months=1)`**، لأن الشهر ليس عدداً ثابتاً من الأيام. و«بعد شهر من 31 يناير» سؤال جوابه عند صاحب العمل: 28 فبراير، أم 3 مارس؟ اكتب القاعدة ثم الدالة.\n\n**بين النص والتاريخ:**\n\n- `date.fromisoformat("2027-01-04")` و`d.isoformat()` للملفات والبرامج.\n- `datetime.strptime("04/01/2027", "%d/%m/%Y").date()` لما كتبه الناس.\n- `f"{d:%d/%m/%Y}"` و`f"{d:%A}"` للعرض.\n\n**في الملفات والقواعد اكتب `2027-01-04` دائماً**: ترتيبه نصاً هو ترتيبه زمناً، ولا يخلط أحد اليوم بالشهر.\n\nواسم اليوم بـ `%A` يأتي بالإنجليزية. وللعربية قائمة من سبعة أسماء، والرقم من `d.weekday()`، والاثنين 0.',
        '**A `date`** is a day, a **`datetime`** a day and a time, and a **`timedelta`** a length of time. You add, subtract and compare:\n\n- `date.today() + timedelta(days=30)` is when it is due.\n- `(due - today).days` is how many days are left. It is negative when it has passed.\n- `today > due`: is it late?\n\n**There is no `timedelta(months=1)`**, as a month is no fixed number of days. “A month after the 31st of January” is a question whose answer is with the business: the 28th of February, or the 3rd of March? Write the rule, and then the function.\n\n**Between a text and a date:**\n\n- `date.fromisoformat("2027-01-04")` and `d.isoformat()` for files and programs.\n- `datetime.strptime("04/01/2027", "%d/%m/%Y").date()` for what people typed.\n- `f"{d:%d/%m/%Y}"` and `f"{d:%A}"` for showing.\n\n**In files and databases always write `2027-01-04`**: its order as a text is its order in time, and nobody mixes up the day and the month.\n\nThe name of the day with `%A` comes in English. For Arabic, use a list of seven names, with the number from `d.weekday()`, where Monday is 0.'),
      `from datetime import date, datetime, timedelta

invoice = date(2027, 1, 4)
due = invoice + timedelta(days=30)
today = date(2027, 2, 10)
print("due:", due, f"({due:%A})", "| late by", (today - due).days, "days")

typed = datetime.strptime("04/01/2027", "%d/%m/%Y").date()
print(typed == invoice, typed.isoformat(), f"{typed:%d %B %Y}")

texts = ["2027-10-01", "2027-02-01", "2026-12-31"]
print(sorted(texts), "- the order of the texts is the order of the days")
print(sorted(["01/10/2027", "01/02/2027", "31/12/2026"]), "- and here it is not")
print("leap year:", date(2028, 3, 1) - date(2028, 2, 28), "| ordinary:", date(2027, 3, 1) - date(2027, 2, 28))`,
      B('شهر = 30 يوماً. الاشتراك الذي بدأ في 31 يناير يتجدد في 2 مارس، ثم 1 أبريل، ثم 1 مايو، ويمشي مع الأيام.', 'A month = 30 days. A subscription that began on the 31st of January renews on the 2nd of March, then on the 1st of April and the 1st of May, and wanders off.'), { run: 1 }),
    L(B('«الشهر الماضي» بلا أخطاء', '“Last month” with no mistakes'),
      B('التقرير يعمل في أول الشهر عن الشهر الذي قبله. الحيلة: **ارجع إلى أول هذا الشهر، ثم خطوة يوم إلى الوراء.**\n\n```\nend = today.replace(day=1)                        # أول هذا الشهر\nstart = (end - timedelta(days=1)).replace(day=1)  # أول الشهر الماضي\n```\n\nيعمل في يناير (ديسمبر من السنة السابقة) وفي مارس (فبراير بأي طول)، بلا أي `if`.\n\n**والفترة نصف مفتوحة**: `start <= day < end`. البداية داخلة، والنهاية خارجة. لماذا؟\n\n- لا تحتاج إلى معرفة آخر يوم في الشهر.\n- طلب في 31 يناير الساعة 23:45 داخل. أما `day <= "2027-01-31"` مع عمود فيه ساعة، فتعني منتصف الليل، ويضيع آخر يوم كله. **أشهر خطأ في التقارير الشهرية.**\n- الفترات المتتالية لا تتداخل ولا تترك فراغاً: نهاية يناير بداية فبراير.\n\nوفي SQL كذلك: `WHERE day >= ? AND day < ?`.\n\nولعدد أيام الشهر: `calendar.monthrange(2028, 2)[1]` تعطي 29. وفي pandas يوجد `pd.Period("2027-01") - 1`.',
        'The report runs on the first of the month, about the month before. The trick: **go back to the first of this month, and then one day further.**\n\n```\nend = today.replace(day=1)                        # the first of this month\nstart = (end - timedelta(days=1)).replace(day=1)  # the first of last month\n```\n\nIt works in January (December of the year before) and in March (a February of any length), with no `if`.\n\n**The period is half open**: `start <= day < end`. The start is in, and the end is out. Why?\n\n- You do not need to know the last day of the month.\n- An order of the 31st of January at 23:45 is in. But `day <= "2027-01-31"` on a column that has a time means midnight, and the whole last day is lost. **It is the best-known mistake in monthly reports.**\n- Periods that follow each other do not overlap, and leave no gap: the end of January is the start of February.\n\nIt is the same in SQL: `WHERE day >= ? AND day < ?`.\n\nFor the number of days in a month: `calendar.monthrange(2028, 2)[1]` gives 29. In pandas there is `pd.Period("2027-01") - 1`.'),
      `from datetime import date, datetime, timedelta

def last_month(today):
    end = today.replace(day=1)
    return (end - timedelta(days=1)).replace(day=1), end

for today in (date(2027, 1, 1), date(2027, 3, 31), date(2028, 3, 1)):
    start, end = last_month(today)
    print(today, "->", start, "to", end, f"({(end - start).days} days)")

orders = [datetime(2027, 1, 31, 23, 45), datetime(2027, 1, 31, 0, 0), datetime(2027, 2, 1, 0, 0)]
start, end = datetime(2027, 1, 1), datetime(2027, 2, 1)
print("half open:", sum(start <= o < end for o in orders), "orders")
print("up to the 31st:", sum(start <= o <= datetime(2027, 1, 31) for o in orders), "- the one at 23:45 is lost")`,
      B('`today.replace(month=today.month - 1)`. في يناير يصير الشهر 0 ويقف البرنامج. وفي 31 مارس يطلب 31 فبراير.', '`today.replace(month=today.month - 1)`. In January the month becomes 0, and the program stops. On the 31st of March it asks for the 31st of February.'), { run: 1 }),
    L(B('أي توقيت؟', 'Which time zone?'),
      B('`datetime.now()` تعطي ساعة الجهاز **بلا اسم توقيت** (naive). جهازك في الرياض، وخادمك غالباً على UTC، فالكود نفسه يعطي ساعتين بينهما ثلاث ساعات. وتقرير الواحدة صباحاً يصير في يوم آخر.\n\n**القاعدة: احسب واحفظ بـ UTC، واعرض بتوقيت القارئ.**\n\n```\nnow = datetime.now(timezone.utc)                      # محفوظ معه توقيته\nlocal = now.astimezone(ZoneInfo("Asia/Riyadh"))       # للعرض ولمعرفة «اليوم»\n```\n\n- **`ZoneInfo`** من المكتبة القياسية، بأسماء مثل `Asia/Riyadh` و`Africa/Cairo`. وعلى Windows تحتاج البيانات إلى `pip install tzdata`.\n- **لا تكتب +3 بيدك** لبلد يغير ساعته: القاهرة +2 في الشتاء و+3 في الصيف. والرياض +3 طوال السنة.\n- مقارنة تاريخ معه توقيت بآخر بلا توقيت: `TypeError`. وهذا جيد، فهو يمنع خطأ صامتاً.\n- من API يأتي `"2027-01-04T21:30:00Z"`، والحرف `Z` يعني UTC. و`fromisoformat` تفهمه.\n\n**وسؤال «أي يوم هذا؟» يحتاج إلى توقيت.** طلب في 21:30 بـ UTC يوم الأحد هو الاثنين في الرياض. حوّل أولاً، ثم خذ `.date()`.',
        '`datetime.now()` gives the time of the computer **with no name of a time zone** (naive). Your computer is in Riyadh and your server is mostly on UTC, so the same code gives two times that are three hours apart. A report at one in the morning falls on another day.\n\n**The rule: count and store in UTC, and show in the time of the reader.**\n\n```\nnow = datetime.now(timezone.utc)                      # it carries its time zone\nlocal = now.astimezone(ZoneInfo("Asia/Riyadh"))       # for showing, and to know what “today” is\n```\n\n- **`ZoneInfo`** is in the standard library, with names like `Asia/Riyadh` and `Africa/Cairo`. On Windows its data needs a `pip install tzdata`.\n- **Do not write +3 by hand** for a country that changes its clock: Cairo is +2 in winter and +3 in summer. Riyadh is +3 all year.\n- Comparing a time that has a zone with one that has none: a `TypeError`. That is good, as it stops a silent mistake.\n- From an API comes `"2027-01-04T21:30:00Z"`, where the `Z` means UTC. `fromisoformat` understands it.\n\n**The question “which day is it?” needs a time zone.** An order at 21:30 UTC on a Sunday is on Monday in Riyadh. Convert first, and then take the `.date()`.'),
      `import tzdata                                    # the names of the zones: needed on Windows and on this page
from datetime import datetime, timezone
from zoneinfo import ZoneInfo

riyadh, cairo = ZoneInfo("Asia/Riyadh"), ZoneInfo("Africa/Cairo")
order = datetime.fromisoformat("2027-01-03T21:30:00Z")
print("stored:", order)
print("Riyadh:", order.astimezone(riyadh), f"- it is {order.astimezone(riyadh):%A} there, and {order:%A} in UTC")

for month in (1, 7):
    noon = datetime(2027, month, 10, 12, tzinfo=riyadh)
    print(f"month {month}: noon in Riyadh is {noon.astimezone(cairo):%H:%M} in Cairo")

try:
    order < datetime(2027, 1, 4)
except TypeError as error:
    print("TypeError:", error)`,
      B('`datetime.utcnow()` في شروح كثيرة. تعيد وقت UTC **بلا توقيت معه**، فيظنه غيرك وقتاً محلياً. وهي مهجورة. اكتب `datetime.now(timezone.utc)`.', '`datetime.utcnow()` in many lessons. It returns the UTC time **with no zone on it**, so others take it for local time. It is deprecated. Write `datetime.now(timezone.utc)`.'), { run: 1 }),
    L(B('أيام العمل والعطل', 'Working days and holidays'),
      B('«نرد خلال خمسة أيام عمل.» ونهاية الأسبوع هنا **الجمعة والسبت**، لا السبت والأحد كما تفترض أكثر المكتبات.\n\n```\nWEEKEND = {4, 5}      # weekday(): الاثنين 0، فالجمعة 4 والسبت 5\n```\n\n**والعطل الرسمية من ملف** يحدثه إنسان كل سنة: يوم التأسيس 22 فبراير واليوم الوطني 23 سبتمبر ثابتان. أما عيدا الفطر والأضحى فبالتقويم الهجري، ويتغير موعدهما كل سنة، ويُعلن رسمياً. **لا تحسبهما في الكود.**\n\nودالة واحدة تكفي: ابدأ من اليوم التالي، واعدد ما ليس نهاية أسبوع ولا عطلة.\n\nو«الأسبوع» يحتاج إلى تعريف أيضاً: يبدأ الأحد هنا، والاثنين في `isocalendar()`. اكتب للقارئ «الأسبوع من 3 إلى 9 يناير»، لا «الأسبوع 1».\n\nوقبل أن تكتب، اسأل: هل يوم الطلب نفسه يُحسب؟ وهل طلب الساعة 11 ليلاً مثل طلب الظهر؟ وفي pandas يوجد `CustomBusinessDay` للأعمدة الكبيرة.',
        '“We answer within five working days.” The weekend here is **Friday and Saturday**, and not Saturday and Sunday as most libraries take it.\n\n```\nWEEKEND = {4, 5}      # weekday(): Monday is 0, so Friday is 4 and Saturday 5\n```\n\n**Official holidays come from a file** that a person updates each year. Founding Day on the 22nd of February and the National Day on the 23rd of September are fixed. But the two Eids go by the Hijri calendar, move each year, and are announced officially. **Do not work them out in the code.**\n\nOne function is enough: start from the next day, and count what is neither a weekend nor a holiday.\n\n“A week” needs a meaning too: it starts on Sunday here, and on Monday in `isocalendar()`. Write “the week of 3 to 9 January” for the reader, and not “week 1”.\n\nBefore you write it, ask: does the day of the order itself count? Is an order at 11 at night like one at noon? In pandas there is `CustomBusinessDay` for large columns.'),
      `from datetime import date, timedelta

WEEKEND = {4, 5}                                        # Friday and Saturday
HOLIDAYS = {date(2027, 2, 22): "Founding Day", date(2027, 9, 23): "National Day"}     # Eid days are added when they are announced

def is_working(day):
    return day.weekday() not in WEEKEND and day not in HOLIDAYS

def add_working_days(day, count):
    while count > 0:
        day += timedelta(days=1)
        if is_working(day):
            count -= 1
    return day

def week_of(day):
    """The Sunday at the start of the week, and the Saturday at its end."""
    start = day - timedelta(days=(day.weekday() + 1) % 7)
    return start, start + timedelta(days=6)

order = date(2027, 2, 18)                               # a Thursday
print(f"{order:%A} + 1 working day = {add_working_days(order, 1):%A %d %B}")
print(f"{order:%A} + 3 working days = {add_working_days(order, 3):%A %d %B}")
print("week:", *week_of(order))
print("working days in February:", sum(is_working(date(2027, 2, 1) + timedelta(days=n)) for n in range(28)))`,
      B('`numpy.busday_count` أو `BDay` كما هي. تفترض أن العطلة السبت والأحد، فيخرج الموعد يوم جمعة.', '`numpy.busday_count` or `BDay` as they are. They take Saturday and Sunday as the weekend, and the due day comes out as a Friday.'), { run: 1 }),
    L(B('ساعة تضبطها أنت', 'A clock that you can set'),
      B('دالة فيها `date.today()` من الداخل لا تُختبر: ناتجها يتغير كل يوم، وخطأ يناير لا يظهر إلا في يناير.\n\n**خذ اليوم من الخارج:**\n\n```\ndef report_period(today): ...\n```\n\nوالسؤال عن الساعة مرة واحدة، في أول البرنامج: `today = datetime.now(ZoneInfo("Asia/Riyadh")).date()`. ثم يمر كقيمة عادية. وبهذا:\n\n- تختبر 1 يناير، و31 مارس، و29 فبراير، في ثانية.\n- وتعيد تقرير شهر قديم: `--today 2026-11-01`. وستحتاج إليها أول مرة يتعطل فيها الجدول.\n- ولا ينقسم البرنامج على يومين إن عمل عند منتصف الليل.\n\n**ولقياس المدة** لا تستعمل `datetime.now()`، فساعة الجهاز تُضبط وقد ترجع إلى الوراء. استعمل `time.perf_counter()`، وهي لا ترجع.\n\n**وأسئلة تختبرها دائماً في كود التواريخ:** أول السنة، وآخر يوم في شهر من 31، وفبراير في سنة كبيسة وفي غيرها، ومنتصف الليل تماماً، وقائمة بلا تواريخ.',
        'A function with a `date.today()` inside it cannot be tested: its result changes each day, and a January mistake only shows in January.\n\n**Take the day from outside:**\n\n```\ndef report_period(today): ...\n```\n\nThe clock is asked once, at the start of the program: `today = datetime.now(ZoneInfo("Asia/Riyadh")).date()`. From there it goes on as an ordinary value. So:\n\n- You test the 1st of January, the 31st of March and the 29th of February in a second.\n- You make the report of an old month again: `--today 2026-11-01`. You will need it the first time that the schedule breaks down.\n- The program does not split over two days if it runs at midnight.\n\n**To measure how long something takes**, do not use `datetime.now()`, as the clock of a computer is corrected and may go back. Use `time.perf_counter()`, which never does.\n\n**What you always test in date code:** the start of a year, the last day of a month with 31, February in a leap year and in another, exactly midnight, and a list with no dates.'),
      `from datetime import date, timedelta

def month_name(today):
    """The title of the monthly report that runs on this day."""
    return f"{today.replace(day=1) - timedelta(days=1):%B %Y}"

def age_group(due, today):
    late = (today - due).days
    return "not due" if late <= 0 else "1 to 30 days" if late <= 30 else "31 to 90 days" if late <= 90 else "over 90 days"

# the calendar of a whole year in a moment
assert month_name(date(2027, 1, 1)) == "December 2026"
assert month_name(date(2028, 3, 31)) == "February 2028"
due = date(2027, 1, 31)
for days, expected in ((0, "not due"), (1, "1 to 30 days"), (30, "1 to 30 days"), (31, "31 to 90 days"), (91, "over 90 days")):
    assert age_group(due, due + timedelta(days=days)) == expected, days
print("all days tested, and nobody waited for January")`,
      B('`def report(today=date.today())`. القيمة الافتراضية تُحسب مرة عند تشغيل البرنامج. خدمة تعمل منذ أسبوع تظن أن اليوم هو يوم بدأت.', '`def report(today=date.today())`. A default is worked out once, when the program starts. A service that has run for a week thinks that today is the day it started.'), { run: 1 })
  ],
  practice: [
    P('احسب كم يوماً مضى على يوم مهم عندك، وأي يوم من الأسبوع كان.', 'Work out how many days have passed since a day that matters to you, and which day of the week it was.', '`(date.today() - day).days` و`f"{day:%A}"`.', '`(date.today() - day).days` and `f"{day:%A}"`.'),
    P('جرّب `date(2027, 1, 15).replace(month=0)` ثم `date(2027, 3, 31).replace(month=2)`.', 'Try `date(2027, 1, 15).replace(month=0)`, and then `date(2027, 3, 31).replace(month=2)`.', 'خطآن مختلفان لفكرة واحدة خاطئة.', 'Two different errors from the same wrong idea.'),
    P('اسأل قاعدة أو ملفاً عندك فيه ساعات عن آخر يوم في الشهر بـ `<=` ثم بـ `<` أول الشهر التالي.', 'Ask a database or a file of yours that has times about the last day of a month, with `<=` and then with `<` the first of the next month.', 'الفرق هو كل طلبات اليوم الأخير.', 'The difference is all of the orders of the last day.'),
    P('اطبع الساعة الآن في الرياض والقاهرة ولندن، من `datetime.now(timezone.utc)` واحدة.', 'Print the time now in Riyadh, Cairo and London, from a single `datetime.now(timezone.utc)`.', 'اللحظة نفسها بثلاث ساعات.', 'The same moment with three times.'),
    P('ابحث عن قائمة العطل الرسمية لهذه السنة، واكتبها في ملف `holidays.csv`.', 'Look up the list of official holidays of this year, and write it in a file `holidays.csv`.', 'من مصدر رسمي، ومعها السنة في اسم الملف.', 'From an official source, with the year in the name of the file.'),
    P('ابحث في كودك عن كل `today()` و`now()` داخل دالة، وأخرجها إلى الخارج.', 'Look through your code for every `today()` and `now()` inside a function, and move it out.', 'واحدة في `main` تكفي.', 'One in `main` is enough.')
  ],
  drills: [
    D(B('اكتب `add_months(day, count)` بهذه القاعدة: اليوم نفسه من الشهر، وإن لم يوجد فآخر يوم فيه. و`count` قد يكون سالباً أو أكبر من 12.', 'Write `add_months(day, count)` with this rule: the same day of the month, and if there is no such day, its last one. `count` may be negative, or over 12.'),
      'from datetime import date\n\n\ndef add_months(day, count):\n    return day.replace(month=day.month + count)\n',
      { test: 'assert add_months(date(2027, 1, 15), 1) == date(2027, 2, 15)\nassert add_months(date(2027, 1, 31), 1) == date(2027, 2, 28)\nassert add_months(date(2028, 1, 31), 1) == date(2028, 2, 29)\nassert add_months(date(2027, 11, 30), 3) == date(2028, 2, 29)\nassert add_months(date(2027, 1, 10), -1) == date(2026, 12, 10) and add_months(date(2027, 3, 31), -13) == date(2026, 2, 28)\nassert add_months(date(2027, 12, 5), 0) == date(2027, 12, 5) and add_months(date(2027, 5, 31), 25) == date(2029, 6, 30)' },
      [B('حوّل إلى عدد أشهر: `total = day.year * 12 + day.month - 1 + count`، ثم `divmod(total, 12)`.', 'Turn it into a number of months: `total = day.year * 12 + day.month - 1 + count`, and then `divmod(total, 12)`.'), B('`calendar.monthrange(year, month)[1]` آخر يوم، ثم `min`.', '`calendar.monthrange(year, month)[1]` is the last day, and then `min`.')],
      'import calendar\nfrom datetime import date\n\n\ndef add_months(day, count):\n    year, month = divmod(day.year * 12 + day.month - 1 + count, 12)\n    month += 1\n    return date(year, month, min(day.day, calendar.monthrange(year, month)[1]))\n'),
    D(B('اكتب `period(name, today)` تعيد زوج `(start, end)` **نصف مفتوح** لهذه الأسماء: `today` و`this month` و`last month` و`last 7 days` (الأيام السبعة قبل اليوم، بلا اليوم) و`last quarter` (الربع السابق كاملاً). واسم آخر يرفع `ValueError`.', 'Write `period(name, today)` that returns a **half open** pair `(start, end)` for these names: `today`, `this month`, `last month`, `last 7 days` (the seven days before today, without today) and `last quarter` (the whole quarter before this one). Another name raises a `ValueError`.'),
      'from datetime import date, timedelta\n\n\ndef period(name, today):\n    if name == "today":\n        return today, today\n    return today.replace(day=1), today\n',
      { test: 'd = date\nassert period("today", d(2027, 12, 31)) == (d(2027, 12, 31), d(2028, 1, 1))\nassert period("this month", d(2027, 12, 9)) == (d(2027, 12, 1), d(2028, 1, 1)) and period("this month", d(2027, 1, 31)) == (d(2027, 1, 1), d(2027, 2, 1))\nassert period("last month", d(2027, 1, 1)) == (d(2026, 12, 1), d(2027, 1, 1))\nassert period("last 7 days", d(2027, 3, 3)) == (d(2027, 2, 24), d(2027, 3, 3))\nassert period("last quarter", d(2027, 2, 14)) == (d(2026, 10, 1), d(2027, 1, 1)) and period("last quarter", d(2027, 6, 30)) == (d(2027, 1, 1), d(2027, 4, 1))\ntry:\n    period("soon", d(2027, 1, 1))\n    ok = False\nexcept ValueError:\n    ok = True\nassert ok' },
      [B('أول الشهر التالي: `(first + timedelta(days=32)).replace(day=1)`.', 'The first of the next month: `(first + timedelta(days=32)).replace(day=1)`.'), B('أول هذا الربع: `date(y, 3 * ((m - 1) // 3) + 1, 1)`، والسابق قبله بيوم ثم `month - 2`.', 'The start of this quarter: `date(y, 3 * ((m - 1) // 3) + 1, 1)`. For the one before, go back a day, and then `month - 2`.')],
      'from datetime import date, timedelta\n\n\ndef period(name, today):\n    first = today.replace(day=1)\n    if name == "today":\n        return today, today + timedelta(days=1)\n    if name == "this month":\n        return first, (first + timedelta(days=32)).replace(day=1)\n    if name == "last month":\n        return (first - timedelta(days=1)).replace(day=1), first\n    if name == "last 7 days":\n        return today - timedelta(days=7), today\n    if name == "last quarter":\n        end = date(today.year, 3 * ((today.month - 1) // 3) + 1, 1)\n        last = end - timedelta(days=1)\n        return date(last.year, last.month - 2, 1), end\n    raise ValueError(f"no such period: {name}")\n'),
    D(B('اكتب `by_day(orders, hours)`: القائمة أزواج `(نص UTC, مبلغ)` مثل `("2027-01-03T21:30:00Z", 50)`، و`hours` فرق توقيت المحل عن UTC (الرياض 3). تعيد قاموساً من اليوم **في توقيت المحل** (نصاً) إلى المجموع، مرتباً بالتاريخ.', 'Write `by_day(orders, hours)`: the list has pairs of `(UTC text, amount)` like `("2027-01-03T21:30:00Z", 50)`, and `hours` is how far the shop is from UTC (3 for Riyadh). It returns a dictionary from the day **in the time of the shop** (as a text) to the sum, in the order of the dates.'),
      'from datetime import datetime, timedelta, timezone\n\n\ndef by_day(orders, hours):\n    out = {}\n    for text, amount in orders:\n        out[text[:10]] = amount\n    return out\n',
      { test: 'orders = [("2027-01-04T05:00:00Z", 10), ("2027-01-03T21:30:00Z", 50), ("2027-01-03T20:59:59Z", 7), ("2026-12-31T21:00:00Z", 1), ("2027-01-03T23:00:00+03:00", 2)]\ngot = by_day(orders, 3)\nassert list(got.items()) == [("2027-01-01", 1), ("2027-01-03", 9), ("2027-01-04", 60)], got\nassert by_day([("2027-01-01T02:00:00Z", 5)], -5) == {"2026-12-31": 5} and by_day([], 3) == {}' },
      [B('`zone = timezone(timedelta(hours=hours))`', '`zone = timezone(timedelta(hours=hours))`'), B('`datetime.fromisoformat(text).astimezone(zone).date().isoformat()`، ثم رتب القاموس.', '`datetime.fromisoformat(text).astimezone(zone).date().isoformat()`, and then sort the dictionary.')],
      'from datetime import datetime, timedelta, timezone\n\n\ndef by_day(orders, hours):\n    zone = timezone(timedelta(hours=hours))\n    out = {}\n    for text, amount in orders:\n        day = datetime.fromisoformat(text).astimezone(zone).date().isoformat()\n        out[day] = out.get(day, 0) + amount\n    return dict(sorted(out.items()))\n'),
    D(B('اكتب `working_days(start, end, holidays)` تعد أيام العمل في الفترة نصف المفتوحة `start <= day < end`. نهاية الأسبوع الجمعة والسبت، و`holidays` مجموعة تواريخ. وعطلة تقع يوم جمعة لا تُطرح مرتين. وإن كانت `end` قبل `start` فالناتج 0.', 'Write `working_days(start, end, holidays)` that counts the working days in the half open period `start <= day < end`. The weekend is Friday and Saturday, and `holidays` is a set of dates. A holiday on a Friday is not taken off twice. If `end` is before `start`, the result is 0.'),
      'from datetime import date, timedelta\n\n\ndef working_days(start, end, holidays):\n    return (end - start).days * 5 // 7 - len(holidays)\n',
      { test: 'h = {date(2027, 2, 22), date(2027, 2, 19)}\nassert working_days(date(2027, 2, 1), date(2027, 3, 1), h) == 19, working_days(date(2027, 2, 1), date(2027, 3, 1), h)\nassert working_days(date(2027, 1, 1), date(2027, 1, 3), set()) == 0\nassert working_days(date(2027, 1, 3), date(2027, 1, 4), set()) == 1\nassert working_days(date(2027, 1, 3), date(2027, 1, 3), set()) == 0 and working_days(date(2027, 1, 9), date(2027, 1, 3), set()) == 0' },
      [B('مر على الأيام: `start + timedelta(days=n)` لكل `n` في `range((end - start).days)`.', 'Go over the days: `start + timedelta(days=n)` for each `n` in `range((end - start).days)`.'), B('`range` بعدد سالب فارغة، فالحالة الأخيرة تعمل وحدها.', 'A `range` of a negative number is empty, so the last case works by itself.')],
      'from datetime import date, timedelta\n\n\ndef working_days(start, end, holidays):\n    days = (start + timedelta(days=n) for n in range((end - start).days))\n    return sum(day.weekday() not in {4, 5} and day not in holidays for day in days)\n'),
    D(B('هذه الدالة لا تُختبر، وفيها خطأ يظهر في يناير. أعد كتابتها: `title(today=None)` تعيد عنوان تقرير الشهر الماضي مثل `Sales report, December 2026`. وإذا لم يُعطَ اليوم فاسأل الساعة **وقت الاستدعاء**.', 'This function cannot be tested, and has a mistake that shows in January. Write it again: `title(today=None)` returns the title of the report of last month, like `Sales report, December 2026`. If no day is given, ask the clock **at the time of the call**.'),
      'from datetime import date, timedelta\n\n\ndef title(today=date.today()):\n    names = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]\n    return f"Sales report, {names[today.month - 2]} {today.year}"\n',
      { test: 'assert title(date(2027, 1, 1)) == "Sales report, December 2026", title(date(2027, 1, 1))\nassert title(date(2027, 3, 31)) == "Sales report, February 2027"\nassert title.__defaults__ == (None,), "the default has to be None"\nreal = date\nclass fake(date):\n    @classmethod\n    def today(cls):\n        return real(2030, 6, 2)\ndate = fake\ngot = title()\ndate = real\nassert got == "Sales report, May 2030", got' },
      [B('`if today is None: today = date.today()`', '`if today is None: today = date.today()`'), B('`today.replace(day=1) - timedelta(days=1)` يوم في الشهر الماضي، ثم `:%B %Y`.', '`today.replace(day=1) - timedelta(days=1)` is a day in last month, and then `:%B %Y`.')],
      'from datetime import date, timedelta\n\n\ndef title(today=None):\n    if today is None:\n        today = date.today()\n    last = today.replace(day=1) - timedelta(days=1)\n    return f"Sales report, {last:%B %Y}"\n')
  ],
  code: [
    C(B('أعمار الديون: كم على كل عميل ومنذ متى؟', 'The age of debts: how much does each customer owe, and since when?'), `from datetime import date

GROUPS = [(0, "not due"), (30, "1-30"), (90, "31-90"), (10**6, "over 90")]

def ageing(invoices, today):
    """(customer, due, amount) rows into one line for each customer."""
    table = {}
    for customer, due, amount in invoices:
        late = max((today - due).days, 0)
        group = next(name for limit, name in GROUPS if late <= limit)
        row = table.setdefault(customer, dict.fromkeys((name for _, name in GROUPS), 0))
        row[group] += amount
    return table

invoices = [("Sara", date(2027, 1, 1), 500), ("Sara", date(2027, 2, 20), 100), ("Omar", date(2026, 10, 1), 900), ("Omar", date(2027, 1, 31), 50)]
print(f"{'':<8}" + "".join(f"{name:>10}" for _, name in GROUPS))
for customer, row in sorted(ageing(invoices, date(2027, 2, 10)).items()):
    print(f"{customer:<8}" + "".join(f"{amount:>10,}" for amount in row.values()))`),
    C(B('منذ متى؟ وكم أخذ؟', 'How long ago, and how long did it take?'), `import time
from datetime import datetime, timedelta, timezone

def ago(then, now):
    minutes = int((now - then).total_seconds() // 60)
    for size, name in ((1440, "day"), (60, "hour"), (1, "minute")):
        if minutes >= size:
            count = minutes // size
            return f"{count} {name}{'s' if count > 1 else ''} ago"
    return "just now"

now = datetime(2027, 1, 4, 9, 0, tzinfo=timezone.utc)
for gap in (timedelta(seconds=20), timedelta(minutes=59), timedelta(hours=25)):
    print(ago(now - gap, now))

start = time.perf_counter()                       # for a length of time: this clock never goes back
sum(range(100_000))
print("measured:", time.perf_counter() - start > 0)`)
  ],
  words: [
    W('due date', 'تاريخ الاستحقاق', 'the last day to pay or to hand over', 'The due date is thirty days after the invoice.'),
    W('time zone', 'منطقة زمنية', 'a part of the world that shares one time', 'Store the order with its time zone.'),
    W('leap year', 'سنة كبيسة، فبراير فيها 29 يوماً', 'a year whose February has 29 days', '2028 is a leap year.'),
    W('working day', 'يوم عمل', 'a day that is neither a weekend nor a holiday', 'We answer within one working day.'),
    W('half-open', 'بدايته داخلة ونهايته خارجة', 'with the start in it and the end out of it', 'Use a half-open period for each month.'),
    W('quarter', 'ربع سنة: ثلاثة أشهر', 'three months of a year', 'Sales rose in the third quarter.')
  ],
  read: [
    R('Python docs: datetime', 'https://docs.python.org/3/library/datetime.html', 'اقرأ Aware and Naive Objects، ثم جدول رموز strftime في آخر الصفحة.', 'Read Aware and Naive Objects, and then the table of strftime codes at the end of the page.'),
    R('Python docs: zoneinfo', 'https://docs.python.org/3/library/zoneinfo.html', 'اقرأ Using ZoneInfo وData sources.', 'Read Using ZoneInfo and Data sources.')
  ],
  challenge: B('اكتب دالة الفترات الخاصة بعملك: ما «الشهر» عندكم؟ قد يبدأ الراتب يوم 25، أو السنة المالية في أبريل. واختبرها على أول السنة وآخرها وعلى فبراير.',
    'Write the function for the periods of your own work: what is “a month” there? Salaries may start on the 25th, or the financial year in April. Test it on the start and the end of a year, and on February.'),
  quiz: [
    Q(B('عمود `created` فيه ساعة. أي شرط يأخذ كل طلبات يناير؟', 'The column `created` has a time in it. Which condition takes all orders of January?'), [B('`>= "2027-01-01"` و`< "2027-02-01"`', '`>= "2027-01-01"` and `< "2027-02-01"`'), B('`>= "2027-01-01"` و`<= "2027-01-31"`', '`>= "2027-01-01"` and `<= "2027-01-31"`'), B('`> "2027-01-01"` و`< "2027-01-31"`', '`> "2027-01-01"` and `< "2027-01-31"`'), B('`> "2026-12-31"` و`<= "2027-01-30"`', '`> "2026-12-31"` and `<= "2027-01-30"`')], B('الثاني يقف عند أول لحظة من يوم 31، فتضيع طلبات اليوم كله.', 'The second one stops at the first moment of the 31st, and the orders of the whole day are lost.')),
    Q(B('خادمك على UTC، والمحل في الرياض. طلب محفوظ `2027-01-31 22:00 UTC`. في أي شهر يُحسب للمحل؟', 'Your server is on UTC, and the shop is in Riyadh. An order is stored as `2027-01-31 22:00 UTC`. In which month does it count for the shop?'), [B('فبراير، فالساعة هناك 01:00', 'February, as it is 01:00 there'), B('يناير، كما هو محفوظ', 'January, as it is stored'), B('يناير، فالفرق ساعتان فقط', 'January, as it is only two hours'), B('في الشهرين معاً', 'In both of the months')], B('حوّل إلى توقيت المحل ثم خذ اليوم. ثلاث ساعات تنقل الطلب إلى شهر آخر.', 'Convert to the time of the shop, and then take the day. Three hours move the order into another month.')),
    Q(B('لماذا لا تكتب `+2` للقاهرة في كودك؟', 'Why do you not write `+2` for Cairo in your code?'), [B('لأنها `+3` في الصيف', 'Because it is `+3` in summer'), B('لأن بايثون لا تقبل الأرقام', 'Because Python takes no numbers'), B('لأنها `+3` طوال السنة', 'Because it is `+3` all year'), B('لأن UTC تتغير كل سنة', 'Because UTC changes each year')], B('`ZoneInfo("Africa/Cairo")` تعرف متى تتغير الساعة، وتُحدث إن تغير القرار.', '`ZoneInfo("Africa/Cairo")` knows when the clock changes, and is updated if the decision changes.')),
    Q(B('`today.replace(month=today.month - 1)`: متى تنكسر؟', '`today.replace(month=today.month - 1)`: when does it break?'), [B('في يناير، وفي 31 مارس', 'In January, and on the 31st of March'), B('في فبراير من سنة كبيسة فقط', 'Only in the February of a leap year'), B('في ديسمبر، وفي أول كل شهر', 'In December, and on the 1st of a month'), B('لا تنكسر أبداً', 'It never breaks')], B('شهر رقمه 0، ثم 31 فبراير. ارجع إلى أول الشهر ثم يوماً إلى الوراء.', 'A month with the number 0, and then a 31st of February. Go to the first of the month, and then one day back.')),
    Q(B('ما مشكلة `def report(today=date.today())` في خدمة تعمل أسابيع؟', 'What is the problem with `def report(today=date.today())` in a service that runs for weeks?'), [B('اليوم يثبت عند بدء الخدمة', 'The day stays the one it started on'), B('الساعة تصير بتوقيت UTC', 'The time becomes UTC'), B('الدالة تصير أبطأ كل يوم', 'The function gets slower each day'), B('لا يمكن إعطاؤها يوماً آخر', 'It cannot be given another day')], B('القيمة الافتراضية تُحسب مرة عند تعريف الدالة. اكتب `today=None` واسأل من الداخل.', 'A default is worked out once, when the function is defined. Write `today=None`, and ask inside.')),
    Q(B('كيف تعرف مواعيد عيد الفطر في برنامجك؟', 'How does your program know the days of Eid al-Fitr?'), [B('من ملف عطل يُحدث كل سنة', 'From a file that is updated each year'), B('بإضافة 354 يوماً كل سنة', 'By adding 354 days each year'), B('من `isocalendar()`', 'From `isocalendar()`'), B('بتاريخ ثابت كاليوم الوطني', 'From a fixed date, like National Day')], B('يُعلن رسمياً، وقد يختلف يوماً عن الحساب. والملف يعدله من ليس مبرمجاً.', 'It is announced officially, and may be a day off from any calculation. A file can be changed by someone who is no programmer.')),
    T(B('ماذا يطبع هذا؟\n\n```\nprint((date(2028, 3, 1) - date(2028, 2, 1)).days)\n```', 'What does this print?\n\n```\nprint((date(2028, 3, 1) - date(2028, 2, 1)).days)\n```'), ['29'], B('2028 سنة كبيسة. والطرح بين أول شهرين يعطي طول الشهر.', '2028 is a leap year. Subtracting the first of a month from the next gives its length.'), {}, 'from datetime import date\nprint((date(2028, 3, 1) - date(2028, 2, 1)).days)'),
    T(B('ما الحرف الذي يعني UTC في آخر `2027-01-04T21:30:00_`؟', 'Which letter means UTC at the end of `2027-01-04T21:30:00_`?'), ['Z', 'z', '"Z"'], B('ومن Python 3.11 تفهمه `datetime.fromisoformat`.', 'Since Python 3.11, `datetime.fromisoformat` understands it.')),
    O(B('رتّب ما يفعله البرنامج ليعرف فترة التقرير.', 'Put in order what the program does to find the period of the report.'), [B('يسأل الساعة مرة بـ UTC', 'It asks the clock once, in UTC'), B('يحول إلى توقيت المحل', 'It converts to the time of the shop'), B('يأخذ اليوم من الناتج', 'It takes the day out of that'), B('يحسب أول هذا الشهر', 'It works out the first of this month'), B('يرجع يوماً ثم إلى أول ذلك الشهر', 'It goes a day back, and to the first of that month')], B('لو أخذت اليوم قبل التحويل لأخطأت في ساعات الليل.', 'If you took the day before converting, you would be wrong in the hours of the night.'))
  ]
};
