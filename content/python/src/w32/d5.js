// Python week 32, day 5 — the same customer twice, corrections that stay, and the cause: keys that forgive, pairs with a score, groups and one record, a file of corrections, and where the mistakes come from.
// Checked 2026-12-31 with Python 3.14.10 and PostgreSQL 16.15 here, and 3.14.2 in the page.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('المكرر، والتصحيح، والسبب', 'Twice the same, corrections, and the cause'),
  goal: B('تجد العميل المكتوب بثلاث طرق، وتجعله واحداً دون أن تضيع طلباً، وتحفظ كل تصحيح مع صاحبه وسببه، ثم تجد من أين تأتي الأخطاء فتوقفها هناك.',
    'You find the customer who is written in three ways, and make them one without losing an order. You keep each correction with who made it and why, and then find where the mistakes come from, and stop them there.'),
  learn: [
    L(B('مفتاح يتسامح مع الكتابة', 'A key that forgives how it is written'),
      B('`drop_duplicates` تحذف الصفوف المتطابقة حرفاً بحرف. لكن الإنسان لا يكتب الشيء نفسه مرتين بالطريقة نفسها: `Al-Noor Trading Co.` و`AL NOOR trading`، و«مؤسسة الأمل» و«شركة الامل».\n\nلا تغيّر ما كتبوه. ابنِ بجانبه **مفتاحاً**: نسخة مبسطة للمقارنة فقط، ولا يراها أحد.\n\n- **الحروف:** ‏`casefold`، وأ إ آ ← ا، وة ← ه، وى ← ي، وحذف التشكيل. و`NFKD` تفصل العلامة عن الحرف، فتصير é حرف e.\n- **الرموز** تصير مسافات، والكلمات تُرتب: «نور تجارة» مثل «تجارة نور».\n- **كلمات بلا معنى** تُحذف: ‏Co وLtd ومؤسسة.\n- **الهاتف:** أرقام فقط، بلا 966 ولا صفر. و`isdecimal` ترى ٠٥٥ أيضاً.\n\nوالبريد حالته لا تهم. أما الهوية فخذها كما هي.\n\nالمفتاح الأبسط يجد أكثر ويخطئ أكثر. لذلك **لا يكفي مفتاح واحد**: في المثال نطلب الاسم والهاتف معاً. انظر إلى Café Rosé: الاسم واحد والهاتف مختلف. فرعان؟ أم رقم تغيّر؟ لا يعرف المفتاح، وهذا سؤال الدرس القادم.',
        'A `drop_duplicates` removes rows that are equal letter by letter. But people do not write the same thing twice in the same way: `Al-Noor Trading Co.` and `AL NOOR trading`, or a shop whose Arabic name has a mark on one letter, or not.\n\nDo not change what they wrote. Build a **key** next to it: a simple version that is only for comparing, and that nobody sees.\n\n- **Letters:** `casefold`, and Arabic letters that people mix up become one. `NFKD` parts a mark from its letter, so é becomes an e.\n- **Signs** become spaces, and the words are sorted: “noor trading” is like “trading noor”.\n- **Words without a meaning** go: Co, Ltd, and the same in Arabic.\n- **Phones:** only digits, without the 966 and the 0. And `isdecimal` sees Arabic digits, too.\n\nFor an email the case does not matter. An identity number you take as it is.\n\nA simpler key finds more, and is wrong more often. So **one key is not enough**: in the example we ask for the name and the phone together. Look at Café Rosé: one name, two phones. Are these two branches, or has a number changed? The key does not know, and this is the question of the next lesson.'),
      `import re
import unicodedata
from collections import defaultdict

LETTERS = str.maketrans({"أ": "ا", "إ": "ا", "آ": "ا", "ى": "ي", "ة": "ه", "ؤ": "و", "ئ": "ي", "ـ": None})


def name_key(name):
    text = unicodedata.normalize("NFKD", name.translate(LETTERS)).casefold()
    text = "".join(c for c in text if not unicodedata.combining(c))                # é -> e, and the Arabic vowel signs go
    words = re.sub(r"[^\\w\\s]", " ", text).split()
    return " ".join(sorted(w for w in words if w not in {"est", "co", "ltd", "موسسه", "شركه"}))


def phone_key(phone):
    digits = "".join(str(int(c)) for c in phone if c.isdecimal())                  # ٠٥٥ -> 055, too
    return "0" + digits.removeprefix("00").removeprefix("966").lstrip("0") if len(digits) >= 9 else ""


customers = [
    (1, "Al-Noor Trading Co.", "0551234567"), (2, "AL NOOR trading", "+966 55 123 4567"), (3, "Trading, Al Noor Est.", "٠٥٥١٢٣٤٥٦٧"),
    (4, "مؤسسة الأمل", "0567654321"), (5, "شركة الامل", "966567654321"), (6, "Café Rosé", "0501112223"), (7, "Cafe Rose", "0509998887"),
]
groups = defaultdict(list)
for number, name, phone in customers:
    groups[name_key(name), phone_key(phone)].append(number)
for key, numbers in groups.items():
    print("the same:" if len(numbers) > 1 else "alone:   ", numbers, key[1])`,
      B('كتبوا المفتاح مكان الاسم «لتوحيد البيانات». طُبعت الفواتير باسم `al noor`، واتصل العميل غاضباً. المفتاح للمقارنة، والاسم لصاحبه.', 'They wrote the key in place of the name, “to have it all the same”. The invoices were printed for `al noor`, and an angry customer called. The key is for comparing, and the name belongs to its owner.'), { run: 1 }),
    L(B('أزواج، ولكل زوج درجة', 'Pairs, and a score for each'),
      B('حين يختلف الاسم والهاتف قليلاً تحتاج إلى **درجة تشابه** لا إلى نعم أو لا. وأربعة أسماء لأربع خطوات:\n\n1. **بسّط** (الدرس الأول).\n2. **قلل الأزواج** (blocking): ثلاثة آلاف عميل فيهم 4.5 مليون زوج. قارن فقط من يشتركون في شيء: الهاتف نفسه، أو أول أربعة حروف في المدينة نفسها. بقي 13.\n3. **أعطِ درجة:** لكل حقل وزن. الهاتف يقول أكثر من المدينة.\n4. **قرر بثلاث مناطق:** فوق 0.9 هو نفسه، وتحت 0.6 اثنان، **وبينهما ينظر إنسان**.\n\nوالمنطقة الوسطى هي سر العمل كله. من يجعلها حداً واحداً يختار: إما أن يدمج أبا وابنه، أو أن يترك المكرر.\n\nانظر إلى عمر صالح: الهاتف نفسه واسم آخر. أهي عائلة؟ أم موظف وضع رقم المحل؟ 0.58.\n\nوانتبه إلى المفاتيح الكاذبة: 300 عميل بالرقم `0500000000` يعني 45 ألف زوج، كلها خطأ. لذلك يتجاهل `same.py` كل مجموعة أكبر من 50.',
        'When the name and the phone differ a little, you need a **score**, and not a yes or a no. There are four steps:\n\n1. **Simplify** (the first lesson).\n2. **Fewer pairs:** three thousand customers make 4.5 million pairs. Compare only those who share something: the same phone, or the first four letters within the same city. 13 are left. This is called blocking.\n3. **Give a score:** each field has a weight. A phone says more than a city.\n4. **Decide with three zones:** above 0.9 it is the same, below 0.6 there are two, **and in between a person looks**.\n\nThe zone in the middle is the secret of this work. With a single limit you have to choose: you merge a father with his son, or you leave what is there twice.\n\nLook at Omar Saleh: the same phone, and another name. Is it a family? Or did somebody enter the number of the shop? 0.58.\n\nAnd take care of false keys: 300 customers with the number `0500000000` are 45 thousand pairs, and all of them are wrong. So `same.py` leaves out each group of more than 50.'),
      `import difflib
import random
from collections import defaultdict
from itertools import combinations


def score(a, b):
    """0 to 1. Each field says something, and the phone says more than the city."""
    name = difflib.SequenceMatcher(None, a["name"], b["name"]).ratio()
    return round(0.5 * name + 0.4 * (a["phone"] == b["phone"]) + 0.1 * (a["city"] == b["city"]), 2)


def pairs(rows, keys):
    """Only those who share something: the same phone, or the same start of the name in the same city."""
    blocks = defaultdict(list)
    for row in rows:
        for key in keys(row):
            blocks[key].append(row["id"])
    return {pair for ids in blocks.values() for pair in combinations(sorted(ids), 2)}


pick = random.Random(2)
rows = [{"id": n, "name": "".join(pick.choices("abdefghiklmnorstuwyz", k=9)), "phone": f"05{pick.randrange(10**8):08}", "city": pick.choice(["riyadh", "abha", "taif"])} for n in range(3000)]
rows[10] = {"id": 10, "name": "noor trading", "phone": "0551234567", "city": "abha"}
rows[20] = {"id": 20, "name": "nour trading", "phone": "0551234567", "city": "abha"}
rows[30] = {"id": 30, "name": "noor trading", "phone": "0559990000", "city": "abha"}
rows[40] = {"id": 40, "name": "omar saleh", "phone": "0551234567", "city": "taif"}

found = pairs(rows, lambda r: [("phone", r["phone"]), ("name", r["name"][:4], r["city"])])
print(f"all pairs: {len(rows) * (len(rows) - 1) // 2:,}, looked at: {len(found)}")
for a, b in sorted(found, key=lambda p: -score(rows[p[0]], rows[p[1]]))[:6]:
    s = score(rows[a], rows[b])
    print(f"{s:4.2f}  {'the same' if s >= 0.9 else 'a person looks' if s >= 0.6 else 'two'}: {rows[a]['name']} / {rows[b]['name']}")`,
      B('دمجوا كل من يتشارك هاتفاً. في اليوم التالي رأت أخت في التطبيق طلبات أخيها وعنوانه. دمج شخصين أسوأ من تركهما، فهو يكشف بيانات أحدهما للآخر.', 'They merged everybody who shared a phone. The next day a sister saw the orders and the address of her brother in the app. Merging two people is worse than leaving one twice, as it shows the data of one to the other.'), { run: 1 }),
    L(B('مجموعة واحدة، وسجل واحد', 'One group, and one record'),
      B('1 يشبه 2، و3 يشبه 1. إذن الثلاثة واحد. الدالة `groups` تجمع الأزواج في مجموعات.\n\n**تنبيه:** السلسلة قد تخدعك. أ يشبه ب، وب يشبه ج، وج يشبه د... وأ لا يشبه د أبداً. إن ظهرت مجموعة أكبر من خمسة فانظر إليها بعينك.\n\nثم أي قيمة تبقى؟ اختر **لكل حقل قاعدة**، لا سجلاً كاملاً:\n\n- المدينة والهاتف: الأحدث، ولو كان من مصدر آخر.\n- الاسم: من الفاتورة، لأن إنساناً راجعه.\n- الفارغ لا يفوز أبداً، ولو كان الأحدث.\n\nوالناتج يسمى أحياناً **السجل الذهبي** (golden record). واحفظ من أين جاءت كل قيمة، كما في المثال.\n\nوالجزء الذي ينساه الجميع: **الطلبات**. العميل 2 له طلبات وفواتير تحمل رقمه. فالدمج في القاعدة، في معاملة واحدة:\n\n1. انقل طلباته إلى الباقي.\n2. اكتب في `merged` الرقم القديم، ومن ولماذا، ونسخة من السجل.\n3. ثم احذفه.\n\nفالرقم القديم على فاتورة العام الماضي ما زال يصل إلى صاحبه، والدمج الخاطئ يمكن التراجع عنه. هذا هو `merge.py`.',
        '1 is like 2, and 3 is like 1. So the three are one. The function `groups` collects pairs into groups.\n\n**A warning:** a chain can fool you. A is like B, B is like C, C is like D, and A is nothing like D. If a group has more than five, look at it with your own eyes.\n\nThen, which value stays? Choose **a rule for each field**, and not a whole record:\n\n- The city and the phone: the newest, even if it is from another source.\n- The name: the one from the invoice, as a person has checked it.\n- What is empty never wins, even if it is the newest.\n\nThe result is sometimes called the **golden record**. Keep where each value came from, as in the example.\n\nThere is a part that everybody forgets: **the orders**. Customer 2 has orders and invoices with that number on them. So the merging happens in the database, in one transaction:\n\n1. Move the orders to the one that stays.\n2. Write into `merged` the old number, who and why, and a copy of the record.\n3. And then delete it.\n\nSo the old number on an invoice of last year still leads to its owner, and a wrong merge can be taken back. This is `merge.py`.'),
      `def groups(ids, pairs):
    """1=2 and 2=3 make one group of three."""
    leader = {n: n for n in ids}

    def find(n):
        while leader[n] != n:
            n = leader[n]
        return n

    for a, b in pairs:
        leader[find(b)] = find(a)
    found = {}
    for n in ids:
        found.setdefault(find(n), []).append(n)
    return [members for members in found.values() if len(members) > 1]


customers = {
    1: {"name": "Noor", "phone": "0551234567", "email": None, "city": "Abha", "source": "shop", "changed": "2026-05-01"},
    2: {"name": "Al Noor Trading", "phone": None, "email": "info@noor.example", "city": "Abha", "source": "billing", "changed": "2025-11-20"},
    3: {"name": "Al-Noor", "phone": "0551234567", "email": None, "city": "Khamis Mushait", "source": "app", "changed": "2026-05-30"},
    4: {"name": "Saleh", "phone": "0509998887", "email": None, "city": "Taif", "source": "app", "changed": "2026-02-02"},
}
TRUST = {"name": ["billing", "shop", "app"]}                       # the name on the invoice was checked by a person


def merge(records):
    newest = sorted(records, key=lambda r: r["changed"], reverse=True)
    one = {}
    for field in ("name", "phone", "email", "city"):
        order = sorted(newest, key=lambda r: TRUST[field].index(r["source"])) if field in TRUST else newest
        one[field] = next(((r[field], r["source"]) for r in order if r[field]), (None, None))
    return one


for members in groups(customers, [(1, 2), (3, 1)]):
    print(members, "->", merge([customers[n] for n in members]))
    print("old numbers that still lead to it:", {n: members[0] for n in members})`,
      B('حذف المكرر من جدول العملاء، وكانت الطلبات مربوطة بـ `on delete cascade`. ذهب معه 1,900 طلب، ولم يقل شيء إن هناك خطأ.', 'They deleted the doubles from the table of customers, and the orders hung on them with an `on delete cascade`. 1,900 orders went with them, and nothing said that something was wrong.'), { run: 1 }),
    L(B('تصحيح يبقى، ومعه سببه', 'A correction that stays, with its reason'),
      B('المدينة مكتوبة `Abah`. أين تصلحها؟\n\n- في الخام؟ يعود غداً مع التحميل.\n- في الجدول النظيف بـ `update`؟ يختفي حين تعيد الحساب.\n- في كود التنظيف: `if id == 7`؟ بعد سنة عندك 200 منها.\n\nالجواب ملف رابع: **التصحيحات بيانات أيضاً**. ملف CSV في git أو جدول، وكل سطر فيه: ماذا كان، وماذا يصير، ومن قال، ولماذا، ومتى. ويُطبَّق كل ليلة بعد القراءة من الخام.\n\nوأهم عمود هو `was`: **القيمة التي صححناها**. به يعرف البرنامج أربع حالات:\n\n- ما زالت كما كانت: صحح.\n- صارت كما نريد: أصلحها المصدر، فاحذف السطر.\n- صارت شيئاً ثالثاً: لا تلمسها! المصدر يعرف شيئاً لا نعرفه. اسأل من كتب التصحيح.\n- الصف غير موجود: قل ذلك.\n\nوبدون `was` سيكتب تصحيح قديم فوق قيمة جديدة صحيحة، إلى الأبد.\n\nوإن طال الملف فهذه رسالة: هناك سبب لم يُصلح. وهذا هو الدرس الأخير.',
        'A city is written `Abah`. Where do you repair it?\n\n- In the raw data? It is back tomorrow, with the next load.\n- In the clean table, with an `update`? It is gone when you work it out again.\n- In the code of the cleaning, with an `if id == 7`? A year later you have 200 of those.\n\nThe answer is a fourth place: **corrections are data, too**. It is a CSV file in git, or a table, and each line says: what it was, what it becomes, who said so, why, and when. It is applied each night, after reading the raw data.\n\nThe most important column is `was`: **the value that we corrected**. With it, the program knows four cases:\n\n- It is still as it was: correct it.\n- It is as we want it now: the source has repaired it, so the line can go.\n- It is a third thing: do not touch it! The source knows something that we do not. Ask whoever wrote the correction.\n- The row is not there: say so.\n\nWithout a `was`, an old correction writes over a new value that is right, for ever.\n\nAnd if the file grows long, it tells you something: there is a cause that nobody has repaired. This is the last lesson.'),
      `import csv
import io

# corrections.csv: written by people, kept in git or in a table, and used each night
CORRECTIONS = """table,id,field,was,becomes,who,why,day
orders,7,city,Abah,Abha,Huda,asked the customer,2026-06-03
orders,8,total,1250,125.00,Sami,the invoice says 125,2026-06-03
orders,9,total,40,45,Sami,the invoice says 45,2026-06-01
orders,99,city,Tif,Taif,Huda,asked the customer,2026-06-04
"""


def correct(rows, corrections):
    by_id, report = {row["id"]: row for row in rows}, []
    rows = {number: dict(row) for number, row in by_id.items()}               # the raw rows stay as they came
    for c in csv.DictReader(io.StringIO(corrections)):
        row = rows.get(c["id"])
        if row is None:
            report.append(f"{c['id']}: not in this file")
        elif row[c["field"]] == c["becomes"]:
            report.append(f"{c['id']}: the source has repaired it, this line can go")
        elif row[c["field"]] != c["was"]:
            report.append(f"{c['id']}: {c['field']} is {row[c['field']]} now, and was {c['was']}: ask {c['who']}")
        else:
            row[c["field"]] = c["becomes"]
            report.append(f"{c['id']}: {c['field']} {c['was']} -> {c['becomes']} ({c['why']})")
    return list(rows.values()), report


raw = [{"id": "7", "city": "Abah", "total": "30"}, {"id": "8", "city": "Taif", "total": "1250"}, {"id": "9", "city": "Taif", "total": "44"}]
clean, report = correct(raw, CORRECTIONS)
print("\\n".join(report))
print(clean)
print("raw:", raw[0])`,
      B('صححوا سعراً بيدهم في القاعدة ليلة إغلاق الشهر. أُعيد الحساب بعد أسبوع، فاختلف التقرير بـ 1,125 ريالاً، وأمضى ثلاثة أشخاص يوماً يبحثون عن «العطل».', 'They corrected an amount by hand in the database, on the night when the month was closed. A week later the month was worked out again, the report differed by 1,125 riyals, and three people spent a day looking for “the fault”.'), { run: 1 }),
    L(B('أوقف الخطأ حيث يولد', 'Stop the mistake where it is born'),
      B('248 صفاً مرفوضاً في الشهر. تستطيع أن تصلحها، وفي الشهر القادم 248 أخرى. أو تسأل: **من أين تأتي؟**\n\nعُدّ المرفوض حسب ثلاثة أشياء: المصدر، ونسخة البرنامج (أو الجهاز، أو الموظف)، والقاعدة. ثم رتب، واجمع النسبة. ستجد دائماً تقريباً أن سببين يصنعان معظم المشكلة. هنا 89%.\n\nوانتبه إلى الفرق بين عمودين:\n\n- **العدد** يقول أين تبدأ.\n- **النسبة من صفوفه** تقول أين الخلل. التطبيق 3.1 أرسل 5,200 صف وفشل منها 0.1%، و3.2 فشل منها 8.4%. إذن شيء تغيّر في 3.2.\n\nثم السؤال الثالث: **متى؟** الصندوق 4 يخطئ بين 22 و23 فقط. ليس الجهاز، بل من يعمل عليه آخر الليل، أو طريقة إغلاق اليوم.\n\nوالإصلاح يكون غالباً صغيراً، وفي مكان الكتابة: حقل يقبل عشرة أرقام فقط، أو قائمة بدل كتابة حرة، أو تنبيه عند كمية فوق 100. **منع خطأ أرخص من اكتشافه، واكتشافه أرخص من شرحه للعميل.**\n\nولا تلم الناس. موظف يخطئ كل ليلة في الساعة نفسها أمامه شاشة سيئة، أو طابور طويل.',
        '248 refused lines in a month. You can repair them, and next month there are 248 others. Or you ask: **where do they come from?**\n\nCount what was refused by three things: the source, the version of the program (or the machine, or the shift), and the rule. Then sort, and add the shares up. Nearly always, two causes make most of the trouble. Here it is 89%.\n\nWatch the difference between two columns:\n\n- **The number** says where to begin.\n- **The share of its own rows** says where the fault is. The app 3.1 sent 5,200 rows, and 0.1% of them failed. In 3.2 it was 8.4%. So something changed in 3.2.\n\nThen comes the third question: **when?** Till 4 goes wrong only between 22 and 23. It is not the machine. It is who works there late at night, or how the day is closed.\n\nThe repair is mostly small, and is made where people type: a field that takes only ten digits, a list in place of free writing, a warning for a quantity above 100. **To prevent a mistake is cheaper than to find it, and to find it is cheaper than to explain it to a customer.**\n\nAnd do not blame people. Somebody who makes a mistake each night at the same hour has a bad screen in front of them, or a long queue.'),
      `from collections import Counter

# one line for each refused row of the last month: source, version, rule, hour
refused = ([("app", "3.2", "phone", h) for h in (9, 11, 14, 20)] * 40 + [("app", "3.1", "phone", 12)] * 6 + [("shop", "till 4", "quantity", h) for h in (22, 23)] * 30
           + [("shop", "till 1", "quantity", 13)] * 3 + [("web", "-", "city", 10)] * 14 + [("web", "-", "phone", 16)] * 5)
arrived = {("app", "3.2"): 1900, ("app", "3.1"): 5200, ("shop", "till 4"): 700, ("shop", "till 1"): 900, ("web", "-"): 2400}

total, so_far = len(refused), 0
print("cause                    refused  together  of its rows")
for (source, version, rule), n in Counter(r[:3] for r in refused).most_common():
    so_far += n
    print(f"{source:5}{version:8}{rule:11}{n:7}{so_far / total:10.0%}{n / arrived[source, version]:12.1%}")
hours = Counter(hour for source, version, _, hour in refused if version == "till 4")
print("till 4, by the hour:", dict(sorted(hours.items())))`,
      B('أصلح فريق كامل بيانات العملاء ثلاثة أسابيع بيده. ولم يفتح أحد شاشة الإدخال، وكانت تقبل هاتفاً من ثلاثة أرقام. بعد شهرين عادت النسبة كما كانت.', 'A whole team repaired the data of customers by hand, for three weeks. Nobody opened the screen where it is typed, and that one accepted a phone of three digits. Two months later the share was what it had been.'), { run: 1 })
  ],
  practice: [
    P('أضف إلى المثال الأول عميلاً باسمك، مكتوباً بثلاث طرق مختلفة.', 'Add a customer with your own name to the first example, written in three different ways.', 'إن لم يجتمعوا فاطبع `name_key` لكل واحد، وستعرف ما ينقص.', 'If they do not come together, print the `name_key` of each, and you will see what is missing.'),
    P('في المثال الثاني غيّر مفتاح الاسم إلى أول حرفين بدل أربعة.', 'In the second example, change the key of the name to the first two letters, in place of four.', 'آلاف الأزواج بدل 13، والمكرر الذي نجده هو نفسه. هذه هي الموازنة.', 'Thousands of pairs in place of 13, and the double that we find is the same one. This is the trade-off.'),
    P('في المثال الثالث أضف الزوج `(4, 3)`.', 'In the third example, add the pair `(4, 3)`.', 'صار «صالح» من «النور»: زوج خاطئ واحد دمج شخصاً آخر في المجموعة.', 'Saleh is now part of Noor: a single wrong pair has merged another person into the group.'),
    P('في المثال الرابع احذف عمود `was` من التفكير: طبّق التصحيح دائماً. ماذا يحدث للطلب 9؟', 'In the fourth example, forget the `was`, and always apply the correction. What happens to order 9?', 'يصير 45، والمصدر صححه إلى 44. تصحيح قديم فاز على حقيقة جديدة.', 'It becomes 45, while the source had corrected it to 44. An old correction has won over a new truth.'),
    P('في المثال الخامس رتّب حسب النسبة من الصفوف بدل العدد.', 'In the fifth example, sort by the share of its own rows, and not by the number.', 'الصندوق 4 أولاً (8.6%) ثم التطبيق 3.2 (8.4%). كلاهما في الأعلى بالطريقتين، فابدأ بهما.', 'Till 4 comes first (8.6%), and then the app 3.2 (8.4%). Both are at the top in either order, so begin with them.'),
    P('شغّل `same.py` على قائمة عملاء حقيقية، وافتح `pairs.csv`.', 'Run `same.py` on a real list of customers, and open the `pairs.csv`.', 'اقرأ عشرين زوجاً من الوسط. كم مرة وافقت الدرجة؟ عدّل الأوزان بعد ذلك، لا قبله.', 'Read twenty pairs from the middle. How often do you agree with the score? Change the weights after that, and not before.')
  ],
  drills: [
    D(B('اكتب `phone_key(text)`: آخر 9 أرقام بعد حذف كل ما ليس رقماً، ومقدمة `00` ثم `966` ثم الأصفار في البداية. الأرقام العربية ٠-٩ تُقبل. إن لم يبق 9 أرقام تبدأ بـ `5`، أو كانت الأرقام بعد الـ 5 كلها متساوية: `""`. و`None` تعطي `""`.', 'Write `phone_key(text)`: the 9 digits that are left after taking out everything that is not a digit, then a `00` at the start, then the `966`, then zeros at the start. Arabic digits (0 to 9) are fine. If what is left is not 9 digits that begin with a `5`, or if all digits after the 5 are equal, it is `""`. For a `None` it is `""`.'),
      `def phone_key(text):
    return text.replace(" ", "").replace("-", "").removeprefix("+966").removeprefix("0")`,
      { test: `for text, want in (("0551234567", "551234567"), ("+966 55 123-4567", "551234567"), ("00966551234567", "551234567"), ("966 0551234567", "551234567"), ("٠٥٥١٢٣٤٥٦٧", "551234567"), ("(055) 1234567", "551234567"),
                   ("0500000000", ""), ("0555555555", ""), ("0511111111", ""), ("0112345678", ""), ("055123456", ""), ("05512345678", ""), ("", ""), (None, ""), ("none", ""), ("0596696696", "596696696"), ("966123456", "")):
    got = phone_key(text)
    assert got == want and got.isascii(), (text, got)` },
      [B('`"".join(str(int(c)) for c in text or "" if c.isdecimal())` تحوّل الأرقام العربية أيضاً.', '`"".join(str(int(c)) for c in text or "" if c.isdecimal())` turns Arabic digits, too.'), B('`len(set(digits[1:])) > 1` بعد أن تتأكد من الطول.', '`len(set(digits[1:])) > 1`, after you are sure of the length.')],
      `def phone_key(text):
    digits = "".join(str(int(c)) for c in text or "" if c.isdecimal())
    digits = digits.removeprefix("00").removeprefix("966").lstrip("0")
    good = len(digits) == 9 and digits[0] == "5" and len(set(digits[1:])) > 1
    return digits if good else ""`),
    D(B('اكتب `candidates(rows, keys, most=50)`: ‏`rows` قاموس `رقم: سجل`، و`keys` قائمة دوال تأخذ السجل وتعيد مفتاحاً أو `""`. أعد مجموعة أزواج `(أصغر, أكبر)` لمن يتشاركون مفتاحاً من الدالة نفسها. المفتاح الفارغ لا يجمع أحداً، ومجموعة أكبر من `most` تُهمل.', 'Write `candidates(rows, keys, most=50)`: `rows` is a dictionary `number: record`, and `keys` is a list of functions that take a record and return a key, or `""`. Return a set of pairs `(smaller, larger)` for those that share a key of the same function. An empty key brings nobody together, and a group of more than `most` is left out.'),
      `def candidates(rows, keys, most=50):
    return {(a, b) for a in rows for b in rows if a < b and any(key(rows[a]) == key(rows[b]) for key in keys)}`,
      { test: `rows = {5: {"p": "1", "n": "ali"}, 2: {"p": "1", "n": "omar"}, 9: {"p": "", "n": "ali"}, 7: {"p": "", "n": ""}, 3: {"p": "ali", "n": ""}}
by = [lambda r: r["p"], lambda r: r["n"]]
assert candidates(rows, by) == {(2, 5), (5, 9)}, candidates(rows, by)
assert candidates({n: {"p": "0500000000", "n": f"n{n % 40}"} for n in range(60)}, by) == {(n, n + 40) for n in range(20)}, "60 people do not share a phone"
assert candidates({}, by) == set()
calls = 0
def counted(r):
    global calls
    calls += 1
    return r["p"]
big = {n: {"p": str(n // 2)} for n in range(6000)}
assert len(candidates(big, [counted])) == 3000 and calls <= 12000, "do not compare each with each"` },
      [B('`blocks[(n, key(row))].append(number)`، حيث `n` رقم الدالة. ثم `combinations`.', '`blocks[(n, key(row))].append(number)`, where `n` is the number of the function. Then `combinations`.')],
      `from collections import defaultdict
from itertools import combinations

def candidates(rows, keys, most=50):
    blocks = defaultdict(list)
    for number, row in rows.items():
        for n, key in enumerate(keys):
            value = key(row)
            if value:
                blocks[n, value].append(number)
    return {pair for numbers in blocks.values() if len(numbers) <= most for pair in combinations(sorted(numbers), 2)}`),
    D(B('اكتب `groups(pairs, apart=())`: تجمع الأزواج في مجموعات مرتبة، والمجموعات مرتبة بأول رقم. و`apart` أزواج قال إنسان إنها **ليست** الشيء نفسه: إن وقع زوج منها داخل مجموعة فلا تعدها، بل أعدها في القائمة الثانية. الناتج `(good, to_check)`.', 'Write `groups(pairs, apart=())`: it collects pairs into sorted groups, and the groups are sorted by their first number. In `apart` are pairs of which a person said that they are **not** the same: if such a pair falls into one group, do not return it with the others, but in the second list. The result is `(good, to_check)`.'),
      `def groups(pairs, apart=()):
    found = []
    for a, b in pairs:
        for group in found:
            if a in group or b in group:
                group |= {a, b}
                break
        else:
            found.append({a, b})
    return [sorted(g) for g in found], []`,
      { test: `assert groups([(1, 2), (3, 4), (2, 3), (9, 8)]) == ([[1, 2, 3, 4], [8, 9]], []), groups([(1, 2), (3, 4), (2, 3), (9, 8)])
assert groups([(1, 2), (2, 3), (5, 6)], apart=[(3, 1), (6, 7)]) == ([[5, 6]], [[1, 2, 3]])
assert groups([]) == ([], []) and groups([(4, 4)]) == ([], []), "one alone is no group"
long = [(n, n + 1) for n in range(5000, 0, -1)]
assert groups(long) == ([list(range(1, 5002))], []), "a long chain"` },
      [B('`leader` من الدرس الثالث، ودمج مجموعتين حين يجمعهما زوج متأخر.', 'The `leader` of the third lesson, which joins two groups when a late pair connects them.'), B('السلسلة الطويلة: لا تستعمل دالة تنادي نفسها.', 'For the long chain, do not use a function that calls itself.')],
      `def groups(pairs, apart=()):
    leader = {}

    def find(n):
        leader.setdefault(n, n)
        while leader[n] != n:
            leader[n] = leader[leader[n]]
            n = leader[n]
        return n

    for a, b in pairs:
        leader[find(b)] = find(a)
    members = {}
    for n in sorted(leader):
        members.setdefault(find(n), []).append(n)
    found = [g for g in members.values() if len(g) > 1]
    wrong = {find(a) for a, b in apart if a in leader and b in leader and find(a) == find(b)}
    return [g for g in found if find(g[0]) not in wrong], [g for g in found if find(g[0]) in wrong]`),
    D(B('اكتب `one_record(records, rules)`: ‏`rules` قاموس `حقل: قاعدة`، والقاعدة `"newest"` أو قائمة مصادر بترتيب الثقة. كل سجل فيه `source` و`changed` (نص تاريخ). الفارغ (`None` أو `""`) لا يفوز. ومع قائمة المصادر: المصدر الأوثق، ثم الأحدث داخله، والمصدر غير المذكور آخراً. أعد `حقل: (قيمة, مصدر)`، أو `(None, None)`.', 'Write `one_record(records, rules)`: `rules` is a dictionary `field: rule`, and a rule is `"newest"`, or a list of sources in the order of trust. Each record has a `source`, and a `changed` (a date as a text). What is empty (a `None` or `""`) never wins. With a list of sources, it is the most trusted source, and the newest within it; a source that is not on the list comes last. Return `field: (value, source)`, or `(None, None)`.'),
      `def one_record(records, rules):
    newest = max(records, key=lambda r: r["changed"])
    return {field: (newest[field], newest["source"]) for field in rules}`,
      { test: `records = [{"source": "shop", "changed": "2026-05-01", "name": "Noor", "phone": "055", "email": "", "city": "Abha", "n": 0}, {"source": "billing", "changed": "2025-11-20", "name": "Al Noor", "phone": None, "email": "i@n", "city": "Abha"},
           {"source": "app", "changed": "2026-05-30", "name": "AlNoor", "phone": "056", "email": None, "city": "", "n": None}, {"source": "billing", "changed": "2024-01-01", "name": "Old", "phone": "050", "email": None, "city": None}]
before = [dict(r) for r in records]
got = one_record(records, {"name": ["billing", "shop"], "phone": "newest", "email": "newest", "city": ["app", "shop"], "fax": "newest", "n": ["app"]})
assert got == {"name": ("Al Noor", "billing"), "phone": ("056", "app"), "email": ("i@n", "billing"), "city": ("Abha", "shop"), "fax": (None, None), "n": (0, "shop")}, got
assert records == before
assert one_record(records, {"phone": ["web"]}) == {"phone": ("056", "app")}` },
      [B('رتّب بالأحدث أولاً. ثم رتّب **ثانية** بمكان المصدر: `sorted` تحفظ الترتيب السابق بين المتساوين.', 'Sort by the newest first. Then sort **again** by the place of the source: `sorted` keeps the earlier order among equals.'), B('`0` قيمة. الفارغ: `value in (None, "")`.', 'A `0` is a value. Empty is `value in (None, "")`.')],
      `def one_record(records, rules):
    newest = sorted(records, key=lambda r: r["changed"], reverse=True)
    one = {}
    for field, rule in rules.items():
        order = newest
        if rule != "newest":
            order = sorted(newest, key=lambda r: rule.index(r["source"]) if r["source"] in rule else len(rule))
        one[field] = next(((r[field], r["source"]) for r in order if r.get(field) not in (None, "")), (None, None))
    return one`),
    D(B('اكتب `correct(row, corrections)` لسجل واحد: كل تصحيح `{"field", "was", "becomes", "day"}`. طبّقها بترتيب `day`. إن كانت القيمة هي `was` صارت `becomes`، وإن كانت `becomes` من قبل فالحالة `"done"`، وإلا `"ask"` ولا تتغير. أعد `(سجل جديد, قائمة الحالات بترتيب التطبيق)`، والتطبيق حالته `"applied"`. وتصحيح لحقل غير موجود: `"ask"`.', 'Write `correct(row, corrections)` for one record: each correction is `{"field", "was", "becomes", "day"}`. Apply them in the order of `day`. If the value is `was`, it becomes `becomes`; if it is already `becomes`, the state is `"done"`; else it is `"ask"`, and nothing changes. Return `(new record, list of the states in the order of applying)`; for one that was applied, the state is `"applied"`. A correction for a field that is not there is `"ask"`.'),
      `def correct(row, corrections):
    for c in corrections:
        row[c["field"]] = c["becomes"]
    return row, ["applied"] * len(corrections)`,
      { test: `row = {"id": 7, "city": "Abah", "total": "1250", "note": None}
fix = lambda field, was, becomes, day: {"field": field, "was": was, "becomes": becomes, "day": day}
got = correct(row, [fix("city", "Abha", "Khamis Mushait", "06-05"), fix("city", "Abah", "Abha", "06-03"), fix("total", "1250", "125", "06-04")])
assert got == ({"id": 7, "city": "Khamis Mushait", "total": "125", "note": None}, ["applied"] * 3), got
assert row["city"] == "Abah", "the raw record was changed"
assert correct(row, [fix("city", "Abaha", "Abha", "1"), fix("total", "9", "1250", "2"), fix("phone", None, "055", "3"), fix("note", None, "ok", "4")]) == (row | {"note": "ok"}, ["ask", "done", "ask", "applied"])
assert correct(row, []) == (row, []) and correct(row, [])[0] is not row` },
      [B('`row = dict(row)` أولاً، ثم `sorted(corrections, key=lambda c: c["day"])`.', 'First `row = dict(row)`, and then `sorted(corrections, key=lambda c: c["day"])`.'), B('`was` قد تكون `None`، فاسأل أولاً: `c["field"] in row`.', '`was` may be `None`, so first ask: `c["field"] in row`.')],
      `def correct(row, corrections):
    row, states = dict(row), []
    for c in sorted(corrections, key=lambda c: c["day"]):
        field = c["field"]
        if field not in row:
            states.append("ask")
        elif row[field] == c["was"]:
            row[field] = c["becomes"]
            states.append("applied")
        else:
            states.append("done" if row[field] == c["becomes"] else "ask")
    return row, states`)
  ],
  code: [
    C(B('`same.py`: من موجود مرتين في القائمة؟', '`same.py`: who is in the list twice?'), `"""same.py: who is in the list twice?     python same.py customers.csv     (columns: id, name, phone, email, city)"""
import csv
import re
import sys
import unicodedata
from collections import defaultdict
from difflib import SequenceMatcher
from itertools import combinations
from pathlib import Path

LETTERS = str.maketrans({"أ": "ا", "إ": "ا", "آ": "ا", "ى": "ي", "ة": "ه", "ؤ": "و", "ئ": "ي", "ـ": None})
EMPTY_WORDS = {"est", "co", "ltd", "company", "trading", "موسسه", "شركه"}
MOST_IN_A_BLOCK = 50                                               # a phone that 300 people have is not a phone


def name_key(name: str) -> str:
    text = unicodedata.normalize("NFKD", name.translate(LETTERS)).casefold()
    text = re.sub(r"[^\\w\\s]", " ", "".join(c for c in text if not unicodedata.combining(c)))
    return " ".join(sorted(word for word in text.split() if word not in EMPTY_WORDS))


def phone_key(phone: str) -> str:
    digits = "".join(str(int(c)) for c in phone if c.isdecimal()).removeprefix("00").removeprefix("966").lstrip("0")
    return digits if len(digits) == 9 and len(set(digits)) > 2 else ""


def with_keys(row: dict) -> dict:
    return row | {"name_key": name_key(row["name"]), "phone_key": phone_key(row["phone"]), "email_key": row["email"].strip().casefold(), "city_key": name_key(row["city"])}


def blocks(rows: list[dict]) -> set[tuple[int, int]]:
    found = defaultdict(list)
    for n, row in enumerate(rows):
        for kind in ("phone_key", "email_key", "name_key"):
            if row[kind]:
                found[kind, row[kind]].append(n)
        for word in row["name_key"].split():
            found["word", word[:4], row["city_key"]].append(n)
    return {pair for members in found.values() if len(members) <= MOST_IN_A_BLOCK for pair in combinations(members, 2)}


def score(a: dict, b: dict) -> float:
    """0 to 100. An empty field says nothing: it is neither for nor against."""
    points, possible = 40 * SequenceMatcher(None, a["name_key"], b["name_key"]).ratio(), 40
    for field, weight in (("phone_key", 35), ("email_key", 35), ("city_key", 5)):
        if a[field] and b[field]:
            points, possible = points + weight * (a[field] == b[field]), possible + weight
    return round(100 * points / possible * min(1, possible / 75), 1)          # only a name and a city: never sure


if __name__ == "__main__":
    path = Path(sys.argv[1])
    with path.open(encoding="utf-8-sig", newline="") as file:
        rows = [with_keys(row) for row in csv.DictReader(file)]
    found = sorted(((score(rows[a], rows[b]), rows[a], rows[b]) for a, b in blocks(rows)), key=lambda line: -line[0])
    with path.with_name("pairs.csv").open("w", encoding="utf-8-sig", newline="") as file:
        writer = csv.writer(file)
        writer.writerow(["score", "id 1", "id 2", "name 1", "name 2", "phone 1", "phone 2", "same? (yes/no)", "who"])
        for points, a, b in found:
            if points >= 60:
                writer.writerow([points, a["id"], b["id"], a["name"], b["name"], a["phone"], b["phone"], "yes" if points >= 95 else "", "program" if points >= 95 else ""])
    print(f"{len(rows)} customers, {len(found)} pairs compared, {sum(p >= 95 for p, *_ in found)} sure, {sum(60 <= p < 95 for p, *_ in found)} for a person: pairs.csv")`, { show: 1 }),
    C(B('`merge.py`: عميلان يصيران واحداً، ويمكن شرح ذلك بعد سنة', '`merge.py`: two customers become one, and it can be explained a year later'), `"""merge.py: two customers become one, and it can be explained and taken back a year later."""
import psycopg
from psycopg.rows import dict_row
from psycopg.types.json import Jsonb

TABLES = """
create table if not exists merged (
    old bigint primary key, kept bigint not null references customers (id), who text not null, why text not null,
    at timestamptz not null default now(), record jsonb not null, orders bigint[] not null, filled text[] not null,
    check (old <> kept));
"""
FIELDS = ("phone", "email", "city")                                # what the kept customer may take over, if it is empty there


def merge(conn: psycopg.Connection, kept: int, old: int, who: str, why: str) -> int:
    """All orders of \`old\` go to \`kept\`. Returns how many. Everything happens, or nothing."""
    with conn.transaction(), conn.cursor(row_factory=dict_row) as cur:
        both = {row["id"]: row for row in cur.execute("select * from customers where id = any(%s) order by id for update", ([kept, old],))}
        if kept == old or len(both) != 2:
            raise ValueError(f"need two different customers, and there is {sorted(both)}")
        filled = [f for f in FIELDS if both[kept][f] is None and both[old][f] is not None]
        for field in filled:                                       # the names come from FIELDS, and never from outside
            cur.execute(f"update customers set {field} = %s where id = %s", (both[old][field], kept))
        moved = [row["id"] for row in cur.execute("update orders set customer = %s where customer = %s returning id", (kept, old)).fetchall()]
        cur.execute("update merged set kept = %s where kept = %s", (kept, old))           # who had been merged into \`old\` before
        cur.execute("insert into merged (old, kept, who, why, record, orders, filled) values (%s, %s, %s, %s, %s, %s, %s)", (old, kept, who, why, Jsonb({k: str(v) if v is not None else None for k, v in both[old].items()}), moved, filled))
        cur.execute("delete from customers where id = %s", (old,))
    return len(moved)


def find(conn: psycopg.Connection, number: int) -> int:
    """An old number on an invoice still leads to the customer."""
    row = conn.execute("select kept from merged where old = %s", (number,)).fetchone()
    return row[0] if row else number`, { show: 1 })
  ],
  words: [
    W('deduplication', 'إيجاد المكرر وجعله واحداً', 'finding what is there twice, and making it one', 'Deduplication found forty customers.'),
    W('record linkage', 'ربط سجلات للشيء نفسه من مصادر مختلفة', 'finding records of the same thing in different sources', 'Record linkage joined the shop and the app.'),
    W('golden record', 'السجل الذهبي: أفضل قيمة لكل حقل', 'the one record with the best value for each field', 'The golden record has the name from the invoice.'),
    W('similarity', 'درجة التشابه', 'how much two things are alike', 'The similarity of the two names is 0.92.'),
    W('root cause', 'السبب الأصلي للمشكلة', 'the first cause, from which the trouble comes', 'The root cause was a field without a limit.'),
    W('correction', 'تصحيح', 'a change that makes something right', 'Each correction has a name and a reason.')
  ],
  read: [
    R('Python: difflib', 'https://docs.python.org/3/library/difflib.html', 'قسم SequenceMatcher وratio، وتحذير الوثائق من ترتيب النصين.', 'The part on SequenceMatcher and ratio, with its warning about the order of the two texts.'),
    R('Python: unicodedata', 'https://docs.python.org/3/library/unicodedata.html', 'الدالة normalize، والأشكال الأربعة.', 'The function normalize, and its four forms.')
  ],
  challenge: B('خذ قائمة عملاء أو موردين حقيقية. أخرج أزواجها، واقرأ خمسين منها، واكتب بجانب كل زوج: نعم أم لا. ثم احسب: كم مرة كانت الدرجة على حق فوق 95، وكم بين 60 و95؟ واكتب جدول المرفوض لشهر واحد حسب المصدر والقاعدة، واختر سبباً واحداً وأوقفه في مكانه.',
    'Take a real list of customers or suppliers. Get its pairs, read fifty of them, and write a yes or a no next to each. Then count: how often was the score right above 95, and how often between 60 and 95? Then make a table of what was refused in one month, by source and rule, choose one cause, and stop it where it is born.'),
  quiz: [
    Q(B('أين يوضع المفتاح المبسط للاسم؟', 'Where does the simplified key of a name go?'), [B('بجانب الاسم، للمقارنة فقط', 'Next to the name, only for comparing'), B('مكان الاسم، ليتوحد الجميع', 'In place of the name, so that all are the same'), B('في الفواتير والرسائل', 'On the invoices and in the letters'), B('في الخام، قبل الحفظ', 'In the raw data, before it is saved')], B('الاسم لصاحبه كما كتبه. والمفتاح يفقد معلومات عن قصد، فلا يصلح للعرض.', 'The name belongs to its owner, as they wrote it. The key loses information on purpose, so it is not for showing.')),
    Q(B('عشرة آلاف عميل. لماذا لا تقارن كل واحد بكل واحد؟', 'There are ten thousand customers. Why do you not compare each with each?'), [B('50 مليون زوج، ومعظمها بلا أي شبه', 'It is 50 million pairs, and most have nothing in common'), B('لأن المقارنة تغيّر البيانات', 'As comparing changes the data'), B('لأن `difflib` لا تقبل أكثر من ألف نص', 'As `difflib` takes no more than a thousand texts'), B('لأن النتيجة تختلف كل مرة', 'As the result is different each time')], B('قارن فقط من يتشاركون هاتفاً أو بداية اسم. تبقى أزواج قليلة، وفيها المكرر كله تقريباً.', 'Compare only those who share a phone, or the start of a name. Few pairs are left, with nearly all of the doubles in them.')),
    Q(B('درجة الزوج 0.72. ماذا يحدث؟', 'A pair has the score 0.72. What happens?'), [B('ينظر إليه إنسان', 'A person looks at it'), B('يُدمج، فهو فوق النصف', 'It is merged, as it is above a half'), B('يُترك، فهو تحت 0.9', 'It is left alone, as it is below 0.9'), B('يُحذف الأقدم منهما', 'The older one is deleted')], B('المنطقة الوسطى للناس. الدمج الخاطئ يكشف بيانات شخص لآخر، والترك يبقي المكرر.', 'The zone in the middle is for people. A wrong merge shows the data of one person to another, and leaving it keeps the double.')),
    Q(B('دمجت العميل 2 في 1. على فاتورة قديمة الرقم 2. كيف تصل إلى العميل؟', 'You merged customer 2 into 1. An old invoice has the number 2 on it. How do you find the customer?'), [B('من جدول الدمج: 2 صار 1', 'In the table of merges: 2 has become 1'), B('أبحث عن الاسم في القائمة', 'Look for the name in the list'), B('أعيد طباعة الفاتورة بالرقم 1', 'Print the invoice again, with a 1'), B('لا يمكن بعد الحذف', 'It is not possible after the deleting')], B('الأرقام القديمة تبقى في أيدي الناس. سجل الدمج يصلها، ويسمح بالتراجع.', 'Old numbers stay in the hands of people. The record of the merges connects them, and lets you go back.')),
    Q(B('تصحيح يقول: من 40 إلى 45. والمصدر يقول الآن 44. ماذا يفعل البرنامج؟', 'A correction says: from 40 to 45. The source now says 44. What does the program do?'), [B('يترك 44 ويسأل صاحب التصحيح', 'It leaves the 44, and asks who wrote the correction'), B('يكتب 45، فالتصحيح أهم من المصدر دائماً', 'It writes 45, as a correction always wins over the source'), B('يكتب 40 كما كان', 'It writes 40, as it was'), B('يأخذ المتوسط بينهما', 'It takes the mean of the two')], B('المصدر تغيّر بعد التصحيح، فربما عرف الحقيقة. عمود was هو ما يكشف هذا.', 'The source has changed since the correction, so it may know the truth. The column was is what shows it.')),
    Q(B('التطبيق 3.2 فشل 8.4% من صفوفه، و3.1 فشل 0.1%. ماذا تفعل أولاً؟', 'In the app 3.2, 8.4% of the rows failed, and in 3.1 it was 0.1%. What do you do first?'), [B('أبحث عما تغيّر في 3.2', 'Look for what has changed in 3.2'), B('أصلح الصفوف المرفوضة بيدي', 'Repair the refused rows by hand'), B('أخفف القاعدة حتى تمر الصفوف', 'Loosen the rule, so that the rows pass'), B('أطلب من الناس أن ينتبهوا أكثر', 'Ask people to be more careful')], B('الفرق بين نسختين يدل على السبب. وإصلاحه مرة يوقف كل ما كان سيأتي.', 'The difference between two versions points at the cause. Repairing it once stops all that would have come.')),
    T(B('ماذا يطبع هذا؟\n\n```\ntext = "Trading, Al-Noor"\nprint(" ".join(sorted(text.replace(",", " ").replace("-", " ").casefold().split())))\n```', 'What does this print?\n\n```\ntext = "Trading, Al-Noor"\nprint(" ".join(sorted(text.replace(",", " ").replace("-", " ").casefold().split())))\n```'), ['al noor trading'], B('الرموز صارت مسافات، والحروف صغيرة، والكلمات مرتبة. فلا يهم بأي ترتيب كُتبت.', 'The signs became spaces, the letters are small, and the words are sorted. So it does not matter in which order they were written.'), null, 'text = "Trading, Al-Noor"\nprint(" ".join(sorted(text.replace(",", " ").replace("-", " ").casefold().split())))'),
    T(B('أكمل، لتحصل على درجة تشابه من 0 إلى 1: ‏`difflib.SequenceMatcher(None, a, b).____()`', 'Complete it, to get a similarity from 0 to 1: `difflib.SequenceMatcher(None, a, b).____()`'), ['ratio'], B('1.0 يعني متساويين. قارن المفاتيح المبسطة، لا النصوص كما كُتبت.', '1.0 means equal. Compare the simplified keys, and not the texts as they were written.')),
    O(B('رتّب دمج عميلين في القاعدة، داخل معاملة واحدة.', 'Put the merging of two customers in the database in order, within one transaction.'), [B('اقفل السجلين، وتأكد أنهما موجودان', 'Lock both records, and make sure that they are there'), B('انقل الطلبات إلى الباقي', 'Move the orders to the one that stays'), B('اكتب نسخة القديم، ومن، ولماذا', 'Write a copy of the old one, with who and why'), B('احذف السجل القديم', 'Delete the old record')], B('الحذف آخراً: قبله لا يبقى شيء معلق به، ونسخته محفوظة.', 'The deleting comes last: by then nothing hangs on it any more, and a copy of it is kept.'))
  ]
};
