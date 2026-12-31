// Python week 32, day 4 — values that are allowed and hard to believe: each thing against itself, the median and the usual distance, known kinds of mistakes, holding a value for a person, and what a limit costs.
// Checked 2026-12-31 with Python 3.14.10, pandas 3.0.6 and PostgreSQL 16.15 here, and pandas 3.0.2 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('مسموح، لكن هل يُصدّق؟', 'Allowed, but can you believe it?'),
  goal: B('تمسك السعر الذي مر من كل القواعد وهو خطأ: تقارن كل شيء بماضيه، وتخمن السبب، وتوقف القيمة حتى يقرر إنسان، وتختار الحد بحساب التكلفة لا بالحدس.',
    'You catch the price that passes all of the rules and is still wrong: you compare each thing with its own past, guess the cause, hold the value until a person decides, and choose the limit by what it costs, and not by feeling.'),
  learn: [
    L(B('قارن كل شيء بنفسه', 'Compare each thing with itself'),
      B('سكر بـ 57.50 ريالاً: رقم، وفوق الصفر، وفي العقد. مر من كل قواعد الأيام الماضية، وهو خطأ. هذه **قيمة شاذة** (anomaly): مسموحة، وغريبة.\n\nفي الأسبوع 19 استعملت قاعدة الأرباع: ما يبعد كثيراً عن باقي العمود. جرّبها هنا، فتشير إلى **الزعفران**. وهو سليم تماماً، لأنه غالٍ دائماً! والسكر الذي صار عشرة أضعاف لم يره أحد، لأن 57 رقم عادي بين الأسعار.\n\nالخطأ في السؤال: قارنّا السكر بالزعفران. قارن **كل منتج بآخر سعر له**.\n\nوالمقارنة بالقسمة، لا بالطرح:\n\n- الزعفران ارتفع 12 ريالاً، والملح 1.10 فقط. بالطرح الزعفران أغرب.\n- لكن الزعفران ارتفع 3%، والملح 73%.\n\nوللأسفل الحد نفسه مقلوباً: إن كان 1.5 كثيراً للأعلى، فـ `1 / 1.5` كثير للأسفل. ومن يكتب «50% أقل أو أكثر» يمسك النصف، ويمرر ما بينه وبين الثلثين.\n\nوالفكرة تصلح لغير الأسعار: مبيعات فرع بنفسه، وراتب موظف بشهره السابق، وعداد كهرباء بقراءته الأخيرة.',
        'Sugar for 57.50 riyals: it is a number, above zero, and in the contract. It passed all of the rules of the last days, and it is wrong. This is an **anomaly**: allowed, and strange.\n\nIn week 19 you used the rule of the quarters: what is far from the rest of the column. Try it here, and it points at the **saffron**. That one is quite right, as saffron is always expensive! And nobody saw the sugar at ten times its price, as 57 is a normal number among prices.\n\nThe question was wrong: we compared sugar with saffron. Compare **each product with its own last price**.\n\nAnd compare by dividing, not by subtracting:\n\n- The saffron went up by 12 riyals, and the salt only by 1.10. By subtracting, the saffron is stranger.\n- But the saffron went up by 3%, and the salt by 73%.\n\nDownwards it is the same limit, turned over: if 1.5 is much for going up, `1 / 1.5` is much for going down. Who writes “50% less or more” catches a half, and lets everything between a half and two thirds pass.\n\nThe idea is good for more than prices: a branch against itself, a salary against that of the month before, an electricity meter against its last reading.'),
      `import pandas as pd

last = pd.Series({"rice": 42.50, "sugar": 5.75, "oil": 31.00, "tea": 18.90, "salt": 1.50, "saffron": 390.00})
today = pd.Series({"rice": 43.00, "sugar": 57.50, "oil": 30.25, "tea": 1.89, "salt": 2.60, "saffron": 402.00})


def far_from_the_others(prices):
    """The rule of the quarters from week 19: one ruler for the whole column."""
    low, high = prices.quantile([0.25, 0.75])
    return prices[(prices < low - 1.5 * (high - low)) | (prices > high + 1.5 * (high - low))].index.tolist()


ratio = today / last
print("far from the other prices:   ", far_from_the_others(today))
print("far from its own last price: ", ratio[(ratio > 1.5) | (ratio < 1 / 1.5)].round(2).to_dict())
print("the same as a difference:    ", (today - last).abs().sort_values(ascending=False).round(2).to_dict())`,
      B('نبّه البرنامج كل أسبوع إلى الزعفران والهيل، فتعوّد الناس على إغلاق التنبيه. وفي الأسبوع التاسع كان معهما السكر.', 'The program warned about saffron and cardamom each week, and people got used to closing the warning. In the ninth week the sugar was among them.'), { run: 1 }),
    L(B('الوسيط لا تخدعه الأخطاء', 'The median is not fooled by the mistakes'),
      B('ليس لكل شيء سعر سابق واحد. مدة التوصيل مثلاً تتغير كل مرة. نسأل إذن: ما المعتاد، وكم يبتعد الناس عنه عادة؟\n\nالطريقة المشهورة: المتوسط، والانحراف المعياري، وما زاد على ثلاثة انحرافات غريب. انظر ماذا تفعل حين يوجد 240 و260 و250 دقيقة: **لا تجد شيئاً**. فالأخطاء الثلاثة رفعت المتوسط إلى 75، ووسعت الانحراف إلى 99، فاختبأت خلف ما صنعته هي.\n\nالبديل متين (robust): **الوسيط**، ثم وسيط المسافات عنه (MAD). نصف القيم يجب أن يفسد قبل أن يتحرك. والرقم `1.4826` يجعل النتيجة بحجم الانحراف المعياري للبيانات النظيفة، فتبقى الحدود المعتادة (3.5) صالحة.\n\nوثلاثة تنبيهات:\n\n- **صفر:** إن تساوى أكثر من نصف القيم فالمسافة المعتادة 0، وكل اختلاف صغير يصير «لا نهائياً». ضع حداً أدنى، كما في `strange.py`.\n- **القليل:** أقل من ثماني قيم لا تقول ما المعتاد.\n- **المجموعة:** «المعتاد» لأبها ليس المعتاد للرياض. اسأل داخل كل مجموعة: ‏`groupby(...).transform("median")`.',
        'Not everything has a single last price. The time of a delivery, for example, is different each time. So we ask: what is usual, and how far from it do things usually lie?\n\nThe famous way is the mean and the standard deviation, where anything beyond three deviations is strange. See what it does when there are 240, 260 and 250 minutes: **it finds nothing**. The three mistakes pulled the mean up to 75 and the deviation to 99, and so they hide behind what they have made themselves.\n\nThe other way is **robust**: the **median**, and then the median of the distances from it (this is called MAD). Half of the values have to go bad before it moves. The number `1.4826` makes the result as large as a standard deviation would be for clean data, so the usual limits (3.5) still work.\n\nThree warnings:\n\n- **Zero:** if more than half of the values are equal, the usual distance is 0, and each small difference becomes “endless”. Put in a smallest distance, as in `strange.py`.\n- **Few:** fewer than eight values do not tell you what is usual.\n- **The group:** what is usual in Abha is not usual in Riyadh. Ask within each group, with `groupby(...).transform("median")`.'),
      `from statistics import mean, median, stdev

deliveries = [21, 22, 22, 23, 23, 24, 24, 25, 25, 26]             # minutes
with_faults = deliveries + [240, 260, 250]                         # three that nobody closed in the program


def by_mean(values, limit=3):
    middle, spread = mean(values), stdev(values)
    return round(middle, 1), round(spread, 1), [v for v in values if abs(v - middle) > limit * spread]


def by_median(values, limit=3.5):
    middle = median(values)
    spread = 1.4826 * median(abs(v - middle) for v in values)      # the usual distance from the middle, as big as a stdev for clean data
    if spread == 0:
        return middle, 0, [v for v in values if v != middle]
    return middle, round(spread, 1), [v for v in values if abs(v - middle) > limit * spread]


for name, values in (("clean", deliveries), ("with faults", with_faults)):
    print(f"{name:12} mean:   middle {by_mean(values)[0]}, spread {by_mean(values)[1]}, strange {by_mean(values)[2]}")
    print(f"{'':12} median: middle {by_median(values)[0]}, spread {by_median(values)[1]}, strange {by_median(values)[2]}")
print("nearly all the same:", by_median([5, 5, 5, 5, 5, 6]))`,
      B('حسبوا «المعتاد» مرة، ثم حذفوا الغريب، ثم حسبوه ثانية وحذفوا، وهكذا. بعد أربع جولات اختفى خُمس التوصيلات، وكان نصفها إلى قرى بعيدة حقاً.', 'They worked out what is usual, removed what was strange, worked it out again, removed again, and so on. After four rounds a fifth of the deliveries was gone, and half of those had really been to villages far away.'), { run: 1 }),
    L(B('للخطأ شكل، والشكل يقول السبب', 'A mistake has a shape, and the shape tells the cause'),
      B('السكر صار 10 أضعاف بالضبط. لا سعر في العالم يرتفع 900% بالضبط. **الأخطاء لها أرقامها:**\n\n| القسمة | السبب المعتاد |\n|---|---|\n| 10 أو 0.1 | فاصلة عشرية في غير مكانها |\n| 100 | هللات بدل ريالات |\n| 1.15 | السعر صار بالضريبة |\n| 3.75 | دولار وريال |\n| 12 (عدد القطع) | سعر الكرتون بدل القطعة |\n\nاقسم الجديد على القديم، وانظر أهو قريب من أحدها. والقرب يُقاس بالنسبة أيضاً، ولهذا `log`: تجعل الضعف والنصف على المسافة نفسها من الصفر.\n\nما الفائدة إن كان إنسان سيقرر؟ أنه يقرر في خمس ثوانٍ بدل دقيقتين. «سعر الكرتون (12 قطعة)» جملة تُفهم فوراً، و«+1100%» لا تقول شيئاً.\n\n**ولا تصلح وحدك.** قد تقول القسمة 1.15 ضريبة، ويكون المورد قد رفع سعره 15% فعلاً. البرنامج يقترح، والمورد يجيب.\n\nولاحظ الزيت: ارتفع 15% فقط، وهو سعر معقول تماماً. لا يمسكه حد 30%، ويمسكه حد يعرف أن 1.15 رقم مشبوه.',
        'The sugar is exactly 10 times its price. No price in the world goes up by exactly 900%. **Mistakes have numbers of their own:**\n\n| New price / old price | The usual cause |\n|---|---|\n| 10 or 0.1 | a point in the wrong place |\n| 100 | halalas instead of riyals |\n| 1.15 | the price is with VAT now |\n| 3.75 | dollars and riyals |\n| 12 (pieces in a carton) | the price of a carton, not of a piece |\n\nDivide the new one by the old one, and see whether it is near to one of these. The nearness is measured as a ratio, too, and this is what the `log` is for: it puts double and half at the same distance from zero.\n\nWhat is the use, if a person decides anyway? They decide in five seconds, and not in two minutes. “The price of a carton (12 pieces)” is a sentence that you understand at once, while “+1100%” tells you nothing.\n\n**And do not repair it yourself.** The ratio 1.15 may say VAT, while the supplier has really gone up by 15%. The program suggests, and the supplier answers.\n\nLook at the oil, too: it went up by only 15%, and that is quite a reasonable price. A limit of 30% does not catch it. One that knows 1.15 to be a suspicious number does.'),
      `from math import log

KNOWN = {                                                          # new price / last price -> what usually stands behind it
    10: "a point in the wrong place", 0.1: "a point in the wrong place", 100: "halalas instead of riyals", 0.01: "riyals instead of halalas",
    1.15: "with VAT now", 1 / 1.15: "without VAT now", 3.75: "riyals instead of dollars", 1 / 3.75: "dollars instead of riyals",
}


def explain(last, new, pack):
    """A guess for the person who decides. It never changes the price."""
    ratio = new / last
    causes = KNOWN | {pack: f"the price of a carton ({pack} pieces)", 1 / pack: f"the price of a piece ({pack} in a carton)"}
    near = [(abs(log(ratio / known)), text) for known, text in causes.items()]
    distance, text = min(near)
    return text if distance < 0.02 else "no known cause"


for name, last, new, pack in (("rice", 42.50, 43.00, 4), ("sugar", 5.75, 57.50, 12), ("tea", 18.90, 226.80, 12), ("oil", 31.00, 35.65, 6), ("salt", 1.50, 2.60, 24), ("figs", 60.00, 16.10, 8)):
    change = new / last - 1
    verdict = "take" if abs(log(new / last)) < log(1.10) else "hold: " + explain(last, new, pack)
    print(f"{name:6} {last:7.2f} -> {new:7.2f}  {change:+7.0%}  {verdict}")`,
      B('أصلح البرنامج «أخطاء الكرتون» وحده بالقسمة على 12. ثم جاء منتج عبوته صارت 10. قُسم على 12 ثلاثة أشهر، وكل الأسعار تبدو معقولة.', 'The program repaired “carton mistakes” by itself, dividing by 12. Then came a product with 10 in a carton. For three months it was divided by 12, and all of the prices looked reasonable.'), { run: 1 }),
    L(B('أوقف القيمة، ولا تحذفها', 'Hold it, and do not delete it'),
      B('وجدت سعراً غريباً. لديك ثلاثة خيارات سيئة: أن تقبله، أو تحذفه، أو توقف الملف كله. والرابع جيد: **ضعه على الرف**.\n\n- السعر الجديد يدخل جدول `held`، ومعه السعر السابق وسبب الشك.\n- **السابق يبقى سارياً.** فالمتجر يبيع، والتقرير يعمل.\n- إنسان ينظر ويكتب قراره: `right` أو `wrong`، ومعه اسمه والسبب.\n- إن كان صحيحاً دخل جدول الأسعار، **وصار هو السابق الجديد**. ولولا هذا لعاد الملح كل أسبوع بالتنبيه نفسه.\n\nوالقرار مكتوب إلى الأبد، ومعه من ولماذا. بعد سنة ستسأل: لماذا قبلنا هذا؟ والجواب في السطر نفسه. وهذه القرارات هي أيضاً **مادة الدرس القادم**.\n\nوشيئان لا تنسهما:\n\n- الشرط `where decision is null`: القرار مرة واحدة. ولو ضغط اثنان معاً نجح أحدهما فقط.\n- قائمة الانتظار لها عمر. سعر ينتظر أسبوعين يعني أن أحداً لا ينظر. اعرض الأقدم أولاً، ونبّه بعد يومين، كما فعلت في الأسبوع الماضي.',
        'You found a strange price. There are three bad choices: accept it, delete it, or stop the whole file. The fourth is good: **put it on a shelf**.\n\n- The new price goes into a table `held`, with the last price and the reason for the doubt.\n- **The last one stays valid.** So the shop goes on selling, and the report works.\n- A person looks, and writes down a decision: `right` or `wrong`, with their name and the reason.\n- If it was right, it goes into the table of prices, **and is now the last price**. Without this, the salt would come back each week with the same warning.\n\nThe decision is written down for ever, with who and why. A year later you will ask: why did we accept this? The answer is in the same line. These decisions are also **what the next lesson is made of**.\n\nTwo things not to forget:\n\n- The condition `where decision is null`: a decision is made once. If two people press at the same time, only one of them succeeds.\n- What is waiting has an age. A price that waits for two weeks means that nobody is looking. Show the oldest first, and give a warning after two days, as you did last week.'),
      `import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
create table prices (sku text, day text, price real, primary key (sku, day));
create table held (sku text, day text, price real, last real, decision text, who text, why text, primary key (sku, day));
insert into prices values ('tea', '06-01', 18.90), ('salt', '06-01', 1.50);
""")


def last_price(sku):
    return db.execute("select price from prices where sku = ? order by day desc limit 1", (sku,)).fetchone()[0]


def arrive(sku, day, price):
    last = last_price(sku)
    if 1 / 1.3 < price / last < 1.3:
        db.execute("insert into prices values (?, ?, ?)", (sku, day, price))
        return "taken"
    db.execute("insert into held (sku, day, price, last) values (?, ?, ?, ?)", (sku, day, price, last))
    return f"held, {last} is still valid"


def decide(sku, day, decision, who, why):
    changed = db.execute("update held set decision = ?, who = ?, why = ? where sku = ? and day = ? and decision is null", (decision, who, why, sku, day)).rowcount
    if changed != 1:
        raise ValueError(f"{sku} {day}: nothing is waiting")
    if decision == "right":
        db.execute("insert into prices select sku, day, price from held where sku = ? and day = ?", (sku, day))


print("tea: ", arrive("tea", "06-08", 1.89), "| salt:", arrive("salt", "06-08", 2.60))
decide("tea", "06-08", "wrong", "Huda", "the supplier forgot a digit, asked by phone")
decide("salt", "06-08", "right", "Huda", "new brand, agreed with the buyer")
print("tea: ", arrive("tea", "06-15", 19.20), "| salt:", arrive("salt", "06-15", 2.65), " <- the new price is the usual one now")
print(db.execute("select * from prices order by sku, day").fetchall())`,
      B('حذف البرنامج الأسعار الغريبة بصمت «لحماية البيانات». ارتفع القمح 40% في السوق كلها، وبقي المتجر شهراً يبيع بالسعر القديم، بخسارة، والتقرير أخضر.', 'The program deleted strange prices in silence, “to protect the data”. Wheat went up by 40% in the whole market, and for a month the shop went on selling at the old price, at a loss, with a green report.'), { run: 1 }),
    L(B('الحد له ثمن من الجهتين', 'A limit costs something on both sides'),
      B('30% أم 14%؟ لا تجب بالحدس. لديك جدول القرارات من الدرس السابق: ما الذي أوقفته، وهل كان خطأ فعلاً.\n\nلكل حد نوعان من الثمن:\n\n- **حد ضيق:** إيقاف كثير بلا سبب. كل واحد يأخذ أربع دقائق، وبعد مدة يتوقف الإنسان عن النظر. هذه إيجابيات كاذبة (false positives).\n- **حد واسع:** أخطاء تصل إلى المتجر. كل واحد يكلف في المثال 900 ريال.\n\nضع الاثنين بالعملة نفسها، واجمع. انظر إلى العمود الأخير: الأرخص هو 1.14، مع أن 86% مما يوقفه سليم! فالنظر رخيص والخطأ غالٍ. ولو كان الخطأ يكلف 20 ريالاً لاختلف الجواب. **غيّر `COST` وانظر.**\n\nثم انظر ماذا يقول الجدول غير ذلك: بين 1.14 و1.20 ضاع خطآن، وكلاهما 1.15 بالضبط، أي الضريبة. إذن بدل حد واحد ضيق للجميع:\n\n- حد واسع 1.50 لكل شيء: تسعة أسعار فقط تُوقف، وكلها أخطاء.\n- وقاعدة خاصة لما يقترب من 1.15.\n\nيبقى خطأ واحد (1.27) يفلت، وهذا ثمن معروف. قاعدة تعرف السبب أفضل دائماً من حد أضيق. وأعد الحساب كل ثلاثة أشهر، لأن السوق يتغير.',
        '30%, or 14%? Do not answer by feeling. You have the table of decisions from the last lesson: what you held, and whether it really was a mistake.\n\nEach limit has two kinds of cost:\n\n- **A tight limit:** much is held for nothing. Each takes four minutes, and after some time the person stops looking. These are false positives.\n- **A wide limit:** mistakes reach the shop. In the example each costs 900 riyals.\n\nPut both into the same currency, and add them up. Look at the last column: 1.14 is the cheapest, although 86% of what it holds is fine! Looking is cheap here, and a mistake is expensive. If a mistake cost 20 riyals, the answer would be another one. **Change `COST`, and see.**\n\nThen see what else the table tells you: between 1.14 and 1.20 two mistakes were lost, and both are exactly 1.15, which is the VAT. So in place of one tight limit for everything:\n\n- a wide limit of 1.50 for all: only nine prices are held, and all of them are mistakes,\n- and a rule of its own for what is close to 1.15.\n\nOne mistake (1.27) still gets through, and that is a price you know. A rule that knows the cause is always better than a tighter limit. And work it out again each three months, as the market changes.'),
      `# what people decided in the last months: how far the price had moved (as a factor), and whether it was a mistake
decided = ([(f, False) for f in (1.02, 1.03, 1.04, 1.05, 1.06, 1.08, 1.10, 1.11, 1.12, 1.14, 1.16, 1.18, 1.22, 1.28, 1.35, 1.45)] * 12
           + [(f, True) for f in (1.15, 1.15, 1.27, 1.90, 2.00, 3.75, 6.00, 10.0, 10.0, 12.0, 12.0, 100)])
MINUTES, COST = 4, 900                              # to look at one of them, and what a mistake costs that reaches the shop (SAR)
WAGE = 1.0                                          # SAR for a minute

mistakes = sum(wrong for _, wrong in decided)
print("limit   held  mistakes caught  held for nothing   minutes   cost in SAR")
for limit in (1.05, 1.10, 1.14, 1.20, 1.30, 1.50, 3.00):
    held = [wrong for factor, wrong in decided if factor > limit]
    caught, nothing = sum(held), len(held) - sum(held)
    minutes = len(held) * MINUTES
    print(f"{limit:4.2f}  {len(held):5}  {caught:6} of {mistakes}  {nothing / len(held):16.0%}  {minutes:8}  {minutes * WAGE + (mistakes - caught) * COST:12.0f}")`,
      B('ضيقوا الحد بعد كل خطأ يفلت، ولم يوسعوه أبداً. بعد سنة كان يُوقف 200 سعر كل أسبوع، والموظف يضغط «صحيح» للكل في دقيقة واحدة. الحد موجود، والحماية انتهت.', 'They made the limit tighter after each mistake that got through, and never wider. A year later it held 200 prices a week, and somebody pressed “right” for all of them within a minute. The limit was there, and the protection was gone.'), { run: 1 })
  ],
  practice: [
    P('في المثال الأول ضع سعر الملح اليوم 1.00، ثم 0.99.', 'In the first example, make the salt of today 1.00, and then 0.99.', '1.50 إلى 1.00 هو الحد نفسه (`1 / 1.5`) فلا يظهر، و0.99 يظهر.', '1.50 to 1.00 is exactly the limit (`1 / 1.5`), and does not show up, while 0.99 does.'),
    P('في المثال الثاني كرر الأخطاء حتى تصير عشرة أو أكثر.', 'In the second example, repeat the mistakes until there are ten of them, or more.', 'حين تصير نصف القيم يتوقف الوسيط عن رؤيتها أيضاً. المتانة لها حد: النصف.', 'Once they are half of all values, the median no longer sees them, either. Being robust has a limit: a half.'),
    P('في المثال الثالث أضف سبباً: 24 (وحدة أخرى من التعبئة)، ومنتجاً يقع عليه.', 'In the third example, add a cause: 24 (another way of packing), and a product that falls on it.', 'سطر في `KNOWN`. والتخمين يصل إلى من يقرر، ولا يغيّر السعر.', 'One line in `KNOWN`. The guess reaches the person who decides, and does not change the price.'),
    P('في المثال الرابع نادِ `decide` مرتين للشاي.', 'In the fourth example, call `decide` twice for the tea.', '`ValueError`: لا شيء ينتظر. القرار الأول باقٍ كما هو.', 'A `ValueError`: nothing is waiting. The first decision stays as it is.'),
    P('في المثال الخامس اجعل `COST = 20`.', 'In the fifth example, set `COST = 20`.', 'الأرخص الآن 1.50: مجموعه 96 ريالاً. حين يكون الخطأ رخيصاً لا يستحق وقت أحد.', 'The cheapest is now 1.50, with 96 riyals in all. When a mistake is cheap, it is not worth the time of anybody.'),
    P('شغّل `strange.py` على ملف حقيقي: مبالغ حسب العميل، أو مدد حسب الفرع.', 'Run `strange.py` on a real file: amounts by customer, or times by branch.', 'انظر إلى أول عشرة. كم منها خطأ، وكم حقيقة مفاجئة؟ كلاهما يستحق النظر.', 'Look at the first ten. How many are mistakes, and how many are true and surprising? Both are worth a look.')
  ],
  drills: [
    D(B('اكتب `moved(today, last, limit)`: قاموسان `منتج: سعر`. أعد قائمة `(منتج, النسبة بخانتين)` لما تجاوزت نسبته `limit` أو نزلت عن `1 / limit`، الأبعد أولاً، سواء ارتفع أم نزل. ما ليس له سعر سابق لا يظهر. والحد نفسه مقبول.', 'Write `moved(today, last, limit)` for two dictionaries `product: price`. Return a list of `(product, the ratio with two decimals)` for those whose ratio is above the `limit`, or below `1 / limit`; the furthest first, whether it went up or down. What has no last price is not in it. Exactly at the limit is fine.'),
      `def moved(today, last, limit):
    found = [(name, round(today[name] / last[name], 2)) for name in today]
    return sorted((f for f in found if f[1] > limit or f[1] < 1 - (limit - 1)), key=lambda f: -f[1])`,
      { test: `last = {"rice": 40.0, "sugar": 5.0, "oil": 30.0, "tea": 20.0, "salt": 2.0, "figs": 60.0, "gone": 5.0}
today = {"rice": 60.0, "sugar": 50.0, "oil": 19.0, "tea": 1.0, "salt": 3.02, "figs": 40.0, "new": 7.0}
got = moved(today, last, 1.5)
assert got == [("tea", 0.05), ("sugar", 10.0), ("oil", 0.63), ("salt", 1.51)], got
assert moved(today, {}, 1.5) == [] and moved({}, last, 1.5) == []` },
      [B('المسافة: `abs(math.log(ratio))`. قارنها بـ `math.log(limit)`.', 'The distance is `abs(math.log(ratio))`. Compare it with `math.log(limit)`.'), B('أضف جزءاً صغيراً (`1e-9`) حتى لا يفشل الحد نفسه بسبب float.', 'Add a tiny bit (`1e-9`), so that floats do not spoil what is exactly at the limit.')],
      `import math

def moved(today, last, limit):
    ratios = {name: price / last[name] for name, price in today.items() if name in last}
    far = [name for name, ratio in ratios.items() if abs(math.log(ratio)) > math.log(limit) + 1e-9]
    return [(name, round(ratios[name], 2)) for name in sorted(far, key=lambda name: -abs(math.log(ratios[name])))]`),
    D(B('اكتب `strange(values, limit=3.5, smallest=0.0)`: أماكن القيم التي تبعد عن الوسيط أكثر من `limit` مرة من المسافة المعتادة (`1.4826` × وسيط المسافات). والمسافة المعتادة لا تقل عن `smallest`. وإن كانت صفراً فكل ما يختلف عن الوسيط غريب. و`None` لا يُحسب ولا يظهر. وأقل من 5 قيم موجودة: `[]`.', 'Write `strange(values, limit=3.5, smallest=0.0)`: the places of the values that are further from the median than `limit` times the usual distance (`1.4826` × the median of the distances). The usual distance is never below `smallest`. If it is zero, everything that differs from the median is strange. A `None` does not count, and is not in the answer. With fewer than 5 values that are there, it is `[]`.'),
      `from statistics import mean, stdev

def strange(values, limit=3.5, smallest=0.0):
    middle, spread = mean(values), stdev(values)
    return [n for n, v in enumerate(values) if abs(v - middle) > limit * spread]`,
      { test: `assert strange([21, 22, 22, 23, 23, 24, 24, 25, 240, 260]) == [8, 9]
assert strange([21, None, 22, 22, 240, 23, 23, None, 24]) == [4]
assert strange([5, 5, 5, 5, 6]) == [4] and strange([5, 5, 5, 5, 6], smallest=0.5) == []
assert strange([5, 5, 5, 5, 9], smallest=0.5) == [4]
assert strange([1, 1, 1, 90]) == [] and strange([None] * 9 + [1, 2, 3, 900]) == []
assert strange([]) == [] and strange([3] * 6) == []
assert strange([10, 11, 12, 13, 14, 19]) == [] and strange([10, 11, 12, 13, 14, 21]) == [5]` },
      [B('`filled = [v for v in values if v is not None]`، ثم الوسيط، ثم وسيط `abs(v - middle)`.', '`filled = [v for v in values if v is not None]`, then the median, then the median of `abs(v - middle)`.'), B('مع مسافة صفر يعمل الشرط نفسه: `abs(v - middle) > limit * 0`.', 'With a distance of zero, the same condition works: `abs(v - middle) > limit * 0`.')],
      `from statistics import median

def strange(values, limit=3.5, smallest=0.0):
    filled = [v for v in values if v is not None]
    if len(filled) < 5:
        return []
    middle = median(filled)
    usual = max(1.4826 * median(abs(v - middle) for v in filled), smallest)
    return [n for n, v in enumerate(values) if v is not None and abs(v - middle) > limit * usual]`),
    D(B('من يكتب رقماً بيده يخطئ بطرق معروفة. اكتب `slip(meant, typed)` لنصين من أرقام: `"same"`، و`"swapped"` إن تبادل رقمان متجاوران مكانيهما، و`"one digit"` إن اختلف رقم واحد والطول نفسه، و`"missing"` إن نقص رقم واحد، و`"extra"` إن زاد رقم واحد، وإلا `None`.', 'People who type a number make mistakes of known kinds. Write `slip(meant, typed)` for two texts of digits: `"same"`; `"swapped"` if two neighbours have changed places; `"one digit"` if a single digit differs, and the length is the same; `"missing"` if one digit is not there; `"extra"` if there is one too many; and else `None`.'),
      `def slip(meant, typed):
    if meant == typed:
        return "same"
    if sorted(meant) == sorted(typed):
        return "swapped"
    return "missing" if len(typed) < len(meant) else "extra"`,
      { test: `for meant, typed, want in (("1250", "1250", "same"), ("1250", "1520", "swapped"), ("1250", "0251", None), ("1250", "1260", "one digit"), ("1250", "1360", None), ("1250", "125", "missing"), ("1250", "250", "missing"),
                            ("1250", "150", "missing"), ("1250", "12250", "extra"), ("1250", "1251", "one digit"), ("1250", "12", None), ("1250", "1350", "one digit"), ("1250", "135", None), ("1250", "12505", "extra"), ("1250", "31205", None), ("12", "21", "swapped"), ("5", "", "missing"), ("1122", "2211", None)):
    assert slip(meant, typed) == want, (meant, typed, slip(meant, typed))` },
      [B('للطول نفسه: قائمة الأماكن المختلفة. واحد يعني رقماً، واثنان متجاوران ومتبادلان يعني swapped.', 'For the same length, make a list of the places that differ. One is a digit, and two that are neighbours and crossed are a swap.'), B('للناقص: هل يوجد مكان إن حذفت رقمه من الأطول صارا متساويين؟', 'For a missing one: is there a place where, if you take the digit out of the longer text, the two are equal?')],
      `def slip(meant, typed):
    if meant == typed:
        return "same"
    if len(meant) == len(typed):
        places = [n for n in range(len(meant)) if meant[n] != typed[n]]
        if len(places) == 1:
            return "one digit"
        if len(places) == 2 and places[1] == places[0] + 1 and meant[places[0]] == typed[places[1]] and meant[places[1]] == typed[places[0]]:
            return "swapped"
        return None
    if abs(len(meant) - len(typed)) != 1:
        return None
    longer, shorter = (meant, typed) if len(meant) > len(typed) else (typed, meant)
    if any(longer[:n] + longer[n + 1:] == shorter for n in range(len(longer))):
        return "missing" if longer == meant else "extra"
    return None`),
    D(B('اكتب الصنف `Shelf(limit)`: ‏`arrive(sku, price)` تعيد `"new"` أو `"taken"` أو `"held"`، و`valid` قاموس الأسعار السارية، و`held` قاموس `منتج: سعر ينتظر`. الموقوف لا يغيّر الساري. وسعر جديد يصل لمنتج ينتظر يحل محل المنتظر، إن كان مقبولاً دخل وفرغ الرف. و`decide(sku, right)`: الصحيح يصير السارية، والخطأ يُترك، وإن لم ينتظر شيء `KeyError`.', 'Write the class `Shelf(limit)`: `arrive(sku, price)` returns `"new"`, `"taken"` or `"held"`; `valid` is a dictionary of the prices that are valid, and `held` is a dictionary `product: price that waits`. What is held does not change what is valid. If another price arrives for a product that waits, it takes the place of the waiting one; if it is acceptable, it gets in, and the shelf is empty again. With `decide(sku, right)`, a right one becomes valid, and a wrong one is dropped. If nothing waits, it is a `KeyError`.'),
      `class Shelf:
    def __init__(self, limit):
        self.limit, self.valid, self.held = limit, {}, {}

    def arrive(self, sku, price):
        last = self.valid.get(sku, price)
        self.valid[sku] = price
        if price / last > self.limit:
            self.held[sku] = price
            return "held"
        return "taken"

    def decide(self, sku, right):
        self.held.pop(sku, None)`,
      { test: `s = Shelf(1.5)
assert [s.arrive("tea", 18), s.arrive("tea", 20), s.arrive("tea", 2)] == ["new", "taken", "held"]
assert s.valid == {"tea": 20} and s.held == {"tea": 2}
assert s.arrive("tea", 200) == "held" and s.held == {"tea": 200} and s.valid == {"tea": 20}
assert s.arrive("tea", 21) == "taken" and s.held == {} and s.valid == {"tea": 21}
s.arrive("tea", 50); s.decide("tea", True)
assert s.valid == {"tea": 50} and s.held == {} and s.arrive("tea", 52) == "taken"
s.arrive("tea", 5); s.decide("tea", False)
assert s.valid == {"tea": 52} and s.held == {}
for sku in ("tea", "salt"):
    try:
        s.decide(sku, True)
    except KeyError:
        continue
    raise AssertionError("nothing was waiting")
assert Shelf(1.5).held is not Shelf(1.5).held` },
      [B('`self.held.pop(sku)` بلا قيمة ثانية ترفع `KeyError` وحدها.', 'A `self.held.pop(sku)` without a second value raises the `KeyError` by itself.'), B('حين يُقبل السعر: `self.held.pop(sku, None)`، ثم اكتب الساري.', 'When a price is accepted: `self.held.pop(sku, None)`, and then write the valid one.')],
      `class Shelf:
    def __init__(self, limit):
        self.limit, self.valid, self.held = limit, {}, {}

    def arrive(self, sku, price):
        last = self.valid.get(sku)
        if last is not None and not 1 / self.limit <= price / last <= self.limit:
            self.held[sku] = price
            return "held"
        self.held.pop(sku, None)
        self.valid[sku] = price
        return "new" if last is None else "taken"

    def decide(self, sku, right):
        price = self.held.pop(sku)
        if right:
            self.valid[sku] = price`),
    D(B('اكتب `best(decided, limits, look, miss)`: ‏`decided` قائمة `(factor, wrong)`، والموقوف ما كان `factor > limit`. ثمن الحد: `look` لكل موقوف، و`miss` لكل خطأ لم يُوقف. أعد `(limit, ثمنه)` للأرخص. وعند التساوي فالحد الأوسع، لأنه يزعج أقل. و`limits` فارغة: `ValueError`.', 'Write `best(decided, limits, look, miss)`: `decided` is a list of `(factor, wrong)`, and held is what has a `factor > limit`. The cost of a limit is `look` for each one that is held, and `miss` for each mistake that is not. Return `(limit, its cost)` for the cheapest. If two are equal, take the wider limit, as it disturbs people less. Empty `limits` are a `ValueError`.'),
      `def best(decided, limits, look, miss):
    costs = {limit: sum(wrong for factor, wrong in decided if factor < limit) * miss for limit in limits}
    limit = min(costs, key=costs.get)
    return limit, costs[limit]`,
      { test: `decided = [(1.05, False)] * 30 + [(1.12, False)] * 10 + [(1.15, True)] * 2 + [(1.3, False)] * 4 + [(1.6, True), (10, True), (12, True)]
assert best(decided, [1.02, 1.1, 1.14, 1.2, 1.5, 3], 4, 900) == (1.14, 36), best(decided, [1.02, 1.1, 1.14, 1.2, 1.5, 3], 4, 900)
assert best(decided, [1.02, 1.1, 1.14, 1.2, 1.5, 3], 4, 5) == (1.5, 22)
assert best(decided, [1.13, 1.14, 1.15], 4, 1) == (1.15, 30)
assert best([(1.1, False)], [1.2, 5, 2], 1, 1) == (5, 0), "equal: the widest one"
try:
    best(decided, [], 1, 1)
except ValueError:
    pass
else:
    raise AssertionError("no limits")` },
      [B('`min(limits, key=lambda limit: (cost(limit), -limit))`.', '`min(limits, key=lambda limit: (cost(limit), -limit))`.')],
      `def best(decided, limits, look, miss):
    def cost(limit):
        held = sum(factor > limit for factor, _ in decided)
        missed = sum(wrong for factor, wrong in decided if factor <= limit)
        return held * look + missed * miss
    limit = min(limits, key=lambda limit: (cost(limit), -limit))
    return limit, cost(limit)`)
  ],
  code: [
    C(B('`believable.py`: سعر يدخل، أو ينتظر على الرف في PostgreSQL', '`believable.py`: a price gets in, or waits on the shelf, in PostgreSQL'), `"""believable.py: takes a price, or holds it for a person. The last price that was right stays valid."""
from datetime import date
from decimal import Decimal
from math import log

import psycopg

TABLES = """
create table if not exists prices (
    supplier text, sku text, day date, price numeric(12, 2) not null check (price > 0),
    primary key (supplier, sku, day));
create table if not exists held (
    id bigint generated always as identity primary key,
    supplier text, sku text, day date, price numeric(12, 2) not null, last numeric(12, 2) not null, guess text not null,
    decision text check (decision in ('right', 'wrong')), who text, why text, decided_at timestamptz,
    unique (supplier, sku, day),
    check ((decision is null) = (who is null) and (decision is null) = (why is null)));
"""
KNOWN = {10: "a point in the wrong place", 100: "halalas, not riyals", 1.15: "with or without VAT", 3.75: "dollars or riyals"}


def guess(last: Decimal, price: Decimal, pack: int) -> str:
    size = abs(log(price / last))
    causes = KNOWN | ({pack: f"a piece or a carton of {pack}"} if pack > 1 else {})
    near = min(causes, key=lambda factor: abs(size - log(factor)))
    return causes[near] if abs(size - log(near)) < 0.02 else "no known cause"


def arrive(conn: psycopg.Connection, supplier: str, sku: str, day: date, price: Decimal, pack: int = 1, limit: float = 1.14) -> str:
    row = conn.execute("select price from prices where (supplier, sku) = (%s, %s) and day < %s order by day desc limit 1", (supplier, sku, day)).fetchone()
    if row is None or abs(log(price / row[0])) <= log(limit):
        conn.execute("insert into prices values (%s, %s, %s, %s) on conflict (supplier, sku, day) do update set price = excluded.price", (supplier, sku, day, price))
        return "new" if row is None else "taken"
    conn.execute("""insert into held (supplier, sku, day, price, last, guess) values (%s, %s, %s, %s, %s, %s)
                    on conflict (supplier, sku, day) do nothing""", (supplier, sku, day, price, row[0], guess(row[0], price, pack)))
    return "held"


def decide(conn: psycopg.Connection, held: int, decision: str, who: str, why: str) -> None:
    """In one transaction: the decision is written down, and a price that was right becomes the last price."""
    with conn.transaction():
        row = conn.execute("""update held set decision = %s, who = %s, why = %s, decided_at = now()
                              where id = %s and decision is null returning supplier, sku, day, price""", (decision, who, why, held)).fetchone()
        if row is None:
            raise ValueError(f"number {held} is not waiting for a decision")
        if decision == "right":
            conn.execute("insert into prices values (%s, %s, %s, %s) on conflict (supplier, sku, day) do update set price = excluded.price", row)`, { show: 1 }),
    C(B('`strange.py`: ما الغريب داخل كل مجموعة؟', '`strange.py`: what is strange within each group?'), `"""strange.py: which values are far from what is usual in their own group?"""
import numpy as np
import pandas as pd


def strange(table: pd.DataFrame, value: str, by: str | list[str], limit: float = 3.5, at_least: int = 8, ratio: bool = False) -> pd.DataFrame:
    """The lines that a person should look at, the strangest first. ratio=True for prices and amounts: half is as far as double."""
    values = table[value].astype(float)
    if ratio:
        values = np.log(values.where(values > 0))                  # 0 and less have no logarithm: your rules refuse them before
    group = values.groupby([table[name] for name in ([by] if isinstance(by, str) else by)])
    middle = group.transform("median")
    away = (values - middle).abs()
    usual = 1.4826 * away.groupby([table[name] for name in ([by] if isinstance(by, str) else by)]).transform("median")
    smallest = 0.01 * middle.abs().clip(lower=1) if not ratio else 0.01        # nearly all are the same: 1% is still usual
    score = away / usual.clip(lower=smallest)
    found = table.assign(usual=np.exp(middle) if ratio else middle, score=score.round(1))
    return found[(score > limit) & (group.transform("count") >= at_least)].sort_values("score", ascending=False)`)
  ],
  words: [
    W('anomaly', 'قيمة شاذة: مسموحة، لكنها غريبة عن المعتاد', 'a value that is allowed, but unlike the others', 'The anomaly was a price with a missing point.'),
    W('plausible', 'معقول: يمكن تصديقه', 'easy to believe', 'A price of 57 riyals is plausible, but not for sugar.'),
    W('robust', 'متين: لا تفسده قيم قليلة خاطئة', 'not upset by a few wrong values', 'The median is robust, and the mean is not.'),
    W('median absolute deviation', 'وسيط المسافات عن الوسيط (MAD)', 'the median of the distances from the median', 'We measure the usual distance with the median absolute deviation.'),
    W('false positive', 'إيقاف شيء سليم', 'holding something that was fine', 'Each false positive costs four minutes.'),
    W('trade-off', 'موازنة: تكسب شيئاً وتخسر آخر', 'gaining one thing by losing another', 'Every limit is a trade-off.')
  ],
  read: [
    R('NIST: Detection of Outliers', 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda35h.htm', 'اقرأ حتى قسم Modified Z-scores، وفيه الرقم 3.5 ومصدره.', 'Read down to “Modified Z-scores”, where the number 3.5 comes from.'),
    R('pandas: Group by (transformation)', 'https://pandas.pydata.org/docs/user_guide/groupby.html', 'قسم Transformation: قيمة للمجموعة على كل صف.', 'The part “Transformation”: a value of the group on each row.')
  ],
  challenge: B('خذ أسعاراً أو مبالغ حقيقية لستة أشهر. اعثر على أغرب عشرين بالقسمة على القيمة السابقة، واسأل عن كل واحدة، واكتب الجواب: خطأ أم حقيقة. ثم احسب الثمن لخمسة حدود، واختر واحداً، واكتب جملة تشرح اختيارك لمن لا يعرف البرمجة.',
    'Take real prices or amounts of six months. Find the twenty strangest by dividing by the value before, ask about each, and write down the answer: a mistake, or true. Then work out the cost for five limits, choose one, and write a sentence that explains your choice to somebody who does not program.'),
  quiz: [
    Q(B('قاعدة الأرباع أشارت إلى الزعفران، وتركت السكر الذي صار عشرة أضعاف. لماذا؟', 'The rule of the quarters pointed at the saffron, and left out the sugar at ten times its price. Why?'), [B('تقارن المنتج بغيره، لا بماضيه', 'It compares a product with others, not with its past'), B('لأن السكر رخيص دائماً في كل المتاجر', 'As sugar is always cheap, in each shop'), B('لأنها تحتاج إلى مئة منتج على الأقل', 'As it needs a hundred products at least'), B('لأن السعرين ليسا في اليوم نفسه', 'As the two prices are not of the same day')], B('57 رقم عادي بين الأسعار. وهو غريب للسكر فقط.', '57 is a normal number among prices. It is strange only for sugar.')),
    Q(B('الملح من 1.50 إلى 2.60، والزعفران من 390 إلى 402. أيهما أغرب؟', 'The salt went from 1.50 to 2.60, and the saffron from 390 to 402. Which one is stranger?'), [B('الملح، فقد ارتفع 73%', 'The salt, as it went up by 73%'), B('الزعفران، فقد ارتفع 12 ريالاً', 'The saffron, as it went up by 12 riyals'), B('هما سواء، فكلاهما ارتفع', 'They are equal, as both went up'), B('لا شيء يُعرف بسعرين فقط', 'Nothing can be said with only two prices')], B('الأسعار تُقارن بالقسمة. الفرق بالريال يتبع حجم السعر نفسه.', 'Prices are compared by dividing. The difference in riyals follows the size of the price itself.')),
    Q(B('ثلاث مدد من 250 دقيقة بين عشر مدد من 23. قاعدة المتوسط لم تجد شيئاً. لماذا؟', 'There are three times of 250 minutes among ten of about 23. The rule of the mean found nothing. Why?'), [B('الأخطاء نفسها وسّعت الانحراف', 'The mistakes themselves made the deviation large'), B('ثلاثة أخطاء أقل من أن تُحسب', 'Three mistakes are too few to count'), B('القاعدة تصلح للأسعار فقط', 'The rule is only for prices'), B('المتوسط حُذفت منه القيم الكبيرة', 'Large values are left out of a mean')], B('ترفع المتوسط وتوسع المسافة، فتختبئ. والوسيط لا يتحرك حتى يفسد النصف.', 'They pull up the mean and widen the distance, and so they hide. The median does not move until half is bad.')),
    Q(B('سعر جديد يساوي السابق × 1.15 بالضبط. ما أول ما تشك فيه؟', 'A new price is exactly 1.15 times the last one. What do you suspect first?'), [B('أن السعر صار بالضريبة', 'That it is with VAT now'), B('أن الفاصلة في غير مكانها', 'That the point is in the wrong place'), B('أنه سعر الكرتون', 'That it is the price of a carton'), B('أنه بالدولار', 'That it is in dollars')], B('لكل خطأ رقمه، و15% هي الضريبة. اقترح السبب، ودع إنساناً يسأل.', 'Each mistake has its number, and 15% is the VAT. Suggest the cause, and let a person ask.')),
    Q(B('سعر الشاي ينتظر قراراً. بأي سعر يعمل التقرير الآن؟', 'The price of the tea is waiting for a decision. Which price does the report use now?'), [B('بآخر سعر صحيح', 'The last one that was right'), B('بالجديد، حتى يُرفض', 'The new one, until it is refused'), B('بمتوسط السعرين', 'The mean of the two'), B('بلا سعر، والمنتج يختفي', 'None, and the product is gone')], B('الرف لا يغيّر الساري. فيستمر العمل، وتصل القيمة الجديدة حين يوافق إنسان.', 'The shelf does not change what is valid. The work goes on, and the new value comes in when a person agrees.')),
    Q(B('الحد 1.05 يوقف كل الأخطاء، و92% مما يوقفه سليم. ما الخطر الذي لا يظهر في الجدول؟', 'The limit 1.05 holds all mistakes, and 92% of what it holds is fine. Which danger is not in the table?'), [B('أن يتوقف الإنسان عن النظر', 'That the person stops looking'), B('أن يكبر جدول القرارات كثيراً', 'That the table of decisions becomes too large'), B('أن يصير البرنامج بطيئاً', 'That the program becomes slow'), B('أن تتغير الأسعار أسرع', 'That prices change faster')], B('من يضغط «صحيح» مئة مرة يضغطها للخطأ أيضاً. كل إيقاف بلا سبب يضعف الذي بعده.', 'Who presses “right” a hundred times presses it for the mistake, too. Each one that is held for nothing weakens the next.')),
    T(B('ماذا يطبع هذا؟\n\n```\nfrom statistics import median\nvalues = [1, 3, 4, 3, 90]\nmiddle = median(values)\nprint(median(abs(v - middle) for v in values))\n```', 'What does this print?\n\n```\nfrom statistics import median\nvalues = [1, 3, 4, 3, 90]\nmiddle = median(values)\nprint(median(abs(v - middle) for v in values))\n```'), ['1'], B('الوسيط 3، والمسافات 2 و0 و1 و0 و87، ووسيطها 1. والتسعون لم تغيّر شيئاً.', 'The median is 3, the distances are 2, 0, 1, 0 and 87, and their median is 1. The ninety changed nothing.'), null, 'from statistics import median\nvalues = [1, 3, 4, 3, 90]\nmiddle = median(values)\nprint(median(abs(v - middle) for v in values))'),
    T(B('أكمل، لتحصل على وسيط المنتج بجانب كل صف: ‏`table.groupby("sku")["price"].____("median")`', 'Complete it, to get the median of the product next to each row: `table.groupby("sku")["price"].____("median")`'), ['transform'], B('تعيد عموداً بطول الجدول. أما agg فتعيد صفاً لكل مجموعة.', 'It returns a column as long as the table. An agg returns one row for each group.')),
    O(B('رتّب حياة سعر غريب صحيح.', 'Put the life of a price that is strange and right in order.'), [B('يُقارن بآخر سعر، فيُوقف', 'It is compared with the last price, and held'), B('ينظر إنسان ويسأل المورد', 'A person looks, and asks the supplier'), B('يُكتب القرار ومن اتخذه', 'The decision is written, with who made it'), B('يصير هو السعر السابق', 'It becomes the last price')], B('لولا الخطوة الأخيرة لعاد التنبيه نفسه كل أسبوع.', 'Without the last step, the same warning would come back each week.'))
  ]
};
