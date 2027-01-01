// Python week 44, day 1 — with the eyes of somebody who means harm: the doors and what lies behind them, the four answers to a risk, the second reading of new code, one place for the rights, and a door that stays closed when something breaks.
// Checked 2027-01-01 with Python 3.14.10 here and in the page; test_rights.py with fastapi 0.170.9 and pytest 9.0.2, second_look.py and the findings of ruff 0.17.8 on the same code. OWASP Top 10:2025 read on owasp.org.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('بعين من يريد الأذى', 'With the eyes of somebody who means harm'),
  goal: B('تعرف ما يستحق الحماية وأين الأبواب، وتقرر لكل خطر جواباً باسم وتاريخ، وتقرأ الكود الجديد مرة ثانية بسؤال واحد، وتضع الصلاحيات في مكان واحد يحرسه اختبار، وتجعل الشك يعني لا.',
        'You know what is worth protecting and where the doors are, give each danger an answer with a name and a date, read new code a second time with a single question, keep the rights at one place that a test guards, and let a doubt mean no.'),
  learn: [
    L(B('ماذا يستحق السرقة، وأين الأبواب؟', 'What is worth stealing, and where are the doors?'),
      B('أسبوعاً كاملاً عمل عمر على صفحة تسجيل الدخول: كلمات مرور قوية، وقفل بعد خمس محاولات. وفي الوقت نفسه كان الرابط `export.csv?month=12` مفتوحاً لأي شخص يعرفه، وفيه كل العملاء.\n\nلم يخطئ عمر في الكود. أخطأ في **الترتيب**: بدأ بالباب الذي خطر بباله أولاً.\n\nابدأ بورقة وثلاثة أسئلة:\n\n1. **ماذا يؤلمنا إذا سُرق أو تغيّر أو توقف؟** المال، وبيانات العملاء، والأسعار.\n2. **من أين يدخل شيء من الخارج؟** كل صفحة، وكل webhook، وكل ملف مرفوع، والبريد الذي يقرؤه الوكيل. هذه هي الأبواب.\n3. **ماذا يوجد خلف كل باب؟** لا ما يفعله الكود اليوم، بل ما **يستطيع** الوصول إليه.\n\nالمثال يضرب الأرقام: من يستطيع أن يطرق، في قيمة ما خلف الباب، ومضاعفاً إذا لم يكن له مفتاح. الأرقام تقريبية، والترتيب هو المهم. لاحظ صندوق البريد: يبدو بريئاً، لكن أي إنسان يستطيع أن يكتب إليه، وخلفه وكيل يردّ المال.\n\n**ثم اكتب كل خطر في جملة واحدة كاملة:**\n\n> شخص بلا حساب، من رابط التصدير، يقرأ كل العملاء، فنخسر ثقتهم وربما ندفع غرامة.\n\nمن، ومن أي باب، وماذا يفعل، وماذا نخسر. جملة كهذه تصير اختباراً في خمس دقائق: «طلب بلا مفتاح إلى `/export` يعطي 401». أما «يجب أن يكون النظام آمناً» فلا تصير شيئاً.\n\n**كم من الوقت؟** ساعة لبرنامج صغير، ومرة أخرى كلما أضفت باباً.',
        'For a whole week Omar worked on the page for signing in: strong passwords, and a lock after five tries. At the same time the link `export.csv?month=12` was open to anybody who knew it, with all the customers in it.\n\nThe mistake was not in the code. It was in the **order**: the work began with the door that came to mind first.\n\nBegin with a sheet of paper and three questions:\n\n1. **What hurts us if it is stolen, changed or stopped?** The money, the data of the customers, the prices.\n2. **Where does something come in from outside?** Each page, each webhook, each file that is sent, and the mail that the agent reads. These are the doors.\n3. **What lies behind each door?** Not what the code does today, but what it **could** reach.\n\nThe example multiplies: who can knock, times what lies behind it, and twice that if there is no key. The numbers are rough, and it is the order that matters. Look at the mailbox: it seems innocent, but anybody on earth can write to it, and behind it there is an agent that gives money back.\n\n**Then write each danger as one whole sentence:**\n\n> Somebody without an account reads all customers through the export link, and we lose their trust and may pay a fine.\n\nWho, through which door, does what, and what do we lose. Such a sentence becomes a test in five minutes: “a request to `/export` without a key gives 401”. And “the system has to be secure” never becomes anything.\n\n**How long does it take?** An hour for a small program, and once more whenever you add a door.'),
      `# the doors of a small shop: who can reach each one, and what lies behind it
DOORS = [  # name, who can knock, is there a key?, what enters, what lies behind
    ("the page for signing in", "everyone", True, "text", "orders of one customer"),
    ("export.csv?month=", "everyone", False, "text", "all customers"),
    ("photo for a return", "everyone", True, "a file", "the disk of the server"),
    ("webhook of the courier", "everyone", False, "text", "orders of one customer"),
    ("the mailbox that the agent reads", "everyone", False, "text", "money"),
    ("prices.xlsx from Sami", "staff", True, "a file", "prices"),
    ("the backup folder", "owner", True, "nothing", "all customers"),
]
REACH = {"everyone": 3, "staff": 2, "owner": 1}
WORTH = {"money": 4, "all customers": 4, "the disk of the server": 4,
         "prices": 2, "orders of one customer": 2}

def weight(door):
    name, who, key, enters, behind = door
    return REACH[who] * WORTH[behind] * (1 if key else 2)

print("how urgent   door")
for door in sorted(DOORS, key=weight, reverse=True):
    name, who, key, enters, behind = door
    print(f"{weight(door):10}   {name:33} {who:9} {'key' if key else 'NO KEY':7} -> {behind}")`,
      B('اختبر المتجر صفحته الأمامية كل سنة عند شركة. ولم يذكر أحد للشركة أن جدول الأسعار يُقرأ من مجلد مشترك يكتب فيه 14 شخصاً. الباب الذي لا يعرفه أحد لا يحرسه أحد.', 'Each year the shop had its website tested by a company. Nobody told that company that the prices are read from a shared folder in which 14 people can write. A door that nobody knows about is guarded by nobody.'), { run: 1 }),
    L(B('أربعة أجوبة، ولا خامس لها', 'Four answers, and there is no fifth'),
      B('وجدت عشرين خطراً. لن تصلح العشرين هذا الأسبوع، وهذا طبيعي. لكل واحد جواب من أربعة:\n\n| الجواب | مثال من المتجر |\n|---|---|\n| **أزله** | صفحة رفع قديمة لا يستعملها أحد: احذفها |\n| **قلّله** | مفتاح على رابط التصدير، وحد لعدد الأسطر |\n| **انقله** | أرقام البطاقات عند شركة الدفع، لا عندنا |\n| **اقبله** | خادم واحد بلا بديل، حتى الصيف |\n\nالأول هو الأرخص والأقوى، ويُنسى دائماً. الكود المحذوف لا يُخترق.\n\n**والقبول قرار، لا صمت.** يحتاج إلى ثلاثة أشياء مكتوبة: شخص له الحق أن يقرر، وسبب، وتاريخ يعود فيه السؤال. المثال يقرأ قائمة المتجر ويجد اثنين بلا ذلك:\n\n- مفتاح قديم لشركة التوصيل ما زال يعمل. لم يقرر أحد، فقط قيل في اجتماع «نعرف».\n- وحدات الماكرو في ملف الأسعار: قبلها سامي حتى نوفمبر، ونحن في يناير.\n\n**من يقبل؟** من يدفع الثمن إذا حدث، وليس من يكتب الكود. مهمتك أن تشرح لهدى في جملتين: ماذا قد يحدث، وكم يكلف منعه. ثم القرار لهدى.\n\n**وكيف تبدأ؟** الرخيص والمكشوف اليوم. والباقي في القائمة، وتُقرأ القائمة كل ثلاثة أشهر.',
        'You have found twenty dangers. You will not repair twenty of them this week, and that is normal. Each one gets one of four answers:\n\n| The answer | An example from the shop |\n|---|---|\n| **remove it** | an old page for uploads that nobody uses: delete it |\n| **reduce it** | a key for the export link, and a limit for the number of lines |\n| **pass it on** | the card numbers are with the payment company, and not with us |\n| **accept it** | a single server without a second one, until the summer |\n\nThe first one is the cheapest and the strongest, and it is always forgotten. Nobody breaks into code that was deleted.\n\n**And to accept is a decision, and not silence.** It needs three things in writing: a person who has the right to decide, a reason, and a date on which the question comes back. The example reads the list of the shop, and finds two without that:\n\n- an old key of the courier that still works. Nobody has decided it, somebody only said “we know” in a meeting.\n- the macros in the price list: Sami accepted them until November, and now it is January.\n\n**Who accepts?** Whoever pays if it happens, and not whoever writes the code. Your task is to explain it to Huda in two sentences: what may happen, and what it costs to prevent it. Then Huda decides.\n\n**And where do you begin?** With what is cheap and exposed, today. The rest stays in the list, and the list is read every three months.'),
      `from datetime import date
TODAY = date(2027, 1, 20)

RISKS = [
    dict(what="export.csv is open to everyone", answer="reduce", who="Omar", until=date(2027, 1, 21)),
    dict(what="old upload page, used by nobody", answer="remove", who="Omar", until=date(2027, 1, 25)),
    dict(what="card numbers", answer="pass on", who="Huda", until=date(2028, 1, 1)),
    dict(what="one server, no second one", answer="accept", who="Huda", until=date(2027, 7, 1)),
    dict(what="old key of the courier still works", answer="accept", who="", until=None),
    dict(what="Excel macros in the price list", answer="accept", who="Sami", until=date(2026, 11, 1)),
]

def problem(risk):
    if not risk["who"]:
        return "nobody has decided this"
    if risk["until"] is None:
        return "no date: forgotten for ever"
    if risk["until"] < TODAY:
        return f"{(TODAY - risk['until']).days} days late: decide again"

for risk in RISKS:
    print(f"{risk['answer']:8} {risk['what']:36} {problem(risk) or 'ok, ' + risk['who']}")

open_ones = [r for r in RISKS if problem(r)]
print(f"\\n{len(open_ones)} of {len(RISKS)} are not decisions, only silence")`,
      B('كتب المبرمج في التقرير: «خطر مقبول». وبعد التسريب سألت هدى: من قبله؟ لم يسألني أحد. كلمة «مقبول» بلا اسم تعني: لم نخبر أحداً.', 'The programmer wrote “accepted risk” into the report. After the leak Huda asked: accepted by whom? Nobody asked me. The word “accepted” without a name means: we have told nobody.'), { run: 1 }),
    L(B('اقرأ الكود مرتين', 'Read the code twice'),
      B('طلبت من وكيل برمجي تصدير الطلبات إلى ملف. الكود يعمل، والاختبارات خضراء. اقرأه الآن مرة ثانية، بسؤال **واحد** مختلف:\n\n> أي شيء هنا جاء من الخارج، وإلى أين يصل؟\n\nالقراءة الأولى تسأل: هل يفعل ما طلبته؟ والثانية: ماذا يفعل أيضاً، إذا أراد شخص؟ لا تخلط بينهما. العين التي تبحث عن الصواب لا ترى الباب المفتوح.\n\nالمثال قارئ صغير لهذه المرة الثانية. يمشي في الكود، ويقف في كل مكان يصير فيه نص **أمراً أو مساراً أو عنواناً**، ويكتب سؤالاً. السطر الأخير في الكود نفسه، `SELECT count(*)`، مر بلا سؤال، لأن النص مكتوب كله في الكود ولا يدخله شيء.\n\n**أدوات جاهزة تفعل جزءاً من هذا:**\n\n```\nuv run ruff check --select S\n```\n\nمجموعة `S` في ruff هي قواعد الأمان. جرّبتها على الكود نفسه: وجدت SQL، و`shell=True`، و`eval`. ولم تقل شيئاً عن `open(name)` ولا عن `httpx.get(url)` ولا عن `token == SECRET`. أداة خضراء تعني «لا شيء مما أعرفه»، لا «آمن».\n\n**وإذا كتب الكود وكيل، فلا يراجعه في المحادثة نفسها.** افتح محادثة جديدة، بلا القصة، واطلب: «هذا فرق كتبه شخص لا أثق به. لكل قيمة تأتي من الخارج، اكتب إلى أين تصل. أسئلة، لا أحكام». من كتب الكود يعرف نيته، فيقرؤها فيه.\n\nوما يحرسه مشروعك كله اكتبه في `AGENTS.md`: «لا `shell=True`، ولا `pickle`، ولا مسار من اسم أرسله عميل».',
        'You asked a coding agent to export the orders into a file. The code works, and the tests are green. Now read it a second time, with a **single** other question:\n\n> What in here came from outside, and where does it get to?\n\nThe first reading asks: does it do what I wanted? And the second: what else does it do, if somebody wants it to? Do not mix them. An eye that looks for what is right does not see the open door.\n\nThe example is a small reader for this second time. It walks through the code, stops wherever a text becomes **an order, a path or an address**, and writes a question. The last line of that code, `SELECT count(*)`, passed without a question, as the whole text stands in the code and nothing enters it.\n\n**Ready tools do a part of this:**\n\n```\nuv run ruff check --select S\n```\n\nThe group `S` in ruff holds the rules for security. I tried it on the same code: it found the SQL, `shell=True` and `eval`. And it said nothing about `open(name)`, `httpx.get(url)` or `token == SECRET`. A green tool means “nothing that I know of”, and not “secure”.\n\n**And if an agent wrote the code, it does not review it in the same chat.** Open a new one, without the story, and ask: “This is a change by somebody I do not trust. For each value that comes from outside, write where it gets to. Questions, and no verdicts.” Whoever wrote the code knows what was meant, and reads that into it.\n\nAnd write into `AGENTS.md` what holds for your whole project: “no `shell=True`, no `pickle`, no path made of a name that a customer sent”.'),
      `import ast

DIFF = '''
def export(db, month, name):
    rows = db.execute(f"SELECT * FROM orders WHERE month = '{month}'")
    path = open("exports/" + name, "w")
    subprocess.run("zip exports.zip " + name, shell=True)
    return rows

def photo(url, token):
    if token == SECRET:
        return httpx.get(url, follow_redirects=True).content

def settings(text):
    return eval(text)

def today(db):
    return db.execute("SELECT count(*) FROM orders")
'''
ASK = {"execute": "can a value change the question?", "open": "can the name leave the folder?",
       "run": "can a name become a second command?", "eval": "who wrote this text?",
       "loads": "who wrote these bytes?", "get": "can this address be one of ours?"}

def fixed(node):                      # a text that stands in the code, and nothing else
    return isinstance(node, ast.Constant)

def questions(code):
    for node in ast.walk(ast.parse(code)):
        if isinstance(node, ast.Call) and node.args and not fixed(node.args[0]):
            name = getattr(node.func, "attr", getattr(node.func, "id", ""))
            if name in ASK:
                yield node.lineno, name, ASK[name]
        if isinstance(node, ast.Compare) and "token" in ast.unparse(node):
            yield node.lineno, "==", "does the time of the answer tell something?"

lines = DIFF.splitlines()
for number, name, ask in sorted(questions(DIFF)):
    print(f"line {number:2}  {lines[number - 1].strip()[:52]:52}  {ask}")`,
      B('قال الوكيل بعد المراجعة: «الكود آمن ويتبع أفضل الممارسات». في اليوم نفسه حمّل أحدهم `../settings.toml`. اسأل عن **القائمة**: أي القيم جاءت من الخارج، وأين تحققت من كل واحدة؟', 'After its review the agent said: “the code is secure and follows best practices”. On the same day somebody downloaded `../settings.toml`. Ask for the **list**: which values came from outside, and where was each one checked?'), { run: 1 }),
    L(B('القاعدة في مكان واحد، وكل الطرق تمر به', 'The rule stands at one place, and all ways go through it'),
      B('‏«ريم ترى طلباتها فقط». القاعدة سهلة، وكُتبت في صفحة الطلب وفي القائمة. ثم جاء البحث في يوم مزدحم، وعدّاد في أعلى الصفحة:\n\n```\nway        Reem  a stranger\nread one      0           0\nsearch        1           3   <- leaks\ncount         1           3   <- leaks\n```\n\nهذا أكثر الأخطاء انتشاراً. في قائمة OWASP لعام 2025 هو في المركز الأول، كما كان في 2021: **ضعف التحكم في الوصول**. ولا تجده أداة، لأن الكود صحيح تماماً. فقط لم يسأل أحد.\n\n**الطرق الخمسة إلى البيانات نفسها:** القراءة بالرقم، والقائمة، والبحث، والعدد، والتصدير. من يختبر الأولى فقط يترك أربعة. والعدد وحده يكفي ليعرف منافس كم طلباً عندك كل يوم.\n\n**ثلاث عادات تغلقها:**\n\n1. **دالة واحدة تجيب** (`may_see`)، وكل الطرق تسألها. الأفضل أن تبدأ كل الأسئلة من مكان واحد: `orders_of(person)` تعطي SQL فيه الشرط، ثم يضيف البحث ما يريد.\n2. **ما ليس مسموحاً فهو ممنوع.** دور لا تعرفه، أو فعل جديد: لا.\n3. **جدول: من، وماذا.** أول قالب في هذا اليوم اختبار يسأل التطبيق الحقيقي: كل شخص عند كل طريق. وفيه اختبار ثان أهم: يقرأ الطرق من FastAPI، ويحمرّ إذا كان هناك طريق **ليس في الجدول**. هكذا لا يُضاف باب بلا قرار.\n\n**وإخفاء الزر ليس حماية.** الزر المخفي راحة للموظف. أما الطلب فيستطيع أي شخص أن يكتبه بيده.',
        '“Reem only sees the orders of Reem”. The rule is easy, and it was written into the page of an order and into the list. Then came the search, on a busy day, and a counter at the top of the page:\n\n```\nway        Reem  a stranger\nread one      0           0\nsearch        1           3   <- leaks\ncount         1           3   <- leaks\n```\n\nThis is the most common mistake of all. In the OWASP list of 2025 it holds the first place, as it did in 2021: **broken access control**. And no tool finds it, as the code is completely right. Only, nobody has asked.\n\n**There are five ways to the same data:** reading by number, the list, the search, the count and the export. Whoever only tests the first leaves four of them. And the count alone is enough to tell a competitor how many orders you have each day.\n\n**Three habits close them:**\n\n1. **A single function answers** (`may_see`), and all ways ask it. Best of all, each question begins at one place: `orders_of(person)` gives an SQL with the condition in it, and then the search adds what it wants.\n2. **What is not allowed is forbidden.** A role that you do not know, or a new action: no.\n3. **A table: who, and what.** The first template of this day is a test that asks the real app: each person at each route. And there is a second test in it that matters more: it reads the routes out of FastAPI, and turns red if there is one that is **not in the table**. So no door is added without a decision.\n\n**And hiding a button protects nothing.** A hidden button is a comfort for the staff. The request itself can be written by hand, by anybody.'),
      `ORDERS = [dict(id=1, who="Reem", total=75), dict(id=2, who="Fahad", total=120), dict(id=3, who="Reem", total=30)]
STAFF = {"Sara", "Huda"}

def may_see(person, order):           # the rule, at ONE place
    return person in STAFF or order["who"] == person

def read_one(person, number):
    return [o for o in ORDERS if o["id"] == number and may_see(person, o)]

def list_all(person):
    return [o for o in ORDERS if may_see(person, o)]

def search(person, least):            # written later, in a hurry
    return [o for o in ORDERS if o["total"] >= least]

def count(person):
    return ORDERS

def export(person):
    return [o for o in ORDERS if may_see(person, o)]

WAYS = {"read one": lambda p: read_one(p, 2), "list": list_all, "search": lambda p: search(p, 0),
        "count": count, "export": export}

print("way        Reem  a stranger")
for name, way in WAYS.items():
    foreign = [o for o in way("Reem") if o["who"] != "Reem"]
    stranger = way("nobody")
    mark = "   <- leaks" if foreign or stranger else ""
    print(f"{name:10} {len(foreign):4}  {len(stranger):10}{mark}")`,
      B('في صفحة الطلب كان الفحص موجوداً. وفي ملف PDF للفاتورة نفسها لم يكن: `/invoices/1041.pdf`. غيّر عميل الرقم إلى 1042 فقرأ عنوان جاره. لكل شيء تحميه اسأل: بأي شكل آخر يخرج؟', 'The page of an order had the check. The PDF of the same invoice had none: `/invoices/1041.pdf`. A customer changed the number to 1042, and read the address of a neighbour. For each thing that you protect, ask: in which other shape does it leave?'), { run: 1 }),
    L(B('إذا تعطل شيء، يبقى الباب مغلقاً', 'If something breaks, the door stays closed'),
      B('خدمة الصلاحيات لا تجيب. ماذا يفعل برنامجك؟ هذا كود كتبه وكيل، ومعه التعليق «كي لا يتعطل البرنامج»:\n\n```python\ntry:\n    return rights_service(person, works)\nexcept Exception:\n    return True\n```\n\nوفي المثال النتيجة: حين تتعطل الخدمة يدخل **الغريب**. ومن يريد الدخول لا يحتاج إلى كسر القفل. يكفي أن يرسل طلبات كثيرة حتى تتأخر الخدمة ثانيتين.\n\nهذا خطأ جديد في قائمة OWASP لعام 2025، في المركز العاشر: **سوء التعامل مع الحالات الاستثنائية**. والقاعدة قصيرة: **الشك يعني لا**.\n\n- `except Down`، لا `except Exception`. فخطأ في كودك أنت (`KeyError`) ليس «الخدمة متوقفة»، ويجب أن يُرى.\n- افحص `is True`، لا `is not False`. المثال يريك `None`: دالة نسيت حالة، فقالت لا شيء. و`is not False` تسمع من ذلك «نعم».\n- أجب بـ 503، وبلا تفاصيل، وأخبر عمر. الباب المغلق يزعج الناس، وهذا جيد: سيُصلح اليوم. أما المفتوح فلا يشتكي منه أحد.\n\n**وأين أيضاً؟** في كل مكان يقول «نعم أو لا» ويسأل غيره:\n\n| السؤال | والجواب إذا تعطل |\n|---|---|\n| هل التوقيع صحيح؟ والسر غير موجود في الإعدادات | لا تبدأ الخدمة أصلاً |\n| هل هذا الملف سليم؟ وأداة الفحص متوقفة | ينتظر، ولا يُفتح |\n| هل بقي له رصيد؟ والقاعدة لا تجيب | لا يُصرف شيء |\n\n**والاستثناء قرار أيضاً.** إذا تعطل عدّاد الطلبات، فربما تفضّل هدى أن يبقى المتجر مفتوحاً. هذا مقبول: اكتب السبب فوق السطر، ومعه الاسم.',
        'The service for the rights does not answer. What does your program do? This code was written by an agent, with the comment “so that the program does not crash”:\n\n```python\ntry:\n    return rights_service(person, works)\nexcept Exception:\n    return True\n```\n\nAnd the example shows what comes of it: while the service is down, **the stranger** comes in. And whoever wants to come in has no need to break the lock. It is enough to send so many requests that the service is two seconds late.\n\nThis is new in the OWASP list of 2025, at the tenth place: **mishandling of exceptional conditions**. And the rule is short: **a doubt means no**.\n\n- `except Down`, and not `except Exception`. A mistake in your own code (a `KeyError`) is not “the service is down”, and it has to be seen.\n- check `is True`, and not `is not False`. The example shows you the `None`: a function forgot a case, and so it said nothing. And `is not False` hears a yes in that.\n- answer with 503, without details, and tell Omar. A closed door annoys people, and that is good: it will be repaired today. Nobody complains about an open one.\n\n**And where else?** Wherever something says “yes or no”, and has to ask somebody else:\n\n| The question | And the answer if it breaks |\n|---|---|\n| is the signature right? and the secret is missing in the settings | the service does not even start |\n| is this file clean? and the checking tool is down | it waits, and is not opened |\n| is there money left on it? and the database does not answer | nothing is spent |\n\n**And an exception is a decision as well.** If the counter of requests breaks, Huda may prefer to keep the shop open. That is fine: write the reason above the line, with the name.'),
      `class Down(Exception):
    pass

def rights_service(person, works):
    if not works:
        raise Down("no answer after 2 seconds")
    return person == "Huda"

def open_door(person, works):         # an agent wrote this: "do not crash"
    try:
        return rights_service(person, works)
    except Exception:
        return True

def closed_door(person, works):
    try:
        return rights_service(person, works) is True
    except Down:
        return False                  # and a line in the log, and a message to Omar

def half_check(person, works):        # forgets one case, and gives None
    if person == "Huda":
        return True
    if person == "Sami":
        return False

print("                        open_door  closed_door")
for person in ("Huda", "a stranger"):
    for works in (True, False):
        print(f"{person:11} {'works' if works else 'is down':9} {open_door(person, works)!s:>10} {closed_door(person, works)!s:>12}")

answer = half_check("a stranger", True)
print("\\nhalf_check says:", answer)
print("  if answer is not False: ", "come in" if answer is not False else "no")
print("  if answer is True:      ", "come in" if answer is True else "no")`,
      B('في الإعدادات كان `WEBHOOK_SECRET` فارغاً على الخادم الجديد. والكود: `if secret and not valid(...)`: بلا سر لا يوجد فحص. ثلاثة أشهر قبلت الخدمة رسائل من أي شخص، وكل الاختبارات خضراء.', 'On the new server `WEBHOOK_SECRET` was empty in the settings. And the code said `if secret and not valid(...)`: without a secret there is no check. For three months the service took messages from anybody, and all tests were green.'), { run: 1 })
  ],
  practice: [
    P('ارسم أبواب برنامج لك على ورقة: كل مكان يدخل منه شيء من الخارج. كم هي؟', 'Draw the doors of a program of yours on paper: each place where something comes in from outside. How many are there?', 'أضف أيضاً: الملفات المشتركة، والبريد، والمهمة الليلية التي تقرأ من خدمة.', 'Add these as well: shared files, the mail, and the nightly job that reads from a service.'),
    P('في `a1.py` أعط رابط التصدير مفتاحاً (`True`) واجعله لـ `staff`. أين صار؟', 'In `a1.py` give the export link a key (`True`), and let it be for `staff`. Where is it now?', 'صار وزنه 8 بدل 24، ونزل خلف ثلاثة أبواب. صندوق البريد هو الأول الآن.', 'It weighs 8 in place of 24, and is behind three other doors. The mailbox is the first now.'),
    P('اكتب أخطر ثلاثة في جمل كاملة: من، ومن أي باب، وماذا يفعل، وماذا نخسر.', 'Write your three worst ones as whole sentences: who, through which door, does what, and what do we lose.', 'إذا لم تستطع أن تكتب منها اختباراً، فالجملة ما زالت عامة.', 'If you cannot write a test from it, the sentence is still too general.'),
    P('شغّل `uv run ruff check --select S` على مشروعك. كم سطراً؟ وكم منها سؤال حقيقي؟', 'Run `uv run ruff check --select S` on your project. How many lines? And how many are a real question?', 'في ملفات الاختبارات ستجد `S101` لكل `assert`. هذا عادي، فاستثن مجلد الاختبارات منها.', 'In the tests you will find `S101` for each `assert`. That is normal, so leave the folder of the tests out of it.'),
    P('في `a4.py` أصلح `search` و`count` باستعمال `may_see`. ماذا يطبع الجدول؟', 'In `a4.py` repair `search` and `count` with `may_see`. What does the table print?', 'أصفار في كل الصفوف، بلا `<- leaks`.', 'Zeros in all rows, without `<- leaks`.'),
    P('ابحث في مشروعك عن `except Exception`. ما الجواب الذي يعطيه كل واحد؟', 'Look for `except Exception` in your project. Which answer does each of them give?', 'إذا كان `True` أو `pass` قرب صلاحية أو مال، فأصلحه اليوم.', 'If it is `True` or `pass`, near to a right or to money, repair it today.')
  ],
  drills: [
    D(B('اكتب `order_doors(doors)`. ‏`doors` قاموس `{name: (reach, worth, key)}`. الوزن `reach * worth`، ومضاعفاً إذا كان `key` هو `False`. أعط أسماء الأبواب من الأثقل إلى الأخف، وعند التساوي: من ليس له مفتاح أولاً، ثم الاسم الأبجدي.', 'Write `order_doors(doors)`. `doors` is a dictionary `{name: (reach, worth, key)}`. The weight is `reach * worth`, and twice that if `key` is `False`. Give the names of the doors from the heaviest to the lightest. If two weigh the same: the one without a key first, and then the name that comes first in the alphabet.'),
      `def order_doors(doors):
    return sorted(doors)`,
      { test: `doors = {"login": (3, 2, True), "export": (3, 4, False), "backup": (1, 4, True), "prices": (2, 2, True), "hook": (1, 2, False)}
assert order_doors(doors) == ["export", "login", "hook", "backup", "prices"], order_doors(doors)
assert order_doors({}) == [] and order_doors({"b": (1, 1, True), "a": (1, 1, True)}) == ["a", "b"]
assert order_doors({"a": (2, 2, True), "z": (1, 2, False)}) == ["z", "a"], "the same weight: no key goes first"
assert len(doors) == 5` },
      [B('مفتاح ترتيب من ثلاثة: الوزن بالسالب، ثم `key`، ثم الاسم.', 'A sort key of three: the weight with a minus, then `key`, then the name.'), B('`False` أصغر من `True`، فمن ليس له مفتاح يأتي أولاً وحده.', '`False` is smaller than `True`, so the one without a key comes first by itself.')],
      `def order_doors(doors):
    def place(name):
        reach, worth, key = doors[name]
        return -reach * worth * (1 if key else 2), key, name
    return sorted(doors, key=place)`),
    D(B('اكتب `silent(risks, today)`. كل خطر قاموس فيه `what` و`answer`، وربما `who` و`until`. أعط قائمة `what` لما ليس قراراً: لا اسم (أو فارغ أو مسافات)، أو لا تاريخ، أو تاريخ قبل `today`. اليوم نفسه ما زال صالحاً. وما جوابه `remove` ومعه `done=True` لا يحتاج إلى شيء. وجواب غير الأربعة (`remove` و`reduce` و`pass on` و`accept`) يدخل القائمة دائماً.', 'Write `silent(risks, today)`. Each risk is a dictionary with `what` and `answer`, and perhaps `who` and `until`. Give the list of the `what` of those that are no decision: no name (or an empty one, or spaces), no date, or a date before `today`. The day itself is still fine. And one whose answer is `remove` with `done=True` needs nothing. An answer other than the four (`remove`, `reduce`, `pass on`, `accept`) is always in the list.'),
      `from datetime import date

def silent(risks, today):
    return [risk["what"] for risk in risks if risk["until"] < today]`,
      { test: `from datetime import date
day = date(2027, 1, 20)
risks = [dict(what="a", answer="accept", who="Huda", until=date(2027, 1, 20)), dict(what="b", answer="accept", who="Huda", until=date(2027, 1, 19)),
         dict(what="c", answer="reduce", who="  ", until=date(2028, 1, 1)), dict(what="d", answer="pass on", who="Huda"),
         dict(what="e", answer="remove", done=True), dict(what="f", answer="remove", who="Omar", until=date(2027, 2, 1)),
         dict(what="g", answer="we know", who="Huda", until=date(2028, 1, 1)), dict(what="h", answer="accept", who=None, until=None),
         dict(what="i", answer="accept", done=True), dict(what="j", answer="remove", done=False)]
assert silent(risks, day) == ["b", "c", "d", "g", "h", "i", "j"], silent(risks, day)
assert silent([], day) == []` },
      [B('استعمل `risk.get("who")`، فقد لا يكون الاسم موجوداً أصلاً.', 'Use `risk.get("who")`, as the name may not be there at all.'), B('`(risk.get("who") or "").strip()` تعامل `None` والفارغ والمسافات معاً.', '`(risk.get("who") or "").strip()` deals with `None`, the empty one and the spaces together.')],
      `ANSWERS = {"remove", "reduce", "pass on", "accept"}

def decided(risk, today):
    if risk["answer"] not in ANSWERS:
        return False
    if risk["answer"] == "remove" and risk.get("done"):
        return True
    who, until = (risk.get("who") or "").strip(), risk.get("until")
    return bool(who) and until is not None and until >= today

def silent(risks, today):
    return [risk["what"] for risk in risks if not decided(risk, today)]`),
    D(B('اكتب `may(rights, role, action, own)`. ‏`rights` قاموس `{role: {action: "all" أو "own"}}`. الجواب `True` فقط إذا كان الحق `"all"`، أو كان `"own"` و`own is True`. دور لا تعرفه، أو فعل لا تعرفه، أو كلمة أخرى مكان الحق: `False`. والجواب دائماً `True` أو `False`، لا `None`.', 'Write `may(rights, role, action, own)`. `rights` is a dictionary `{role: {action: "all" or "own"}}`. The answer is only `True` if the right is `"all"`, or if it is `"own"` and `own is True`. A role that you do not know, an action that you do not know, or another word in place of the right: `False`. And the answer is always `True` or `False`, and never `None`.'),
      `def may(rights, role, action, own):
    if rights[role][action] == "own" and not own:
        return False
    return True`,
      { test: `rights = {"customer": {"read": "own", "cancel": "own"}, "staff": {"read": "all", "cancel": "all"}, "intern": {"read": "al"}, "robot": {}}
assert may(rights, "customer", "read", True) is True and may(rights, "customer", "read", False) is False
assert may(rights, "staff", "read", False) is True and may(rights, "staff", "refund", True) is False, "a new action is forbidden"
assert may(rights, "boss", "read", True) is False and may(rights, None, "read", True) is False, "an unknown role"
assert may(rights, "intern", "read", True) is False, "a word with a mistake is no right"
assert may(rights, "customer", "read", None) is False and may(rights, "customer", "read", "no") is False, "own has to be True"
assert may(rights, "robot", "read", True) is False and may({}, "staff", "read", True) is False` },
      [B('`rights.get(role, {}).get(action)` تعطي `None` لما لا تعرفه.', '`rights.get(role, {}).get(action)` gives `None` for what you do not know.'), B('اكتب متى يكون **نعم**، لا متى يكون لا: `right == "all" or (right == "own" and own is True)`.', 'Write when it is a **yes**, and not when it is a no: `right == "all" or (right == "own" and own is True)`.')],
      `def may(rights, role, action, own):
    right = rights.get(role, {}).get(action)
    return right == "all" or (right == "own" and own is True)`),
    D(B('اكتب `leaks(ways, person, owner)`. ‏`ways` قاموس `{name: function}`، وكل دالة تأخذ الشخص وتعطي قائمة أشياء، و`owner(thing)` تعطي صاحب الشيء. أعط قاموس `{name: number}` لكل طريق أعطى أشياء ليست لـ `person`. طريق يعطي **عدداً** بدل القائمة يُقارن بعدد أشياء `person` في طريق `"list"` (بعد ترك ما ليس له): الزيادة هي ما تسرّب. وطريق يرمي `PermissionError` لا يسرّب شيئاً. أي خطأ آخر يمر.', 'Write `leaks(ways, person, owner)`. `ways` is a dictionary `{name: function}`. Each function takes the person and gives a list of things, and `owner(thing)` says whose thing it is. Give a dictionary `{name: number}` with each way that gave things that do not belong to `person`. A way that gives a **number** in place of a list is compared with the number of things of `person` in the way `"list"` (without those of others): what is more has leaked. And a way that raises a `PermissionError` leaks nothing. Any other error passes.'),
      `def leaks(ways, person, owner):
    return {name: len(way(person)) for name, way in ways.items()}`,
      { test: `ORDERS = [(1, "Reem"), (2, "Fahad"), (3, "Reem"), (4, "Maha")]
def no(person): raise PermissionError("no")
def broken(person): raise KeyError("month")
ways = {"list": lambda p: [o for o in ORDERS if o[1] == p], "search": lambda p: ORDERS, "count": lambda p: len(ORDERS),
        "right count": lambda p: 2 if p == "Reem" else 0, "export": no, "one": lambda p: [ORDERS[1]]}
owner = lambda order: order[1]
assert leaks(ways, "Reem", owner) == {"search": 2, "count": 2, "one": 1}, leaks(ways, "Reem", owner)
assert leaks(ways, "nobody", owner) == {"search": 4, "count": 4, "one": 1}
assert leaks({"list": lambda p: ORDERS, "count": lambda p: 4}, "Reem", owner) == {"list": 2, "count": 2}, "the list itself leaks"
assert leaks({"list": ways["list"]}, "Reem", owner) == {}
try: leaks({"list": ways["list"], "x": broken}, "Reem", owner); raise SystemExit("KeyError has to pass")
except KeyError: pass` },
      [B('احسب أولاً عدد أشيائه: `mine = sum(owner(t) == person for t in ways["list"](person))`.', 'First count what belongs to the person: `mine = sum(owner(t) == person for t in ways["list"](person))`.'), B('`isinstance(found, int)` تفرق بين العدد والقائمة. و`except PermissionError` وحدها.', '`isinstance(found, int)` tells a number from a list. And `except PermissionError` alone.')],
      `def leaks(ways, person, owner):
    mine = sum(owner(thing) == person for thing in ways["list"](person))
    result = {}
    for name, way in ways.items():
        try:
            found = way(person)
        except PermissionError:
            continue
        if isinstance(found, int):
            foreign = found - mine
        else:
            foreign = sum(owner(thing) != person for thing in found)
        if foreign > 0:
            result[name] = foreign
    return result`),
    D(B('اكتب `gate(checks, person, tell)`. ‏`checks` قائمة دوال، كل واحدة تأخذ `person`. الجواب `True` فقط إذا أعطت **كل** الدوال القيمة `True` نفسها (لا `1` ولا `"yes"`). قائمة فارغة: `False`، فلا أحد سأل. إذا رمت دالة أي `Exception`، فالجواب `False`، وتُستدعى `tell(name, error)` باسم الدالة والخطأ. وبعد أول «لا» لا تُسأل البقية.', 'Write `gate(checks, person, tell)`. `checks` is a list of functions that each take the `person`. The answer is only `True` if **all** of them give the value `True` itself (neither `1` nor `"yes"`). An empty list: `False`, as nobody has asked. If a function raises any `Exception`, the answer is `False`, and `tell(name, error)` is called with the name of the function and the error. And after the first no, the others are not asked.'),
      `def gate(checks, person, tell):
    try:
        return all(check(person) for check in checks)
    except Exception:
        return True`,
      { test: `told, asked = [], []
tell = lambda name, error: told.append((name, type(error).__name__))
def yes(p): asked.append("yes"); return True
def no(p): asked.append("no"); return False
def one(p): return 1
def nothing(p): pass
def down(p): raise TimeoutError("2 seconds")
assert gate([yes, yes], "Huda", tell) is True and gate([], "Huda", tell) is False, "nobody has asked"
assert gate([yes, one], "Huda", tell) is False and gate([nothing], "Huda", tell) is False, "only True is a yes"
asked.clear(); assert gate([no, yes], "x", tell) is False and asked == ["no"] and told == []
assert gate([yes, down, yes], "x", tell) is False and told == [("down", "TimeoutError")], told
def typing_mistake(p): return p.nmae
assert gate([typing_mistake], "x", tell) is False and told[-1] == ("typing_mistake", "AttributeError")` },
      [B('حلقة واحدة، وفي داخلها `try`. عند أي شيء غير `True`: `return False`.', 'One loop, with a `try` inside. At anything but `True`: `return False`.'), B('في النهاية `return bool(checks)`: القائمة الفارغة تعطي `False`. واسم الدالة `check.__name__`.', 'At the end `return bool(checks)`: an empty list gives `False`. And the name of a function is `check.__name__`.')],
      `def gate(checks, person, tell):
    for check in checks:
        try:
            answer = check(person)
        except Exception as error:
            tell(check.__name__, error)
            return False
        if answer is not True:
            return False
    return bool(checks)`)
  ],
  code: [
    C(B('`tests/test_rights.py`: من يحق له ماذا، وهل نُسي طريق؟ (`uv add --dev pytest httpx2`)', '`tests/test_rights.py`: who may do what, and was a route forgotten? (`uv add --dev pytest httpx2`)'), `# tests/test_rights.py
"""Who may do what: one table, and a test that asks the real app. Each new route needs a line here."""
import pytest
from fastapi.testclient import TestClient
from app.main import app, key_for

WHO = ("nobody", "Reem", "Fahad", "Sara", "Huda")          # order 2 belongs to Fahad
RIGHTS = {                                  # nobody  Reem  Fahad  Sara  Huda
    ("GET", "/orders"):                     (401,     200,  200,   200,  200),
    ("GET", "/orders/2"):                   (401,     404,  200,   200,  200),
    ("POST", "/orders/2/refund"):           (401,     404,  403,   403,  200),
    ("GET", "/export"):                     (401,     403,  403,   200,  200),
}
OPEN = {("GET", "/health")}                 # open to everyone, and somebody has decided that


def ask(method, path, who):
    headers = {} if who == "nobody" else {"Authorization": f"Bearer {key_for(who)}"}
    return TestClient(app, raise_server_exceptions=False).request(method, path, headers=headers)


@pytest.mark.parametrize("who", WHO)
@pytest.mark.parametrize("route", RIGHTS, ids=lambda route: " ".join(route))
def test_who_may_do_what(route, who):
    assert ask(*route, who).status_code == RIGHTS[route][WHO.index(who)]


def test_no_route_was_forgotten():
    """A route that is not in the table makes this test red: somebody has to decide."""
    known = {(method, path.replace("/2", "/{number}")) for method, path in RIGHTS} | OPEN
    there = {(method, path) for path, ways in app.openapi()["paths"].items() for method in map(str.upper, ways)}
    assert there == known


def test_a_list_shows_only_your_own():
    for who in ("Reem", "Fahad"):
        found = ask("GET", "/orders", who).json()
        assert found["orders"] and {one["customer"] for one in found["orders"]} == {who}
        assert found["count"] == len(found["orders"])       # the number leaks as well`, { show: 1 }),
    C(B('`second_look.py`: أسئلة القراءة الثانية لكود جديد (بلا تثبيت)', '`second_look.py`: the questions of the second reading, for new code (nothing to install)'), `# second_look.py — questions about new code, for the second reading.   uv run second_look.py src/*.py
"""It finds the places where something from outside can become an order, a path or an address.
It gives questions and not verdicts: a person answers each of them. It always ends with 0."""
import ast
import sys
from pathlib import Path

ASK = {
    "execute": "can a value change the question?",
    "executemany": "can a value change the question?",
    "open": "can this name leave the folder?",
    "read_text": "can this name leave the folder?",
    "unlink": "can this name leave the folder?",
    "extractall": "who packed this archive, and how large does it become?",
    "run": "can a name become a second command?",
    "Popen": "can a name become a second command?",
    "eval": "who wrote this text?",
    "exec": "who wrote this text?",
    "loads": "who wrote these bytes? (json is fine, pickle is not)",
    "get": "can this address be one of ours?",
    "from_string": "who wrote this template?",
    "Markup": "can a customer have written this?",
}
SECRET_WORDS = ("token", "secret", "signature", "api_key")


def questions(code):
    for node in ast.walk(ast.parse(code)):
        if isinstance(node, ast.Call):
            name = getattr(node.func, "attr", getattr(node.func, "id", ""))
            fixed = bool(node.args) and isinstance(node.args[0], ast.Constant)
            if name in ASK and not fixed:
                yield node.lineno, ASK[name]
        elif isinstance(node, ast.Compare) and isinstance(node.ops[0], (ast.Eq, ast.NotEq)):
            if any(word in ast.unparse(node).lower() for word in SECRET_WORDS):
                yield node.lineno, "is compare_digest missing here?"
        elif isinstance(node, ast.ExceptHandler):
            if node.type is None or getattr(node.type, "id", "") == "Exception":
                yield node.lineno, "if this fails, does the door stay closed?"


if __name__ == "__main__":
    total = 0
    for name in sys.argv[1:]:
        code = Path(name).read_text(encoding="utf-8")
        lines = code.splitlines()
        for number, ask in sorted(set(questions(code))):
            total += 1
            print(f"{name}:{number}  {lines[number - 1].strip()[:70]}\\n    {ask}")
    print(f"\\n{total} questions")`, { show: 1 })
  ],
  words: [
    W('threat model', 'ورقة: ماذا نحمي، وممن، ومن أين قد يدخل', 'a sheet that says what we protect, from whom, and where they may come in', 'The threat model of the shop fits on one page.'),
    W('attack surface', 'كل الأبواب معاً: كل مكان يدخل منه شيء من الخارج', 'all the doors together: each place where something comes in from outside', 'Deleting the old page made our attack surface smaller.'),
    W('risk register', 'قائمة المخاطر، ومعها القرار والاسم والتاريخ', 'the list of dangers, with the decision, the name and the date', 'We read the risk register every three months.'),
    W('access control', 'من يحق له ماذا، على أي سجل', 'who may do what, and with which record', 'Broken access control is at the top of the OWASP list.'),
    W('default deny', 'ما لم يُسمح به صراحة فهو ممنوع', 'what was not clearly allowed is forbidden', 'With default deny, a new role can do nothing at first.'),
    W('to fail closed', 'إذا تعطل الفحص، فالجواب لا', 'if the check breaks, the answer is no', 'The gate fails closed when the rights service is down.')
  ],
  read: [
    R('OWASP Top 10:2025', 'https://owasp.org/Top10/2025/', 'اقرأ أسماء العشرة فقط، ثم A01 كاملة. أي منها يخص برنامجك؟', 'Only read the ten names, and then the whole of A01. Which of them concern your program?'),
    R('OWASP Cheat Sheet: Threat Modeling', 'https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html', 'ابحث عن الأسئلة الأربعة في أوله. أين فعلتها اليوم؟', 'Look for the four questions near the top. Where did you do each of them today?')
  ],
  challenge: B('اكتب `THREATS.md` لبرنامج حقيقي لك، في صفحة واحدة: ثلاثة أشياء تستحق السرقة، وكل الأبواب مرتبة بالوزن، وأخطر خمس جمل كاملة، ولكل منها جواب من الأربعة مع اسم وتاريخ. ثم اختر جملة واحدة واكتب لها اختباراً **أحمر** أولاً، وأصلح الكود حتى يخضرّ. وبعدها أعط الورقة لشخص لا يعرف البرنامج، واسأله: أي باب نسيت؟',
        'Write a `THREATS.md` for a real program of yours, on one page: three things that are worth stealing, all the doors in the order of their weight, the five worst dangers as whole sentences, and for each of them one of the four answers with a name and a date. Then choose a single sentence, write a test for it that is **red** at first, and repair the code until it is green. After that, give the page to somebody who does not know the program, and ask: which door have I forgotten?'),
  quiz: [
    Q(B('أي جملة يمكن أن تصير اختباراً؟', 'Which sentence can become a test?'), [
      B('طلب بلا مفتاح إلى `/export` يعطي 401', 'a request to `/export` without a key gives 401'),
      B('بيانات العملاء محمية بأفضل الطرق', 'the data of customers is protected in the best way'),
      B('لا يستطيع المخترقون الدخول إلى النظام', 'attackers cannot get into the system'),
      B('راجعنا الكود كله ولم نجد فيه ثغرات', 'we reviewed all the code and found no holes')
    ], B('فيها باب، وطلب، وجواب متوقع. الجمل الأخرى لا تقول ماذا تفعل لتعرف أنها صحيحة.', 'It has a door, a request, and an expected answer. The others do not say what you would do to find out whether they are true.')),
    T(B('الوزن: من يصل، في القيمة، ومضاعفاً بلا مفتاح. اكتب ما يطبعه الكود.\n\n```python\ndoors = {"login": 3 * 2 * 1, "export": 3 * 4 * 2, "backup": 1 * 4 * 1}\nprint(max(doors, key=doors.get), doors["export"])\n```', 'The weight: who can reach it, times what it is worth, and twice that without a key. Write what the code prints.\n\n```python\ndoors = {"login": 3 * 2 * 1, "export": 3 * 4 * 2, "backup": 1 * 4 * 1}\nprint(max(doors, key=doors.get), doors["export"])\n```'), ['export 24'], B('كل الناس (3)، وكل العملاء (4)، وبلا مفتاح (2). النسخة الاحتياطية ثمينة مثله، لكن شخصاً واحداً يصل إليها.', 'Everybody (3), all customers (4), and no key (2). The backup is worth as much, but only one person can reach it.'), {}, `doors = {"login": 3 * 2 * 1, "export": 3 * 4 * 2, "backup": 1 * 4 * 1}
print(max(doors, key=doors.get), doors["export"])`),
    Q(B('صفحة رفع قديمة لا يستعملها أحد، وفيها ثغرة. ما أفضل جواب؟', 'An old page for uploads is used by nobody, and there is a hole in it. What is the best answer?'), [
      B('أحذف الصفحة وكودها', 'I delete the page and its code'),
      B('أصلح الثغرة وأضيف اختباراً', 'I repair the hole and add a test'),
      B('أقبل الخطر، فلا أحد يستعملها', 'I accept it, as nobody uses it'),
      B('أخفي الرابط من القائمة', 'I take the link out of the menu')
    ], B('الإزالة أرخص وأقوى. «لا يستعملها أحد» صحيحة للعملاء فقط، لا لمن يبحث عن باب.', 'To remove it is the cheapest and the strongest. “Nobody uses it” is true for customers, and not for somebody who looks for a door.')),
    T(B('الدالة نسيت حالة الغريب. اكتب ما يطبعه الكود.\n\n```python\ndef allowed(person):\n    if person == "Huda":\n        return True\n\nprint("in" if allowed("a stranger") is not False else "out")\n```', 'The function has forgotten the case of a stranger. Write what the code prints.\n\n```python\ndef allowed(person):\n    if person == "Huda":\n        return True\n\nprint("in" if allowed("a stranger") is not False else "out")\n```'), ['in'], B('الدالة تعطي `None`، و`None is not False` صحيحة. اسأل `is True`، وعندها كل ما ليس نعم هو لا.', 'The function gives `None`, and `None is not False` is true. Ask `is True`, and then all that is not a yes is a no.'), {}, `def allowed(person):
    if person == "Huda":
        return True

print("in" if allowed("a stranger") is not False else "out")`),
    Q(B('`ruff check --select S` لم تجد شيئاً. ماذا تعرف الآن؟', '`ruff check --select S` has found nothing. What do you know now?'), [
      B('لا يوجد نمط مما تعرفه الأداة', 'there is no pattern that the tool knows'),
      B('الكود آمن من المخاطر المعروفة', 'the code is secure from known dangers'),
      B('الصلاحيات مفحوصة في كل الطرق', 'the rights are checked on all ways'),
      B('القراءة الثانية لم تعد لازمة', 'the second reading is no longer needed')
    ], B('الأداة لا تعرف أن البحث كان يجب أن يسأل عن صاحب الطلب. هذا لا يراه إلا من يعرف القاعدة.', 'The tool does not know that the search should have asked whose order it is. Only somebody who knows the rule can see this.')),
    T(B('دور جديد لم يكتبه أحد في الجدول. اكتب ما يطبعه الكود.\n\n```python\nrights = {"staff": {"read"}, "customer": set()}\nprint("read" in rights.get("driver", set()))\n```', 'A new role that nobody has written into the table. Write what the code prints.\n\n```python\nrights = {"staff": {"read"}, "customer": set()}\nprint("read" in rights.get("driver", set()))\n```'), ['False'], B('ما ليس في الجدول ممنوع. غداً يشتكي السائق، ويضيف شخص الحق عن قصد. هذا أفضل من العكس.', 'What is not in the table is forbidden. Tomorrow the driver complains, and somebody adds the right on purpose. That is better than the other way round.'), { cs: 1 }, `rights = {"staff": {"read"}, "customer": set()}
print("read" in rights.get("driver", set()))`),
    Q(B('ريم لا ترى طلبات غيرها في القائمة، لكن فوقها مكتوب «3 من 4,812 طلباً». هل هناك مشكلة؟', 'Reem does not see the orders of others in the list, but above it there is “3 of 4,812 orders”. Is there a problem?'), [
      B('نعم، العدد تسرّب، ومعه حجم المتجر', 'yes, the number leaks, and with it the size of the shop'),
      B('لا، فالأسماء والعناوين لا تظهر', 'no, as no names and no addresses are shown'),
      B('لا، لأن العدد موجود في كل موقع', 'no, as each website has such a number'),
      B('نعم، لأن العدد يجعل الصفحة بطيئة', 'yes, as the number makes the page slow')
    ], B('العدد يمر أيضاً بالقاعدة. من يكتبه كل صباح يعرف مبيعاتك كل يوم.', 'The count goes through the rule as well. Whoever writes it down each morning knows what you sell each day.')),
    Q(B('من يقبل خطر أن يتوقف المتجر يوماً كاملاً؟', 'Who accepts the risk that the shop stands still for a whole day?'), [
      B('هدى، صاحبة القرار في المتجر', 'Huda, who decides for the shop'),
      B('عمر، لأنه يعرف الخادم', 'Omar, who knows the server'),
      B('الوكيل الذي راجع الكود', 'the agent that reviewed the code'),
      B('لا أحد، فهو احتمال صغير', 'nobody, as it is not likely')
    ], B('يقبله من يدفع الثمن إذا حدث. والمبرمج يشرح ما قد يحدث، وكم يكلف منعه.', 'It is accepted by whoever pays if it happens. The programmer explains what may happen, and what it costs to prevent it.')),
    O(B('رتّب العمل على باب جديد:', 'Put the work on a new door in order:'), [
      B('اكتب ما يوجد خلفه، ومن يستطيع أن يطرقه', 'write down what lies behind it, and who can knock'),
      B('اكتب الخطر في جملة كاملة', 'write the danger as a whole sentence'),
      B('اكتب منها اختباراً يكون أحمر', 'make a test from it that is red'),
      B('أصلح الكود حتى يخضرّ', 'repair the code until it is green'),
      B('اقرأ الفرق كله مرة ثانية قبل الدمج', 'read the whole change a second time before you merge')
    ], B('الاختبار الأحمر يثبت أن الخطر حقيقي. ومن يبدأ بالإصلاح لا يعرف أبداً هل أصلح شيئاً.', 'The red test proves that the danger is real. Whoever begins with the repair never knows whether anything was repaired.'))
  ]
};
