// Python week 46, day 2 — a program that owns nothing: what the cloud asks of a container, memory that is not yours, what may stand above the function, imports that customers wait for, and a large work in parts.
// Checked 2027-01-01 with Python 3.14.10 here and in the page. __main__.py ran in a container as in the cloud (PORT from outside, files read-only, 512 MB, stopped within a second with exit code 0); job.py was stopped halfway and went on; handler.py ran here. Nothing was released to a cloud: the commands of deploy.sh were compared with the documents of Cloud Run, and not run.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('برنامج لا يملك شيئاً', 'A program that owns nothing'),
  goal: B('تقرأ عقد السحابة قبل أن تنشر، وتخرج من الذاكرة والقرص كل ما يجب أن يبقى، وتعرف ما الذي يجوز فوق الدالة، وتقصّر البداية الباردة بالقياس، وتقسم عملاً كبيراً إلى أجزاء تموت وتكمل بلا تكرار.',
        'You read the contract of the cloud before you release, move all that has to stay out of memory and off the disk, know what may stand above the function, make a cold start shorter by measuring, and cut a large work into parts that may die and go on without doing anything twice.'),
  learn: [
    L(B('ما الذي تطلبه السحابة من حاويتك؟', 'What does the cloud ask of your container?'),
      B('صورة الأسبوع 45 تعمل على خادمك بلا خطأ. تضعها في السحابة، فيقول لك سطر واحد: «لم تبدأ الحاوية خلال الوقت المسموح». الصورة سليمة. لكن للسحابة **عقداً**، ولم نقرأه:\n\n| ما تطلبه Cloud Run | ماذا يعني لنا |\n|---|---|\n| استمع إلى الرقم في المتغير `PORT` | لا تكتب 8000 في الكود |\n| استمع على `0.0.0.0` | ‏`127.0.0.1` لا يسمعه أحد خارج الحاوية |\n| أجب خلال أربع دقائق من البدء | سهل، إلا لمن يحمّل نموذجاً كبيراً |\n| اخرج خلال **عشر ثوانٍ** من `SIGTERM` | صبرنا كان عشرين! |\n| الملفات التي تكتبها تأخذ من الذاكرة، وتذهب مع النسخة | لا SQLite، ولا صور على القرص |\n| لا تتعامل مع HTTPS | السحابة تفعل ذلك أمامك |\n\nيقرأ المثال ثلاثة برامج ويقول ماذا سيحدث لكل واحد. صورة الأسبوع الماضي فيها ثلاث مشكلات، ولا واحدة منها في الكود الذي كتبته للمتجر.\n\n**والحل ليس صورة ثانية للسحابة.** صورة واحدة تعمل في كل مكان، وما يختلف يأتي من الخارج. لهذا القالب `__main__.py` سطر واحد تقريباً:\n\n```python\nport = int(os.environ.get("PORT", "8000"))\n```\n\nعلى خادمك 8000 وصبر عشرون، وفي السحابة ما تقوله لها السحابة.\n\n**جرّبه قبل السحابة.** شغّل الصورة عندك بالشروط نفسها، فتجد المشكلات في دقيقة بدل نصف ساعة من النشر:\n\n```\ndocker run --read-only -m 512m -e PORT=8080 -p 8080:8080 desk\n```\n\nومن أين هذه الأرقام؟ من وثائقهم يوم كتابة الدرس. اقرأها من جديد حين تنشر: الأرقام تتغيّر، والعقد يبقى.',
        'The image of week 45 runs on your server without a mistake. You put it into the cloud, and a single line says: “The container did not start within the time allowed”. The image is fine. But the cloud has a **contract**, and we have not read it:\n\n| What Cloud Run asks for | What it means for us |\n|---|---|\n| listen at the number in the variable `PORT` | do not write 8000 into the code |\n| listen at `0.0.0.0` | nobody outside of the container can hear `127.0.0.1` |\n| answer within four minutes after the start | easy, unless you load a large model |\n| leave within **ten seconds** after `SIGTERM` | our patience was twenty! |\n| files that you write take up memory, and go with the copy | no SQLite, and no pictures on the disk |\n| do nothing about HTTPS | the cloud does that in front of you |\n\nThe example reads three programs, and says what would happen to each. The image of last week has three problems, and none of them is in the code that you wrote for the shop.\n\n**The cure is not a second image for the cloud.** One image runs everywhere, and what differs comes from outside. This is why the template `__main__.py` is almost a single line:\n\n```python\nport = int(os.environ.get("PORT", "8000"))\n```\n\nOn your server it is 8000, with a patience of twenty. In the cloud it is what the cloud says.\n\n**Try it before the cloud does.** Run the image on your computer under the same conditions, and you find the problems within a minute, in place of half an hour of releasing:\n\n```\ndocker run --read-only -m 512m -e PORT=8080 -p 8080:8080 desk\n```\n\nAnd where do these numbers come from? From their documents, on the day this was written. Read them again when you release: numbers change, and the contract stays.'),
      `from ipaddress import ip_address

# what Cloud Run promises and asks for, as its documents said on 1 January 2027
START_WITHIN, STOP_WITHIN = 240, 10             # seconds

def will_it_live(program, port_from_outside=8080):
    """Reads how a program starts and stops, and says what would happen to it in the cloud."""
    wrong = []
    if program["port"] not in ("$PORT", port_from_outside):
        wrong.append(f"listens at {program['port']}, and the cloud knocks at {port_from_outside}: it never becomes ready")
    if ip_address(program["host"]).is_loopback:
        wrong.append(f"listens at {program['host']}: only the container itself can hear it")
    if program["start"] > START_WITHIN:
        wrong.append(f"needs {program['start']} seconds to start, and {START_WITHIN} are allowed")
    if program["patience"] >= STOP_WITHIN:
        wrong.append(f"wants {program['patience']} seconds for the last requests, and is killed after {STOP_WITHIN}")
    for path in program["writes"]:
        wrong.append(f"writes to {path}: it takes up memory, and is gone with the copy")
    return wrong

WEEK_45 = {"host": "0.0.0.0", "port": 8000, "start": 3, "patience": 20, "writes": ["/data/desk.db"]}
ON_MY_COMPUTER = {"host": "127.0.0.1", "port": 8000, "start": 3, "patience": 5, "writes": []}
TODAY = {"host": "0.0.0.0", "port": "$PORT", "start": 3, "patience": 8, "writes": []}

for name, program in (("the image of week 45", WEEK_45), ("started as on my computer", ON_MY_COMPUTER), ("the image of today", TODAY)):
    print(name)
    for line in will_it_live(program) or ["fits"]:
        print("   ", line)`,
      B('كتبت `if os.environ.get("CLOUD"):` في خمسة أماكن. الآن عندك برنامجان، وتجرّب واحداً منهما فقط. خذ القيمة نفسها من الخارج (`PORT` و`PATIENCE`)، ولا تسأل أين أنت.', 'You wrote `if os.environ.get("CLOUD"):` at five places. Now you have two programs, and you only test one of them. Take the value itself from outside (`PORT`, `PATIENCE`), and do not ask where you are.'), { run: 1 }),
    L(B('ذاكرة ليست لك', 'Memory that is not yours'),
      B('ريم تضع مطحنة في السلة، وتفتح السلة بعد دقيقة، فتجدها فارغة. تعيد الصفحة، فتظهر المطحنة. تعيدها ثالثة، فتختفي.\n\nالسلة في قاموس داخل البرنامج: `baskets = {}`. على حاسوبك نسخة واحدة لا تنتهي، فكل شيء صحيح. وفي السحابة:\n\n- **بعد هدوء أو نشر** تبدأ نسخة جديدة بقاموس فارغ: كل السلال ذهبت.\n- **مع أربع نسخ** لكل واحدة قاموسها. الباب يرسل ريم إلى أي واحدة، فتجد سلتها مرة من أربع.\n\n```\nin the cloud, one copy, and a break:      200 of 200\nin the cloud, four copies:                147 of 200\nfour copies, the baskets in a database:   0 of 200\n```\n\n**القاعدة: كل ما يجب أن يبقى بعد الجواب يعيش خارج النسخة.** ابحث في برنامجك عن هذه الستة:\n\n| ما يبدو بريئاً | أين مكانه |\n|---|---|\n| سلة أو تسجيل دخول في متغير | قاعدة البيانات، أو رمز موقّع عند العميل |\n| «خمس محاولات في الدقيقة» في عدّاد | قاعدة البيانات، أو الباب |\n| صورة مرفوعة على القرص | مخزن الملفات (غداً) |\n| قاعدة SQLite بجانب البرنامج | قاعدة على خادم، أو خدمة جاهزة |\n| جدول زمني داخل البرنامج | مهمة تناديها السحابة |\n| غرفة WebSocket في الذاكرة | رأيت هذا في الأسبوع 35 |\n\nالثانية خطرة: مع عشر نسخ تصير «خمس محاولات» خمسين، ومن يخمّن كلمة مرور يشكرك.\n\n**وهل الذاكرة ممنوعة؟** لا. نسخة من جدول الأسعار لمدة دقيقة شيء جيد. السؤال واحد: **إن اختفت الآن، هل يلاحظ أحد غير الساعة؟**',
        'Reem puts a grinder into the basket, opens the basket a minute later, and finds it empty. The page is loaded again, and there is the grinder. Once more, and it is gone.\n\nThe basket is in a dictionary inside of the program: `baskets = {}`. On your computer there is one copy that never ends, and all is well. In the cloud:\n\n- **After a quiet time or a release** a new copy starts with an empty dictionary: all baskets are gone.\n- **With four copies** each has a dictionary of its own. The door sends Reem to any of them, and one time in four the basket is there.\n\n```\nin the cloud, one copy, and a break:      200 of 200\nin the cloud, four copies:                147 of 200\nfour copies, the baskets in a database:   0 of 200\n```\n\n**The rule: all that has to stay after the answer lives outside of the copy.** Look for these six in your program:\n\n| What looks harmless | Where it belongs |\n|---|---|\n| a basket or a sign-in in a variable | the database, or a signed token at the customer |\n| “five tries a minute” in a counter | the database, or the door |\n| a picture that somebody has sent, on the disk | a store for files (tomorrow) |\n| a SQLite database next to the program | a database on a server, or a ready service |\n| a timetable inside of the program | a job that the cloud calls |\n| a WebSocket room in memory | you saw this in week 35 |\n\nThe second one is dangerous: with ten copies, “five tries” become fifty, and whoever guesses passwords will thank you.\n\n**So is memory forbidden?** No. To keep the list of prices for a minute is a good thing. There is one question: **if it vanished now, would anybody notice, except for the clock?**'),
      `import random

class Copy:
    """One running copy of the program, with a variable of its own."""
    def __init__(self):
        self.baskets = {}

def evening(copies, outside=None, customers=200, seed=46):
    """Everybody puts a grinder into the basket, and opens the basket a little later. How many find it empty?"""
    chance = random.Random(seed)
    running = [Copy() for _ in range(copies)]
    def memory(copy): return copy.baskets if outside is None else outside
    for customer in range(customers):
        memory(chance.choice(running))[customer] = ["grinder"]
    if outside is None and copies == 1:
        running[0] = Copy()                     # a quiet quarter of an hour, or a release: the copy is a new one
    return sum(customer not in memory(chance.choice(running)) for customer in range(customers))

print("on my computer, one copy that never ends: 0 of 200 baskets are empty")
print(f"in the cloud, one copy, and a break:      {evening(1)} of 200")
print(f"in the cloud, four copies:                {evening(4)} of 200")
print(f"four copies, the baskets in a database:   {evening(4, outside={})} of 200")`,
      B('أصلحتها بإعداد «العميل نفسه إلى النسخة نفسها» (session affinity). خفّ الخطأ ولم يختفِ: النسخة ما زالت تُؤخذ حين يشاؤون. هذا الإعداد للسرعة، وليس للحفظ.', 'You repaired it with the setting “the same customer to the same copy” (session affinity). There were fewer mistakes, and not none: a copy is still taken away when they like. That setting is for speed, and not for keeping things.'), { run: 1 }),
    L(B('ما فوق الدالة، وما داخلها', 'Above the function, and inside of it'),
      B('النسخة الدافئة تجيب مرات كثيرة، وما كتبته **فوق** الدالة يعمل مرة واحدة عند بدايتها. هذا مفيد جداً، وخطير جداً.\n\n**مفيد:** الاتصال بقاعدة البيانات، أو نموذج، أو جدول كبير. في المثال أربعة طلبات واتصال واحد.\n\n**خطير:** انظر إلى عنوان فهد:\n\n```\n450 SAR for Reem, to Palm Street 7\n65 SAR for Fahad, to Palm Street 7\n```\n\nفهد لم يكتب عنوانه، فأخذ البرنامج ما بقي في القاموس: **عنوان ريم**. لا خطأ، ولا سطر في السجل. وعلى حاسوبك لا تراه أبداً، لأنك تجرّب بعميل واحد كل مرة.\n\n| فوق الدالة | داخل الدالة |\n|---|---|\n| ما هو واحد لجميع العملاء | كل ما يخص هذا العميل |\n| الاتصال، والإعدادات، والنموذج | الاسم، والعنوان، والصلاحية، والنتيجة |\n| يُقرأ ولا يُغيَّر | يبدأ فارغاً كل مرة |\n\nوأخطر شكل له هو المستخدم الحالي في متغير عام: `current_user = …`. مع عشرين طلباً معاً في النسخة الواحدة يرى أحدهم صفحة غيره.\n\n**كيف تجده؟** اختبار واحد يكفي: طلبان متتابعان لعميلين، والثاني **يترك حقلاً فارغاً**. اكتبه لكل دالة تكتبها للسحابة.\n\nوما فوق الدالة يشيخ أيضاً: اتصال نام ساعة قد قُطع من الجهة الأخرى. اسأله قبل أن تستعمله (`pool_pre_ping` في SQLAlchemy).',
        'A warm copy answers many times, and what you wrote **above** the function runs only once, when it starts. That is very useful, and very dangerous.\n\n**Useful:** the connection to a database, a model, or a large table. In the example there are four requests and one connection.\n\n**Dangerous:** look at the address of Fahad:\n\n```\n450 SAR for Reem, to Palm Street 7\n65 SAR for Fahad, to Palm Street 7\n```\n\nFahad has not given an address, so the program took what was left in the dictionary: **the address of Reem**. There is no error, and no line in the log. And on your computer you never see it, as you try one customer at a time.\n\n| Above the function | Inside of it |\n|---|---|\n| what is the same for all customers | all that belongs to this customer |\n| the connection, the settings, the model | the name, the address, the rights, the result |\n| is read, and not changed | begins empty each time |\n\nThe most dangerous form of it is the present user in a global variable: `current_user = …`. With twenty requests at once in one copy, somebody sees the page of somebody else.\n\n**How do you find it?** One test is enough: two requests in a row, for two customers, where the second one **leaves a field out**. Write it for each function that you make for the cloud.\n\nAnd what is above the function grows old as well: a connection that has slept for an hour may have been cut at the other end. Ask it before you use it (`pool_pre_ping` in SQLAlchemy).'),
      `made = 0

def connect():
    """Stands for what is slow to make: a client for a database, a model, a large table."""
    global made
    made += 1
    return {"prices": {"grinder": 450, "beans": 65}}

client = connect()                              # above the function: once for each copy. Good
customer = {}                                   # above the function as well, and this is a trap

def handler(event, context=None):
    customer.update(event["customer"])          # the one before is still in it
    price = client["prices"][event["item"]]
    return f"{price} SAR for {customer['name']}, to {customer.get('address', 'no address yet')}"

def good_handler(event, context=None):
    customer = dict(event["customer"])          # new for each request
    price = client["prices"][event["item"]]
    return f"{price} SAR for {customer['name']}, to {customer.get('address', 'no address yet')}"

reem = {"item": "grinder", "customer": {"name": "Reem", "address": "Palm Street 7"}}
fahad = {"item": "beans", "customer": {"name": "Fahad"}}
for name in ("handler", "good_handler"):
    print(name)
    for event in (reem, fahad):
        print("   ", globals()[name](event))
print("\\nconnections made for four requests:", made)`,
      B('«عندنا طلب واحد في كل نسخة، فلا بأس بالمتغير العام». الطلبات لا تلتقي، لكنها تتتابع، والثاني يجد ما تركه الأول. هذا ما حدث في المثال تماماً.', '“We have one request in each copy, so a global variable is fine.” The requests do not meet, but they follow each other, and the second one finds what the first has left. This is just what happened in the example.'), { run: 1 }),
    L(B('استيراد ينتظره العملاء', 'Imports that customers wait for'),
      B('البداية الباردة في مكتب المرتجعات ثلاث ثوانٍ. أين تذهب؟ قسنا على حاسوب بستة معالجات كم يحتاج Python ليستورد، ولم نفعل شيئاً آخر:\n\n```\nPython alone         0.05 s #\nfastapi              0.56 s ###########\npandas               0.92 s ##################\nfastapi and pandas   1.35 s ###########################\n```\n\nمعالج واحد في السحابة أبطأ من هذا، فاضرب في اثنين أو ثلاثة. و`pandas` في المكتب لتقرير واحد تطلبه هدى يوم الأحد. **كل عميل أول ينتظر تقرير هدى.**\n\n**العلاج الأول سطر ينتقل:** استورد الثقيل داخل الدالة التي تحتاجه.\n\n```python\ndef report():\n    import pandas as pd        # only whoever wants a report pays for this\n```\n\nيريك المثال ذلك بعينك: بعد البدء لا شيء محمّل، وبعد الطلب لا شيء، وبعد التقرير كل شيء. والمرة الثانية مجانية، لأن Python يحفظ ما استورده. وعند Python 3.15 طريقة في اللغة نفسها: `lazy import pandas`.\n\n**العلاج الثاني أن تقيس قبل أن تحذف:**\n\n```\nuv run python -X importtime -c "import app.main" 2> import.txt\n```\n\nرتّب بالعمود الثاني، وتجد غالباً مكتبتين أو ثلاثاً تأخذ أكثر الوقت. ومرات كثيرة لا يستعملها أحد.\n\n**العلاج الثالث في الصورة:** ‏`UV_COMPILE_BYTECODE=1` من الأسبوع 45 يحوّل الكود قبل أن يصل. بدونه يفعل Python ذلك في كل بداية، لأن الملفات للقراءة فقط.\n\n**وللتأجيل ثمن.** مكتبة ناقصة لا تظهر عند البدء، بل يوم الأحد حين تطلب هدى التقرير. لذلك نادِ كل دالة مؤجلة مرة في اختبار الصورة (smoke test).',
        'A cold start of the returns desk takes three seconds. Where do they go? On a computer with six processors, we measured how long Python needs to import, and nothing else:\n\n```\nPython alone         0.05 s #\nfastapi              0.56 s ###########\npandas               0.92 s ##################\nfastapi and pandas   1.35 s ###########################\n```\n\nA single processor in the cloud is slower than this, so multiply by two or three. And the desk has `pandas` for one report that Huda asks for on Sundays. **Each first customer waits for Huda\'s report.**\n\n**The first cure is a line that moves:** import what is heavy inside of the function that needs it.\n\n```python\ndef report():\n    import pandas as pd        # only whoever wants a report pays for this\n```\n\nThe example lets you see it: nothing is loaded after the start, nothing after an order, and all of it after the report. The second time is free, as Python keeps what it has imported. Python 3.15 has a way in the language itself: `lazy import pandas`.\n\n**The second cure is to measure before you delete:**\n\n```\nuv run python -X importtime -c "import app.main" 2> import.txt\n```\n\nSort by the second column. Mostly you find two or three libraries that take most of the time. And quite often nobody uses them.\n\n**The third cure is in the image:** `UV_COMPILE_BYTECODE=1` of week 45 translates the code before it arrives. Without it, Python does so at each start, as the files are read-only.\n\n**And to put it off has a price.** A missing library does not show at the start, but on the Sunday when Huda asks for the report. So call each such function once in the smoke test of the image.'),
      `import sys

def loaded(*names):
    return ", ".join(name for name in names if name in sys.modules) or "nothing"

WATCH = ("wave", "mailbox", "xmlrpc.client")    # three parts of Python that hardly anybody has open: they stand for heavy libraries

def order(number):
    return f"order {number} is saved"

def report():
    import mailbox, wave, xmlrpc.client         # only whoever wants a report pays for this
    return "a report with a sound and a mail"

before = len(sys.modules)
print("after the start: ", loaded(*WATCH))
print(order(1042), "-", loaded(*WATCH))
print(report(), "-", loaded(*WATCH))
print("so many more modules for the report:", "more than ten" if len(sys.modules) - before > 10 else "a few")

# measured on a computer with six cores: seconds until Python has imported it, the middle one of five
MEASURED = {"Python alone": 0.05, "fastapi": 0.56, "pandas": 0.92, "fastapi and pandas": 1.35}
print()
for name, seconds in MEASURED.items():
    print(f"{name:20}{seconds:5.2f} s {'#' * round(seconds * 20)}")`,
      B('نقلت كل الاستيرادات إلى داخل الدوال. الآن البداية سريعة، والطلب الأول بطيء بالقدر نفسه، والكود أصعب. انقل ما يحتاجه القليلون فقط.', 'You moved all imports into the functions. Now the start is fast, the first request is slower by the same amount, and the code is harder to read. Only move what few people need.'), { run: 1 }),
    L(B('عمل كبير في أجزاء', 'A large work in parts'),
      B('في أول كل شهر تطبع هدى ألف فاتورة. على خادمك حلقة واحدة، نصف ساعة. وفي السحابة لهذا شكل خاص: **مهمة** (job) تبدأ وتعمل وتخرج، ويمكن أن تُقسم إلى أجزاء تعمل معاً.\n\nكل جزء يعرف رقمه وعدد الأجزاء من متغيرين: `CLOUD_RUN_TASK_INDEX` و`CLOUD_RUN_TASK_COUNT`. ومن هذا يأخذ كل واحد نصيبه بلا كلام مع الآخرين:\n\n```python\nmine = [name for place, name in enumerate(INVOICES) if place % count == index]\n```\n\n**والجزء قد يموت.** انتهى وقته، أو امتلأت ذاكرته، أو أُخذت النسخة. السحابة تعيده، ثلاث مرات إن لم تغيّر شيئاً، **من البداية**. في المثال مات الجزء 2 بعد 120 فاتورة:\n\n```\ntask 2 is gone after 120 invoices, try number 2\n1000 files, 1000 printed\n```\n\nألف فاتورة وليس 1,120، بسبب سطر واحد: «إن كان الملف موجوداً فاتركه». وحين شغّل أحدهم المهمة كلها مرة ثانية بالخطأ، لم يُطبع شيء.\n\n**ثلاث قواعد لكل عمل يُعاد:**\n\n1. **الترتيب نفسه كل مرة.** بلا `ORDER BY` في السؤال قد يأخذ الجزء 2 نصيباً آخر في المحاولة الثانية، وتُنسى فواتير.\n2. **الناتج هو الدليل.** لا تحفظ «وصلت إلى 120» في مكان آخر. اسأل: هل الملف هناك؟\n3. **كامل أو غير موجود.** اكتب إلى اسم مؤقت ثم سمّه. ملف نصفه مكتوب سيبدو منتهياً.\n\n**واخرج بالرقم الصحيح.** صفر يعني «تم»، وغيره «حاول ثانيةً». برنامج يمسك كل خطأ ويطبعه ثم يخرج بصفر يقول للسحابة إن كل شيء بخير. القالب `job.py` يقف أيضاً قبل نهاية الوقت بدقيقة، ويخرج بـ1، فتكمل المحاولة التالية من مكانه.',
        'At the beginning of each month Huda prints a thousand invoices. On your server that is one loop of half an hour. The cloud has a form of its own for this: a **job** that starts, works and leaves, and that can be cut into parts that work at once.\n\nEach part knows its number, and how many parts there are, from two variables: `CLOUD_RUN_TASK_INDEX` and `CLOUD_RUN_TASK_COUNT`. From these it takes its share without a word to the others:\n\n```python\nmine = [name for place, name in enumerate(INVOICES) if place % count == index]\n```\n\n**And a part may die.** Its time was over, its memory was full, or the copy was taken away. The cloud starts it again, three times if you change nothing, **from the beginning**. In the example part 2 died after 120 invoices:\n\n```\ntask 2 is gone after 120 invoices, try number 2\n1000 files, 1000 printed\n```\n\nA thousand invoices, and not 1,120, because of one line: “if the file is there, leave it out”. And when somebody started the whole job a second time by mistake, nothing was printed.\n\n**Three rules for all work that is repeated:**\n\n1. **The same order each time.** Without `ORDER BY` in the question, part 2 may take another share at its second try, and invoices are forgotten.\n2. **The result is the proof.** Do not keep “I got to 120” somewhere else. Ask: is the file there?\n3. **Complete, or not there.** Write under a name for the meantime, and rename it. A file that is half written would look finished.\n\n**And leave with the right number.** Zero means “done”, and any other means “try again”. A program that catches each error, prints it, and leaves with zero tells the cloud that all is well. The template `job.py` also stops a minute before its time is over, and leaves with 1, so that the next try goes on from there.'),
      `INVOICES = [f"invoice-{n}" for n in range(1, 1001)]
STORE, printed = set(), 0                       # the files outside, and how often we really printed

def task(index, count, dies_after=None):
    """One of \`count\` tasks. It takes its own part, and leaves out what is there already."""
    global printed
    mine = [name for place, name in enumerate(INVOICES) if place % count == index]
    for done, name in enumerate(mine):
        if done == dies_after:
            raise SystemExit(f"task {index} is gone after {done} invoices")
        if name + ".pdf" not in STORE:
            printed += 1
            STORE.add(name + ".pdf")            # the last step: until here, nothing has happened

def job(count, unlucky, dies_after, tries=3):
    for index in range(count):
        for attempt in range(1, tries + 1):
            try:
                task(index, count, dies_after if index == unlucky and attempt == 1 else None)
                break
            except SystemExit as error:
                print(f"{error}, try number {attempt + 1}")

job(count=4, unlucky=2, dies_after=120)
print(len(STORE), "files,", printed, "printed")
job(count=4, unlucky=None, dies_after=None)     # somebody starts the whole job again, by mistake
print(len(STORE), "files,", printed, "printed")`,
      B('قسمت العمل إلى عشرين جزءاً ليصير أسرع، وكل جزء ينادي خدمة البريد نفسها. ردّت بـ`429` بعد دقيقة. الأجزاء تزيد سرعتك أنت، ولا تزيد سرعة من تنتظره.', 'You cut the work into twenty parts to make it faster, and each part calls the same mail service. After a minute it said `429`. Parts make you faster, and not the one you are waiting for.'), { run: 1 })
  ],
  practice: [
    P('شغّل صورتك بالأمر `docker run --read-only -m 512m -e PORT=8080 -p 8080:8080 …`. ما أول شيء ينكسر؟', 'Run your image with `docker run --read-only -m 512m -e PORT=8080 -p 8080:8080 …`. What breaks first?', 'غالباً الرقم الثابت، ثم الكتابة على القرص. كل واحد منهما كان سيأخذ نصف ساعة في السحابة.', 'Mostly the fixed port, and then writing to the disk. Each of them would have cost half an hour in the cloud.'),
    P('في `b2.py` جرّب نسختين، ثم عشراً. كم سلة فارغة في كل مرة؟', 'In `b2.py` try two copies, and then ten. How many baskets are empty each time?', 'نحو النصف، ثم تسعة أعشار. والأسوأ أنه مع نسختين يبدو خطأً «يحدث أحياناً».', 'About one half, and then nine tenths. What is worse: with two copies it looks like a mistake that “happens now and then”.'),
    P('في `b3.py` اكتب اختباراً يفشل مع `handler` وينجح مع `good_handler`.', 'In `b3.py` write a test that fails with `handler` and passes with `good_handler`.', 'طلب بعنوان، ثم طلب بلا عنوان: `assert "Palm" not in second`. بعميل واحد لن يفشل أبداً.', 'A request with an address, and then one without: `assert "Palm" not in second`. With a single customer it would never fail.'),
    P('قس مشروعك: `python -X importtime -c "import …" 2> import.txt`. ما أثقل ثلاث مكتبات؟', 'Measure your project: `python -X importtime -c "import …" 2> import.txt`. Which three libraries are the heaviest?', 'اسأل عن كل واحدة: هل يحتاجها أول عميل في الصباح؟', 'Ask about each: does the first customer in the morning need it?'),
    P('شغّل `job.py` مع `SECONDS_ALLOWED=0.05`، ثم بدونه. كم ملفاً كتب كل تشغيل؟', 'Run `job.py` with `SECONDS_ALLOWED=0.05`, and then without it. How many files did each run write?', 'عندنا 33 ثم 167: المجموع 200، ولا ملف مرتين. وخرج الأول برقم 1.', 'We got 33 and then 167: 200 in all, and no file twice. The first run left with the number 1.'),
    P('اقرأ `deploy.sh` سطراً سطراً، واكتب بجانب كل إعداد: ماذا يحدث لو حذفته؟', 'Read `deploy.sh` line by line, and write next to each setting: what happens if I leave it out?', 'بلا `--max-instances` يكون الحد مئة نسخة، وبلا `--no-allow-unauthenticated` قد يصير مفتوحاً للعالم.', 'Without `--max-instances` the limit is a hundred copies, and without `--no-allow-unauthenticated` it may be open to the world.')
  ],
  drills: [
    D(B('اكتب `settings(env)`. ‏`env` قاموس من النصوص. أعط `{"port": …, "patience": …, "database": …}`. ‏`PORT` و`PATIENCE` عددان، وإن غابا فهما 8000 و8. و`PATIENCE` لا يزيد على 8 حين يوجد `K_SERVICE` (هكذا تعرف أنك في Cloud Run). و`DATABASE_URL` لا بد منه: إن غاب أو كان فارغاً فارمِ `ValueError` فيها اسمه.', 'Write `settings(env)`. `env` is a dictionary of texts. Give `{"port": …, "patience": …, "database": …}`. `PORT` and `PATIENCE` are numbers, and 8000 and 8 if they are missing. `PATIENCE` is never more than 8 when there is a `K_SERVICE` (this is how you know that you are at Cloud Run). There has to be a `DATABASE_URL`: if it is missing or empty, raise a `ValueError` with its name in it.'),
      `def settings(env):
    return {"port": env.get("PORT", 8000), "patience": env.get("PATIENCE", 8), "database": env.get("DATABASE_URL")}`,
      { test: `D = {"DATABASE_URL": "postgresql://db/desk"}
assert settings(D) == {"port": 8000, "patience": 8, "database": "postgresql://db/desk"}
assert settings({**D, "PORT": "8080", "PATIENCE": "20"}) == {"port": 8080, "patience": 20, "database": "postgresql://db/desk"}, "numbers, and not texts"
assert settings({**D, "PATIENCE": "20", "K_SERVICE": "desk"})["patience"] == 8
assert settings({**D, "PATIENCE": "5", "K_SERVICE": "desk"})["patience"] == 5
for bad in ({}, {"DATABASE_URL": ""}, {"PORT": "8080"}):
    try:
        settings(bad)
        raise AssertionError("it starts without a database")
    except ValueError as error:
        assert "DATABASE_URL" in str(error), "say which one is missing"` },
      [B('المتغيرات نصوص دائماً، فاستعمل `int(…)`.', 'Variables from outside are always texts, so use `int(…)`.'), B('‏`min(8, …)` للحد الأعلى.', '`min(8, …)` is good for a limit.')],
      `def settings(env):
    database = env.get("DATABASE_URL")
    if not database:
        raise ValueError("DATABASE_URL is missing")
    patience = int(env.get("PATIENCE", "8"))
    if "K_SERVICE" in env:
        patience = min(8, patience)
    return {"port": int(env.get("PORT", "8000")), "patience": patience, "database": database}`),
    D(B('أصلح `handler(event)`. هو يجمع ملاحظات العميل في قائمة ويعطي نصاً. الثاني يرى ملاحظات الأول. أبقِ `PRICES` في مكانها، فهي واحدة للجميع، ولا تغيّر ما في `event`.', 'Repair `handler(event)`. It collects the notes of a customer in a list, and gives a text. The second customer sees the notes of the first. Leave `PRICES` where it is, as it is the same for all, and do not change what is in `event`.'),
      `PRICES = {"grinder": 450, "beans": 65}
notes = []

def handler(event):
    for note in event.get("notes", []):
        notes.append(note)
    if PRICES[event["item"]] > 400:
        notes.append("signature")
    return f"{event['item']}: {', '.join(notes) or 'no notes'}"`,
      { test: `first = {"item": "grinder", "notes": ["call first"]}
assert handler(first) == "grinder: call first, signature", handler(first)
assert handler({"item": "beans"}) == "beans: no notes", "the notes of somebody else"
assert handler(first) == "grinder: call first, signature", "the same again"
assert first == {"item": "grinder", "notes": ["call first"]}, "the event was changed"
assert handler({"item": "beans", "notes": []}) == "beans: no notes"` },
      [B('القائمة تبدأ فارغة داخل الدالة.', 'The list begins empty, inside of the function.'), B('‏`list(…)` تعطي نسخة، فلا تلمس ما جاء في `event`.', '`list(…)` gives a copy, so that you do not touch what came in `event`.')],
      `PRICES = {"grinder": 450, "beans": 65}

def handler(event):
    notes = list(event.get("notes", []))
    if PRICES[event["item"]] > 400:
        notes.append("signature")
    return f"{event['item']}: {', '.join(notes) or 'no notes'}"`),
    D(B('اكتب `heaviest(text, n)`. ‏`text` ناتج `-X importtime`، وكل سطر مثل `import time:  120 |  56000 | pandas`: وقت السطر نفسه، ثم المجموع بالميكروثانية، ثم الاسم. المسافات قبل الاسم تعني أنه داخل غيره. أعط أثقل `n` من الأسماء **بلا مسافات إضافية** (أي ليست داخل غيرها): قائمة من `(name, milliseconds)` مقرّبة، الأثقل أولاً. تجاهل سطر العنوان.', 'Write `heaviest(text, n)`. `text` is the result of `-X importtime`, with lines such as `import time:  120 |  56000 | pandas`: the time of the line itself, the sum in microseconds, and the name. More than one space before the name means that it is inside of another one. Give the `n` heaviest names that are **not inside** of others: a list of `(name, milliseconds)`, rounded, the heaviest first. Leave out the line with the titles.'),
      `def heaviest(text, n):
    rows = []
    for line in text.splitlines():
        own, total, name = line.split("|")
        rows.append((name.strip(), int(total) / 1000))
    return rows[:n]`,
      { test: `T = '''import time: self [us] | cumulative | imported package
import time:       120 |        120 |   numpy.core
import time:       900 |     300400 | numpy
import time:       100 |        100 |     pandas.io
import time:      2000 |     560000 | pandas
import time:        80 |         80 | app.names
import time:      1500 |     410900 | fastapi
'''
assert heaviest(T, 2) == [("pandas", 560), ("fastapi", 411)], heaviest(T, 2)
assert heaviest(T, 9) == [("pandas", 560), ("fastapi", 411), ("numpy", 300), ("app.names", 0)], heaviest(T, 9)
assert heaviest("", 3) == []` },
      [B('الاسم الخارجي يبدأ بمسافة واحدة: `name.startswith("  ")` يكشف الداخلي.', 'An outer name begins with one space: `name.startswith("  ")` shows the inner ones.'), B('سطر العنوان فيه `cumulative` مكان العدد.', 'The line with the titles has `cumulative` in place of a number.')],
      `def heaviest(text, n):
    rows = []
    for line in text.splitlines():
        own, total, name = line.split("|")
        if not total.strip().isdigit() or name.startswith("  "):
            continue
        rows.append((name.strip(), round(int(total) / 1000)))
    return sorted(rows, key=lambda row: -row[1])[:n]`),
    D(B('اكتب `share(names, index, count)` تعطي نصيب جزء واحد. الترتيب لا يعتمد على ترتيب `names` عند الوصول، والاسم المكرر يُؤخذ مرة واحدة. ولا يزيد نصيب جزء على آخر بأكثر من واحد. رقم خارج المجال أو `count` أقل من 1: ارمِ `ValueError`.', 'Write `share(names, index, count)` that gives the share of one part. It does not depend on the order in which `names` arrive, and a name that is there twice is taken once. No part has more than one name more than another. For a number out of range, or a `count` below 1, raise `ValueError`.'),
      `def share(names, index, count):
    size = len(names) // count
    return names[index * size:(index + 1) * size]`,
      { test: `N = [f"i{n:03}" for n in range(10)]
parts = [share(N, i, 3) for i in range(3)]
assert sorted(sum(parts, [])) == N, f"lost or twice: {parts}"
assert max(map(len, parts)) - min(map(len, parts)) <= 1, parts
assert [share(N[::-1], i, 3) for i in range(3)] == parts, "another order, and another share: the second try would miss some"
assert sorted(sum([share(N + N[:4], i, 3) for i in range(3)], [])) == N, "twice in the list"
assert share(["a"], 1, 2) == [] and share([], 0, 1) == []
for bad in ((3, 3), (-1, 3), (0, 0)):
    try:
        share(N, *bad)
        raise AssertionError(f"{bad} was taken")
    except ValueError:
        pass` },
      [B('‏`sorted(set(names))` ترتيب واحد دائماً، وبلا تكرار.', '`sorted(set(names))` is always the same order, with nothing twice.'), B('القطع بالخطوة: `[index::count]`.', 'You can cut with a step: `[index::count]`.')],
      `def share(names, index, count):
    if count < 1 or not 0 <= index < count:
        raise ValueError(f"no part {index} of {count}")
    return sorted(set(names))[index::count]`),
    D(B('اكتب `exit_code(results, seconds_left)`. ‏`results` قائمة من `"done"` و`"there already"` و`"failed"` و`"waiting"`. أعط 0 حين لا يبقى شيء، و1 حين تفيد محاولة جديدة (شيء ينتظر، أو فشل وبقي وقت أم لم يبقَ)، و2 حين لا تفيد: كل ما حاولناه فشل ولم ينجح شيء (`done`) ولا ينتظر شيء.', 'Write `exit_code(results, seconds_left)`. `results` is a list of `"done"`, `"there already"`, `"failed"` and `"waiting"`. Give 0 when nothing is left, 1 when another try makes sense (something is waiting, or something failed, whether there is time left or not), and 2 when it makes no sense: all that we tried has failed, nothing was `done`, and nothing is waiting.'),
      `def exit_code(results, seconds_left):
    if "failed" in results:
        print("some have failed")
    return 0`,
      { test: `assert exit_code([], 100) == 0 and exit_code(["done", "there already"], 0) == 0
assert exit_code(["done", "failed"], 100) == 1, "the cloud believes that all is well"
assert exit_code(["done", "waiting"], 0) == 1 and exit_code(["failed", "waiting"], 0) == 1
assert exit_code(["failed", "failed"], 100) == 2 and exit_code(["there already", "failed"], 5) == 2, "a mistake in the code does not go away"
assert exit_code(["there already"], 5) == 0` },
      [B('افحص أولاً هل بقي شيء: `failed` أو `waiting`.', 'First look if anything is left: `failed` or `waiting`.'), B('الوقت الباقي لا يغيّر الجواب. ليست كل قيمة تصلك مهمة.', 'The time left does not change the answer. Not each value that you are given matters.')],
      `def exit_code(results, seconds_left):
    if "failed" not in results and "waiting" not in results:
        return 0
    if "waiting" in results or "done" in results:
        return 1
    return 2`)
  ],
  code: [
    C(B('`app/__main__.py`: الصورة نفسها في كل مكان', '`app/__main__.py`: the same image everywhere'), `# app/__main__.py — the same image everywhere: \`python -m app\` listens where it is told to
import os

import uvicorn

uvicorn.run("app.main:app", host="0.0.0.0", port=int(os.environ.get("PORT", "8000")),
            timeout_graceful_shutdown=int(os.environ.get("PATIENCE", "8")))       # Cloud Run kills after 10 seconds

# and the last line of the Dockerfile:    CMD ["python", "-m", "app"]
# on your own server, in compose.yaml:    environment: {PATIENCE: "20"}   and   stop_grace_period: 30s`, { show: 1 }),
    C(B('`job.py`: عمل كبير في أجزاء تموت وتكمل (بلا مكتبات)', '`job.py`: a large work in parts that may die and go on (no libraries)'), `"""job.py: a large piece of work in parts. Each part may die and start again, and nothing is done twice.

    uv run python job.py                                                       all of it, here
    CLOUD_RUN_TASK_INDEX=2 CLOUD_RUN_TASK_COUNT=4 uv run python job.py         the third of four parts

In the cloud: gcloud run jobs create invoices --image ... --tasks 4 --max-retries 3 --task-timeout 20m
"""
import os
import sys
import time
from pathlib import Path

INDEX, COUNT = int(os.environ.get("CLOUD_RUN_TASK_INDEX", "0")), int(os.environ.get("CLOUD_RUN_TASK_COUNT", "1"))
OUT = Path(os.environ.get("OUT", "out"))                         # in the cloud: a store outside of the copy
STOP_AT = time.monotonic() + float(os.environ.get("SECONDS_ALLOWED", "1140"))       # a minute before they stop us


def work():
    """All names, in the same order each time. Here they are invented; take them from your database."""
    return [f"invoice-{number:05}" for number in range(1, 201)]


def make(name):
    return f"invoice {name}\\n"


def main():
    done = 0
    for place, name in enumerate(work()):
        if place % COUNT != INDEX or (OUT / f"{name}.txt").exists():
            continue
        if time.monotonic() > STOP_AT:
            print(f"part {INDEX}: {done} done, and no time left. The next try goes on from here", flush=True)
            return 1                                             # not zero: so there is a next try
        half = OUT / f"{name}.{INDEX}.part"
        half.write_text(make(name), encoding="utf-8")
        half.replace(OUT / f"{name}.txt")                        # complete, or not there at all
        done += 1
    print(f"part {INDEX} of {COUNT}: {done} done", flush=True)
    return 0


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    sys.exit(main())`, { show: 1 }),
    C(B('`handler.py`: دالة لـ AWS Lambda تجرّبها عندك (بلا مكتبات)', '`handler.py`: a function for AWS Lambda that you can try at home (no libraries)'), `"""handler.py: a function for AWS Lambda behind an address (HTTP). It is a usual function, so you can try it here:

    uv run python handler.py
"""
import base64
import json

PRICES = {"grinder": 450, "beans": 65}                # above the function: made once for each copy


def reply(status, data):
    return {"statusCode": status, "headers": {"content-type": "application/json"}, "body": json.dumps(data, ensure_ascii=False)}


def handler(event, context):
    """\`event\` is what has come, and \`context\` knows the name of the request and how much time is left."""
    body = event.get("body") or ""
    if event.get("isBase64Encoded"):
        body = base64.b64decode(body).decode("utf-8", "replace")
    try:
        item = json.loads(body)["item"]
        price = PRICES[item]
    except (ValueError, KeyError, TypeError):
        return reply(400, {"error": 'send {"item": "grinder"} or beans'})
    print(json.dumps({"request": getattr(context, "aws_request_id", "here"), "item": item}))      # stdout is the log
    return reply(200, {"item": item, "price": price})


if __name__ == "__main__":
    for text in ('{"item": "grinder"}', '{"item": "tea"}', "hello", None):
        print(handler({"body": text}, None))`, { show: 1 }),
    C(B('`deploy.sh`: نشر بثلاثة حدود وبلا باب مفتوح (يحتاج إلى حساب)', '`deploy.sh`: a release with three limits and no open door (needs an account)'), `# deploy.sh — one image, three limits, and no open door. Needs the \`gcloud\` program and an account with a card.
set -eu
PROJECT=shop-desk-4821
REGION=me-central2                       # Dammam. Ask first who may open an account for it; me-central1 is Doha
IMAGE=$REGION-docker.pkg.dev/$PROJECT/desk/desk@sha256:PUT_THE_DIGEST_HERE

gcloud run deploy desk --project "$PROJECT" --region "$REGION" --image "$IMAGE" \\
  --cpu 1 --memory 512Mi --concurrency 20 --max-instances 9 --timeout 30 \\
  --service-account "desk@$PROJECT.iam.gserviceaccount.com" \\
  --set-env-vars PATIENCE=8 --set-secrets DATABASE_URL=desk-database:latest \\
  --no-allow-unauthenticated --no-traffic --tag next          # running, and no customer sees it yet

# try it at its own address, with your own sign-in
curl -H "Authorization: Bearer $(gcloud auth print-identity-token)" "https://next---desk-PUT_YOUR_ADDRESS.run.app/ready"

# five of a hundred, then all. And the way back is the same command with the name of the version before
gcloud run services update-traffic desk --project "$PROJECT" --region "$REGION" --to-tags next=5
gcloud run services update-traffic desk --project "$PROJECT" --region "$REGION" --to-latest`, { show: 1 })
  ],
  words: [
    W('lazy import', 'استيراد مكتبة عند أول حاجة إليها، لا عند البدء', 'importing a library when it is first needed, and not at the start', 'A lazy import keeps pandas out of the cold start.'),
    W('ephemeral', 'مؤقت، يذهب مع النسخة', 'for a short time only: gone with the copy', 'The disk of a container is ephemeral.'),
    W('region', 'المدينة أو البلد الذي تعمل فيه أجهزة السحابة', 'the city or country where the machines of the cloud stand', 'The region decides where the data of our customers is.'),
    W('warm copy', 'نسخة أجابت منذ قليل وما زالت تنتظر', 'a copy that has answered a moment ago and is still waiting', 'A warm copy has its connection already.'),
    W('task index', 'رقم الجزء من عمل مقسوم', 'the number of a part of a divided work', 'Each part takes its invoices by its task index.'),
    W('session affinity', 'إعداد يرسل العميل نفسه إلى النسخة نفسها ما أمكن', 'a setting that sends the same customer to the same copy, if it can', 'Session affinity is for speed, not for keeping baskets.')
  ],
  read: [
    R('Cloud Run: Container runtime contract', 'https://docs.cloud.google.com/run/docs/container-contract', 'اقرأ قسمي الملفات والإيقاف، وقارنهما بصورتك.', 'Read the parts about files and about the shutdown, and compare them with your image.'),
    R('Google Cloud: Dammam region access', 'https://docs.cloud.google.com/docs/dammam-region-access', 'صفحة قصيرة: من عنوان فاتورته في السعودية يشتري عبر شركة أخرى. اقرأها قبل أن تفتح حساباً.', 'A short page: whoever has a billing address in Saudi Arabia buys through another company. Read it before you open an account.')
  ],
  challenge: B('جهّز مشروعك ليعيش في السحابة، دون أن تفتح حساباً. اكتب `__main__.py`، وابحث عن الستة في جدول الدرس الثاني، وأخرج كل واحد منها. ثم شغّل **نسختين** من الصورة معاً أمام Caddy (الأسبوع 45)، مع `--read-only` و`-m 512m`، وقاعدة PostgreSQL واحدة. اقتل إحداهما كل دقيقة بينما يضع برنامج صغير طلبات ويقرؤها. النتيجة التي تريدها: لا طلب ضاع، ولا أحد رأى شيئاً لغيره.',
        'Get your project ready for a life in the cloud, without opening an account. Write a `__main__.py`, look for the six things in the table of the second lesson, and move each of them out. Then run **two copies** of the image at once behind Caddy (week 45), with `--read-only` and `-m 512m`, and a single PostgreSQL database. Kill one of them each minute, while a small program makes orders and reads them. The result that you want: no order is lost, and nobody has seen what belongs to somebody else.'),
  quiz: [
    Q(B('تنشر صورة تعمل عندك، فتقول السحابة إنها لم تبدأ في الوقت. ما أول ما تفحصه؟', 'You release an image that works at home, and the cloud says that it did not start in time. What do you check first?'), [
      B('هل يستمع إلى `PORT` على `0.0.0.0`', 'if it listens at `PORT` on `0.0.0.0`'),
      B('هل الصورة أصغر من مئة ميغابايت', 'if the image is smaller than a hundred megabytes'),
      B('هل انتهى القدر المجاني لهذا الشهر', 'if the free part of the month is used up'),
      B('هل إصدار Python هو الأحدث', 'if it has the newest Python')
    ], B('البرنامج بدأ فعلاً، ويستمع حيث لا يطرق أحد. السحابة تنتظر جواباً ثم تيأس.', 'The program has started, and listens where nobody knocks. The cloud waits for an answer, and then gives up.')),
    T(B('كم اسماً يرى الطلب الثاني؟ اكتب ما يطبعه الكود.\n\n```python\nseen = []                          # above the function\ndef handler(name):\n    seen.append(name)\n    return len(seen)\nhandler("Reem")\nprint(handler("Fahad"))\n```', 'How many names does the second request see? Write what the code prints.\n\n```python\nseen = []                          # above the function\ndef handler(name):\n    seen.append(name)\n    return len(seen)\nhandler("Reem")\nprint(handler("Fahad"))\n```'), ['2'], B('فهد يرى قائمة فيها ريم. ما فوق الدالة يبقى بين الطلبات، فلا تضع فيه شيئاً لعميل.', 'Fahad gets a list with Reem in it. What is above the function stays between requests, so never put anything of a customer there.'), {}, `seen = []                          # above the function
def handler(name):
    seen.append(name)
    return len(seen)
handler("Reem")
print(handler("Fahad"))`),
    Q(B('السلة تظهر وتختفي حين يعيد العميل تحميل الصفحة. أين هي؟', 'The basket comes and goes as the customer loads the page again. Where is it?'), [
      B('في ذاكرة إحدى النسخ', 'in the memory of one of the copies'),
      B('في قاعدة بيانات بطيئة جداً', 'in a database that is very slow'),
      B('في المتصفح، وقد مُسح', 'in the browser, and it was wiped'),
      B('في طلب انتهت مهلته', 'in a request whose time is over')
    ], B('كل تحميل يذهب إلى نسخة أخرى، وواحدة فقط تعرف السلة. انقلها إلى مكان يراه الجميع.', 'Each load goes to another copy, and only one of them knows the basket. Move it to a place that all of them can see.')),
    T(B('كم محاولة يأخذ من يخمّن كلمة المرور؟ اكتب ما يطبعه الكود.\n\n```python\ntries, copies = 5, 6               # "five tries a minute", counted in each copy\nprint(tries * copies)\n```', 'How many tries does somebody get who guesses a password? Write what the code prints.\n\n```python\ntries, copies = 5, 6               # "five tries a minute", counted in each copy\nprint(tries * copies)\n```'), ['30'], B('كل نسخة تعدّ وحدها. الحد الذي يحمي يُعدّ في مكان واحد.', 'Each copy counts on its own. A limit that protects is counted at one place.'), {}, `tries, copies = 5, 6               # "five tries a minute", counted in each copy
print(tries * copies)`),
    Q(B('ما الذي تضعه فوق الدالة بلا خوف؟', 'What can you safely put above the function?'), [
      B('الاتصال بقاعدة البيانات', 'the connection to the database'),
      B('اسم المستخدم الحالي', 'the name of the present user'),
      B('نتيجة آخر طلب، لتوفر الوقت', 'the result of the last request, to save time'),
      B('قائمة تجمع فيها أخطاء الطلب', 'a list that collects the errors of a request')
    ], B('هو واحد للجميع، وغالٍ في الإنشاء. والبقية تخص طلباً واحداً، وسيقرؤها الطلب التالي.', 'It is the same for all, and costly to make. The others belong to one request, and the next one would read them.')),
    T(B('أي فواتير يأخذ الجزء 2؟ اكتب ما يطبعه الكود.\n\n```python\ninvoices, index, count = range(10), 2, 4\nprint([n for n in invoices if n % count == index])\n```', 'Which invoices does part 2 take? Write what the code prints.\n\n```python\ninvoices, index, count = range(10), 2, 4\nprint([n for n in invoices if n % count == index])\n```'), ['[2, 6]'], B('كل جزء يعرف نصيبه وحده. وهذا صحيح فقط إن كان الترتيب نفسه كل مرة.', 'Each part knows its share by itself. This only works if the order is the same each time.'), { sp: 0 }, `invoices, index, count = range(10), 2, 4
print([n for n in invoices if n % count == index])`),
    Q(B('جزء من مهمة مات بعد 120 فاتورة، وبدأ من جديد. كيف لا تُطبع الـ120 ثانيةً؟', 'A part of a job died after 120 invoices, and started again. What keeps the 120 from being printed again?'), [
      B('يسأل لكل فاتورة: هل ملفها موجود؟', 'it asks for each invoice: is the file there?'),
      B('يحفظ العدد 120 في متغير عام', 'it keeps the number 120 in a global variable'),
      B('يبدأ العمل من آخر القائمة هذه المرة', 'it begins at the end of the list this time'),
      B('تمنعه السحابة من ذلك وحدها', 'the cloud stops it by itself')
    ], B('المتغير مات مع النسخة. والناتج نفسه هو الدليل الذي لا يكذب.', 'The variable died with the copy. The result itself is the proof that is never wrong.')),
    Q(B('مهمة تمسك كل خطأ، وتطبعه، وتخرج بصفر. ماذا ترى السحابة؟', 'A job catches each error, prints it, and leaves with zero. What does the cloud see?'), [
      B('نجاحاً، فلا محاولة ثانية', 'a success, so there is no second try'),
      B('تحذيراً في السجل تتبعه محاولة', 'a warning in the log, and then another try'),
      B('فشلاً بعد ثلاث محاولات', 'a failure, after three tries'),
      B('مهمة ما زالت تعمل', 'a job that is still running')
    ], B('لا تقرأ السحابة السجل لتعرف. رقم الخروج هو الجملة الوحيدة التي تفهمها.', 'The cloud does not read your log to find out. The number at the end is the only sentence that it understands.')),
    O(B('رتّب جعل برنامجك جاهزاً للسحابة:', 'Put in order how your program gets ready for the cloud.'), [
      B('خذ `PORT` والإعدادات من الخارج', 'take `PORT` and the settings from outside'),
      B('أخرج ما يجب أن يبقى من الذاكرة والقرص', 'move what has to stay out of memory and disk'),
      B('جرّب الصورة بقرص للقراءة فقط وذاكرة محدودة', 'try the image with a read-only disk and limited memory'),
      B('شغّل نسختين معاً وابحث عن خلط', 'run two copies at once and look for mix-ups'),
      B('انشر، وافتح الباب لخمسة في المئة', 'release it, and open the door for five per cent')
    ], B('كل مشكلة تجدها عندك تكلف دقيقة. والمشكلة نفسها بعد النشر تكلف عميلاً.', 'Each problem that you find at home costs a minute. The same problem after the release costs a customer.'))
  ]
};
