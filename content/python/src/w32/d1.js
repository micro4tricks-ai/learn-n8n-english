// Python week 32, day 1 — quality in numbers: look at a file before you judge it, six questions with a number each, empty values in disguise, checking a sample against reality, limits with an owner and a history.
// Checked 2026-12-31 with Python 3.14.10, pandas 3.0.6 and 3.0.2 here and in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الجودة بالأرقام', 'Quality, in numbers'),
  goal: B('تنظر في ملف لم تره من قبل فتعرف ما فيه، وتقيس جودته بستة أسئلة لكل منها رقم وحد وصاحب، وتعرف ما لا يستطيع الجدول أن يخبرك به.',
    'You look at a file that you have never seen and know what is in it. You measure its quality with six questions, each with a number, a limit and an owner, and you know what the table itself cannot tell you.'),
  learn: [
    L(B('انظر قبل أن تحكم', 'Look before you judge'),
      B('في الأسبوع الماضي رفض خطك الصفوف السيئة. لكن من أين جاءت القواعد؟ من **النظر في الملف أولاً**. اسم هذا العمل data profiling: وصف كل عمود كما هو، قبل أن تقرر ما الصحيح.\n\nلكل عمود أربعة أسئلة:\n\n1. كم قيمة فارغة؟\n2. كم قيمة مختلفة؟ عمود `id` فيه 7 مختلفة من 8 ليس مفتاحاً.\n3. ما الأصغر وما الأكبر؟ عميل وُلد في 2091 يظهر هنا فوراً.\n4. **ما الأشكال؟** ضع `9` مكان كل رقم، و`A` مكان كل حرف. فيصير ألف هاتف ثلاثة أشكال أو أربعة، ولكل شكل قصة: برنامج، أو موظف، أو ملف Excel قديم.\n\nواقرأ الملف **نصاً**: `dtype=str`. فلو تركت pandas تحوّل الأنواع لضاع الصفر من أول الهاتف قبل أن تراه.\n\nفي المثال ثمانية عملاء فقط. جد فيهم أربعة أسئلة تسألها لصاحب الملف.',
        'Last week your pipeline refused the bad rows. But where did its rules come from? From **looking at the file first**. This is called data profiling: you describe each column as it is, before you decide what is right.\n\nThere are four questions for each column:\n\n1. How many values are empty?\n2. How many different ones are there? An `id` with 7 different values in 8 rows is not a key.\n3. Which is the smallest, and which the largest? A customer who was born in 2091 shows up here at once.\n4. **Which shapes are there?** Put a `9` for each digit, and an `A` for each letter. A thousand phone numbers become three or four shapes, and each has a story: a program, a person, an old Excel file.\n\nRead the file as **text**, with `dtype=str`. If pandas may choose the types, the 0 at the start of a phone number is gone before you have seen it.\n\nThe example has only eight customers. Find four questions in it that you would ask the owner of the file.'),
      `import re
from collections import Counter

import pandas as pd

raw = pd.DataFrame({
    "customer": ["C-101", "C-102", "C-103", "C-103", "104", "C-105", "C-106", "C-107"],
    "phone": ["0551234567", "966551234568", "0551234569", "0551234569", "055 123 4570", "", "0551234571", "1.55E+08"],
    "birth": ["1990-05-01", "1985-11-23", "1900-01-01", "1900-01-01", "1999-02-11", "1900-01-01", "2091-03-04", "1978-07-30"],
    "orders": ["3", "12", "1", "1", "0", "7", "-", "4"],
})


def shape(text):
    """'C-101' -> 'A-999'. Values with the same shape were written by the same habit."""
    return re.sub(r"[0-9]", "9", re.sub(r"[^\\W\\d_]", "A", text))


def profile(table):
    lines = []
    for name in table:
        values = table[name].astype(str)
        filled = values[values.str.strip() != ""]
        shapes = Counter(filled.map(shape))
        lines.append({"column": name, "empty": len(values) - len(filled), "different": filled.nunique(), "smallest": filled.min(), "largest": filled.max(),
                      "shapes": ", ".join(f"{s} x{n}" for s, n in shapes.most_common(3)) + (" ..." if len(shapes) > 3 else "")})
    return pd.DataFrame(lines)


for line in profile(raw).to_dict("records"):
    print(f"{line['column']:9} empty {line['empty']}, different {line['different']}, from {line['smallest']!r} to {line['largest']!r}")
    print(f"{'':9} {line['shapes']}")`,
      B('كتب قواعد الهاتف من ذاكرته: «يبدأ بـ 05». رُفض ثلث العملاء. كان فرع كامل يكتب الرقم بـ 966، وهذا كان يظهر في دقيقة واحدة من النظر.', 'They wrote the rule for phones from memory: “it begins with 05”. A third of the customers was refused. A whole branch wrote its numbers with 966, and one minute of looking would have shown it.'), { run: 1 }),
    L(B('ستة أسئلة، ولكل منها رقم', 'Six questions, with a number for each'),
      B('«البيانات سيئة» جملة لا تصلح شيئاً. قسمها إلى ستة أسئلة:\n\n| السؤال | الاسم | مثال |\n|---|---|---|\n| هل القيمة موجودة؟ | completeness | 75% لهم هاتف |\n| هل شكلها ومداها مقبولان؟ | validity | 83% من الهواتف جوال |\n| هل كل شيء مرة واحدة؟ | uniqueness | رقم الطلب لا يتكرر |\n| هل تتفق الحقول معاً؟ | consistency | الكمية × السعر = المجموع |\n| هل وصلت في وقتها؟ | timeliness | لا أقدم من 7 أيام |\n| هل هي الحقيقة؟ | accuracy | أهذا هاتفه فعلاً؟ |\n\nكل سؤال سطر واحد في pandas، لأن **متوسط عمود من True وFalse هو النسبة**.\n\nوافصل الأول عن الثاني: الصحة تُقاس على القيم **الموجودة** فقط. وإلا حُسب كل هاتف فارغ مرتين، ولم تعرف أيهما تصلح: النموذج الذي لا يطلب الهاتف، أم الذي يقبل أي شيء.\n\nوالسؤال السادس لا يجيب عنه الجدول. له درس وحده.',
        '“The data is bad” is a sentence that repairs nothing. Divide it into six questions:\n\n| The question | Its name | An example |\n|---|---|---|\n| Is the value there? | completeness | 75% have a phone |\n| Are its form and range allowed? | validity | 83% of the phones are mobiles |\n| Is each thing there once? | uniqueness | no order number comes twice |\n| Do the fields agree? | consistency | quantity × price = total |\n| Did it come in time? | timeliness | not older than 7 days |\n| Is it the truth? | accuracy | is that really their phone? |\n\nEach question is a single line of pandas, because **the mean of a column of True and False is the share**.\n\nKeep the first apart from the second: validity is measured only over the values that **are there**. Otherwise each empty phone counts twice, and you do not know what to repair: the form that does not ask for a phone, or the one that accepts anything.\n\nThe table has no answer to the sixth question. It gets a lesson of its own.'),
      `import pandas as pd

today = pd.Timestamp("2026-06-05")
orders = pd.DataFrame({
    "id": [1, 2, 3, 3, 5, 6, 7, 8],
    "phone": ["0551234567", None, "0551234569", "0551234569", "12345", "0551234571", "0551234572", None],
    "city": ["Riyadh", "Abha", "Abha", "Abha", "Atlantis", "Taif", "Taif", "Riyadh"],
    "quantity": [2, 1, 3, 3, 1, 4, 1, 1],
    "price": [10, 20, 5, 5, 7, 10, 30, 8],
    "total": [20, 20, 15, 15, 7, 35, 30, 8],
    "saved": pd.to_datetime(["2026-06-04", "2026-06-04", "2026-06-05", "2026-06-05", "2026-06-05", "2026-06-05", "2026-05-02", "2026-06-05"]),
})


def share(good):
    return round(100 * float(good.mean()), 1)


phones = orders["phone"].dropna()
measures = {
    "complete:   has a phone": share(orders["phone"].notna()),
    "valid:      the phone is a mobile": share(phones.str.fullmatch(r"05\\d{8}")),
    "valid:      the city is on our list": share(orders["city"].isin(["Riyadh", "Abha", "Taif", "Jeddah"])),
    "unique:     the id is there once": share(~orders.duplicated("id", keep=False)),
    "consistent: quantity x price = total": share(orders["quantity"] * orders["price"] == orders["total"]),
    "in time:    not older than 7 days": share(today - orders["saved"] <= pd.Timedelta(days=7)),
}
for name, value in measures.items():
    print(f"{name:40}{value:6} %")
print("accurate:   is it the phone of this customer?  The table cannot say.")`,
      B('كتب في التقرير: «جودة الهاتف 62%». سأله المدير: ماذا أفعل؟ ولم يعرف. 25% بلا هاتف و13% بهاتف خطأ عملان مختلفان، لشخصين مختلفين.', 'They wrote in the report: “quality of the phones: 62%”. The manager asked: and what do I do? They did not know. 25% without a phone and 13% with a wrong one are two different jobs, for two different people.'), { run: 1 }),
    L(B('فارغ لا يبدو فارغاً', 'Empty, without looking empty'),
      B('تقول pandas: لا قيمة ناقصة. والحقيقة أن 6 من 10 هواتف لا قيمة لها. من أين جاء هذا؟ من **حقل إجباري**: النموذج يرفض أن يُترك فارغاً، فيكتب الموظف أي شيء ليكمل عمله.\n\nثلاثة أشكال للفراغ المتنكر:\n\n- **كلمات:** `-` و`N/A` و`none` و«لا يوجد».\n- **أرقام مخترعة:** `0500000000` والعمر `0` والتاريخ `1900-01-01`.\n- **الخيار الأول في القائمة:** المدينة «أبها» لـ 80% من العملاء. قد تكون حقيقة، وقد تكون أول سطر في قائمة منسدلة.\n\nالأول يُكتشف بقائمة كلمات. والثاني والثالث يُكتشفان بسؤال واحد: **أي قيمة تأخذ أكثر من نصيبها بكثير؟** هذا ما تفعله `suspects`.\n\nثم تقرر لكل حالة وحدها. العمر 0 مستحيل، فيصير فارغاً. أما «أبها» فلا تمسحها: اسأل المتجر. **الشك ليس دليلاً.**',
        'pandas says that nothing is missing. The truth is that 6 of the 10 phones are worth nothing. Where does this come from? From a **field that must be filled**: the form does not let you leave it empty, so people write anything to get on with their work.\n\nAn empty value has three disguises:\n\n- **Words:** a `-`, an `N/A`, a `none`, or the same in Arabic.\n- **Invented numbers:** `0500000000`, the age `0`, the date `1900-01-01`.\n- **The first choice of a list:** the city is Abha for 80% of the customers. That may be true, or Abha may be the first line of a drop-down list.\n\nThe first kind is found with a list of words. The other two are found with one question: **which value takes far more than its share?** This is what `suspects` does.\n\nThen you decide for each case by itself. An age of 0 is impossible, so it becomes empty. But do not wipe Abha out: ask the shop. **A suspicion is not a proof.**'),
      `import pandas as pd

table = pd.DataFrame({
    "phone": ["0551234567", "0500000000", "-", "0551234569", "0500000000", "N/A", "0500000000", "0551234570", "none", "0551234571"],
    "city": ["Abha", "Abha", "Riyadh", "Abha", "Abha", "Taif", "Abha", "Abha", "Abha", "Abha"],
    "age": [34, 0, 41, 0, 29, 0, 0, 52, 0, 38],
})
WORDS = {"", "-", "--", "n/a", "na", "none", "null", "unknown", "?", "لا يوجد"}
print("empty, says pandas:", table.isna().sum().to_dict())


def suspects(column, most=0.25):
    """One value that takes far more than its share is often a habit, and not a fact."""
    shares = column.value_counts(normalize=True)
    expected = 1 / len(shares)
    return {value: round(float(s), 2) for value, s in shares.items() if s > most and s > 2 * expected}


clean = table.copy()
for name in clean.select_dtypes(include=["object", "string"]):
    clean[name] = clean[name].mask(clean[name].str.strip().str.lower().isin(WORDS))
print("after the words that mean nothing:", clean.isna().sum().to_dict())
for name in clean:
    print(name, suspects(clean[name].dropna()))

invented = clean["phone"].map(lambda phone: len(set(phone[2:])) == 1, na_action="ignore") == True
clean["phone"] = clean["phone"].mask(invented)              # 05 and then one digit eight times
clean["age"] = clean["age"].mask(clean["age"] == 0)          # nobody of age 0 buys here
print("after a decision for each:", clean.isna().sum().to_dict(), "and the city needs a question to the shop")`,
      B('أُرسلت رسالة شكر إلى «أكثر العملاء شراءً». كان رقمه `0500000000`، ومعه 4,100 طلب. لم يكن عميلاً، بل زر «تخطٍّ».', 'A letter of thanks went to “the customer who buys the most”. The phone was `0500000000`, with 4,100 orders. It was not a customer. It was a way of saying “skip”.'), { run: 1 }),
    L(B('قارن عيّنة بالواقع', 'Compare a sample with reality'),
      B('هاتف بشكل صحيح تماماً قد يكون لشخص آخر. لا قاعدة تكشف هذا. الطريق الوحيد أن **تسأل الواقع**: اتصل بالعميل، أو افتح الفاتورة، أو عُدّ ما على الرف. ولن تفعل هذا لعشرة آلاف، فتأخذ عيّنة.\n\nوللعيّنة قاعدتان:\n\n**1. بالصدفة، لا من الأعلى.** أول 100 صف جاءت من ملف قديم، فقالت: 34% خطأ. والحقيقة 3.5%. استعمل `random.sample`، وثبّت البذرة، ليستطيع غيرك أن يعيد الفحص على الصفوف نفسها.\n\n**2. قل كم أنت متأكد.** وجدت صفر أخطاء في 20 صفاً؟ هذا لا يعني صفراً: قد يصل الخطأ الحقيقي إلى 16%. تعطيك `wilson` المدى. انظر كيف يضيق مع العدد: 200 صف تكفي أكثر الأسئلة.\n\nوإن اختلفت المصادر فخذ من كل واحد عيّنته. 50 من التطبيق و50 من المتجر أنفع من 100 من الجميع، لأن السؤال القادم سيكون: **أيهما السبب؟**',
        'A phone number of a perfect form may belong to somebody else. No rule finds that. The only way is to **ask reality**: call the customer, open the invoice, count what is on the shelf. You will not do that for ten thousand of them, so you take a sample.\n\nThere are two rules for a sample:\n\n**1. By chance, and not from the top.** The first 100 rows came from an old file, and said: 34% are wrong. The truth is 3.5%. Use `random.sample`, and keep the seed, so that somebody else can check the same rows again.\n\n**2. Say how sure you are.** You found no mistake in 20 rows? That does not mean none: the real share may be as high as 16%. The function `wilson` gives you the range. See how it gets narrower with the number: 200 rows are enough for most questions.\n\nIf there are several sources, take a sample of each. 50 from the app and 50 from the shop are worth more than 100 of everything, as the next question will be: **which of the two is it?**'),
      `import math
import random


def wilson(errors, checked):
    """Between which two shares does the real one lie? (95%)"""
    z, p = 1.96, errors / checked
    middle = (p + z * z / (2 * checked)) / (1 + z * z / checked)
    half = z / (1 + z * z / checked) * math.sqrt(p * (1 - p) / checked + z * z / (4 * checked ** 2))
    return max(0.0, middle - half), min(1.0, middle + half)


for errors, checked in ((0, 20), (0, 50), (2, 50), (8, 200), (40, 1000)):
    low, high = wilson(errors, checked)
    print(f"{errors:3} wrong of {checked:4} checked: the real share is between {low:5.1%} and {high:5.1%}")

pick = random.Random(5)
customers = [{"id": n, "wrong": pick.random() < (0.30 if n <= 600 else 0.02)} for n in range(1, 10_001)]      # the first 600 came from an old file
first = customers[:100]
sample = pick.sample(customers, 100)
print("the first 100 rows say:", sum(c["wrong"] for c in first), "% wrong")
print("100 rows by chance say:", sum(c["wrong"] for c in sample), "% wrong")
print("the truth:             ", round(sum(c["wrong"] for c in customers) / 100, 1), "% wrong")`,
      B('فحصوا 10 فواتير وكانت كلها صحيحة، فكتبوا «الدقة 100%». بعد شهر وُجد أن خُمس الفواتير خطأ. وعشر عيّنات سليمة ممكنة جداً مع هذا الرقم: مرة من كل تسع.', 'They checked 10 invoices, all of them were right, and they wrote “accuracy: 100%”. A month later it turned out that one invoice in five was wrong. Ten good ones in a row are quite possible then: it happens one time in nine.'), { run: 1 }),
    L(B('رقم، وحد، وصاحب، وتاريخ', 'A number, a limit, an owner and a history'),
      B('الرقم 79% وحده لا يقول شيئاً. أهو جيد؟ أضف إليه ثلاثة أشياء:\n\n- **الحد:** كم يكفي؟ والجواب من الاستعمال، لا من الهواء. الهاتف 90% يكفي للتسويق. أما «المجموع صحيح» فلا يُقبل فيه أقل من 100%، لأنه مال.\n- **الصاحب:** اسم شخص يستطيع أن يصلح، لا اسم من يقرأ التقرير.\n- **التاريخ:** اكتب كل قياس في جدول. فالذي ينزل من 99 إلى 95 إلى 88 مشكلة قبل أن يصل إلى الحد. ونزول كبير في أسبوع واحد يعني غالباً تحديثاً جديداً لبرنامج.\n\nوقس **كل مصدر وحده**. في المثال المتوسط 93.8، ويبدو مطمئناً. وتحته تطبيق ينهار.\n\nولا تجعل لكل شيء مقياساً. خمسة يُنظر إليها أفضل من خمسين لا يقرؤها أحد. ابدأ بما ضرّ أحداً في الشهور الماضية.\n\nوالملف الجاهز `quality.py` يفعل هذا: يقيس، ويكتب التاريخ، ويعيد فقط ما يحتاج إلى نظر.',
        'The number 79% says nothing by itself. Is it good? Add three things to it:\n\n- **The limit:** how much is enough? The answer comes from the use, and not out of the air. 90% with a phone is enough for marketing. But for “the total adds up” nothing below 100% will do, as it is money.\n- **The owner:** the name of somebody who can repair it, and not of the one who reads the report.\n- **The history:** write each measurement into a table. What falls from 99 to 95 to 88 is a problem before it reaches the limit. And a large fall within one week mostly means a new version of some program.\n\nMeasure **each source by itself**. In the example the average is 93.8, and looks fine. Below it, an app is falling apart.\n\nAnd do not measure everything. Five that somebody looks at are better than fifty that nobody reads. Begin with what has hurt somebody in the last months.\n\nThe ready file `quality.py` does this: it measures, writes the history, and returns only what somebody has to look at.'),
      `import pandas as pd

# one line for each measure of each week, as the pipeline wrote it
notes = pd.DataFrame(
    [("shop", "has a phone", 90, w, v) for w, v in enumerate([97, 97, 96, 97], 21)]
    + [("app", "has a phone", 90, w, v) for w, v in enumerate([99, 95, 88, 79], 21)]
    + [("shop", "total adds up", 100, w, v) for w, v in enumerate([100, 100, 100, 100], 21)]
    + [("app", "total adds up", 100, w, v) for w, v in enumerate([100, 100, 100, 99.4], 21)],
    columns=["source", "measure", "needed", "week", "value"])
wide = notes.pivot(index=["source", "measure", "needed"], columns="week", values="value").reset_index()

for row in wide.to_dict("records"):
    now, before = row[24], [row[w] for w in (21, 22, 23)]
    state = "BELOW" if now < row["needed"] else "falling" if now < min(before) - 2 else "good"
    print(f"{state:8}{row['source']:6}{row['measure']:15} needed {row['needed']:3}  weeks: {'  '.join(f'{v:g}' for v in [*before, now])}")
print("one number for all:", round(float(notes.loc[notes['week'] == 24, 'value'].mean()), 1), "<- it looks fine, and helps nobody")`,
      B('لوحة فيها 60 مقياساً، نصفها أحمر منذ شهور. حين احمرّ الذي يهم لم يره أحد. احذف كل مقياس لا يغيّر لونُه ما يفعله أحد.', 'A dashboard with 60 measures, half of them red for months. When the one that matters turned red, nobody saw it. Delete each measure whose colour does not change what anybody does.'), { run: 1 })
  ],
  practice: [
    P('خذ ملفاً حقيقياً من عملك وشغّل عليه `look_at.py` من قسم الكود.', 'Take a real file from your work, and run the `look_at.py` of the code part on it.', 'اكتب ثلاثة أسئلة لصاحب الملف. وإن لم تجد سؤالاً فانظر إلى عمود الأشكال ثانية.', 'Write down three questions for the owner of the file. If you find none, look at the column of shapes again.'),
    P('في المثال الثاني احسب صحة الهاتف على كل الصفوف، لا على الموجود فقط.', 'In the second example, measure the validity of the phones over all rows, and not only over those that are there.', '62.5% بدل 83.3%: رقم واحد فيه مشكلتان مختلفتان.', '62.5% in place of 83.3%: one number with two different problems in it.'),
    P('أضف إلى المثال الثاني سؤالاً سابعاً: كل طلب مدينته الرياض مجموعه 10 أو أكثر.', 'Add a seventh question to the second example: each order from Riyadh has a total of 10 or more.', '`(orders["city"] != "Riyadh") | (orders["total"] >= 10)`، والنتيجة 87.5%.', '`(orders["city"] != "Riyadh") | (orders["total"] >= 10)`, and the result is 87.5%.'),
    P('في المثال الثالث غيّر `most` إلى 0.05.', 'In the third example, change `most` to 0.05.', 'القائمة هي نفسها، لأن الشرط الثاني (ضعف النصيب العادل) ما زال يحمي. احذفه وانظر.', 'The list is the same, as the second condition (double the fair share) still protects you. Remove it, and look.'),
    P('كم صفاً تفحص لتقول «الخطأ أقل من 2%» إن لم تجد شيئاً؟ جرّب مع `wilson(0, n)`.', 'How many rows do you have to check to say “less than 2% are wrong”, if you find nothing? Try it with `wilson(0, n)`.', '189 صفاً. وقاعدة سريعة للذاكرة: اقسم 4 على النسبة.', '189 rows. A quick rule to remember: divide 4 by the share.'),
    P('اكتب لجدول تعرفه خمسة مقاييس: الاسم، والحد، ومن يصلح.', 'Write down five measures for a table that you know: the name, the limit, and who repairs it.', 'إن لم تجد اسماً في العمود الثالث، فهذا المقياس لن يصلح شيئاً.', 'If there is no name in the third column, that measure will not repair anything.')
  ],
  drills: [
    D(B('اكتب `shapes(values)`: قاموس `شكل: عدد`، الأكثر أولاً، والمتساوي أبجدياً. الشكل: كل سلسلة أرقام تصير `9`، وكل سلسلة حروف `A` (بأي لغة)، والمسافات في الطرفين تُحذف، والباقي كما هو. و`None` والفارغ شكلهما `(empty)`.', 'Write `shapes(values)`: a dictionary `shape: count`, the most frequent first, and equal ones in the order of the alphabet. The shape: each run of digits becomes a `9`, each run of letters an `A` (in any language), spaces at both ends go, and the rest stays. For `None` and an empty text, it is `(empty)`.'),
      `import re

def shapes(values):
    found = {}
    for value in values:
        key = re.sub("[a-zA-Z]", "A", re.sub("[0-9]", "9", value))
        found[key] = found.get(key, 0) + 1
    return found`,
      { test: `got = shapes(["C-101", "C-9", " 104", "AB-7 ", "", None, "  ", "حي 12", "é2", "٠٥٥", "x_1"])
assert got == {"(empty)": 3, "A-9": 3, "9": 2, "A 9": 1, "A9": 1, "A_9": 1}, got
assert list(got) == ["(empty)", "A-9", "9", "A 9", "A9", "A_9"], list(got)
assert shapes([]) == {}` },
      [B('الحروف بكل اللغات: `[^\\W\\d_]+`، والأرقام: `\\d+`.', 'Letters of all languages are `[^\\W\\d_]+`, and digits are `\\d+`.'), B('الترتيب: `key=lambda item: (-item[1], item[0])`.', 'For the order: `key=lambda item: (-item[1], item[0])`.')],
      `import re

def shapes(values):
    found = {}
    for value in values:
        text = (value or "").strip()
        key = re.sub(r"\\d+", "9", re.sub(r"[^\\W\\d_]+", "A", text)) or "(empty)"
        found[key] = found.get(key, 0) + 1
    return dict(sorted(found.items(), key=lambda item: (-item[1], item[0])))`),
    D(B('اكتب `quality(values, valid)`: ‏`(complete, right)` بالمئة بخانة واحدة. الفارغ: `None`، أو نص فارغ أو مسافات، أو إحدى `-` و`n/a` و`none` بأي حالة حروف. والثاني يُقاس على الموجود فقط، وهو `None` إن لم يوجد شيء. ولا تنادِ `valid` على فارغ. والقائمة الفارغة تعطي `(0.0, None)`.', 'Write `quality(values, valid)`: it returns `(complete, right)` in percent, with one decimal. Empty is `None`, a text of nothing or of spaces, or one of `-`, `n/a` and `none` in any case. The second is measured only over what is there, and is `None` if there is nothing. Never call `valid` with an empty value. An empty list gives `(0.0, None)`.'),
      `def quality(values, valid):
    filled = [v for v in values if v]
    return round(100 * len(filled) / len(values), 1), round(100 * sum(valid(v) for v in filled) / len(values), 1)`,
      { test: `asked = []
def phone(v):
    asked.append(v)
    return v.startswith("05") and len(v) == 10
assert quality(["0551234567", "12", None, " ", "N/A", "-", "0559876543", "None"], phone) == (37.5, 66.7)
assert asked == ["0551234567", "12", "0559876543"], asked
assert quality([None, ""], phone) == (0.0, None)
assert quality([], phone) == (0.0, None)
assert quality([0, 5, None, -1], lambda v: v >= 0) == (75.0, 66.7), "a 0 is a value"` },
      [B('`0` قيمة، و`if v` تحذفها. اسأل عن `None`، ثم عن النص.', 'A `0` is a value, and an `if v` drops it. Ask for `None`, and then about the text.')],
      `NOTHING = {"", "-", "n/a", "none"}

def quality(values, valid):
    values = list(values)
    filled = [v for v in values if v is not None and str(v).strip().lower() not in NOTHING]
    complete = round(100 * len(filled) / len(values), 1) if values else 0.0
    right = round(100 * sum(bool(valid(v)) for v in filled) / len(filled), 1) if filled else None
    return complete, right`),
    D(B('جدولان يجب أن يتفقا: `orders` قاموس `رقم: مجموع` (نص مثل `"10.30"`)، و`lines` قائمة `(رقم الطلب, الكمية, سعر الوحدة)`. اكتب `disagree(orders, lines)`: قاموس `رقم: سبب` مرتب بالرقم. السبب: `no lines` لطلب بلا سطور، و`no order` لسطور بلا طلب، وإلا الفرق نصاً `"-0.10"` (السطور ناقص المجموع).', 'Two tables that have to agree: `orders` is a dictionary `number: total` (texts such as `"10.30"`), and `lines` is a list of `(order number, quantity, price of one)`. Write `disagree(orders, lines)`: a dictionary `number: reason`, sorted by the number. The reason is `no lines` for an order without lines, `no order` for lines without an order, and else the difference as a text such as `"-0.10"` (the lines minus the total).'),
      `def disagree(orders, lines):
    sums = {}
    for number, quantity, price in lines:
        sums[number] = sums.get(number, 0) + quantity * float(price)
    return {n: str(sums[n] - float(total)) for n, total in orders.items() if sums[n] != float(total)}`,
      { test: `orders = {3: "0.30", 1: "10.30", 2: "5.00", 7: "9.00", 8: "100.00"}
lines = [(1, 1, "10.20"), (3, 3, "0.10"), (2, 1, "5.00"), (9, 1, "1.00"), (8, 3, "33.50"), (4, 2, "1")]
got = disagree(orders, lines)
assert got == {1: "-0.10", 4: "no order", 7: "no lines", 8: "0.50", 9: "no order"}, got
assert list(got) == [1, 4, 7, 8, 9]
assert disagree({}, []) == {}
assert disagree({1: "0"}, []) == {1: "no lines"}` },
      [B('`3 * 0.1 != 0.3` في float. المال بـ `Decimal`.', 'With floats, `3 * 0.1 != 0.3`. Use a `Decimal` for money.'), B('امشِ على `sorted(orders.keys() | sums.keys())`.', 'Go through `sorted(orders.keys() | sums.keys())`.')],
      `from decimal import Decimal

def disagree(orders, lines):
    sums, wrong = {}, {}
    for number, quantity, price in lines:
        sums[number] = sums.get(number, Decimal(0)) + quantity * Decimal(price)
    for number in sorted(orders.keys() | sums.keys()):
        if number not in sums:
            wrong[number] = "no lines"
        elif number not in orders:
            wrong[number] = "no order"
        elif sums[number] != Decimal(orders[number]):
            wrong[number] = f"{sums[number] - Decimal(orders[number]):.2f}"
    return wrong`),
    D(B('اكتب `samples(rows, size, seed)`: عيّنة بالصدفة من **كل** `row["source"]`: `size` صفاً، أو كلها إن كانت أقل. أعد قاموس `مصدر: صفوف`، والصفوف بترتيبها الأصلي. البذرة نفسها تعطي العيّنة نفسها. ولا تلمس `random` العام، ولا تغيّر `rows`.', 'Write `samples(rows, size, seed)`: a sample by chance of **each** `row["source"]`: `size` rows, or all of them if there are fewer. Return a dictionary `source: rows`, with the rows in their old order. The same seed gives the same sample. Do not touch the global `random`, and do not change `rows`.'),
      `import random

def samples(rows, size, seed):
    random.seed(seed)
    random.shuffle(rows)
    found = {}
    for row in rows[:size]:
        found.setdefault(row["source"], []).append(row)
    return found`,
      { test: `rows = [{"id": n, "source": "app" if n % 10 else "shop"} for n in range(500)] + [{"id": 900, "source": "web"}]
before = list(rows)
random.seed(1); state = random.getstate()
got = samples(rows, 20, 5)
assert random.getstate() == state, "the global random was used"
assert rows == before
assert {k: len(v) for k, v in got.items()} == {"app": 20, "shop": 20, "web": 1}, got
for part in got.values():
    ids = [r["id"] for r in part]
    assert ids == sorted(set(ids)), ids
assert got == samples(rows, 20, 5) and got != samples(rows, 20, 6)
assert [r["id"] for r in got["app"]] != [r["id"] for r in rows if r["source"] == "app"][:20], "these are the first ones"
assert max(r["id"] for r in samples(rows, 20, 7)["app"]) > 250` },
      [B('`pick = random.Random(seed)` مولّد خاص بك.', '`pick = random.Random(seed)` is a generator of your own.'), B('اختر **أماكن** `pick.sample(range(len(part)), n)` ثم رتبها.', 'Choose **places** with `pick.sample(range(len(part)), n)`, and then sort them.')],
      `import random

def samples(rows, size, seed):
    pick, by_source = random.Random(seed), {}
    for row in rows:
        by_source.setdefault(row["source"], []).append(row)
    found = {}
    for source, part in by_source.items():
        places = sorted(pick.sample(range(len(part)), min(size, len(part))))
        found[source] = [part[n] for n in places]
    return found`),
    D(B('اكتب `verdict(errors, checked, limit)`: بمدى `wilson` (‏`z = 1.96`). أعد `"good"` إن كان المدى كله تحت `limit` أو عنده، و`"bad"` إن كان كله فوقه، وإلا `"check more"`. و`checked = 0` يعني `"check more"`.', 'Write `verdict(errors, checked, limit)` with the range of `wilson` (`z = 1.96`). Return `"good"` if all of the range is at or below the `limit`, `"bad"` if all of it is above, and else `"check more"`. A `checked` of 0 is `"check more"`.'),
      `def verdict(errors, checked, limit):
    return "good" if errors / checked <= limit else "bad"`,
      { test: `for errors, checked, limit, want in ((0, 20, 0.05, "check more"), (0, 100, 0.05, "good"), (1, 200, 0.05, "good"), (5, 100, 0.05, "check more"),
                                     (30, 100, 0.05, "bad"), (3, 20, 0.01, "bad"), (1, 20, 0.05, "check more"), (0, 0, 0.05, "check more"), (20, 20, 0.5, "bad"), (400, 10000, 0.05, "good")):
    got = verdict(errors, checked, limit)
    assert got == want, (errors, checked, limit, got)` },
      [B('انسخ الدالة من الدرس الرابع، ثم قارن طرفيها بالحد.', 'Copy the function of the fourth lesson, and compare its two ends with the limit.')],
      `import math

def verdict(errors, checked, limit):
    if not checked:
        return "check more"
    z, p = 1.96, errors / checked
    middle = (p + z * z / (2 * checked)) / (1 + z * z / checked)
    half = z / (1 + z * z / checked) * math.sqrt(p * (1 - p) / checked + z * z / (4 * checked ** 2))
    if middle + half <= limit:
        return "good"
    return "bad" if middle - half > limit else "check more"`)
  ],
  code: [
    C(B('`look_at.py`: ماذا في هذا الملف؟', '`look_at.py`: what is in this file?'), `"""profile.py: what is in a file that you have never seen?     python profile.py orders.csv"""
import re
import sys

import pandas as pd


def shape(text: str) -> str:
    return re.sub(r"\\d+", "9", re.sub(r"[^\\W\\d_]+", "A", text))[:20]            # 'C-101' -> 'A-9', 'Abu Arish' -> 'A A'


def profile(table: pd.DataFrame) -> pd.DataFrame:
    lines = []
    for name in table.columns:
        values = table[name].astype("string").str.strip()
        filled = values[values.notna() & (values != "")]
        numbers = pd.to_numeric(filled, errors="coerce")
        most, times = (filled.value_counts().index[0], int(filled.value_counts().iloc[0])) if len(filled) else ("", 0)
        lines.append({
            "column": name, "empty %": round(100 * (1 - len(filled) / max(len(values), 1)), 1), "different": int(filled.nunique()),
            "numbers %": round(100 * float(numbers.notna().mean()), 1) if len(filled) else 0.0,
            "from": numbers.min() if numbers.notna().all() and len(filled) else filled.min() if len(filled) else "",
            "to": numbers.max() if numbers.notna().all() and len(filled) else filled.max() if len(filled) else "",
            "most often": f"{most} x{times}", "shapes": ", ".join(f"{s} x{n}" for s, n in filled.map(shape).value_counts().head(4).items()),
        })
    return pd.DataFrame(lines)


if __name__ == "__main__":
    path = sys.argv[1]
    read = pd.read_excel if path.endswith((".xlsx", ".xls")) else pd.read_csv
    table = read(path, dtype=str, keep_default_na=False)                      # text, exactly as it stands in the file
    print(f"{path}: {len(table)} lines, {len(table.columns)} columns, {int(table.duplicated().sum())} lines are there twice")
    print(profile(table).to_string(index=False))`, { show: 1 }),
    C(B('`quality.py`: مقاييس بحدود وأصحاب، وتاريخ يُقارن به', '`quality.py`: measures with limits and owners, and a history to compare with'), `"""quality.py: measures, limits and owners in one list; and a history that the next run can compare with."""
import csv
from collections.abc import Callable
from dataclasses import dataclass
from datetime import date
from pathlib import Path

import pandas as pd


@dataclass(frozen=True)
class Measure:
    name: str
    good: Callable[[pd.DataFrame], pd.Series]          # one True or False for each line
    needed: float                                      # in percent
    owner: str


def measure(table: pd.DataFrame, measures: list[Measure], source: str, day: date, history: Path) -> list[str]:
    """Adds a line for each measure to the history, and returns what somebody has to look at."""
    before = list(csv.DictReader(history.open(encoding="utf-8", newline=""))) if history.exists() else []
    problems, lines = [], []
    for m in measures:
        value = round(100 * float(m.good(table).mean()), 2) if len(table) else 0.0
        last = [float(b["value"]) for b in before if (b["source"], b["measure"]) == (source, m.name) and b["day"] < str(day)][-4:]
        if value < m.needed:
            problems.append(f"{source}: {m.name} is {value} %, needed {m.needed} % (ask {m.owner})")
        elif last and value < min(last) - 2:
            problems.append(f"{source}: {m.name} is falling, {last[-1]} -> {value} % (ask {m.owner})")
        lines.append([day, source, m.name, value, m.needed, len(table)])
    with history.open("a", encoding="utf-8", newline="") as file:
        writer = csv.writer(file)
        if not before:
            writer.writerow(["day", "source", "measure", "value", "needed", "lines"])
        writer.writerows(lines)
    return problems`)
  ],
  words: [
    W('data profiling', 'وصف البيانات كما هي: الفارغ والمختلف والأشكال', 'describing data as it is: what is empty, what differs, which shapes', 'Data profiling comes before the first rule.'),
    W('completeness', 'الاكتمال: نسبة القيم الموجودة', 'the share of the values that are there', 'The completeness of the phones is 75%.'),
    W('validity', 'الصحة الشكلية: القيمة في الشكل والمدى المسموحين', 'having an allowed form and range', 'Validity is measured over what is there.'),
    W('accuracy', 'الدقة: القيمة مطابقة للواقع', 'agreeing with reality', 'Only a phone call can show the accuracy of a number.'),
    W('timeliness', 'الوصول في الوقت المناسب للاستعمال', 'arriving in time to be used', 'The timeliness of the price list matters on Sundays.'),
    W('scorecard', 'بطاقة نتائج: مقاييس قليلة مع حدودها', 'a short table of measures with their limits', 'The scorecard has five lines, and each has an owner.')
  ],
  read: [
    R('pandas: Working with missing data', 'https://pandas.pydata.org/docs/user_guide/missing_data.html', 'الفراغ في pandas: ‏NaN وNaT وNA، ومتى يظهر كل واحد.', 'Emptiness in pandas: NaN, NaT and NA, and when you meet each.'),
    R('GOV.UK: Meet the data quality dimensions', 'https://www.gov.uk/government/news/meet-the-data-quality-dimensions', 'الأسئلة الستة نفسها كما تشرحها حكومة لموظفيها، بأمثلة قصيرة.', 'The same six questions as a government explains them to its staff, with short examples.')
  ],
  challenge: B('خذ ملف عملاء أو طلبات حقيقياً (أو بيانات عامة من موقع حكومي)، وصِفه، ثم اكتب له خمسة مقاييس بحدود وأصحاب. ثم خذ 50 صفاً بالصدفة وقارنها بالواقع: فاتورة، أو مكالمة، أو موقع. اكتب الجملة: «الخطأ الحقيقي بين كذا وكذا».',
    'Take a real file of customers or orders (or public data from a government site), describe it, and write five measures for it with limits and owners. Then take 50 rows by chance, and compare them with reality: an invoice, a call, a website. Write this sentence: “the real share of mistakes is between … and …”.'),
  quiz: [
    Q(B('تقول pandas إن عمود الهاتف مكتمل 100%، ونصفه `0500000000`. ما الذي حدث غالباً؟', 'pandas says that the phone column is 100% complete, and half of it is `0500000000`. What has probably happened?'), [B('الحقل إجباري، فكُتب أي شيء ليمر', 'The field must be filled, so people wrote anything'), B('هؤلاء العملاء من عائلة واحدة كبيرة', 'These customers are one large family'), B('حوّلت pandas الفارغ إلى صفر', 'pandas turned the empty ones into zeros'), B('الملف مكرر مرتين', 'The file is there twice')], B('الإجبار ينتج قيمة، لا حقيقة. اسأل أي قيمة تأخذ أكثر من نصيبها.', 'Being forced to answer gives a value, and not the truth. Ask which value takes more than its share.')),
    Q(B('تاريخ ميلاد `2091-03-04`. أي سؤال من الستة يكشفه؟', 'A date of birth is `2091-03-04`. Which of the six questions finds it?'), [B('الشكل والمدى: validity', 'Form and range: validity'), B('الوجود: completeness', 'Being there: completeness'), B('التكرار: uniqueness', 'Being there once: uniqueness'), B('الوقت: timeliness', 'Being in time: timeliness')], B('القيمة موجودة وفي وقتها، لكنها خارج المدى الممكن.', 'The value is there, and came in time, but it is outside of what is possible.')),
    Q(B('كيف تعرف أن الهاتف لصاحبه فعلاً؟', 'How do you know that a phone number really belongs to that customer?'), [B('بعيّنة تُقارن بالواقع', 'With a sample that is compared with reality'), B('بقاعدة أدق لشكل الرقم', 'With a stricter rule for its form'), B('بعدّ القيم المختلفة في العمود', 'By counting the different values'), B('بأنه موجود في كل الصفوف', 'As it is there in all of the rows')], B('الجدول لا يعرف الحقيقة. مكالمة أو فاتورة تعرفها.', 'The table does not know the truth. A call or an invoice does.')),
    Q(B('فحصت 20 صفاً بالصدفة، ولم تجد خطأ. ماذا تقول؟', 'You checked 20 rows by chance, and found no mistake. What can you say?'), [B('الخطأ قد يصل إلى 16%', 'Up to 16% may still be wrong'), B('البيانات كلها صحيحة', 'All of the data is right'), B('الخطأ أقل من 1%', 'Less than 1% is wrong'), B('لا أعرف شيئاً على الإطلاق', 'You know nothing at all')], B('عيّنة صغيرة تعطي مدى واسعاً. 200 صف تضيّقه كثيراً.', 'A small sample gives a wide range. With 200 rows it is much narrower.')),
    Q(B('لماذا لا تفحص أول 100 صف؟', 'Why do you not check the first 100 rows?'), [B('قد تأتي كلها من مصدر واحد', 'They may all come from one source'), B('لأن 100 رقم صغير دائماً', 'As 100 is always too few'), B('لأن pandas تقرؤها بشكل مختلف', 'As pandas reads them in another way'), B('لأنها أقدم من أن تُصحح', 'As they are too old to be corrected')], B('ترتيب الملف له تاريخ: القديم أولاً، أو فرع واحد. الصدفة تكسر هذا الترتيب.', 'The order of a file has a history: the oldest first, or a single branch. Chance breaks that order.')),
    Q(B('متوسط كل المقاييس 93.8% ويبدو جيداً. ما عيبه؟', 'The average of all measures is 93.8%, and looks good. What is wrong with it?'), [B('يخفي مصدراً واحداً ينهار', 'It hides one source that is falling apart'), B('يجب أن يكون 95% على الأقل', 'It has to be 95% at least'), B('المتوسط لا يُحسب للنسب المئوية أبداً', 'An average of percentages is never allowed'), B('يُحسب مرة واحدة كل أسبوع', 'It is worked out only once a week')], B('كل مقياس وحده، ولكل مصدر وحده. والمتوسط لا يقول لأحد ماذا يفعل.', 'Each measure by itself, for each source by itself. An average tells nobody what to do.')),
    T(B('ماذا يطبع هذا؟\n\n```\nimport re\nprint(re.sub(r"\\d", "9", re.sub(r"[A-Z]", "A", "KS-407")))\n```', 'What does this print?\n\n```\nimport re\nprint(re.sub(r"\\d", "9", re.sub(r"[A-Z]", "A", "KS-407")))\n```'), ['AA-999'], B('كل حرف كبير صار A، وكل رقم صار 9، والشرطة بقيت. هذا هو الشكل.', 'Each capital letter became an A, each digit a 9, and the dash stayed. This is the shape.'), null, 'import re\nprint(re.sub(r"\\d", "9", re.sub(r"[A-Z]", "A", "KS-407")))'),
    T(B('أكمل، لتحصل على نسبة الموجود في العمود: ‏`table["phone"].notna().____()`', 'Complete it, to get the share of values that are there: `table["phone"].notna().____()`'), ['mean'], B('True تساوي 1 وFalse تساوي 0، فالمتوسط هو النسبة. أما sum فتعطي العدد.', 'True is 1 and False is 0, so the mean is the share. A sum gives the number of them.')),
    O(B('رتّب عملك مع ملف لم تره من قبل.', 'Put your work with a file that you have never seen in order.'), [B('اقرأه نصاً، بلا تحويل أنواع', 'Read it as text, without turning any types'), B('صِف كل عمود: فارغ وأشكال وحدود', 'Describe each column: empty, shapes, ends'), B('اسأل صاحبه عمّا بدا غريباً', 'Ask its owner about what looks strange'), B('اكتب المقاييس وحدودها', 'Write the measures, with their limits')], B('الحدود تأتي من جواب صاحب الملف، فلا تُكتب قبل أن تسأل.', 'The limits come out of the answer of the owner, so you cannot write them before you ask.'))
  ]
};
