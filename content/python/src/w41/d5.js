// Python week 41, day 5 — ask less often: many keys in one question, the key of a cache, one fetch for all who wait, an old answer at once and a new one behind it, and the questions that cost most when they are added up.
// Checked 2027-01-01 with Python 3.14.10 here and in the page. The SQL of the templates was run on PostgreSQL 16 with pg_stat_statements. Journeys over the line are calculated and not measured.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('اسأل أقل', 'Ask less often'),
  goal: B('تجمع أسئلة كثيرة في سؤال، وتبني مفتاح cache لا يعطي أحداً جواب غيره. وتحمي المصدر من مئتين يسألون معاً، وتعطي القديم الآن والجديد بعده. وتعرف أي سؤال هو الأغلى في المجموع، لا الأبطأ وحده.',
        'You bring many questions together into one, and build the key of a cache so that nobody gets the answer of somebody else. You protect the source from two hundred who ask together, and give the old answer now and a new one behind it. And you know which question costs most in total, and not only which one is slowest.'),
  learn: [
    L(B('كل سؤال رحلة', 'Each question is a journey'),
      B('تحتاج إلى أسعار ألفي منتج. قاعدة البيانات تجيب عن كل واحد في جزء من الميلي ثانية، فأين المشكلة؟\n\n**المشكلة في الطريق.** كل سؤال يذهب ويعود، حتى لو كان سؤالاً عن رقم واحد. مئة كيس من المتجر: رحلة واحدة بسيارة، أم مئة رحلة على القدمين؟\n\nالمثال يعدّ الأسئلة، ثم يحسب الزمن لثلاث مسافات:\n\n| | الأسئلة | الغرفة نفسها | قارة أخرى |\n|---|---|---|---|\n| واحد لكل سطر | 4,000 | 2 ثانية | 8 دقائق |\n| 10 معاً | 200 | 0.14 | 24 ثانية |\n| 500 معاً | 4 | 0.04 | 0.5 |\n| 2000 معاً | 1 | 0.04 | 0.16 |\n\n**ثلاثة أشياء تراها هنا:**\n\n- «على جهازي سريع» لا تقول شيئاً. على جهازك القاعدة في الغرفة نفسها. عدّ الأسئلة: الأربعة آلاف كانت هناك أيضاً.\n- الخطوة الأولى هي الكبيرة. من 1 إلى 10 توفر أكثر من كل ما بعدها. ومن 500 إلى 2000 لا يكاد يتغير شيء في الغرفة نفسها.\n- المكرر لا يُسأل مرتين: في أربعة آلاف سطر ألفا منتج فقط. `dict.fromkeys` تزيل المكرر وتبقي الترتيب.\n\n**لماذا ليس كل شيء في سؤال واحد؟** لأن لكل قاعدة حداً لعدد القيم في السؤال، وسؤال ضخم يمسك الذاكرة ويمنع غيره. من 100 إلى 1000 حجم جيد للبداية.\n\n**والأماكن التي يختبئ فيها السؤال الواحد لكل سطر:** حلقة فيها `await client.get(...)`، وخاصية في SQLAlchemy تسأل عندما تلمسها (الأسبوع 30)، ودالة مرتبة اسمها `price_of(product)` لا يرى أحد أن فيها سؤالاً. لهذا نعدّ في الاختبارات: هذا التقرير يسأل 3 مرات، مهما كبرت البيانات.',
        'You need the prices of two thousand products. The database answers each one in a part of a millisecond, so where is the problem?\n\n**The problem is the road.** Each question goes there and comes back, even if it asks for a single number. A hundred bags from the shop: is it one journey with a car, or a hundred on foot?\n\nThe example counts the questions, and then works out the time for three distances:\n\n| | Questions | Same room | Another continent |\n|---|---|---|---|\n| one for each line | 4,000 | 2 seconds | 8 minutes |\n| 10 at once | 200 | 0.14 | 24 seconds |\n| 500 at once | 4 | 0.04 | 0.5 |\n| 2000 at once | 1 | 0.04 | 0.16 |\n\n**You see three things here:**\n\n- “It is fast on my computer” says nothing. On your computer the database is in the same room. Count the questions: the four thousand were there as well.\n- The first step is the large one. From 1 to 10 saves more than all that comes after it. From 500 to 2000 almost nothing changes in the same room.\n- Do not ask twice for the same thing: four thousand lines have only two thousand products in them. `dict.fromkeys` takes out what comes again, and keeps the order.\n\n**Why not everything in a single question?** Each database has a limit for the number of values in a question, and a huge one holds memory and stands in the way of others. From 100 to 1000 is a good size to begin with.\n\n**And these are the places where one question for each line hides:** a loop with `await client.get(...)` in it, an attribute in SQLAlchemy that asks when you touch it (week 30), and a tidy function called `price_of(product)`, of which nobody sees that it asks. So we count in the tests: this report asks 3 times, however large the data becomes.'),
      `import sqlite3


class Far:
    """A database at the other end of a line: each question costs a journey, whatever it asks."""

    def __init__(self, journey):
        self.db, self.journey, self.trips, self.rows = sqlite3.connect(":memory:"), journey, 0, 0
        self.db.execute("CREATE TABLE product(id INTEGER PRIMARY KEY, name TEXT, halalas INTEGER)")
        self.db.executemany("INSERT INTO product VALUES (?, ?, ?)", ((i, f"product {i}", i * 10) for i in range(5000)))

    def ask(self, sql, values):
        rows = self.db.execute(sql, values).fetchall()
        self.trips, self.rows = self.trips + 1, self.rows + len(rows)
        return rows

    def seconds(self):
        return self.trips * self.journey + self.rows * 0.000_02                # and a little for each row that is sent


def one_by_one(far, ids):
    return {i: far.ask("SELECT halalas FROM product WHERE id = ?", (i,))[0][0] for i in ids}


def in_parts(far, ids, size):
    found, ids = {}, list(dict.fromkeys(ids))                                  # each one only once
    for start in range(0, len(ids), size):
        part = ids[start:start + size]
        found |= far.ask(f"SELECT id, halalas FROM product WHERE id IN ({', '.join('?' * len(part))})", part)
    return found


lines = [(i * 37) % 2000 for i in range(4000)]                                 # 4,000 order lines with 2,000 different products
places = {"same room": 0.0005, "same city": 0.004, "another continent": 0.12}
print(f"{'':<22}{'questions':>10}" + "".join(f"{place:>19}" for place in places))
ways = {"one for each line": one_by_one} | {f"{size} at once": lambda far, ids, size=size: in_parts(far, ids, size) for size in (10, 100, 500, 2000)}
right = None
for name, way in ways.items():
    times = []
    for journey in places.values():
        far = Far(journey)
        prices = way(far, lines)
        assert right in (None, prices)
        right = prices
        times.append(f"{far.seconds():>17.2f} s")
    print(f"{name:<22}{far.trips:>10,}{''.join(times)}")`,
      B('نقلت هدى القاعدة إلى سحابة أرخص في بلد آخر. لم يتغير سطر واحد من الكود، وصار فتح صفحة الطلبات من ثانية إلى 25 ثانية. كانت تسأل 210 مرات، ولم يعرف أحد.', 'Huda moved the database to a cheaper cloud in another country. Not one line of code had changed, and opening the page with the orders went from one second to 25. It asked 210 times, and nobody had known.'), { run: 1 }),
    L(B('المفتاح: ما الذي يغيّر الجواب؟', 'The key: what changes the answer?'),
      B('أسرع سؤال هو الذي لا تسأله. فتحفظ الجواب. ومن الأسبوع 25 تعرف كيف تعطيه عمراً. اليوم السؤال الأخطر: **باسم ماذا تحفظه؟**\n\nالقاعدة سهلة في الكلام: **كل ما يغيّر الجواب يجب أن يكون في المفتاح.** والمثال يبين كيف ننسى:\n\n| المفتاح | من الـ cache | خطأ |\n|---|---|---|\n| الشهر | 6 من 8 | 6 |\n| الفرع والشهر | 5 | 4 |\n| واللغة | 4 | 2 |\n| وما يحق لهذا الشخص | 2 | 0 |\n| والاسم | 0 | 0 |\n\nانظر إلى الصف الثالث. المفتاح يبدو كاملاً، والأرقام تبدو ممتازة: نصف الأسئلة من الذاكرة. وسامي، الذي لا يحق له أن يرى الرياض، **رأى مبيعات الرياض**. لأن هدى سألت قبله. ليس هذا بطئاً ولا رقماً قديماً: هذا تسريب.\n\n**والصف الأخير صحيح وبلا فائدة.** لكل شخص نسخته، فلا يساعد أحد أحداً. المفتاح الجيد فيه ما يغيّر الجواب، **ولا شيء غيره**. لا الاسم، بل ما يحق له.\n\n**قائمة للمراجعة قبل كل cache:**\n\n- من يسأل، وماذا يحق له أن يرى؟\n- أي فرع أو شركة؟ وأي لغة وعملة؟\n- كل فلتر، وكل رقم صفحة. و`"A-1"` و`"a-1 "`: هل هما واحد؟ وحّدهما قبل المفتاح.\n- أي إصدار من **الكود**؟ ضع `"v3"` في المفتاح، وارفعه عندما يتغير شكل الجواب. وإلا وجد الكود الجديد أجوبة قديمة الشكل.\n\n**وما لا يُحفظ:** الأخطاء. من حفظ «لا يوجد» لأن القاعدة وقفت ثانية، قال «لا يوجد» عشر دقائق.\n\n**وكيف تجد ما نسيته؟** شغّل مئات الأسئلة مع الـ cache وبدونه، وقارن. هذا ما يفعله المثال، وما تكتبه في التمرين الثاني.',
        'The fastest question is the one that you do not ask. So you keep the answer. From week 25 you know how to give it an age. Today comes the more dangerous question: **under which name do you keep it?**\n\nThe rule is easy to say: **all that changes the answer has to be in the key.** And the example shows how we forget:\n\n| The key | From the cache | Wrong |\n|---|---|---|\n| the month | 6 of 8 | 6 |\n| the branch and the month | 5 | 4 |\n| and the language | 4 | 2 |\n| and what this person may see | 2 | 0 |\n| and the name | 0 | 0 |\n\nLook at the third row. The key seems complete, and the numbers look excellent: half of the questions are answered from memory. And Sami, who may not see Riyadh, **has seen the sales of Riyadh**. Huda had asked before. This is not slowness, and not an old number: it is a leak of data.\n\n**The last row is right, and of no use.** Each person has a copy, so nobody helps anybody. A good key has in it what changes the answer, **and nothing else**. Not the name, but what this person may see.\n\n**A list to check before each cache:**\n\n- Who asks, and what may this person see?\n- Which branch or company? Which language and currency?\n- Each filter, and each page number. And `"A-1"` and `"a-1 "`: are they the same? Make them one before the key.\n- Which version of the **code**? Put `"v3"` into the key, and raise it when the shape of the answer changes. Otherwise the new code finds answers in the old shape.\n\n**And what is not kept:** errors. Whoever keeps “there is none” because the database stood still for a second will say “there is none” for ten minutes.\n\n**And how do you find what you have forgotten?** Run hundreds of questions with the cache and without it, and compare. This is what the example does, and what you write in the second exercise.'),
      `SALES = {("Riyadh", "2027-01"): 84_000, ("Jeddah", "2027-01"): 51_000, ("Riyadh", "2027-02"): 90_000}
PEOPLE = {"Huda": ("owner", "Riyadh"), "Sami": ("seller", "Jeddah"), "Sara": ("seller", "Riyadh")}


def report(who, branch, month, language):
    role, home = PEOPLE[who]
    if role != "owner" and branch != home:
        return {"en": "not for you", "ar": "ليس لك"}[language]
    return {"en": "sales", "ar": "المبيعات"}[language] + f" {SALES[branch, month]:,}"


QUESTIONS = [("Huda", "Riyadh", "2027-01", "en"), ("Sara", "Riyadh", "2027-01", "ar"), ("Sami", "Riyadh", "2027-01", "en"), ("Huda", "Jeddah", "2027-01", "en"),
             ("Sami", "Jeddah", "2027-01", "en"), ("Huda", "Riyadh", "2027-02", "en"), ("Sara", "Jeddah", "2027-01", "en"), ("Huda", "Riyadh", "2027-01", "ar")]

KEYS = {
    "month": lambda who, branch, month, language: (month,),
    "branch, month": lambda who, branch, month, language: (branch, month),
    "+ language": lambda who, branch, month, language: (branch, month, language),
    "+ what this person may see": lambda who, branch, month, language: (branch, month, language, PEOPLE[who][0] == "owner" or PEOPLE[who][1] == branch),
    "+ the name": lambda *all_of_it: all_of_it,
}
print(f"{'the key':<28}{'from the cache':>15}{'wrong':>7}")
for name, key_of in KEYS.items():
    kept, hits, wrong = {}, 0, []
    for question in QUESTIONS:
        key = key_of(*question)
        hits += key in kept
        answer = kept.setdefault(key, report(*question))
        if answer != report(*question):
            wrong.append(f"{question[0]} asks for {question[1]} {question[2]} ({question[3]}) and gets: {answer}")
    print(f"{name:<28}{hits:>15}{len(wrong):>7}   {wrong[0] if wrong else ''}")`,
      B('فتح عميل صفحة «طلباتي» فوجد طلبات عميل آخر، مع العنوان والهاتف. كان المفتاح `/orders?page=1`، والعنوان نفسه للجميع. صفحة فيها شيء شخصي لا تدخل cache مشتركاً، إلا إذا كان صاحبها في المفتاح.', 'A customer opened the page “my orders”, and found the orders of another one, with address and phone number. The key was `/orders?page=1`, and the address is the same for everybody. A page with something personal in it does not go into a cache for all, unless its owner is in the key.'), { run: 1 }),
    L(B('مئتان عند الباب في اللحظة نفسها', 'Two hundred at the door at the same moment'),
      B('التقرير يُحفظ عشر دقائق، وعمله يأخذ ثلاث ثوانٍ. الساعة 12:00:00 ينتهي عمره. الساعة 12:00:01 يسأل عنه مئتان. ماذا يحدث؟\n\nكل منهم ينظر: غير موجود. وكل منهم **يبدأ العمل بنفسه**. مئتا تقرير ثقيل في ثانية واحدة، والقاعدة تقف. اسم هذا **stampede**، أي تدافع. والـ cache الذي حمى القاعدة عشر دقائق هو من جمعهم عند الباب.\n\n**الحل الأول: طلب واحد لكل مفتاح.** من يأتي والعمل جارٍ (in flight) لا يبدأ عملاً ثانياً، بل ينتظر الجواب نفسه:\n\n```\nif key not in under_way:\n    under_way[key] = asyncio.create_task(work())\nreturn await asyncio.shield(under_way[key])\n```\n\nفي المثال: 200 مرة صارت مرة واحدة. وثلاثة تفاصيل يُنسى أحدها دائماً:\n\n| التفصيل | وإذا نسيته |\n|---|---|\n| `shield` | أغلق أول زائر صفحته، فأُلغي العمل للجميع |\n| الحذف من `under_way` بعد الخطأ أيضاً | خطأ واحد يبقى جواباً إلى الأبد |\n| الخطأ لا يدخل `kept` | القاعدة عادت، وأنت ما زلت تقول لا |\n\nهذا يكفي داخل برنامج واحد. ومع أربع نسخ من الخادم يصير العمل أربع مرات، لا مئتين، وهذا غالباً يكفي. ومن أراد واحدة تماماً احتاج إلى قفل في Redis أو في القاعدة.\n\n**الحل الثاني: لا ينتهي الجميع معاً.** ألف منتج دخلت الـ cache الساعة 08:00 لعشر دقائق، فتخرج كلها 08:10:00. أضف إلى كل عمر قليلاً عشوائياً: في المثال صار أكثر ما ينتهي في ثانية واحدة 26 بدل 1,000.\n\nوهذا ما تعلمته مع إعادة المحاولة أيضاً: كل ما يحدث **في اللحظة نفسها** عند الجميع يحتاج إلى قليل من العشوائية.',
        'The report is kept for ten minutes, and making it takes three seconds. At 12:00:00 its age is over. At 12:00:01 two hundred ask for it. What happens?\n\nEach of them looks: it is not there. And each of them **starts the work**. Two hundred heavy reports in a single second, and the database stands still. This is called a **stampede**. The cache that had protected the database for ten minutes is the one that gathered them at the door.\n\n**The first solution: one fetch for each key.** Whoever comes while the work is in flight does not start a second one, but waits for the same answer:\n\n```\nif key not in under_way:\n    under_way[key] = asyncio.create_task(work())\nreturn await asyncio.shield(under_way[key])\n```\n\nIn the example 200 times have become one. And there are three details, one of which is always forgotten:\n\n| The detail | And if you forget it |\n|---|---|\n| `shield` | the first visitor closes the page, and the work is cancelled for all |\n| take it out of `under_way` after an error, too | a single error stays the answer for ever |\n| an error does not go into `kept` | the database is back, and you still say no |\n\nThis is enough inside of one program. With four copies of the server the work is done four times and not two hundred, and mostly this will do. Whoever wants exactly one needs a lock in Redis or in the database.\n\n**The second solution: not all end together.** A thousand products went into the cache at 08:00 for ten minutes, so all of them leave it at 08:10:00. Add a little chance to each age: in the example the most that end in a single second became 26 in place of 1,000.\n\nYou have learned the same about trying again: whatever happens **at the same moment** for everybody needs a little chance in it.'),
      `import asyncio

calls = 0


async def slow_report(product):
    global calls
    calls += 1
    await asyncio.sleep(0.02)
    return f"report about {product}"


kept = {}


async def simple(product):
    if product not in kept:                                                    # all 200 look here before the first answer is back
        kept[product] = await slow_report(product)
    return kept[product]


under_way = {}


async def together(product):
    """Who comes while the answer is under way waits for the same answer."""
    if product in kept:
        return kept[product]
    if product not in under_way:
        task = under_way[product] = asyncio.create_task(slow_report(product))

        def finished(task):
            del under_way[product]                                             # also after an error: the next one may try again
            if not task.cancelled() and task.exception() is None:
                kept[product] = task.result()
        task.add_done_callback(finished)
    return await asyncio.shield(under_way[product])                            # one who leaves does not stop the work for the others


async def main():
    global calls
    for get in (simple, together):
        kept.clear()
        calls = 0
        answers = await asyncio.gather(*(get("coffee") for _ in range(200)))
        print(f"{get.__name__:<9} 200 visitors at the same moment: {calls:>3} times the slow work, {len(set(answers))} answer")


asyncio.run(main())

from random import Random

chance = Random(4)
print("\\n1,000 products were put into the cache at 08:00, each of them for 10 minutes. How many end in the same second?")
for name, age in {"exactly 600 s": lambda: 600, "600 s and up to 60 more": lambda: 600 + chance.randrange(60)}.items():
    ends = [age() for _ in range(1000)]
    print(f"{name:<25}{max(ends.count(second) for second in set(ends)):>6,}")`,
      B('نشر عمر نسخة جديدة ظهراً، فبدأ الخادم بذاكرة فارغة. ألف زائر سألوا معاً عن الصفحة الأولى، فوقفت القاعدة، فأعاد تشغيل الخادم «ليصلحه»، فبدأ فارغاً من جديد. ثلاث مرات.', 'Omar put a new version online at noon, so the server began with an empty memory. A thousand visitors asked for the first page together, the database stood still, so Omar started the server anew “to repair it”, and it began empty once more. Three times.'), { run: 1 }),
    L(B('القديم الآن، والجديد بعده', 'The old one now, and the new one behind it'),
      B('حتى مع طلب واحد لكل مفتاح، ينتظر الزائر الأول بعد كل انتهاء ثلاث ثوانٍ. وإذا كان البنك واقفاً، فلا جواب للجميع. مع أن عندك جواباً عمره دقيقة واحدة أكثر مما أردت.\n\n**فأعط الجواب عمرين، لا عمراً واحداً:**\n\n| العمر | الجواب |\n|---|---|\n| أقل من `good` | **طازج**: أعطه |\n| بين `good` و`usable` | **قديم (stale)**: أعطه الآن، وهات جديداً **بعده** |\n| أكثر من `usable` | لا يصلح: انتظر الجديد |\n\nاسم هذا stale-while-revalidate، ومتصفحك وشبكات التوزيع تفعله أيضاً بسطر في رأس الجواب: `Cache-Control: max-age=60, stale-while-revalidate=240`.\n\nاقرأ المثال كقصة. سعر الدولار، `good` دقيقة و`usable` خمس:\n\n- **70 ثانية:** الزائر يأخذ السعر القديم بلا انتظار، ومن بعده يجد الجديد.\n- **140 و200 و310:** البنك واقف. ولم يلاحظ أحد.\n- **420:** البنك عاد قبل قليل، والسعر أقدم من خمس دقائق، فينتظر هذا الزائر.\n\nولو طال الوقوف أكثر من خمس دقائق لظهر خطأ. وهذا ما نريده: **بعد حدّ معين، لا جواب أفضل من جواب خطأ.**\n\n**من يقرر الرقمين؟** ليس المبرمج. اسأل هدى: «إذا كان هذا الرقم قديماً خمس دقائق، فماذا يحدث؟» لصور المنتجات: لا شيء، ليوم كامل. ولعدد القطع في المخزن: قد نبيع ما ليس عندنا. وعند **الدفع** لا cache أبداً: اسأل المصدر.\n\n**وقل الحقيقة.** «آخر تحديث قبل 4 دقائق» تحت الرقم تكفي. الناس يقبلون القديم، ولا يقبلون من أخفاه.\n\n**وبعد تغيير منك أنت** لا تنتظر العمر: احذف المفتاح. وانتبه لجواب في الطريق الآن: قد يكون بدأ قبل التغيير ويصل بعده، فيعيد القديم.',
        'Even with one fetch for each key, the first visitor after each end waits for three seconds. And if the bank is down, there is no answer for anybody. And this while you have an answer that is a single minute older than you wanted.\n\n**So give the answer two ages, and not one:**\n\n| The age | The answer |\n|---|---|\n| less than `good` | **fresh**: give it |\n| between `good` and `usable` | **stale**: give it now, and fetch a new one **behind it** |\n| more than `usable` | no good any more: wait for the new one |\n\nThis is called stale-while-revalidate. Your browser and the networks that deliver pages do it, too, with one line in the head of an answer: `Cache-Control: max-age=60, stale-while-revalidate=240`.\n\nRead the example as a story. It is the rate of the dollar, where `good` is one minute and `usable` five:\n\n- **70 seconds:** the visitor gets the old rate without waiting, and the next one finds the new one.\n- **140, 200 and 310:** the bank is down. And nobody has noticed.\n- **420:** the bank came back a moment ago, and the rate is older than five minutes, so this visitor waits.\n\nIf the bank had been down for much longer than five minutes, there would have been an error. And this is what we want: **after some limit no answer is better than a wrong one.**\n\n**Who decides about the two numbers?** Not the programmer. Ask Huda: “If this number is five minutes old, what happens?” For the pictures of products: nothing, for a whole day. For the number of pieces in the store: we may sell what we do not have. And at the **payment** there is no cache at all: ask the source.\n\n**And tell the truth.** “Last updated 4 minutes ago” below the number is enough. People accept what is old, and not that it was hidden from them.\n\n**And after a change of your own** do not wait for the age: delete the key. Be careful about an answer that is in flight at this moment: it may have begun before your change and arrive after it, and bring the old one back.'),
      `class Down(Exception):
    pass


class Shelf:
    """Good for a while. After that still usable: give the old one at once, and fetch a new one behind it."""

    def __init__(self, work, clock, good, usable):
        self.work, self.clock, self.good, self.usable = work, clock, good, usable
        self.value, self.since, self.wanted = None, None, False

    def get(self):
        age = None if self.since is None else self.clock() - self.since
        if age is not None and age < self.good:
            return self.value, "fresh"
        if age is not None and age < self.usable:
            self.wanted = True                                                 # somebody in the background will do it
            return self.value, f"{age} s old"
        self.refresh()
        return self.value, "waited for it"

    def refresh(self):
        self.value, self.since, self.wanted = self.work(), self.clock(), False


now, rate, down = 0, 3.75, range(100, 400)


def ask_the_bank():
    if now in down:
        raise Down("the bank does not answer")
    return round(rate + now / 10_000, 4)


shelf = Shelf(ask_the_bank, lambda: now, good=60, usable=300)
for now in (0, 30, 59, 70, 75, 140, 200, 310, 420, 425):
    try:
        value, how = shelf.get()
        said = f"{value:.4f}  {how}"
    except Down as error:
        said = f"an error: {error}"
    print(f"{now:>4} s   {said}")
    if shelf.wanted:                                                           # after the answer has gone out, never before
        try:
            shelf.refresh()
        except Down:
            pass                                                               # the old one stays, and the next visitor tries again`,
      B('خزّن سامي المخزون ساعة كاملة «ليرتاح الخادم». يوم العرض بيعت آخر 12 مطحنة Brava إلى 57 عميلاً. الخادم كان مرتاحاً. وسارة اتصلت بـ 45 عميلاً لتعتذر.', 'Sami kept the stock for a whole hour, “to give the server a rest”. On the day of the offer the last 12 Brava grinders were sold to 57 customers. The server had its rest. And Sara called 45 customers to say sorry.'), { run: 1 }),
    L(B('الأغلى في المجموع، لا الأبطأ', 'The most expensive in total, and not the slowest'),
      B('«أبطأ استعلام عندنا هو تقرير الشهر». صحيح. وهو يعمل مرة واحدة كل صباح. فهل تبدأ به؟\n\n**رتّب بالمجموع: عدد المرات × ثمن المرة.** هذا ما يفعله المثال، لصباح واحد:\n\n| | المرات | خطوات كل مرة | من المجموع |\n|---|---|---|---|\n| آخر طلب للعميل | 200 | 18,071 | **97.4%** |\n| مجموع كل شهر | 1 | 96,190 | 2.6% |\n| اسم العميل | 200 | 9 | 0.0% |\n\nالأبطأ، أي المجموع الشهري، لا يستحق دقيقة. والأول لا يظهر في أي قائمة «استعلامات بطيئة»: كل مرة منه سريعة. ثم أضفنا فهرساً واحداً على `(customer, day)`: من 18,071 خطوة إلى 17. والمجموع كله أقل 36 مرة.\n\n**ولماذا خطوات، لا ثوانٍ؟** رأيت أمس أن التشغيل الثاني يكذب. أما الخطوات فهي نفسها على كل جهاز، بارداً ودافئاً، فتصلح لاختبار: «هذا السؤال يأخذ أقل من 100 خطوة». في SQLite تعدّها `set_progress_handler`. وفي PostgreSQL تعطيك `EXPLAIN (ANALYZE, BUFFERS)` عدد الصفحات.\n\n**وفي PostgreSQL** لا تحتاج إلى أن تكتب العدّاد. الإضافة `pg_stat_statements` تجمع لكل **نوع** من الأسئلة: كم مرة، وكم المجموع، وكم صفحة من القرص. وهي تضع `$1` مكان كل رقم، فيصير مئتا سؤال سطراً واحداً. في القوالب استعلام جاهز.\n\n**يعمل أم ينتظر؟** كما أمس بالضبط. سؤال أخذ 9 ثوانٍ قد يكون عمل 9 ثوانٍ، أو انتظر قفلاً 8.9. الفهرس لا يفيد الثاني. اسأل `pg_stat_activity` وهو يقف: `wait_event_type = \'Lock\'` تعني أنه ينتظر.\n\n**وترتيب اليوم كله:**\n\n1. لا تسأل: هل نحتاج إليه أصلاً؟\n2. اسأل مرة واحدة عن الكل.\n3. اجعل السؤال رخيصاً: فهرس، وأعمدة أقل.\n4. وبعد كل هذا فقط: احفظ الجواب.\n\nالـ cache في الآخر، فهو الوحيد الذي يستطيع أن **يكذب**.',
        '“Our slowest query is the report of the month.” Right. And it runs once each morning. So do you begin with it?\n\n**Rank by the total: how often × the price of one.** This is what the example does, for a single morning:\n\n| | Times | Steps each | Of the total |\n|---|---|---|---|\n| the last order of a customer | 200 | 18,071 | **97.4%** |\n| the sum of each month | 1 | 96,190 | 2.6% |\n| the name of a customer | 200 | 9 | 0.0% |\n\nThe slowest one, the sum of the months, is not worth a minute. And the first one is not in any list of “slow queries”: each single one is quick. Then we added one index on `(customer, day)`: from 18,071 steps to 17. All together it is 36 times less.\n\n**Why steps, and not seconds?** Yesterday you saw that the second run lies. But the steps are the same on each computer, cold and warm, so they are good for a test: “this question takes fewer than 100 steps”. In SQLite `set_progress_handler` counts them. In PostgreSQL `EXPLAIN (ANALYZE, BUFFERS)` gives you the number of pages.\n\n**In PostgreSQL** you do not have to write the counter. The extension `pg_stat_statements` adds up for each **kind** of question: how often, how much in total, and how many pages from the disk. It puts `$1` in place of each number, so two hundred questions become a single row. In the templates there is a query that is ready to use.\n\n**Does it work, or does it wait?** Exactly as yesterday. A question that took 9 seconds may have worked for 9 seconds, or waited for a lock for 8.9. An index does not help the second one. Ask `pg_stat_activity` while it stands: `wait_event_type = \'Lock\'` means that it waits.\n\n**And this is the order of the whole day:**\n\n1. Do not ask: do we need it at all?\n2. Ask once for everything.\n3. Make the question cheap: an index, fewer columns.\n4. And only after all this: keep the answer.\n\nThe cache comes last, as it is the only one that can **lie**.'),
      `import re
import sqlite3
from collections import defaultdict


class Watched(sqlite3.Connection):
    """Counts for each kind of question: how often, and how many steps the database took for it. Steps do not depend on the computer."""
    log = defaultdict(lambda: [0, 0])

    def ask(self, sql, values=()):
        steps = 0

        def step():
            nonlocal steps
            steps += 1
        self.set_progress_handler(step, 1)
        rows = self.execute(sql, values).fetchall()
        self.set_progress_handler(None, 1)
        entry = self.log[re.sub(r"\\s+", " ", sql)]
        entry[0] += 1
        entry[1] += steps
        return rows


db = sqlite3.connect(":memory:", factory=Watched)
db.executescript("CREATE TABLE orders(id INTEGER PRIMARY KEY, customer INTEGER, day TEXT, halalas INTEGER); CREATE TABLE customer(id INTEGER PRIMARY KEY, name TEXT)")
db.executemany("INSERT INTO orders(customer, day, halalas) VALUES (?, ?, ?)", ((i % 300, f"2026-{i % 12 + 1:02}-{i % 28 + 1:02}", i * 7 % 90_000) for i in range(6000)))
db.executemany("INSERT INTO customer VALUES (?, ?)", ((i, f"customer {i}") for i in range(300)))


def a_morning():
    db.ask("SELECT substr(day, 1, 7), sum(halalas) FROM orders GROUP BY 1")
    for customer in range(200):
        db.ask("SELECT name FROM customer WHERE id = ?", (customer,))
        db.ask("SELECT max(day) FROM orders WHERE customer = ?", (customer,))


def show(title):
    whole = sum(steps for _, steps in db.log.values())
    print(f"{title}: {whole:,} steps\\n{'share':>7}{'times':>7}{'steps each':>12}")
    for sql, (times, steps) in sorted(db.log.items(), key=lambda row: -row[1][1]):
        print(f"{steps / whole:>7.1%}{times:>7}{steps // times:>12,}   {sql}")
    db.log.clear()


a_morning()
show("before")
db.execute("CREATE INDEX by_customer ON orders(customer, day)")
a_morning()
show("\\nwith an index on (customer, day)")`,
      B('وضع عمر Redis أمام استعلام يأخذ ثانيتين. صار سريعاً، وجاءت معه الأرقام القديمة وأخطاء المفاتيح وخادم ثالث يجب أن يعمل. بعد سنة قرأ أحدهم خطة الاستعلام: كان ينقصه فهرس واحد.', 'Omar put Redis in front of a query that took two seconds. It became fast, and with it came old numbers, wrong keys and a third server that has to run. A year later somebody read the plan of the query: a single index was missing.'), { run: 1 })
  ],
  practice: [
    P('عدّ الأسئلة التي تسألها أكثر صفحة تُفتح عندك. مرة مع 10 أسطر، ومرة مع 100.', 'Count the questions that your most visited page asks. Once with 10 rows, and once with 100.', 'إذا كبر العدد مع الأسطر، فقد وجدت سؤالاً داخل حلقة. العدد الجيد لا يتغير.', 'If the number grows with the rows, you have found a question inside of a loop. A good number does not change.'),
    P('في `e1.py` أضف مسافة رابعة: هاتف بعيد عن البرج، 300 ميلي ثانية.', 'Add a fourth distance to `e1.py`: a telephone that is far from its mast, 300 milliseconds.', 'السؤال لكل سطر: 20 دقيقة. ولـ 100 معاً: 6 ثوانٍ. هكذا يرى السائق تطبيقك.', 'One question for each line: 20 minutes. With 100 at once: 6 seconds. This is how a driver sees your app.'),
    P('اكتب لكل cache في مشروعك سطراً: المفتاح، وما يغيّر الجواب. هل هما الشيء نفسه؟', 'Write one line for each cache in your project: the key, and what changes the answer. Are they the same?', 'ابدأ بسؤال واحد: هل يستطيع شخصان أن يأخذا جواباً واحداً، ويحق لأحدهما فقط أن يراه؟', 'Begin with a single question: can two people get the same answer, while only one of them may see it?'),
    P('في `e3.py` احذف `asyncio.shield`، وألغِ الزائر الأول بـ `cancel()`.', 'Take `asyncio.shield` out of `e3.py`, and stop the first visitor with `cancel()`.', 'يسقط كل من كان ينتظر معه بـ `CancelledError`. لا يظهر هذا في أي اختبار عادي، لهذا هو في القالب.', 'All who were waiting with it fall with a `CancelledError`. No ordinary test shows this, so the template has one for it.'),
    P('افتح أدوات المتصفح (F12)، ثم Network، على أي موقع كبير. ابحث عن `cache-control` في رؤوس الأجوبة.', 'Open the tools of the browser (F12), then Network, on any large site. Look for `cache-control` in the heads of the answers.', 'الصور غالباً سنة كاملة، والصفحة نفسها `no-cache` أو ثوانٍ. من قرر هذا فكر في السؤال نفسه: ماذا لو كان قديماً؟', 'Pictures often have a whole year, and the page itself `no-cache` or some seconds. Somebody has thought about the same question: what if it is old?'),
    P('شغّل `expensive.sql` من القوالب على قاعدة تجارب، أو لُفّ اتصال SQLite بـ `Watched`.', 'Run `expensive.sql` from the templates on a database for trials, or wrap your SQLite connection in `Watched`.', 'انظر إلى الأول في المجموع. هل كنت تعرف أنه يُسأل هكذا كثيراً؟ ابحث عن الحلقة قبل الفهرس.', 'Look at the first one in total. Did you know that it is asked so often? Look for the loop before you think of an index.')
  ],
  drills: [
    D(B('اكتب `ask_in_parts(ask, ids, size)`. `ask(part)` تأخذ قائمة أرقام وتعطي قاموساً فيه ما وُجد منها فقط. اسأل عن كل رقم مرة واحدة، بالترتيب الذي ظهر به أولاً، وبأجزاء من `size` على الأكثر، وبأقل عدد من الأسئلة. أعطِ قاموساً لكل رقم في `ids`، وما لم يوجد قيمته `None`. بلا أرقام: لا تسأل أبداً.', 'Write `ask_in_parts(ask, ids, size)`. `ask(part)` takes a list of numbers, and gives a dictionary with only those that were found. Ask for each number once, in the order in which it came first, in parts of at most `size`, and with as few questions as possible. Give a dictionary for each number in `ids`, where one that was not found has the value `None`. Without any numbers do not ask at all.'),
      `def ask_in_parts(ask, ids, size):
    ...`,
      { test: `asked = []
def ask(part):
    asked.append(list(part))
    return {i: i * 10 for i in part if i != 4}
assert ask_in_parts(ask, [3, 1, 3, 4, 1, 5, 9], 2) == {3: 30, 1: 10, 4: None, 5: 50, 9: 90}
assert asked == [[3, 1], [4, 5], [9]], asked
asked.clear()
assert ask_in_parts(ask, [], 100) == {} and asked == []
assert len(ask_in_parts(ask, range(1000), 500)) == 1000 and len(asked) == 2
asked.clear()
ask_in_parts(ask, iter([7, 7, 8]), 2)
assert asked == [[7, 8]], "ids may be any stream" ` },
      [B('`ids = list(dict.fromkeys(ids))` تزيل المكرر وتبقي الترتيب.', '`ids = list(dict.fromkeys(ids))` takes out what comes again, and keeps the order.'), B('ابدأ بـ `dict.fromkeys(ids)`، فكل القيم `None`، ثم `update` بعد كل سؤال.', 'Begin with `dict.fromkeys(ids)`, in which all values are `None`, and `update` it after each question.')],
      `def ask_in_parts(ask, ids, size):
    found = dict.fromkeys(ids)
    unique = list(found)
    for start in range(0, len(unique), size):
        found.update(ask(unique[start:start + size]))
    return found`),
    D(B('اكتب `missing(key, seen)`. `key` قائمة أسماء الحقول في المفتاح. و`seen` قائمة `(question, answer)`، و`question` قاموس له دائماً الحقول نفسها. ابحث عن كل زوج له المفتاح نفسه وجوابان مختلفان. أعطِ قائمة مرتبة بأسماء الحقول التي **تختلف وحدها** في زوج من هذه الأزواج، أي التي نُسيت بالتأكيد. وإذا اختلف حقلان معاً في زوج، فلا نعرف أيهما، فلا تأخذ شيئاً منه.', 'Write `missing(key, seen)`. `key` is a list with the names of the fields in the key. `seen` is a list of `(question, answer)`, where `question` is a dictionary that always has the same fields. Look for each pair with the same key and two different answers. Give a sorted list with the names of the fields that are the **only difference** in one of these pairs, so they have surely been forgotten. If two fields differ in a pair, we do not know which one it is, so take nothing from it.'),
      `def missing(key, seen):
    ...`,
      { test: `ask = lambda branch, month, language, may: {"branch": branch, "month": month, "language": language, "may": may}
seen = [(ask("R", 1, "en", True), "sales 84"), (ask("R", 1, "ar", True), "84"), (ask("R", 1, "en", False), "no"), (ask("J", 1, "en", True), "sales 51"), (ask("R", 2, "en", True), "sales 90")]
assert missing(["month"], seen) == ["branch", "language", "may"]
assert missing(["branch", "month"], seen) == ["language", "may"]
assert missing(["branch", "month", "language"], seen) == ["may"]
assert missing(["branch", "month", "language", "may"], seen) == [] and missing([], []) == []
assert missing([], [(ask("R", 1, "en", True), 1), (ask("J", 2, "en", True), 2)]) == [], "two differences: which one was it?"
assert missing([], [(ask("R", 1, "en", True), 1), (ask("J", 1, "en", True), 1)]) == [], "the same answer: nothing is wrong" ` },
      [B('`itertools.combinations(seen, 2)` تعطي كل الأزواج.', '`itertools.combinations(seen, 2)` gives all pairs.'), B('الفرق: `[field for field in one if one[field] != two[field]]`. تحتاج إلى طوله 1، وألا يكون في `key`.', 'The difference: `[field for field in one if one[field] != two[field]]`. You need a length of 1, and that it is not in `key`.')],
      `from itertools import combinations

def missing(key, seen):
    forgotten = set()
    for (one, first), (two, second) in combinations(seen, 2):
        differ = [field for field in one if one[field] != two[field]]
        if first != second and len(differ) == 1 and differ[0] not in key:
            forgotten.add(differ[0])
    return sorted(forgotten)`),
    D(B('اكتب الصنف `Together` وفيه `async get(key, work)`. `work()` دالة `async` بلا متغيرات. من يسأل عن مفتاح والعمل عليه جارٍ ينتظر العمل نفسه. والجواب الناجح يُحفظ إلى الأبد. والخطأ يصل إلى كل من كان ينتظر، ولا يُحفظ: من يأتي بعده يبدأ من جديد. ومن يُلغى لا يوقف العمل لغيره.', 'Write the class `Together` with `async get(key, work)`. `work()` is an `async` function without arguments. Whoever asks for a key while the work for it is under way waits for the same work. A good answer is kept for ever. An error reaches all who were waiting, and is not kept: whoever comes after it starts anew. And one who is cancelled does not stop the work for the others.'),
      `import asyncio

class Together:
    async def get(self, key, work):
        ...`,
      { test: `calls = []
def work(name, answer):
    async def run():
        calls.append(name)
        await asyncio.sleep(0)
        await asyncio.sleep(0)
        if isinstance(answer, Exception):
            raise answer
        return answer
    return run
async def main():
    box = Together()
    assert await asyncio.gather(*(box.get("a", work("a", None)) for _ in range(50)), box.get("b", work("b", 2))) == [None] * 50 + [2]
    assert sorted(calls) == ["a", "b"] and await box.get("a", work("again", 1)) is None and len(calls) == 2, "None is an answer, too"
    said = await asyncio.gather(*(box.get("c", work("c", OSError("down"))) for _ in range(3)), return_exceptions=True)
    assert [type(one) for one in said] == [OSError] * 3 and calls.count("c") == 1
    assert await box.get("c", work("c", 5)) == 5 and calls.count("c") == 2
    first, second = asyncio.create_task(box.get("d", work("d", 7))), asyncio.create_task(box.get("d", work("d", 7)))
    await asyncio.sleep(0)
    first.cancel()
    assert await second == 7 and calls.count("d") == 1
asyncio.run(main())` },
      [B('احتفظ بالـ task نفسها في القاموس: تستطيع أن تنتظر task انتهت مرات كثيرة، وتعطي جوابها كل مرة.', 'Keep the task itself in the dictionary: a task that is done can be awaited many times, and gives its answer each time.'), B('`await asyncio.shield(task)`. وعند `Exception` احذف المفتاح، إذا كان ما زال لهذه الـ task، ثم `raise`.', '`await asyncio.shield(task)`. At an `Exception` delete the key, if it still belongs to this task, and then `raise`.')],
      `import asyncio

class Together:
    def __init__(self):
        self.tasks = {}

    async def get(self, key, work):
        if key not in self.tasks:
            self.tasks[key] = asyncio.create_task(work())
        task = self.tasks[key]
        try:
            return await asyncio.shield(task)
        except Exception:
            if self.tasks.get(key) is task:
                del self.tasks[key]
            raise`),
    D(B('اكتب `answers(times, done, good, usable)` لمفتاح واحد. `times` أوقات الزوار، مرتبة. و`done(t)` تعطي `True` إذا كان المصدر يعمل في الوقت `t`. الجلب فوري. الأعمار: أقل من `good` هو `"fresh"`. وأقل من `usable` هو `"stale"`: يأخذ الزائر القديم، ثم نحاول أن نجلب جديداً في الوقت نفسه. وغير ذلك، أو لا شيء محفوظ، نجلب: `"new"` إذا نجح و`"error"` إذا لم ينجح. أعطِ قائمة بالكلمات.', 'Write `answers(times, done, good, usable)` for a single key. `times` are the times of the visitors, in order. `done(t)` gives `True` if the source works at the time `t`. Fetching takes no time. The ages: less than `good` is `"fresh"`. Less than `usable` is `"stale"`: the visitor gets the old one, and then we try to fetch a new one at the same time. Otherwise, or if nothing is kept, we fetch: `"new"` if it works, and `"error"` if it does not. Give a list of the words.'),
      `def answers(times, done, good, usable):
    ...`,
      { test: `always, never = lambda t: True, lambda t: False
assert answers([0, 59, 60, 61, 119, 120], always, 60, 300) == ["new", "fresh", "stale", "fresh", "fresh", "stale"]
down = lambda t: not 100 <= t < 400
assert answers([0, 70, 75, 140, 200, 310, 369, 370, 399, 420, 425], down, 60, 300) == ["new", "stale", "fresh", "stale", "stale", "stale", "stale", "error", "error", "new", "fresh"]
assert answers([0, 1, 2], never, 60, 300) == ["error"] * 3 and answers([], always, 60, 300) == []
assert answers([0, 60, 61], always, 60, 60) == ["new", "new", "fresh"], "usable == good: never an old one" ` },
      [B('يكفي أن تحفظ وقت آخر جلب ناجح: `since = None` في البداية.', 'It is enough to keep the time of the last fetch that worked: `since = None` at the beginning.'), B('الفشل لا يمس `since`. لهذا يكبر عمر القديم حتى `usable`، ثم تبدأ الأخطاء.', 'A failure does not touch `since`. So the old one gets older up to `usable`, and then the errors begin.')],
      `def answers(times, done, good, usable):
    since, said = None, []
    for now in times:
        age = None if since is None else now - since
        if age is not None and age < good:
            said.append("fresh")
            continue
        works = done(now)
        if age is not None and age < usable:
            said.append("stale")
        else:
            said.append("new" if works else "error")
        if works:
            since = now
    return said`),
    D(B('اكتب `expensive(log)`. `log` قائمة `(sql, steps)`. اجمع الأسئلة من النوع نفسه: كل رقم وكل نص بين `\'…\'` يصير `?`، وكل قائمة مثل `(?, ?, ?)` تصير `(?)`، والمسافات المتتالية مسافة واحدة. أعطِ قائمة `(kind, times, total, percent)` بالمجموع الأكبر أولاً، ثم بالنص، و`percent` مقربة بـ `round` إلى عدد صحيح. الأرقام التي في اسم، مثل `table2`، تبقى. والمجموع لا يكون صفراً أبداً.', 'Write `expensive(log)`. `log` is a list of `(sql, steps)`. Put questions of the same kind together: each number and each text in `\'…\'` becomes `?`, each list such as `(?, ?, ?)` becomes `(?)`, and several spaces become one. Give a list of `(kind, times, total, percent)` with the largest total first, and then by text, where `percent` is a whole number, rounded with `round`. Digits in a name, such as `table2`, stay. The total is never zero.'),
      `import re

def expensive(log):
    ...`,
      { test: `log = [("SELECT * FROM orders WHERE customer = 7", 180), ("SELECT * FROM orders WHERE customer = 12", 182), ("SELECT * FROM  orders\\n WHERE customer = 300", 178),
       ("SELECT sum(x) FROM table2", 300), ("SELECT * FROM p WHERE id IN (1, 2, 3)", 50), ("SELECT * FROM p WHERE id IN (4)", 10), ("SELECT * FROM c WHERE name = 'Reem 2' AND age > 3.5", 100)]
assert expensive(log) == [("SELECT * FROM orders WHERE customer = ?", 3, 540, 54), ("SELECT sum(x) FROM table2", 1, 300, 30),
    ("SELECT * FROM c WHERE name = ? AND age > ?", 1, 100, 10), ("SELECT * FROM p WHERE id IN (?)", 2, 60, 6)], expensive(log)
assert expensive([]) == []
assert expensive([("b", 1), ("a", 1)]) == [("a", 1, 1, 50), ("b", 1, 1, 50)]` },
      [B('النصوص أولاً: `re.sub(r"\'[^\']*\'", "?", sql)`، ثم الأرقام: `r"\\b\\d+(\\.\\d+)?\\b"`. الحد `\\b` يحمي `table2`.', 'Texts first: `re.sub(r"\'[^\']*\'", "?", sql)`, and then numbers: `r"\\b\\d+(\\.\\d+)?\\b"`. The edge `\\b` protects `table2`.'), B('القوائم في الآخر: `r"\\(\\?(, ?\\?)*\\)"` تصير `(?)`.', 'Lists at the end: `r"\\(\\?(, ?\\?)*\\)"` becomes `(?)`.')],
      `import re

def expensive(log):
    found = {}
    for sql, steps in log:
        kind = re.sub(r"'[^']*'", "?", sql)
        kind = re.sub(r"\\b\\d+(\\.\\d+)?\\b", "?", kind)
        kind = re.sub(r"\\s+", " ", kind).strip()
        kind = re.sub(r"\\(\\?(, ?\\?)*\\)", "(?)", kind)
        entry = found.setdefault(kind, [0, 0])
        entry[0] += 1
        entry[1] += steps
    whole = sum(total for _, total in found.values())
    rows = [(kind, times, total, round(100 * total / whole)) for kind, (times, total) in found.items()]
    return sorted(rows, key=lambda row: (-row[2], row[0]))`)
  ],
  code: [
    C(B('`once.py`: جلب واحد لكل من ينتظر، والقديم أفضل من لا شيء', '`once.py`: one fetch for all who wait, and an old answer is better than none'), `# once.py: an answer is fetched once, however many ask for it, and an old one is better than none.   asyncio only
import asyncio
import logging
import time
from random import random

log = logging.getLogger("once")


class Once:
    """kept = Once(good=60, usable=3600)      answer = await kept.get(("rate", "USD"), lambda: fetch_rate("USD"))
    The key has to hold everything on which the answer depends: branch, language, and what this person may see."""

    def __init__(self, good, usable=None, most=1000, clock=time.monotonic, chance=random):
        self.good, self.usable, self.most, self.clock, self.chance = good, max(good, usable or good), most, clock, chance
        self.kept, self.under_way, self.said = {}, {}, {"hit": 0, "old": 0, "miss": 0, "joined": 0}

    async def get(self, key, work):
        value, ends, gone = self.kept.get(key, (None, float("-inf"), float("-inf")))
        now = self.clock()
        if now < ends:
            self.said["hit"] += 1
            return value
        running = key in self.under_way
        task = self.under_way[key] if running else self._start(key, work)
        if now < gone:                                                         # old, but usable: the new one is fetched behind it
            self.said["old"] += 1
            return value
        self.said["joined" if running else "miss"] += 1
        return await asyncio.shield(task)                                      # one who leaves does not stop it for the others

    def _start(self, key, work):
        task = self.under_way[key] = asyncio.create_task(work())
        task.add_done_callback(lambda task: self._finished(key, task))
        return task

    def _finished(self, key, task):
        del self.under_way[key]
        if task.cancelled():
            return
        if error := task.exception():                                          # not kept: the next one tries again
            log.warning("no new answer for %r: %r", key, error)
            return
        now, more = self.clock(), 1 + self.chance() / 10                       # up to a tenth longer, so that not all end together
        self.kept.pop(key, None)
        self.kept[key] = (task.result(), now + self.good * more, now + self.usable * more)
        while len(self.kept) > self.most:
            del self.kept[next(iter(self.kept))]                               # the one that was fetched first

    def forget(self, key):
        """After a change. An answer that is under way now may still be an old one: put a version into the key if this must not be."""
        self.kept.pop(key, None)`, { show: 1 }),
    C(B('`test_once.py`: سبعة اختبارات بساعة في يدك (`uv add --dev pytest`)', '`test_once.py`: seven tests with a clock in your hand (`uv add --dev pytest`)'), `# test_once.py
import asyncio

import pytest
from once import Once


class Clock:
    now = 0.0

    def __call__(self):
        return self.now


class Work:
    """A slow answer that counts how often it was asked for."""

    def __init__(self, *answers):
        self.answers, self.calls = list(answers), 0

    async def __call__(self):
        self.calls += 1
        answer = self.answers.pop(0)
        await asyncio.sleep(0)
        if isinstance(answer, Exception):
            raise answer
        return answer


async def settle():
    for _ in range(5):
        await asyncio.sleep(0)


def run(test):
    def wrapped():
        clock = Clock()
        asyncio.run(test(clock, Once(60, 300, most=2, clock=clock, chance=lambda: 0)))
    wrapped.__name__ = test.__name__
    return wrapped


@run
async def test_two_hundred_at_once_ask_once(clock, kept):
    work = Work("a")
    assert await asyncio.gather(*(kept.get("k", work) for _ in range(200))) == ["a"] * 200
    assert work.calls == 1 and kept.said == {"hit": 0, "old": 0, "miss": 1, "joined": 199} and not kept.under_way


@run
async def test_old_is_given_at_once_and_fetched_behind(clock, kept):
    work = Work("a", "b", "c")
    assert await kept.get("k", work) == "a"
    clock.now = 59
    assert await kept.get("k", work) == "a" and work.calls == 1
    clock.now = 60
    assert [await kept.get("k", work), await kept.get("k", work)] == ["a", "a"]
    await settle()
    assert await kept.get("k", work) == "b" and work.calls == 2
    clock.now = 60 + 300
    assert await kept.get("k", work) == "c", "too old: wait for it"


@run
async def test_an_error_is_not_kept(clock, kept):
    work = Work(OSError("down"), "a", OSError("down"), OSError("down"), "b")
    with pytest.raises(OSError):
        await kept.get("k", work)
    await settle()
    assert await kept.get("k", work) == "a"
    clock.now = 100
    assert await kept.get("k", work) == "a", "the neighbour is down, and the old one is good enough"
    await settle()
    clock.now = 301
    with pytest.raises(OSError):
        await kept.get("k", work)
    await settle()
    assert await kept.get("k", work) == "b"


@run
async def test_one_who_leaves_does_not_stop_the_others(clock, kept):
    work = Work("a")
    first, second = (asyncio.create_task(kept.get("k", work)) for _ in range(2))
    await asyncio.sleep(0)
    first.cancel()
    assert await second == "a" and work.calls == 1


@run
async def test_it_does_not_grow(clock, kept):
    for key in "abc":
        await kept.get(key, Work(key))
    assert list(kept.kept) == ["b", "c"]
    kept.forget("b")
    kept.forget("never there")
    assert list(kept.kept) == ["c"]


@run
async def test_what_was_just_fetched_again_stays(clock, kept):
    for key in "ab":
        await kept.get(key, Work(key))
    clock.now = 300
    await kept.get("a", Work("new"))
    await kept.get("c", Work("c"))
    assert list(kept.kept) == ["a", "c"]


def test_not_all_end_at_the_same_time():
    async def main():
        clock = Clock()
        kept = Once(60, clock=clock)
        for key in range(100):
            await kept.get(key, Work(key))
        ends = {end for _, end, _ in kept.kept.values()}
        assert len(ends) > 90 and min(ends) >= 60 and max(ends) <= 66
    asyncio.run(main())`, { show: 1 }),
    C(B('`expensive.sql`: أغلى الأسئلة في PostgreSQL، في المجموع', '`expensive.sql`: the most expensive questions of PostgreSQL, in total'), `-- expensive.sql: which kinds of questions take most of the time of the database, added up?
-- PostgreSQL 13 or later. Once, by the administrator: shared_preload_libraries = 'pg_stat_statements', start the server anew,
-- and then in your database: CREATE EXTENSION IF NOT EXISTS pg_stat_statements;
SELECT round((100 * total_exec_time / sum(total_exec_time) OVER ())::numeric, 1) AS percent,
       calls,
       round(mean_exec_time::numeric, 2)                                        AS ms_each,
       rows / greatest(calls, 1)                                                AS rows_each,
       shared_blks_read                                                         AS pages_from_disk,
       round(100.0 * shared_blks_hit / nullif(shared_blks_hit + shared_blks_read, 0), 1) AS percent_from_memory,
       left(regexp_replace(query, '\\s+', ' ', 'g'), 90)                         AS question
FROM pg_stat_statements
WHERE dbid = (SELECT oid FROM pg_database WHERE datname = current_database())
ORDER BY total_exec_time DESC
LIMIT 15;
-- Before you measure a change: SELECT pg_stat_statements_reset();`, { show: 1 })
  ],
  words: [
    W('stampede', 'كثيرون يبدؤون العمل نفسه في لحظة واحدة', 'many start the same work at the same moment', 'The cache ended at noon, and a stampede began.'),
    W('in flight', 'بدأ ولم يصل جوابه بعد', 'started, and its answer has not arrived yet', 'One request for this key is in flight.'),
    W('stale', 'قديم، لكنه قد يكفي', 'old, but perhaps still good enough', 'We show a stale price for a minute.'),
    W('to coalesce', 'يجمع طلبات كثيرة في طلب واحد', 'to bring many requests together into one', 'The server coalesces equal requests.'),
    W('hit rate', 'نسبة الأسئلة التي أجاب عنها الـ cache', 'the share of questions that the cache has answered', 'A hit rate of 90% means ten times fewer questions.'),
    W('to revalidate', 'يسأل المصدر من جديد: هل ما عندي ما زال صحيحاً؟', 'to ask the source again whether what you have is still right', 'The browser revalidates the page.')
  ],
  read: [
    R('PostgreSQL: pg_stat_statements', 'https://www.postgresql.org/docs/current/pgstatstatements.html', 'اقرأ الجدول الأول: أي الأعمدة عمل، وأيها صفحات؟ ثم المثال في آخر الصفحة.', 'Read the first table: which columns are work, and which are pages? And then the example at the end.'),
    R('MDN: Cache-Control', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control', 'اقرأ عن `private` و`no-store` و`stale-while-revalidate`: أي منها كان سيحمي صفحة «طلباتي»؟', 'Read about `private`, `no-store` and `stale-while-revalidate`: which of them would have protected the page “my orders”?')
  ],
  challenge: B('خذ صفحة واحدة من مشروعك، واكتب لها «ميزانية أسئلة» في اختبار: هذه الصفحة تسأل ثلاث مرات على الأكثر، مع 10 أسطر ومع 1,000. شغّل الاختبار أولاً وانظر إليه يفشل. ثم أصلح بهذا الترتيب: احذف سؤالاً لا يحتاج إليه أحد، واجمع ما يُسأل في حلقة، وأضف فهرساً لما بقي غالياً. ولا تضع cache قبل أن تنتهي من الثلاثة. في النهاية اكتب سطراً: كم سؤالاً كان، وكم صار، وهل بقي سبب للـ cache أصلاً؟',
        'Take one page of your project, and write a “budget of questions” for it in a test: this page asks three times at most, with 10 rows and with 1,000. First run the test, and watch it fail. Then repair in this order: take out a question that nobody needs, bring together what is asked in a loop, and add an index for what is still expensive. Do not put in a cache before you are through with these three. At the end write one line: how many questions there were, how many there are now, and is there still a reason for a cache at all?'),
  quiz: [
    T(B('ثلاثة في كل سؤال. كم سؤالاً يذهب؟ اكتب ما يطبعه الكود.\n\n```python\nids = [4, 4, 9, 2, 9, 7, 4]\nunique = list(dict.fromkeys(ids))\nparts = [unique[i:i + 3] for i in range(0, len(unique), 3)]\nprint(len(parts))\n```', 'Three in each question. How many questions go out? Write what the code prints.\n\n```python\nids = [4, 4, 9, 2, 9, 7, 4]\nunique = list(dict.fromkeys(ids))\nparts = [unique[i:i + 3] for i in range(0, len(unique), 3)]\nprint(len(parts))\n```'), ['2'], B('بعد إزالة المكرر بقي أربعة: 4 و9 و2 و7. ثلاثة في الأول، وواحد في الثاني.', 'Without what comes again there are four: 4, 9, 2 and 7. Three go into the first one, and one into the second.'), {}, `ids = [4, 4, 9, 2, 9, 7, 4]
unique = list(dict.fromkeys(ids))
parts = [unique[i:i + 3] for i in range(0, len(unique), 3)]
print(len(parts))`),
    T(B('اكتب ما يطبعه الكود.\n\n```python\nkept = {}\ndef title(product, language):\n    if product not in kept:\n        kept[product] = {"en": "Coffee", "de": "Kaffee"}[language]\n    return kept[product]\ntitle("A-1", "en")\nprint(title("A-1", "de"))\n```', 'Write what the code prints.\n\n```python\nkept = {}\ndef title(product, language):\n    if product not in kept:\n        kept[product] = {"en": "Coffee", "de": "Kaffee"}[language]\n    return kept[product]\ntitle("A-1", "en")\nprint(title("A-1", "de"))\n```'), ['Coffee'], B('اللغة تغيّر الجواب، وليست في المفتاح. فأخذ الألماني جواب من سأل قبله.', 'The language changes the answer, and is not in the key. So the second visitor got the answer of the first one.'), {}, `kept = {}
def title(product, language):
    if product not in kept:
        kept[product] = {"en": "Coffee", "de": "Kaffee"}[language]
    return kept[product]
title("A-1", "en")
print(title("A-1", "de"))`),
    Q(B('صفحة «طلباتي» لها cache، والمفتاح هو عنوان الصفحة. ما الخطر؟', 'The page “my orders” has a cache, and the key is the address of the page. What is the danger?'), [
      B('يرى عميل طلبات عميل آخر', 'a customer sees the orders of another one'),
      B('تصير الصفحة أبطأ كل يوم', 'the page gets slower each day'),
      B('يمتلئ القرص بعد أسبوع', 'the disk is full after a week'),
      B('لا يعمل زر الرجوع', 'the back button does not work')
    ], B('العنوان واحد للجميع، والجواب مختلف لكل شخص. من يسأل يجب أن يكون في المفتاح، أو لا cache.', 'The address is the same for everybody, and the answer is another one for each person. Who asks has to be in the key, or there is no cache.')),
    Q(B('لماذا `asyncio.shield` حول العمل المشترك؟', 'Why is there an `asyncio.shield` around the work that is shared?'), [
      B('كي لا يلغي زائر يغادر العمل لغيره', 'so that a visitor who leaves does not cancel it for the others'),
      B('كي لا يرى الزوار الخطأ إذا وقع', 'so that the visitors do not see an error if there is one'),
      B('كي يبدأ العمل أسرع عند الزحام', 'so that the work starts faster when there is a crowd'),
      B('كي يعمل على نواة أخرى من المعالج', 'so that it runs on another core of the processor')
    ], B('بدونه يصل الإلغاء إلى الـ task نفسها، فيسقط كل من كان ينتظرها.', 'Without it the cancelling reaches the task itself, and all who were waiting for it fall with it.')),
    Q(B('ألف مفتاح دخلت الـ cache معاً لعشر دقائق. كيف تمنع أن تنتهي معاً؟', 'A thousand keys went into the cache together for ten minutes. How do you keep them from ending together?'), [
      B('أضيف إلى كل عمر قليلاً عشوائياً', 'I add a little chance to each age'),
      B('أجعل العمر ساعة بدل عشر دقائق', 'I make the age an hour in place of ten minutes'),
      B('أمسح الـ cache كله قبل النهاية بقليل', 'I empty the whole cache shortly before the end'),
      B('أزيد ذاكرة الخادم إلى الضعف', 'I give the server twice as much memory')
    ], B('مع ساعة ينتهون معاً أيضاً، لكن متأخرين. العشوائية توزعهم على ثوانٍ كثيرة.', 'With an hour they also end together, only later. Chance spreads them over many seconds.')),
    Q(B('عمر الجواب بين `good` و`usable`، والبنك واقف. ماذا يرى الزائر؟', 'The age of the answer is between `good` and `usable`, and the bank is down. What does the visitor see?'), [
      B('القديم، بلا انتظار', 'the old one, without waiting'),
      B('خطأ، حتى يعود البنك', 'an error, until the bank is back'),
      B('صفراً مكان السعر', 'a zero in place of the rate'),
      B('ينتظر حتى تنتهي المهلة', 'a long wait, until the timeout')
    ], B('الجلب يحدث بعد الجواب، وفشله لا يمس القديم. وبعد `usable` فقط يظهر الخطأ.', 'The fetching happens behind the answer, and when it fails, the old one is not touched. Only after `usable` the error is shown.')),
    T(B('المرات والثمن. اكتب ما يطبعه الكود، أي بمَ تبدأ.\n\n```python\nlog = {"last order": (200, 18), "month": (1, 96), "name": (200, 0.01)}\nprint(max(log, key=lambda kind: log[kind][0] * log[kind][1]))\n```', 'How often, and the price. Write what the code prints, which is where you begin.\n\n```python\nlog = {"last order": (200, 18), "month": (1, 96), "name": (200, 0.01)}\nprint(max(log, key=lambda kind: log[kind][0] * log[kind][1]))\n```'), ['last order'], B('200 × 18 أكبر بكثير من 1 × 96. الأبطأ وحده لا يقول شيئاً عن المجموع.', '200 × 18 is much more than 1 × 96. The slowest one by itself says nothing about the total.'), {}, `log = {"last order": (200, 18), "month": (1, 96), "name": (200, 0.01)}
print(max(log, key=lambda kind: log[kind][0] * log[kind][1]))`),
    Q(B('لماذا نعدّ الخطوات أو الصفحات في الاختبار، لا الثواني؟', 'Why do we count steps or pages in a test, and not seconds?'), [
      B('هي نفسها على كل جهاز، بارداً ودافئاً', 'they are the same on each computer, cold and warm'),
      B('عدّها أسرع من قراءة الساعة', 'to count them is faster than to read the clock'),
      B('الثواني لا تُقاس داخل قاعدة بيانات', 'seconds cannot be measured inside of a database'),
      B('الخطوات تقل وحدها مع الوقت', 'steps become fewer by themselves with time')
    ], B('اختبار بالثواني يفشل حين يكون الجهاز مشغولاً، وينجح حين يكون كل شيء في الذاكرة.', 'A test with seconds fails when the computer is busy, and passes when everything is in the memory.')),
    O(B('صفحة بطيئة. رتّب الإصلاحات من الأول إلى الأخير.', 'A page is slow. Put the repairs in order, from the first to the last.'), [
      B('عدّ الأسئلة ورتّبها بالمجموع', 'Count the questions, and rank them by total'),
      B('احذف ما لا يحتاج إليه أحد', 'Take out what nobody needs'),
      B('اجمع ما يُسأل في حلقة', 'Bring together what is asked in a loop'),
      B('أضف فهرساً لما بقي غالياً', 'Add an index for what is still expensive'),
      B('احفظ الجواب، بمفتاح كامل وعمرين', 'Keep the answer, with a complete key and two ages')
    ], B('الـ cache في الآخر: هو الوحيد الذي يستطيع أن يعطي جواباً خطأ.', 'The cache comes last: it is the only one that can give a wrong answer.'))
  ]
};
