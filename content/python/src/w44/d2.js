// Python week 44, day 2 — a text that becomes an order: one rule for SQL, shell, page and address, names that become options, bytes that build objects, names that leave the folder, templates and log lines.
// Checked 2027-01-01 with Python 3.14.10 here and in the page; outside.py with its 12 tests on pytest 9.0.2 under Windows 11. All strange names here only print something: nothing attacks a real system.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('نص يصير أمراً', 'A text that becomes an order'),
  goal: B('تعرف الخطأ الواحد خلف ستة أسماء مخيفة، وتشغّل برنامجاً آخر بأسماء غريبة بلا خوف، وتعرف لماذا القراءة وحدها قد تشغّل كوداً، وتبقي الملفات في مجلدها، ولا تدع قالباً أو سطراً في السجل يقول ما لم تقله.',
        'You know the single mistake behind six names to be afraid of, run another program with strange names without fear, know why reading alone may run code, keep the files in their folder, and let no template and no line in the log say what you did not say.'),
  learn: [
    L(B('خطأ واحد بستة أسماء', 'One mistake with six names'),
      B('في استمارة المتجر حقل للاسم. كتب أحدهم فيه: `Reem; echo HELLO <b>\'1\'=\'1\'`. هل هذا خطير؟\n\n**لا، ما دام نصاً.** يصير خطيراً حين تلصقه داخل لغة أخرى. في المثال الاسم نفسه يدخل إلى ستة أماكن:\n\n| المكان | إذا لُصق | إذا بقي منفصلاً |\n|---|---|---|\n| SQL | ينكسر السؤال أو يتغير | `?` والقيمة وحدها |\n| سطر الأوامر | أمر ثان بعد `;` | قائمة، لا نص |\n| صفحة HTML | وسم يعمل في متصفح غيره | `html.escape`، أو قالب يفعلها |\n| عنوان | `&` يبدأ معاملاً جديداً | `quote`، أو `params=` |\n| JSON | علامة `"` تغلق القيمة | `json.dumps` |\n| ملف CSV | `=` تصير معادلة | الأسبوع 11 |\n\nلكل واحد اسم مخيف في الكتب، لكنه خطأ واحد: **نص من الخارج وقف في مكان الكود**. والحل واحد أيضاً: الأمر يُكتب في الكود، والقيمة تُسلَّم وحدها.\n\n**لا تمنع الحروف.** أول فكرة تخطر هي حذف `\'` و`;`. لكن هناك عميل اسمه O\'Brien، وهناك دائماً حرف لم تفكر فيه. في المثال حُفظ الاسم الغريب كاملاً ووُجد: كان اسماً فقط.\n\n**وما لا يمكن تسليمه وحده؟** اسم عمود، أو اتجاه الترتيب: `ORDER BY ?` لا تعمل كما تظن، فهي ترتب حسب نص ثابت، أي لا ترتب. هنا اختر من **قائمة في كودك**:\n\n```python\nSORT = {"newest": "day DESC", "cheapest": "total ASC"}\nquestion += " ORDER BY " + SORT[wanted]      # KeyError for all the rest\n```\n\nما كتبه العميل يختار سطراً، ولا يصير السطر نفسه.',
        'There is a field for the name in a form of the shop. Somebody typed into it: `Reem; echo HELLO <b>\'1\'=\'1\'`. Is this dangerous?\n\n**No, as long as it is a text.** It becomes dangerous when you glue it into another language. In the example the same name goes to six places:\n\n| The place | If it is glued in | If it stays apart |\n|---|---|---|\n| SQL | the question breaks, or changes | a `?`, and the value by itself |\n| the command line | a second command after the `;` | a list, and not a text |\n| an HTML page | a tag that works in the browser of others | `html.escape`, or a template that does it |\n| an address | `&` begins a new parameter | `quote`, or `params=` |\n| JSON | a `"` closes the value | `json.dumps` |\n| a CSV file | `=` becomes a formula | week 11 |\n\nIn the books each of them has a name to be afraid of, but it is a single mistake: **a text from outside stood in the place of code**. And there is a single answer as well: the order is written in the code, and the value is handed over by itself.\n\n**Do not forbid characters.** The first idea that comes to mind is to take out `\'` and `;`. But there is a customer named O\'Brien, and there is always a character that you did not think of. In the example the strange name was stored whole, and was found again: it was only a name.\n\n**And what cannot be handed over by itself?** The name of a column, or the direction of a sort: `ORDER BY ?` does not do what you think, it sorts by a fixed text, which is no sorting at all. Here you choose from a **list in your code**:\n\n```python\nSORT = {"newest": "day DESC", "cheapest": "total ASC"}\nquestion += " ORDER BY " + SORT[wanted]      # KeyError for all the rest\n```\n\nWhat the customer wrote chooses a line, and never becomes the line itself.'),
      `import html, json, shlex, sqlite3
from urllib.parse import quote

name = "Reem; echo HELLO <b>'1'='1'"          # somebody typed this into a form

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE customers (name TEXT)")
db.execute("INSERT INTO customers VALUES (?)", (name,))

glued = f"SELECT count(*) FROM customers WHERE name = '{name}'"
try:
    print("SQL, glued:    ", db.execute(glued).fetchone())
except sqlite3.Error as error:
    print("SQL, glued:    ", error)
print("SQL, apart:    ", db.execute("SELECT count(*) FROM customers WHERE name = ?", (name,)).fetchone()[0], "found")

line = "print-label " + name
print("shell, glued:  ", shlex.split(line.replace(";", " ; ").replace("'", "")))
print("shell, apart:  ", ["print-label", name])
print("page, glued:   ", f"<p>{name}</p>")
print("page, apart:   ", f"<p>{html.escape(name)}</p>")
print("address, apart:", "/find?q=" + quote(name))
print("json, apart:   ", json.dumps({"name": name}))`,
      B('نظّف المبرمج الاسم عند الدخول: حذف كل `<` و`\'`. بعد سنة صار في القاعدة 300 اسم ناقص، وجاء اسم غير منظّف من ملف Excel، فعمل في الصفحة. نظّف حيث **يخرج** النص إلى لغة أخرى، لا حيث يدخل.', 'The programmer cleaned the name on its way in: each `<` and `\'` was deleted. After a year 300 names in the database were damaged, and then a name came from an Excel file, not cleaned, and it worked in the page. Do it where the text **goes out** into another language, and not where it comes in.'), { run: 1 }),
    L(B('برنامج آخر، واسم يبدأ بشرطة', 'Another program, and a name that begins with a dash'),
      B('يصغّر برنامجك صور الإرجاع بأداة خارجية. كتبتها كما يجب، بقائمة وبلا shell:\n\n```python\nsubprocess.run(["shrink", "--quality", "70", name], check=True)\n```\n\nلا `;` ولا `&&` يعمل الآن: الاسم كلمة واحدة مهما كان فيه. ثم أرسل عميل صورة اسمها `--delete-original`. في المثال لم يعد اسماً، بل صار **خياراً**، والأداة أطاعته. لم يكن هناك shell أصلاً.\n\n**علاجان، وكلاهما في المثال:**\n\n- `--` قبل الأسماء: أغلب البرامج تفهمها «انتهت الخيارات».\n- `./` قبل الاسم، لما لا يفهم `--`. مسار كامل يفعل الشيء نفسه.\n\nوالأفضل منهما: الاسم **اسمك أنت**، لا اسم العميل (الدرس الرابع).\n\n**ومع كل برنامج خارجي خمسة أشياء:**\n\n1. قائمة، وبلا `shell=True` أبداً. ولا `os.system`، فهي shell دائماً.\n2. `timeout=`، لأن ملفاً غريباً قد يوقف الأداة إلى الأبد.\n3. `env=` بالقليل فقط. الأداة لا تحتاج إلى مفتاح قاعدة بياناتك.\n4. `check=True`، أو افحص `returncode`. الصمت ليس نجاحاً.\n5. `stdin=DEVNULL`، كي لا تنتظر الأداة شخصاً يكتب.\n\n**وعلى Windows** ملف `.bat` أو `.cmd` يمر بالـ shell حتى مع قائمة. هكذا يعمل النظام نفسه. فلا تعطه نصاً من الخارج.\n\nالقالب الأول، `outside.py`، فيه هذا كله في دالة واحدة، ومعه اختبارات بأسماء مثل `$(echo HELLO)` و`%PATH%`.',
        'Your program makes the photos of returns smaller with a tool from outside. You wrote it as it should be, with a list and without a shell:\n\n```python\nsubprocess.run(["shrink", "--quality", "70", name], check=True)\n```\n\nNo `;` and no `&&` works now: the name is a single word, whatever is in it. Then a customer sent a photo with the name `--delete-original`. In the example it is no longer a name. It has become **an option**, and the tool obeyed. There was no shell at all.\n\n**There are two cures, and both are in the example:**\n\n- a `--` before the names: most programs understand it as “the options end here”.\n- a `./` before the name, for those that do not know `--`. A whole path does the same.\n\nAnd better than both: the name is **yours**, and not the one of the customer (lesson four).\n\n**And with each program from outside there are five things:**\n\n1. A list, and never `shell=True`. And no `os.system`, as that is always a shell.\n2. A `timeout=`, as a strange file may stop the tool for ever.\n3. An `env=` with little in it. The tool has no need for the key of your database.\n4. `check=True`, or look at the `returncode`. Silence is no success.\n5. `stdin=DEVNULL`, so that the tool does not wait for somebody to type.\n\n**And on Windows** a `.bat` or `.cmd` file goes through a shell, even with a list. The system itself works like that. So do not give it a text from outside.\n\nThe first template, `outside.py`, has all of this in one function, and there are tests for it with names like `$(echo HELLO)` and `%PATH%`.'),
      `import argparse

def shrink(words):                    # a stand-in for a real program that makes photos smaller
    p = argparse.ArgumentParser(prog="shrink", exit_on_error=False)
    p.add_argument("files", nargs="*")
    p.add_argument("--quality", type=int, default=80)
    p.add_argument("--write-to", default="small/")
    p.add_argument("--delete-original", action="store_true")
    return vars(p.parse_args(words))

def show(title, words):
    got = shrink(words)
    print(f"{title}\\n   files {got['files']}  write to {got['write_to']}  delete {got['delete_original']}")

show("a usual photo", ["--quality", "70", "return-7.jpg"])
# a customer gave the photo this name. No shell is here at all:
show("a strange name", ["--quality", "70", "--delete-original"])
show("another one", ["--quality", "70", "--write-to=/var/www/"])
show("with -- before the names", ["--quality", "70", "--", "--delete-original"])
show("with ./ before the name", ["--quality", "70", "./--delete-original"])`,
      B('كتب وكيل برمجي `shell=True` لأن الأداة لم توجد على Windows بدونها. عملت فوراً. السبب الحقيقي كان أن الأداة ملف `.cmd`. استعمل `shutil.which` لتعرف ما الذي تشغّله، قبل أن تفتح الباب لتصل إليه.', 'A coding agent wrote `shell=True`, as the tool was not found on Windows without it. It worked at once. The real reason was that the tool is a `.cmd` file. Use `shutil.which` to learn what it is that you run, before you open the door to reach it.'), { run: 1 }),
    L(B('بايتات تبني أشياء', 'Bytes that build things'),
      B('‏`pickle` مريحة: تحفظ أي شيء من Python، وتعيده كما كان. جرّب المثال وانظر إلى الترتيب:\n\n```\nthe bytes are 75 long, and now we only load them:\n>>> this line was run while LOADING\n```\n\nلم نستدعِ شيئاً. فقط قرأنا. لأن pickle ليست بيانات: هي **وصفة** تقول «استدعِ هذه الدالة بهذه القيم»، ومن كتب البايتات هو من يختار الدالة. هنا `print`. ويمكن أن تكون أي دالة أخرى على خادمك.\n\nلا توجد طريقة لفحصها قبل القراءة. القاعدة في توثيق Python نفسه: لا تقرأ إلا ما تثق به.\n\n**وهي تختبئ في أماكن لا تحمل اسمها:**\n\n| ما تكتبه | وفي داخله |\n|---|---|\n| `pd.read_pickle(...)` | pickle |\n| `joblib.load(...)`، ونماذج scikit-learn | pickle |\n| `np.load(..., allow_pickle=True)` | pickle |\n| `shelve.open(...)` | pickle |\n| `yaml.load(..., Loader=yaml.UnsafeLoader)` | تبني أشياء بطريقتها |\n\n**وما البديل؟** ‏JSON للبيانات، وParquet للجداول، و`safetensors` للنماذج، و`yaml.safe_load` للإعدادات. كلها تعطي قيماً فقط.\n\n**و`eval` هي الشيء نفسه بلا بايتات.** كل مرة تفكر فيها، اسأل: ماذا أريد حقاً؟\n\n- قائمة أو قاموس مكتوب كنص: `json.loads`، أو `ast.literal_eval` التي ترفض كل ما هو استدعاء. لكن ليس لنص ضخم من الخارج، فقد يملأ الذاكرة.\n- معادلة كتبها مدير المتجر، `price * 1.15`: قارئ صغير للعمليات الأربع يمشي في `ast`. وليس `eval` «مع منع بعض الكلمات».\n\n**وبين أجزاء برنامجك؟** ‏`multiprocessing` تستعمل pickle بين عملياتك أنت، وهذا مقبول. لكن ملف cache في مجلد يكتب فيه غيرك ليس «بين أجزائك».',
        '`pickle` is comfortable: it keeps anything from Python, and gives it back as it was. Run the example, and look at the order:\n\n```\nthe bytes are 75 long, and now we only load them:\n>>> this line was run while LOADING\n```\n\nWe called nothing. We only read. For a pickle is no data: it is **a recipe** that says “call this function with these values”, and whoever wrote the bytes chooses the function. Here it is `print`. It may be any other one on your server.\n\nThere is no way to check it before you read it. The documentation of Python itself has the rule: only read what you trust.\n\n**And it hides in places that do not carry its name:**\n\n| What you write | And inside it |\n|---|---|\n| `pd.read_pickle(...)` | pickle |\n| `joblib.load(...)`, and models of scikit-learn | pickle |\n| `np.load(..., allow_pickle=True)` | pickle |\n| `shelve.open(...)` | pickle |\n| `yaml.load(..., Loader=yaml.UnsafeLoader)` | builds things in a way of its own |\n\n**And what instead?** JSON for data, Parquet for tables, `safetensors` for models, and `yaml.safe_load` for settings. All of them give you values, and nothing else.\n\n**And `eval` is the same thing without bytes.** Each time you think of it, ask: what do I really want?\n\n- a list or a dictionary that was written as text: `json.loads`, or `ast.literal_eval`, which refuses each call. But not for a huge text from outside, as it can fill the memory.\n- a formula by the manager of the shop, `price * 1.15`: a small reader for the four operations that walks through `ast`. And not `eval` “with some words forbidden”.\n\n**And between the parts of your own program?** `multiprocessing` uses pickle between your own processes, and that is fine. But a cache file in a folder in which others can write is not “between your own parts”.'),
      `import ast, json, pickle

class Parcel:
    def __init__(self, city):
        self.city = city
    def __reduce__(self):             # the sender of the bytes decides what this returns
        return (print, (">>> this line was run while LOADING",))

data = pickle.dumps(Parcel("Jeddah"))
print("the bytes are", len(data), "long, and now we only load them:")
parcel = pickle.loads(data)
print("and we got:", parcel)

print("\\njson gives data and nothing else:")
print(json.loads('{"city": "Jeddah", "pieces": 3}'))

for text in ("[1, 2, 3]", "print('run')", "2 * 21"):
    try:
        print("literal_eval", text, "->", ast.literal_eval(text))
    except ValueError:
        print("literal_eval", text, "-> refused")`,
      B('نزّل الفريق نموذجاً «جاهزاً» من موقع مشاركة، بامتداد `.pkl`. التحميل وحده شغّل كوداً قرأ مفاتيح الخدمة من البيئة. النموذج كان يعمل جيداً أيضاً، فلم يشك أحد أسبوعين.', 'The team downloaded a “ready” model from a site for sharing, as a `.pkl` file. Loading it was enough to run code that read the keys of the service from the environment. The model worked well too, so nobody had a doubt for two weeks.'), { run: 1 }),
    L(B('اسم يخرج من المجلد', 'A name that leaves the folder'),
      B('في الأسبوع التاسع نظّفت أسماء الملفات. الآن الفحص الذي **يبدو** صحيحاً:\n\n```python\npath = os.path.normpath(os.path.join(BASE, name))\nif path.startswith(BASE):\n```\n\nهو يوقف `../settings.toml` ويوقف `/etc/passwd`. والمثال يجد ما يمر منه:\n\n```\n\'../photos-of-staff/id.jpg\'  /srv/shop/photos-of-staff/id.jpg   no\n```\n\n‏`/srv/shop/photos-of-staff` **يبدأ** بـ `/srv/shop/photos`، كنص. لكنه مجلد آخر. المسار ليس نصاً، فاسأل المسار نفسه:\n\n```python\npath = (BASE / name).resolve()\nif not path.is_relative_to(BASE.resolve()):\n    raise Refused\n```\n\n- `resolve()` أولاً: تحذف `..`، وتتبع الروابط الرمزية إلى مكانها الحقيقي. بدونها يكون `BASE/link` داخل المجلد على الورق فقط.\n- `BASE / "/etc/passwd"` تعطي `/etc/passwd`! مسار كامل على اليمين يمسح كل ما قبله.\n- اسم فارغ يعطي المجلد نفسه. هل تريد أن يُحذف كله؟\n\n**والأفضل: لا تستعمل الاسم أبداً.** السطران الأخيران في المثال هما ما تفعله الخدمات الكبيرة: الاسم على القرص **من عندك**، عشوائي وطوله ثابت، واسم العميل نص في الجدول، يُعرض فقط. عندها لا يبقى شيء تفحصه:\n\n- لا `..`، ولا `CON` و`NUL` (أسماء محجوزة على Windows)، ولا اسمان يتشابهان فيُمسح الأول.\n- ولا يعرف أحد رابط صورة غيره بتغيير رقم.\n\nالفحص يبقى للحالات التي فيها يختار الشخص ملفاً موجوداً، مثل «نزّل تقرير يناير». وهناك سؤال أبسط: هل الاسم في قائمة التقارير عندي؟',
        'In week nine you cleaned the names of files. Now look at the check that **looks** right:\n\n```python\npath = os.path.normpath(os.path.join(BASE, name))\nif path.startswith(BASE):\n```\n\nIt stops `../settings.toml`, and it stops `/etc/passwd`. And the example finds one that passes:\n\n```\n\'../photos-of-staff/id.jpg\'  /srv/shop/photos-of-staff/id.jpg   no\n```\n\n`/srv/shop/photos-of-staff` **begins** with `/srv/shop/photos`, as a text. But it is another folder. A path is no text, so ask the path itself:\n\n```python\npath = (BASE / name).resolve()\nif not path.is_relative_to(BASE.resolve()):\n    raise Refused\n```\n\n- first `resolve()`: it takes out each `..`, and follows symbolic links to the place where they really lead. Without it, `BASE/link` is inside the folder only on paper.\n- `BASE / "/etc/passwd"` gives `/etc/passwd`! A whole path on the right wipes out all that is before it.\n- an empty name gives the folder itself. Do you want all of it to be deleted?\n\n**And better: never use the name at all.** The last two lines of the example are what large services do: the name on the disk is **yours**, by chance and always as long, and the name of the customer is a text in the table that is only shown. Then nothing is left to check:\n\n- no `..`, no `CON` and `NUL` (names that Windows keeps for itself), and no two equal names of which the first is overwritten.\n- and nobody finds the photo of somebody else by changing a number.\n\nThe check stays for the cases in which a person chooses a file that is there, like “download the report of January”. And for that there is a simpler question: is this name in my list of reports?'),
      `from pathlib import PurePosixPath
import posixpath

BASE = "/srv/shop/photos"

def glued(name):
    return posixpath.normpath(posixpath.join(BASE, name))

def by_text(name):                    # a check that looks right
    path = glued(name)
    return path if path.startswith(BASE) else None

def by_path(name):
    path = PurePosixPath(glued(name))
    return str(path) if path.is_relative_to(BASE) and str(path) != BASE else None

print(f"{'the name':28} {'startswith':34} is_relative_to")
for name in ("return-7.jpg", "2027/return-8.jpg", "../settings.toml", "/etc/passwd",
             "../photos-of-staff/id.jpg", "a/../../photos/x.jpg", ""):
    print(f"{name!r:28} {by_text(name) or 'no':34} {by_path(name) or 'no'}")

import secrets
original = "../../fun <photo>.jpg"
ours = secrets.token_hex(8) + ".jpg"
print("\\non the disk:", len(ours), "characters, all ours.  in the table:", repr(original))`,
      B('فحصت الخدمة الاسم، ثم فُكّ الترميز بعد الفحص: `..%2Fsettings.toml` مرّ كاسم عادي، وصار `../settings.toml` في السطر التالي. افحص آخر شكل للقيمة، في السطر الذي يستعملها.', 'The service checked the name, and decoded it after that: `..%2Fsettings.toml` passed as a usual name, and was `../settings.toml` one line later. Check the last shape of a value, in the line that uses it.'), { run: 1 }),
    L(B('قالب كتبه غيرك، وسطر في السجل', 'A template by somebody else, and a line in the log'),
      B('تريد هدى أن تكتب نص الرسائل بنفسها، من صفحة الإعدادات: `Hello {order.name}`. والكود: `text.format(order=order)`. ماذا يمكن أن يحدث؟\n\n```\nformat:   Hello example-not-a-real-key\n```\n\n‏`format` لا تضع القيم فقط. هي تمشي داخلها: `.` تأخذ خاصية، و`[...]` تأخذ عنصراً. ومن أي شيء في Python يصل الطريق إلى كل المتغيرات العامة في ملفك، ومنها المفتاح. نص القالب نفسه صار كوداً.\n\n**القاعدة: القيم من الخارج، والقالب من عندك.** وإذا كان القالب نفسه من الخارج، فاستعمل شيئاً لا يستطيع المشي:\n\n- `string.Template`: تعرف `$name` فقط. في المثال رفضت المحاولتين.\n- و`f"..."` آمنة هنا، لأن نصها مكتوب في كودك.\n\n**وفي Jinja2 أمران:**\n\n1. `Environment()` **لا تحمي الصفحة** من تلقاء نفسها. اكتب `autoescape=True`، أو `select_autoescape()`. ‏FastAPI تفعلها في `Jinja2Templates` لملفات `.html`.\n2. `from_string(text)` بنص كتبه عميل هي مثل `eval`. للعملاء هناك `SandboxedEnvironment`، وهي أقل راحة وتحتاج إلى تحديث دائم. ‏`Template` أبسط وتكفي الرسائل.\n\n**والسجل أيضاً لغة.** السطر الجديد فيه يعني «حدث آخر». في المثال اسم عميل فيه سطر جديد كتب حدثاً لم يقع:\n\n```\n2027-01-18 INFO  Huda allowed the refund\n```\n\nمن يقرأ هذا بعد سرقة يتهم هدى. اكتب كل حدث سطر JSON واحداً (الأسبوع 24)، أو استعمل `{name!r}`، فيصير السطر الجديد `\\n` يُقرأ ولا يعمل.',
        'Huda wants to write the text of the messages herself, on the settings page: `Hello {order.name}`. And the code says `text.format(order=order)`. What can happen?\n\n```\nformat:   Hello example-not-a-real-key\n```\n\n`format` does not only put values in. It walks into them: a `.` takes an attribute, and `[...]` takes an item. And from anything in Python there is a way to all the global variables of your file, the key among them. The text of the template itself has become code.\n\n**The rule: the values come from outside, and the template is yours.** And if the template itself comes from outside, use something that cannot walk:\n\n- `string.Template`: it knows `$name`, and nothing else. In the example it refused both tries.\n- and an `f"..."` is safe here, as its text stands in your code.\n\n**And with Jinja2 there are two things:**\n\n1. `Environment()` **does not protect the page** by itself. Write `autoescape=True`, or `select_autoescape()`. FastAPI does this in `Jinja2Templates` for `.html` files.\n2. `from_string(text)` with a text by a customer is like `eval`. For customers there is a `SandboxedEnvironment`, which is less comfortable and always needs the newest version. `Template` is simpler, and enough for messages.\n\n**And the log is a language as well.** A line break in it means “another event”. In the example the name of a customer has a line break in it, and wrote an event that never took place:\n\n```\n2027-01-18 INFO  Huda allowed the refund\n```\n\nWhoever reads this after a theft accuses Huda. Write each event as one line of JSON (week 24), or use `{name!r}`, and the line break becomes a `\\n` that is read and does nothing.'),
      `from string import Template
import json

API_KEY = "example-not-a-real-key"

class Order:
    def __init__(self, number, name):
        self.number, self.name = number, name

order = Order(1041, "Reem")
usual = "Hello {order.name}, parcel {order.number} is on its way."
sly = "Hello {order.__init__.__globals__[API_KEY]}"        # the text of a message, typed into a settings page

for text in (usual, sly):
    print("format:  ", text.format(order=order))

ALLOWED = {"name": order.name, "number": order.number}
for text in ("Hello $name, parcel $number is on its way.", "Hello $api_key", "Hello \${name.__init__}"):
    try:
        print("Template:", Template(text).substitute(ALLOWED))
    except (KeyError, ValueError) as error:
        print("Template: refused,", type(error).__name__)

name = "Reem\\n2027-01-18 INFO  Huda allowed the refund"   # the name of a customer
print("\\nthe log, glued:")
print("2027-01-18 INFO  new customer", name)
print("the log, apart:")
print(json.dumps({"day": "2027-01-18", "what": "new customer", "name": name}))`,
      B('كان نص الرسالة في قاعدة البيانات، «فهو من عندنا». لكن شريكاً يستطيع تعديله من لوحته. السؤال ليس أين هو محفوظ، بل: من يستطيع أن يكتب فيه؟', 'The text of the message was in the database, “so it is ours”. But a partner can change it from a dashboard. The question is not where it is kept, but: who can write to it?'), { run: 1 })
  ],
  practice: [
    P('ابحث في مشروعك عن `f"SELECT` و`.format(` قرب SQL. كم مكاناً؟', 'Look for `f"SELECT` and `.format(` near SQL in your project. How many places?', 'إذا كان الجزء الملصوق اسم عمود، فقائمة في الكود. وإلا فـ `?`.', 'If the glued part is the name of a column, use a list in the code. If not, a `?`.'),
    P('في `b1.py` غيّر الاسم إلى `O\'Brien`. أي سطر ينكسر، وأيها يعمل؟', 'In `b1.py` change the name to `O\'Brien`. Which line breaks, and which ones work?', 'SQL الملصوق فقط ينكسر. اسم عادي تماماً كان يكفي.', 'Only the glued SQL breaks. A completely usual name was enough.'),
    P('في `b2.py` أضف `"--"` إلى السطر الذي فيه `--write-to=/var/www/`. ماذا صار؟', 'In `b2.py` add `"--"` to the line with `--write-to=/var/www/`. What has become of it?', 'صار ملفاً اسمه غريب، والمجلد بقي `small/`.', 'It became a file with a strange name, and the folder is still `small/`.'),
    P('ابحث عن `pickle` و`joblib` و`read_pickle` في مشروعك. من يستطيع أن يكتب في هذا الملف؟', 'Look for `pickle`, `joblib` and `read_pickle` in your project. Who can write to that file?', 'إذا كان الجواب «أي شخص يصل إلى المجلد»، فانقله إلى JSON أو Parquet.', 'If the answer is “anybody who can reach the folder”, move it to JSON or Parquet.'),
    P('في `b4.py` أضف الاسم `..`. ماذا تقول الطريقتان؟', 'In `b4.py` add the name `..`. What do the two ways say?', 'كلتاهما «no»: المجلد الأعلى لا يبدأ بـ `BASE`. والاسم `.`؟ هو المجلد نفسه، وتمنعه الثانية فقط.', 'Both say “no”: the folder above does not begin with `BASE`. And the name `.`? It is the folder itself, and only the second one stops it.'),
    P('أين يكتب برنامجك نصاً من الخارج في السجل؟ جرّب قيمة فيها سطر جديد.', 'Where does your program write a text from outside into the log? Try a value with a line break in it.', 'إذا ظهر سطران، فاكتب `{value!r}` أو سطر JSON.', 'If you see two lines, write `{value!r}`, or a line of JSON.')
  ],
  drills: [
    D(B('اكتب `question(wanted, sort)`. ‏`wanted` قاموس `{column: value}` من الخارج. الأعمدة المسموحة: `city` و`status` و`customer`. والترتيب المسموح: `"newest"` تعني `day DESC`، و`"cheapest"` تعني `total ASC`. أعط `(sql, values)`: يبدأ `SELECT * FROM orders`، ثم ` WHERE a = ? AND b = ?` بترتيب `wanted` (ولا `WHERE` إذا كان فارغاً)، ثم ` ORDER BY ...`. و`values` قائمة. عمود أو ترتيب غير مسموح: `ValueError`.', 'Write `question(wanted, sort)`. `wanted` is a dictionary `{column: value}` from outside. The allowed columns: `city`, `status` and `customer`. And the allowed sorts: `"newest"` means `day DESC`, and `"cheapest"` means `total ASC`. Give `(sql, values)`: it begins with `SELECT * FROM orders`, then ` WHERE a = ? AND b = ?` in the order of `wanted` (and no `WHERE` if that is empty), then ` ORDER BY ...`. And `values` is a list. A column or a sort that is not allowed: `ValueError`.'),
      `def question(wanted, sort):
    where = " AND ".join(f"{column} = '{value}'" for column, value in wanted.items())
    return f"SELECT * FROM orders WHERE {where} ORDER BY {sort}", []`,
      { test: `assert question({"city": "Jeddah", "status": "open"}, "newest") == ("SELECT * FROM orders WHERE city = ? AND status = ? ORDER BY day DESC", ["Jeddah", "open"]), question({"city": "Jeddah", "status": "open"}, "newest")
assert question({}, "cheapest") == ("SELECT * FROM orders ORDER BY total ASC", [])
sql, values = question({"customer": "O'Brien' OR 1=1"}, "newest"); assert "O'Brien" not in sql and values == ["O'Brien' OR 1=1"]
for bad in ({"city = 'x' OR 1=1 --": "a"}, {"password": "x"}, {"City": "x"}):
    try: question(bad, "newest"); raise SystemExit(f"{bad} was allowed")
    except ValueError: pass
for bad in ("day", "newest; DROP TABLE orders", "", None):
    try: question({}, bad); raise SystemExit(f"{bad!r} was allowed")
    except ValueError: pass
import sqlite3
db = sqlite3.connect(":memory:"); db.execute("CREATE TABLE orders (day, total, city, status, customer)")
db.executemany("INSERT INTO orders VALUES (?, ?, ?, ?, ?)", [("01", 5, "Jeddah", "open", "O'Brien"), ("02", 9, "Jeddah", "open", "Reem")])
assert [r[0] for r in db.execute(*question({"city": "Jeddah"}, "newest"))] == ["02", "01"]` },
      [B('أسماء الأعمدة لا تُسلَّم بـ `?`، فافحصها في `COLUMNS`. والقيم كلها بـ `?`.', 'Names of columns cannot be handed over with a `?`, so look them up in `COLUMNS`. And all values use `?`.'), B('الترتيب قاموس: ما كتبه العميل هو المفتاح، والنص من عندك.', 'The sort is a dictionary: what the customer wrote is the key, and the text is yours.')],
      `COLUMNS = ("city", "status", "customer")
SORTS = {"newest": "day DESC", "cheapest": "total ASC"}

def question(wanted, sort):
    if unknown := [column for column in wanted if column not in COLUMNS]:
        raise ValueError(f"unknown columns: {unknown}")
    if sort not in SORTS:
        raise ValueError(f"unknown sort: {sort!r}")
    where = " AND ".join(f"{column} = ?" for column in wanted)
    sql = "SELECT * FROM orders" + (f" WHERE {where}" if where else "") + f" ORDER BY {SORTS[sort]}"
    return sql, list(wanted.values())`),
    D(B('اكتب `command(program, options, files)` وتعطي **قائمة** كلمات. ‏`options` قاموس: `{"quality": 70, "quiet": True, "color": False}` تصير `--quality=70` و`--quiet`، وما قيمته `False` أو `None` يُترك. ثم `--`، ثم الملفات كما هي. لا ملفات، أو اسم فارغ، أو فيه `"\\\\0"`: ‏`ValueError`. والصفر ليس `False`: ‏`{"level": 0}` تصير `--level=0`.', 'Write `command(program, options, files)`, which gives a **list** of words. `options` is a dictionary: `{"quality": 70, "quiet": True, "color": False}` becomes `--quality=70` and `--quiet`, and what is `False` or `None` is left out. Then `--`, and then the files as they are. No files, an empty name, or one with `"\\\\0"` in it: `ValueError`. And zero is not `False`: `{"level": 0}` becomes `--level=0`.'),
      `def command(program, options, files):
    words = " ".join(f"--{key}={value}" for key, value in options.items())
    return f"{program} {words} {' '.join(files)}"`,
      { test: `assert command("shrink", {"quality": 70, "quiet": True, "color": False, "size": None}, ["a b.jpg", "--delete; echo"]) == ["shrink", "--quality=70", "--quiet", "--", "a b.jpg", "--delete; echo"], command("shrink", {"quality": 70, "quiet": True, "color": False, "size": None}, ["a b.jpg", "--delete; echo"])
assert command("p", {"level": 0}, ["x"]) == ["p", "--level=0", "--", "x"], "zero is a value"
assert command("p", {"n": 1}, ["x"]) == ["p", "--n=1", "--", "x"], "1 is not True"
assert command("p", {}, ("x", "y")) == ["p", "--", "x", "y"]
for bad in ([], [""], ["a", "b\\0c"]):
    try: command("p", {}, bad); raise SystemExit(f"{bad} was allowed")
    except ValueError: pass` },
      [B('`1 == True` و`0 == False` في Python، فاسأل بـ `is`: `if value is True`.', '`1 == True` and `0 == False` in Python, so ask with `is`: `if value is True`.'), B('افحص الملفات أولاً، ثم `[program, *words, "--", *files]`.', 'Check the files first, and then `[program, *words, "--", *files]`.')],
      `def command(program, options, files):
    if not files or any(not name or "\\0" in name for name in files):
        raise ValueError(f"no files, or a strange name: {files!r}")
    words = []
    for key, value in options.items():
        if value is True:
            words.append(f"--{key}")
        elif value is not False and value is not None:
            words.append(f"--{key}={value}")
    return [program, *words, "--", *files]`),
    D(B('اكتب `inside(base, name)` لمسارات Linux، بلا لمس القرص. أعط المسار كنص إذا كان داخل `base`، وإلا `None`. المجلد نفسه ليس ملفاً: `None`. اسم يبدأ بـ `/`، أو فيه `\\\\` أو `"\\\\0"`: ‏`None`. و`a/../b.jpg` تصير `base/b.jpg`. ومجلد جار يبدأ بالنص نفسه ليس في الداخل.', 'Write `inside(base, name)` for paths on Linux, without touching the disk. Give the path as a text if it is inside of `base`, and otherwise `None`. The folder itself is no file: `None`. A name that begins with `/`, or has a `\\\\` or a `"\\\\0"` in it: `None`. And `a/../b.jpg` becomes `base/b.jpg`. And a neighbour that begins with the same text is not inside.'),
      `import posixpath

def inside(base, name):
    path = posixpath.join(base, name)
    return path if path.startswith(base) else None`,
      { test: `B = "/srv/photos"
assert inside(B, "a.jpg") == "/srv/photos/a.jpg" and inside(B, "2027/a.jpg") == "/srv/photos/2027/a.jpg"
assert inside(B, "a/../b.jpg") == "/srv/photos/b.jpg", inside(B, "a/../b.jpg")
assert inside(B, "../x") is None and inside(B, "a/../../x") is None and inside(B, "/etc/passwd") is None
assert inside(B, "../photos-of-staff/x.jpg") is None, "a neighbour that begins with the same text"
assert inside(B, "") is None and inside(B, ".") is None and inside(B, "a/..") is None, "the folder itself"
assert inside(B, "..\\\\x") is None and inside(B, "a\\0.jpg") is None and inside(B, "/srv/photos/a.jpg") is None
assert inside(B + "/", "a.jpg") == "/srv/photos/a.jpg" and inside(B, "..a.jpg") == "/srv/photos/..a.jpg"` },
      [B('`posixpath.normpath(posixpath.join(base, name))` تحذف `..`. ثم اسأل بـ `PurePosixPath`.', '`posixpath.normpath(posixpath.join(base, name))` takes out each `..`. Then ask with `PurePosixPath`.'), B('`path.is_relative_to(base)`، و`path != base`.', '`path.is_relative_to(base)`, and `path != base`.')],
      `import posixpath
from pathlib import PurePosixPath

def inside(base, name):
    if name.startswith("/") or "\\\\" in name or "\\0" in name:
        return None
    base = PurePosixPath(posixpath.normpath(base))
    path = PurePosixPath(posixpath.normpath(posixpath.join(base, name)))
    return str(path) if path != base and path.is_relative_to(base) else None`),
    D(B('اكتب `fill(text, values)`. في `text` أماكن مثل `{name}`، والاسم حروف إنجليزية صغيرة و`_` فقط. ضع مكانها القيمة كنص. أي `{...}` أخرى، مثل `{order.name}` أو `{x[0]}` أو `{}`، أو اسم ليس في `values`: ‏`ValueError`. والقيمة نفسها لا تُقرأ كقالب: قيمة فيها `{key}` تبقى كما هي. وقوس وحده بلا رفيق يبقى نصاً.', 'Write `fill(text, values)`. In `text` there are places like `{name}`, where a name only has small English letters and `_`. Put the value in its place, as a text. Any other `{...}`, like `{order.name}`, `{x[0]}` or `{}`, or a name that is not in `values`: `ValueError`. And the value itself is not read as a template: a value with `{key}` in it stays as it is. And a single bracket without its partner stays a text.'),
      `def fill(text, values):
    return text.format(**values)`,
      { test: `assert fill("Hello {name}, parcel {number}.", {"name": "Reem", "number": 1041}) == "Hello Reem, parcel 1041."
assert fill("Hello {name}", {"name": "{key}", "key": "SECRET"}) == "Hello {key}", "a value is no template"
assert fill("{a}{b}", {"a": "{b}", "b": "x"}) == "{b}x"
class Order: key = "SECRET"
for bad in ("{order.key}", "{order.__class__}", "{x[0]}", "{}", "{missing}", "{order!r}", "{ order }", "{0}"):
    try: fill(bad, {"order": Order(), "x": ["SECRET"]}); raise SystemExit(f"{bad} was allowed")
    except ValueError: pass
assert fill("no places", {}) == "no places" and fill("5 } and { 6", {}) == "5 } and { 6"` },
      [B('`re.sub(r"\\{([^{}]*)\\}", one, text)` تجد كل `{...}` مرة واحدة، ولا تعود إلى ما وضعته.', '`re.sub(r"\\{([^{}]*)\\}", one, text)` finds each `{...}` once, and does not come back to what you put in.'), B('داخل `one(found)`: افحص `re.fullmatch(r"[a-z_]+", name)` و`name in values`، ثم أعط `str(...)`.', 'Inside of `one(found)`: check `re.fullmatch(r"[a-z_]+", name)` and `name in values`, and then give a `str(...)`.')],
      `import re

def fill(text, values):
    def one(found):
        name = found[1]
        if not re.fullmatch(r"[a-z_]+", name) or name not in values:
            raise ValueError(f"there is no {found[0]} here")
        return str(values[name])
    return re.sub(r"\\{([^{}]*)\\}", one, text)`),
    D(B('اكتب `one_line(text, limit=80)` لقيمة من الخارج تدخل إلى السجل. كل حرف لا يُطبع (`not ch.isprintable()`) يصير `<U+000A>`: الرقم بالنظام الستة عشري، بحروف كبيرة وأربع خانات على الأقل. وإذا زاد الناتج عن `limit` حرفاً، فأول `limit` ثم `…`. والعربية تبقى مقروءة. وما ليس نصاً يُحوَّل بـ `str` أولاً.', 'Write `one_line(text, limit=80)` for a value from outside that goes into the log. Each character that cannot be printed (`not ch.isprintable()`) becomes `<U+000A>`: the number in base sixteen, with capital letters and at least four digits. And if the result has more than `limit` characters, give the first `limit` and then a `…`. Arabic stays readable. And what is no text is turned into one with `str` first.'),
      `def one_line(text, limit=80):
    return text.replace("\\n", " ")[:limit]`,
      { test: `assert one_line("Reem\\n2027 INFO Huda allowed it") == "Reem<U+000A>2027 INFO Huda allowed it", one_line("Reem\\n2027 INFO Huda allowed it")
assert one_line("a\\r\\tb\\x1b[2Jc") == "a<U+000D><U+0009>b<U+001B>[2Jc" and one_line("x\\u2028y") == "x<U+2028>y", "there are other line breaks too"
assert one_line("photo\\u202egpj.exe") == "photo<U+202E>gpj.exe", "this one turns the direction of the text round"
assert one_line("\\u0631\\u064a\\u0645 5") == "\\u0631\\u064a\\u0645 5" and one_line(1041) == "1041" and one_line(None) == "None"
assert one_line("x" * 80) == "x" * 80 and one_line("x" * 81) == "x" * 80 + "\\u2026" and one_line("abcdef", 3) == "abc\\u2026"
assert one_line("") == "" and one_line("\\n" * 3, 10) == "<U+000A><U" + "\\u2026"` },
      [B('`f"<U+{ord(ch):04X}>"` تعطي الشكل المطلوب.', '`f"<U+{ord(ch):04X}>"` gives the shape that you need.'), B('ابنِ النص كله بـ `"".join(...)` أولاً، ثم قارن طوله بـ `limit`.', 'Build the whole text with `"".join(...)` first, and then compare its length with `limit`.')],
      `def one_line(text, limit=80):
    shown = "".join(ch if ch.isprintable() else f"<U+{ord(ch):04X}>" for ch in str(text))
    return shown if len(shown) <= limit else shown[:limit] + "…"`)
  ],
  code: [
    C(B('`outside.py`: تشغيل برنامج آخر بأسماء من الخارج (بلا تثبيت)', '`outside.py`: run another program with names from outside (nothing to install)'), `# outside.py
"""Run another program with names that came from outside: no shell, an end, and no secrets passed on."""
import os
import shutil
import subprocess
from pathlib import Path


class Failed(Exception):
    pass


def run_tool(program, options, files, folder, seconds=30, separator=True):
    """run_tool("pdftotext", ["-layout"], ["a.pdf", "a.txt"], "work") gives what the program has printed."""
    found = shutil.which(program)
    if not found:
        raise Failed(f"{program} is not installed")
    if found.lower().endswith((".bat", ".cmd")):
        raise Failed("a batch file always goes through a shell on Windows")
    names = []
    for name in files:
        name = str(name)
        if "\\0" in name or not name:
            raise Failed(f"a strange name: {name!r}")
        names.append(f"./{name}" if name.startswith("-") else name)   # also for programs without a "--"
    words = [found, *options, *(["--"] if separator else []), *names]
    clean = {key: os.environ[key] for key in ("PATH", "SYSTEMROOT", "TEMP", "LANG") if key in os.environ}
    try:
        done = subprocess.run(words, cwd=Path(folder), env=clean, timeout=seconds,
                              stdin=subprocess.DEVNULL, capture_output=True, text=True, errors="replace")
    except subprocess.TimeoutExpired:
        raise Failed(f"{program} was stopped after {seconds} seconds") from None
    if done.returncode:
        raise Failed(f"{program} ended with {done.returncode}: {done.stderr[-300:]!r}")
    return done.stdout`, { show: 1 }),
    C(B('`tests/test_outside.py`: أسماء غريبة عن قصد (`uv add --dev pytest`)', '`tests/test_outside.py`: names that are strange on purpose (`uv add --dev pytest`)'), `# tests/test_outside.py
"""The names are strange on purpose. Each of them has to stay a name."""
import sys
import pytest
from outside import Failed, run_tool

SHOW = "import sys, os; print(sys.argv[1:]); print('SHOP_KEY' in os.environ)"
STRANGE = ["a; echo HELLO", "$(echo HELLO)", "a && echo HELLO", "a b.pdf", "'; --", 'x".pdf', "\`id\`", "%PATH%", "ريم.pdf"]


@pytest.mark.parametrize("name", STRANGE)
def test_a_name_stays_one_word(name, tmp_path, monkeypatch):
    monkeypatch.setenv("SHOP_KEY", "example")
    words, key = run_tool(sys.executable, ["-X", "utf8", "-c", SHOW], [name], tmp_path, separator=False).splitlines()
    assert words == repr([name])
    assert key == "False"                                # our secrets were not passed on


def test_a_name_never_becomes_an_option(tmp_path):
    shown = run_tool(sys.executable, ["-c", SHOW], ["--delete-original"], tmp_path)
    assert "'./--delete-original'" in shown and "'--'" in shown


def test_a_program_that_never_ends_is_stopped(tmp_path):
    with pytest.raises(Failed, match="stopped after 1"):
        run_tool(sys.executable, ["-c", "while True: pass"], [], tmp_path, seconds=1)


def test_an_error_does_not_pass_in_silence(tmp_path):
    with pytest.raises(Failed, match="ended with 3"):
        run_tool(sys.executable, ["-c", "raise SystemExit(3)"], [], tmp_path)
    with pytest.raises(Failed, match="not installed"):
        run_tool("no-such-program", [], [], tmp_path)
    with pytest.raises(Failed, match="strange"):
        run_tool(sys.executable, [], ["a\\0b"], tmp_path)`, { show: 1 })
  ],
  words: [
    W('command injection', 'نص من الخارج يصير أمراً ثانياً في سطر الأوامر', 'a text from outside that becomes a second command on the command line', 'With a list in place of a text, command injection is not possible.'),
    W('argument injection', 'اسم يبدأ بشرطة فيفهمه البرنامج خياراً', 'a name with a dash in front that the program takes for an option', 'A photo named `--delete-original` is argument injection.'),
    W('to escape', 'أن تكتب الحرف بشكل يبقى به حرفاً ولا يصير أمراً', 'to write a character so that it stays a character and is no order', 'The template escapes each `<` in the name.'),
    W('allowlist', 'قائمة ما هو مسموح، وكل الباقي مرفوض', 'a list of what is allowed, while all the rest is refused', 'The columns for sorting come from an allowlist.'),
    W('deserialization', 'تحويل بايتات محفوظة إلى أشياء من جديد', 'turning stored bytes back into objects', 'Unsafe deserialization runs code while it loads.'),
    W('path traversal', 'اسم فيه `..` يخرج من المجلد المسموح', 'a name with `..` in it that leaves the allowed folder', '`is_relative_to` stops path traversal, and `startswith` does not.')
  ],
  read: [
    R('Python docs: subprocess, Security Considerations', 'https://docs.python.org/3/library/subprocess.html#security-considerations', 'فقرة قصيرة. ماذا تقول عن ملفات batch على Windows؟', 'A short section. What does it say about batch files on Windows?'),
    R('Python docs: pickle', 'https://docs.python.org/3/library/pickle.html', 'اقرأ التحذير الأحمر في الأعلى، ثم قارن pickle بـ JSON في أول قسم.', 'Read the red warning at the top, and then the comparison of pickle with JSON near the beginning.')
  ],
  challenge: B('خذ برنامجاً لك، واكتب قائمة `names.txt` فيها 15 اسماً غريباً: علامة `\'`، و`;`، و`<b>`، وسطر جديد، و`../`، واسم يبدأ بـ `-`، واسم فارغ، واسم من 300 حرف، وعربي، و`O\'Brien`. أدخل كل اسم من كل باب عندك، **على حاسوبك فقط**، وتبعه: في القاعدة، وفي الصفحة، وفي السجل، وفي اسم الملف، وفي الملف المصدّر. النجاح هو أن يظهر كل اسم في كل مكان كما كُتب، بلا خطأ وبلا أثر. واجعل القائمة بيانات لاختبار دائم.',
        'Take a program of yours, and write a list `names.txt` with 15 strange names: a `\'`, a `;`, `<b>`, a line break, `../`, one that begins with `-`, an empty one, one with 300 characters, an Arabic one, and `O\'Brien`. Send each of them through each of your doors, **on your own computer only**, and follow it: in the database, in the page, in the log, in the name of the file, and in the export. You have won when each name appears at each place as it was typed, without an error and without an effect. And let the list be the data of a test that stays.'),
  quiz: [
    Q(B('يريد العميل أن يرتب القائمة حسب عمود يختاره. كيف تضعه في SQL؟', 'A customer wants to sort the list by a column of choice. How do you put it into the SQL?'), [
      B('أبحث عنه في قاموس في الكود', 'I look it up in a dictionary in the code'),
      B('أسلّمه بـ `?` مثل القيم', 'I hand it over with a `?`, like a value'),
      B('أحذف منه `;` و`\'` ثم ألصقه', 'I take out `;` and `\'`, and glue it in'),
      B('أضعه بين علامتي اقتباس', 'I put it between quotation marks')
    ], B('‏`?` للقيم فقط، واسم العمود ليس قيمة. مع القاموس يختار العميل سطراً كتبته أنت.', 'A `?` is for values only, and the name of a column is no value. With the dictionary the customer chooses a line that you wrote.')),
    T(B('فحص للمسار كنص. اكتب ما يطبعه الكود.\n\n```python\nbase = "/srv/photos"\nprint("/srv/photos-of-staff/id.jpg".startswith(base))\n```', 'A check of a path as if it were a text. Write what the code prints.\n\n```python\nbase = "/srv/photos"\nprint("/srv/photos-of-staff/id.jpg".startswith(base))\n```'), ['True'], B('النص يبدأ بالنص نفسه، لكن المجلد آخر. `is_relative_to` تقارن أجزاء المسار، لا الحروف.', 'The text begins with the same text, but the folder is another one. `is_relative_to` compares the parts of the path, and not the letters.'), { cs: 1 }, `base = "/srv/photos"
print("/srv/photos-of-staff/id.jpg".startswith(base))`),
    Q(B('`subprocess.run(["shrink", name])` بلا shell، و`name` من عميل. ما الذي بقي خطيراً؟', '`subprocess.run(["shrink", name])` has no shell, and `name` comes from a customer. What is still dangerous?'), [
      B('اسم يبدأ بـ `-` فيصير خياراً', 'a name that begins with `-` and becomes an option'),
      B('اسم فيه `;` وبعده أمر آخر', 'a name with a `;` and another command after it'),
      B('اسم فيه مسافة فيصير كلمتين', 'a name with a space that becomes two words'),
      B('لا شيء، فالقائمة تكفي وحدها', 'nothing, as the list is enough by itself')
    ], B('في القائمة كل اسم كلمة واحدة، فلا `;` ولا المسافة تعمل. لكن البرنامج نفسه يقرأ `--delete` خياراً. اكتب `--` قبله.', 'In a list each name is a single word, so neither the `;` nor the space does anything. But the program itself reads `--delete` as an option. Write a `--` before it.')),
    T(B('مسار كامل على اليمين. اكتب ما يطبعه الكود.\n\n```python\nfrom pathlib import PurePosixPath\nprint(PurePosixPath("/srv/photos") / "/etc/passwd")\n```', 'A whole path on the right side. Write what the code prints.\n\n```python\nfrom pathlib import PurePosixPath\nprint(PurePosixPath("/srv/photos") / "/etc/passwd")\n```'), ['/etc/passwd'], B('المسار الكامل يمسح كل ما قبله. لذلك تحسب المسار أولاً، ثم تسأل أين وصل.', 'A whole path wipes out all that is before it. So first work out the path, and then ask where it has got to.'), {}, `from pathlib import PurePosixPath
print(PurePosixPath("/srv/photos") / "/etc/passwd")`),
    Q(B('متى يعمل الكود المخبأ في ملف pickle؟', 'When does code that is hidden in a pickle file run?'), [
      B('لحظة القراءة بـ `loads`', 'the moment that `loads` reads it'),
      B('عند أول استعمال للشيء', 'when the object is first used'),
      B('فقط إذا استدعيت دالة منه', 'only if you call a function of it'),
      B('فقط إذا كان الصنف عندك', 'only if you have its class')
    ], B('القراءة نفسها تستدعي ما تقوله الوصفة. لذلك لا يفيد أن تفحص الشيء بعدها.', 'Reading it already calls what the recipe says. So it does not help to check the object after that.')),
    T(B('القيمة نفسها تشبه قالباً. اكتب ما يطبعه الكود.\n\n```python\nfrom string import Template\nname = "$key"\nprint(Template("Hello $name").substitute(name=name, key="SECRET"))\n```', 'The value itself looks like a template. Write what the code prints.\n\n```python\nfrom string import Template\nname = "$key"\nprint(Template("Hello $name").substitute(name=name, key="SECRET"))\n```'), ['Hello $key'], B('‏`Template` تضع القيمة ولا تقرؤها من جديد. بقيت نصاً.', '`Template` puts the value in, and does not read it again. It stayed a text.'), {}, `from string import Template
name = "$key"
print(Template("Hello $name").substitute(name=name, key="SECRET"))`),
    Q(B('أين تحوّل `<` إلى `&lt;`؟', 'Where do you turn `<` into `&lt;`?'), [
      B('حين يدخل النص إلى الصفحة', 'when the text goes into the page'),
      B('حين يصل النص من الاستمارة', 'when the text arrives from the form'),
      B('قبل حفظه في قاعدة البيانات', 'before it is stored in the database'),
      B('في الأماكن الثلاثة، للاحتياط', 'at all three places, to be safe')
    ], B('الاسم نفسه يذهب أيضاً إلى Excel وإلى رسالة، وهناك `&lt;` خطأ. وإذا حوّلته مرتين يرى الناس `&amp;lt;`.', 'The same name also goes to Excel and into a message, where `&lt;` is wrong. And if you do it twice, people see `&amp;lt;`.')),
    Q(B('أفضل اسم على القرص لصورة أرسلها عميل؟', 'What is the best name on the disk for a photo that a customer has sent?'), [
      B('اسم عشوائي تصنعه الخدمة', 'a name by chance that the service makes'),
      B('اسم العميل بعد حذف `..` منه', 'the one of the customer without the `..`'),
      B('رقم الطلب، ثم اسم الملف', 'the number of the order, and then the name'),
      B('الاسم نفسه في مجلد لكل عميل', 'the same name, in a folder for each customer')
    ], B('لا شيء تفحصه، ولا اسمان يتصادمان، ولا أحد يخمّن رابط غيره. واسم العميل يبقى في الجدول للعرض.', 'There is nothing to check, no two names meet, and nobody guesses the link of somebody else. And the name by the customer stays in the table, to be shown.')),
    O(B('رتّب تشغيل أداة خارجية على ملف من عميل:', 'Put it in order: you run a tool from outside on a file by a customer.'), [
      B('احفظ الملف باسم من عندك', 'store the file under a name of yours'),
      B('ابنِ قائمة كلمات، وفيها `--` قبل الاسم', 'build a list of words, with a `--` before the name'),
      B('شغّلها بوقت محدود وبلا مفاتيح في البيئة', 'run it with a time limit, and with no keys in the environment'),
      B('افحص رقم النهاية', 'check the number that it ended with'),
      B('استعمل الناتج', 'use what came out')
    ], B('الاسم أولاً، لأن كل ما بعده أسهل معه. والناتج أخيراً، بعد أن تعرف أن الأداة نجحت.', 'The name comes first, as all the rest is easier with it. And the result comes last, after you know that the tool has worked.'))
  ]
};
