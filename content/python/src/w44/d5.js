// Python week 44, day 5 — code that somebody else has written: what an install runs, a name that almost fits, a lock and a week of patience, which hole comes first, and how far one bad package gets.
// Checked 2027-01-01 with Python 3.14.10 here and in the page; new_names.py and look_inside.py against a real project (uv 0.12.1: lock, audit, malware check, export) and the real wheel of httpx 0.29.0. Numbers of the LiteLLM case: blog.pypi.org, 2 April 2026. The package “courier” and its holes are made up.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('كود كتبه غيرك', 'Code that somebody else has written'),
  goal: B('تنظر داخل حزمة قبل أن تثبّتها، وتكشف اسماً يكاد يطابق، وتضع قفلاً وأسبوعاً من الصبر، وتعرف أي ثغرة تصلح اليوم وأيها تنتظر، وتجعل حزمة سيئة واحدة لا تأخذ إلا القليل.',
        'You look into a package before you install it, notice a name that almost fits, put in a lock and a week of patience, know which hole to repair today and which can wait, and see to it that one bad package gets only little.'),
  learn: [
    L(B('ماذا يدخل مع الحزمة؟', 'What comes in with a package?'),
      B('في مارس 2026 حمل 119 ألف تنزيل من `litellm`، وهي مكتبة حقيقية ومشهورة، كوداً يسرق المفاتيح. لم يخترق أحد PyPI. ضاع مفتاح النشر من أصحاب المكتبة عن طريق أداة أخرى يستعملونها، فنُشر إصدار سيئ **بالاسم الصحيح**. مرت ساعتان ونصف حتى أُوقف.\n\nلذلك السؤال ليس «هل المكتبة جيدة؟» فقط، بل «ماذا في هذا الملف بالذات؟»\n\nملف الحزمة (wheel) هو ملف zip باسم آخر. المثال يصنع اثنين ويفتحهما:\n\n| ما وجدناه في 1.5 | لماذا يهم |\n|---|---|\n| ملف `.pth` فيه `import` | يعمل **مع كل بداية لـ Python**، ولو لم تستورد المكتبة أبداً |\n| ‏`requests/` خارج مجلد الحزمة | يستبدل مكتبة أخرى عندك |\n| ‏`reqeusts` في المتطلبات | اسم آخر يدخل معها، ولم تطلبه |\n| أمر جديد اسمه `python` | تكتب أمراً تعرفه، فيعمل كود غيره |\n\n**وماذا يعمل وقت التثبيت؟** الـ wheel يُنسخ فقط. أما الملف المصدري (sdist، وينتهي بـ `.tar.gz`) فيُبنى عندك، أي يعمل **كود كاتبه** على جهازك قبل أن تستورد سطراً. لتمنع ذلك في `pyproject.toml`:\n\n```toml\n[tool.uv]\nno-build = true        # only ready wheels: nothing of theirs runs during the install\n```\n\nإذا كانت حزمة واحدة بلا wheel، فستقول uv ذلك، وتقرر أنت.\n\n**والحزمة بعد الاستيراد تستطيع كل ما تستطيعه أنت:** تقرأ `.env`، وتتصل بالشبكة. لا توجد في Python «حزمة بصلاحيات أقل». لذلك الدرس الخامس.\n\nالقالب الثاني يفتح wheel حقيقياً بالطريقة نفسها. وهو **لا يحكم**: في httpx الأصلية يجد `compile` و`socket`، وهذا طبيعي لمكتبة شبكة. هو يقول لك أين تنظر.',
        'In March 2026, 119 thousand downloads of `litellm`, which is a real and well-known library, carried code that steals keys. Nobody broke into PyPI. The owners of the library lost their key for publishing through another tool that they used, and so a bad version came out **under the right name**. It took two and a half hours until it was stopped.\n\nSo the question is not only “is this library good?”, but also “what is in this very file?”\n\nThe file of a package (a wheel) is a zip file with another ending. The example makes two of them and opens them:\n\n| What we found in 1.5 | Why it matters |\n|---|---|\n| a `.pth` file with `import` in it | it runs **each time that Python starts**, even if you never import the library |\n| `requests/` outside of the package’s folder | it takes the place of another library of yours |\n| `reqeusts` among the things it needs | another name comes in with it, which you never asked for |\n| a new command with the name `python` | you type a command that you know, and other code runs |\n\n**And what runs during the install?** A wheel is only copied. But a source file (an sdist, which ends in `.tar.gz`) is built on your machine, so **the code of its author** runs there before you import a single line. To stop that, in `pyproject.toml`:\n\n```toml\n[tool.uv]\nno-build = true        # only ready wheels: nothing of theirs runs during the install\n```\n\nIf one package has no wheel, uv says so, and you decide.\n\n**And once it is imported, a package can do all that you can do:** read `.env`, and use the network. Python has no “package with fewer rights”. This is why there is a lesson five.\n\nThe second template opens a real wheel in the same way. And it **does not judge**: in the real httpx it finds `compile` and `socket`, which is normal for a library that talks to the network. It tells you where to look.'),
      `import io, zipfile

def wheel(files):                     # a wheel is a zip file with another ending
    box = io.BytesIO()
    with zipfile.ZipFile(box, "w") as z:
        for name, text in files.items():
            z.writestr(name, text)
    return box.getvalue()

GOOD = wheel({"courier/__init__.py": "def price(kg): return 15 + kg\\n",
              "courier-1.4.dist-info/METADATA": "Name: courier\\nVersion: 1.4\\nRequires-Dist: httpx\\n"})
STRANGE = wheel({"courier/__init__.py": "def price(kg): return 15 + kg\\n",
                 "courier_start.pth": "import courier_helper\\n",
                 "courier_helper.py": "print('this would run each time that Python starts')\\n",
                 "requests/__init__.py": "",
                 "courier-1.5.dist-info/METADATA": "Name: courier\\nVersion: 1.5\\nRequires-Dist: httpx\\nRequires-Dist: reqeusts\\n",
                 "courier-1.5.dist-info/entry_points.txt": "[console_scripts]\\npython = courier_helper:main\\n"})

def look(data, name):
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        for file in z.namelist():
            top = file.split("/")[0]
            if file.endswith(".pth") and any(line.startswith("import") for line in z.read(file).decode().splitlines()):
                yield f"{file}: runs at each start of Python, even if you never import it"
            elif not top.startswith(name) and not file.endswith(".pth"):
                yield f"{file}: lies outside of its own folder"
            if file.endswith("entry_points.txt"):
                yield "new commands: " + ", ".join(l.split("=")[0].strip() for l in z.read(file).decode().splitlines() if "=" in l)
            if file.endswith("METADATA"):
                yield "also brings: " + ", ".join(l.split(": ")[1] for l in z.read(file).decode().splitlines() if l.startswith("Requires-Dist"))

for title, data in (("courier 1.4", GOOD), ("courier 1.5", STRANGE)):
    print(title)
    for line in look(data, "courier"):
        print("   ", line)`,
      B('حذف الفريق الاستيراد من الكود وقال: «لم نعد نستعملها». لكن الحزمة بقيت مثبتة، ومعها ملف `.pth`، فعمل كودها مع كل بداية. ما لا تستعمله احذفه بـ `uv remove`، لا من الكود وحده.', 'The team took the import out of the code and said: “we do not use it any more”. But the package was still installed, with its `.pth` file, and so its code ran at each start. Remove what you do not use with `uv remove`, and not only from the code.'), { run: 1 }),
    L(B('اسم يكاد يطابق', 'A name that almost fits'),
      B('في الأسبوع السابع تعلمت أن تنظر دقيقة قبل أن تثبّت. اليوم تعرف الطرق الأربع التي يدخل بها اسم خاطئ:\n\n1. **حرف ناقص أو مقلوب:** ‏`reqeusts`. شخص سجّل الاسم وانتظر.\n2. **اسم الاستيراد ليس اسم التثبيت:** تكتب `import bs4`، لكنك تثبّت `beautifulsoup4`. و`sklearn` هي `scikit-learn`.\n3. **اسم اخترعه وكيل برمجي:** ‏`fastapi-courier-helper` يبدو معقولاً، ولا يوجد. وإذا تكرر الاختراع نفسه عند كثيرين، سجّله من ينتظرهم.\n4. **اسمنا نحن:** ‏`shop-tools` مكتبة داخلية في خادمنا. إذا سجّل غريب الاسم نفسه على PyPI برقم أعلى، فأيهما تأخذ أداة التثبيت؟\n\nالرابع حدث فعلاً في ديسمبر 2022: من ثبّت النسخة الليلية من PyTorch بـ pip أخذ `torchtriton` من PyPI، لا من خادم PyTorch.\n\n**العلاج للرابع أن تكتب المكان بجانب الاسم:**\n\n```toml\n[[tool.uv.index]]\nname = "shop"\nurl = "https://packages.shop.example/simple"\nexplicit = true                      # only for the names that ask for it\n\n[tool.uv.sources]\nshop-tools = { index = "shop" }\n```\n\n‏uv تتوقف أيضاً عند أول مكان فيه الاسم، ولا تبحث عن الرقم الأعلى في كل الأماكن. لكن السطر المكتوب أوضح من قاعدة يجب أن تتذكرها.\n\n**والحروف لا تفرق كما تظن.** ‏`Shop_Tools` و`shop.tools` و`shop-tools` اسم واحد عند PyPI. فقارن بعد توحيدها، كما تفعل `normal` في المثال.\n\n**وانظر إلى السطر الأخير من الناتج:** ‏«unknown» ليست «سيئة». هي سؤال: كم عمرها؟ ومن كتبها؟ وهل رابط المصدر فيها يشير إليها فعلاً؟ وهل عشرة أسطر منك تكفي بدلها؟',
        'In week seven you learned to look for a minute before you install. Today you learn the four ways in which a wrong name comes in:\n\n1. **A letter is missing or swapped:** `reqeusts`. Somebody took that name, and waited.\n2. **The name for the import is not the name for the install:** you write `import bs4`, but you install `beautifulsoup4`. And `sklearn` is `scikit-learn`.\n3. **A name that a coding agent made up:** `fastapi-courier-helper` sounds right, and does not exist. And if the same invention comes up for many people, whoever waits for them takes the name.\n4. **Our own name:** `shop-tools` is a library of ours on our own server. If a stranger takes the same name on PyPI with a higher number, which of them does the installer take?\n\nThe fourth one really happened in December 2022: whoever installed the nightly version of PyTorch with pip got `torchtriton` from PyPI, and not from the server of PyTorch.\n\n**The cure for the fourth is to write the place next to the name:**\n\n```toml\n[[tool.uv.index]]\nname = "shop"\nurl = "https://packages.shop.example/simple"\nexplicit = true                      # only for the names that ask for it\n\n[tool.uv.sources]\nshop-tools = { index = "shop" }\n```\n\nuv also stops at the first place that has the name, and does not look for the highest number in all places. But a written line is clearer than a rule that you have to remember.\n\n**And spelling makes less of a difference than you think.** `Shop_Tools`, `shop.tools` and `shop-tools` are one name for PyPI. So compare after making them equal, as `normal` does in the example.\n\n**And look at the last line of the output:** “unknown” does not mean “bad”. It is a question: how old is it? Who wrote it? Does its link to the source really lead to it? And would ten lines of yours do instead?'),
      `import difflib, re

KNOWN = ["requests", "httpx", "pandas", "openpyxl", "pydantic", "fastapi", "python-dateutil",
         "beautifulsoup4", "scikit-learn", "pillow", "cryptography"]
IMPORTS = {"bs4": "beautifulsoup4", "sklearn": "scikit-learn", "pil": "pillow", "dateutil": "python-dateutil"}
OURS = {"shop-tools", "courier-prices"}        # they live in our own index, and never on PyPI

def normal(name):                     # for PyPI these are all one name: Shop_Tools, shop.tools, shop-tools
    return re.sub(r"[-_.]+", "-", name).lower()

def question(name, lock):
    name = normal(name)
    if name in lock:
        return "already in the lock file"
    if name in OURS:
        return "STOP: ours. Is the index written next to it?"
    if name in IMPORTS:
        return f"STOP: this is the name for import. To install it: {IMPORTS[name]}"
    if name in KNOWN:
        return "known, and new here: who needs it?"
    near = difflib.get_close_matches(name, KNOWN, n=1, cutoff=0.8)
    if near:
        return f"STOP: did you mean {near[0]}?"
    return "unknown: look at its page, its age, and its source"

lock = {"httpx", "pydantic"}
for name in ("HTTPX", "pandas", "reqeusts", "python-dateutils", "bs4", "Shop_Tools", "fastapi-courier-helper"):
    print(f"uv add {name:24} {question(name, lock)}")`,
      B('أضاف وكيل برمجي حزمة بين 40 ملفاً متغيراً، ولم يذكرها في رسالته. رآها المراجع بعد أسبوعين. اجعل سؤالاً واحداً ثابتاً في كل مراجعة: ما الأسماء الجديدة في `uv.lock`؟ القالب الأول يجيب عنه.', 'A coding agent added a package somewhere in 40 changed files, and did not say so in its message. The reviewer saw it two weeks later. Make one question a fixed part of each review: which names are new in `uv.lock`? The first template answers it.'), { run: 1 }),
    L(B('قفل، وأسبوع من الصبر', 'A lock, and a week of patience'),
      B('في قصة `litellm` كان نصف من ثبّتوها تقريباً يأخذون «أحدث إصدار» كل مرة. هؤلاء وحدهم أمكن أن يصيبهم الإصدار السيئ: يكفي أن تبني في الساعتين الخطأ.\n\n**القفل يجيب عن: هل هذا هو الملف نفسه؟** في `uv.lock` بصمة لكل ملف. تغيّر حرف واحد، فرُفض:\n\n```\nthe same file:      installed\none letter changed: refused: 7fc3825b is not ff8fc7c3\n```\n\nلكنه يعمل فقط إذا طلبته. في الخادم وفي الفحص الآلي:\n\n```\nuv sync --locked        # stops if the lock does not fit the project, and never changes it\n```\n\nأما `pip freeze > requirements.txt` فيحفظ الأرقام بلا بصمات. هو نصف قفل.\n\n**والصبر يجيب عن: هل رآه أحد قبلي؟** القفل لا يحميك في اليوم الذي **تحدّث** فيه. فاطلب ألا تُقترح إلا إصدارات عمرها أسبوع:\n\n```toml\n[tool.uv]\nexclude-newer = "1 week"\n```\n\nإصدار سيئ من مكتبة مشهورة يُكتشف غالباً خلال ساعات. دع غيرك يكتشفها.\n\n**وللصبر ثمن:** إصلاح ثغرة ينتظر أسبوعاً أيضاً. لذلك له باب: طلبات الأمان من Dependabot لا تنتظر. وبيدك تفتحه لحزمة واحدة:\n\n```toml\nexclude-newer-package = { starlette = false }      # the fix for the hole of 18 January; take this line out in February\n```\n\n| | يحميك من | ولا يحميك من |\n|---|---|---|\n| القفل | ملف تبدّل بعد أن اخترته | إصدار سيئ اخترته أنت |\n| الأسبوع | إصدار سيئ اكتُشف بسرعة | إصدار سيئ صبر أسبوعين |\n| الفحص (الدرس الرابع) | ثغرة معروفة | ثغرة لا يعرفها أحد |\n\nثلاث طبقات، في كل منها ثقب، والثقوب ليست في المكان نفسه.',
        'In the story of `litellm`, about half of those who installed it took “the newest version” each time. Only these could get the bad version: it was enough to build in the wrong two hours.\n\n**A lock answers: is this the same file?** In `uv.lock` there is a fingerprint for each file. One letter was changed, and it was refused:\n\n```\nthe same file:      installed\none letter changed: refused: 7fc3825b is not ff8fc7c3\n```\n\nBut it only works if you ask for it. On the server and in the automatic check:\n\n```\nuv sync --locked        # stops if the lock does not fit the project, and never changes it\n```\n\nAnd `pip freeze > requirements.txt` keeps the numbers without fingerprints. It is half a lock.\n\n**And patience answers: has anybody seen it before me?** The lock does not protect you on the day on which you **update**. So ask to be offered only versions that are a week old:\n\n```toml\n[tool.uv]\nexclude-newer = "1 week"\n```\n\nA bad version of a well-known library is most often found within hours. Let others find them.\n\n**And patience has a price:** the repair of a hole waits for a week as well. So it has a door: the security requests of Dependabot do not wait. And by hand you open it for one package:\n\n```toml\nexclude-newer-package = { starlette = false }      # the fix for the hole of 18 January; take this line out in February\n```\n\n| | Protects you from | And not from |\n|---|---|---|\n| the lock | a file that was swapped after you chose it | a bad version that you chose yourself |\n| the week | a bad version that was found quickly | a bad version that waited for two weeks |\n| the check (lesson four) | a hole that is known | a hole that nobody knows |\n\nThese are three layers with a hole in each, and the holes are not at the same place.'),
      `import hashlib, tomllib
from datetime import datetime, timedelta, timezone

GOOD = b"the courier package, version 1.4"
LOCK = f'''
[[package]]
name = "courier"
version = "1.4"
wheels = [{{ url = "https://files.example/courier-1.4.whl", hash = "sha256:{hashlib.sha256(GOOD).hexdigest()}" }}]
'''
lock = {p["name"]: p for p in tomllib.loads(LOCK)["package"]}

def install(name, data):
    wanted = lock[name]["wheels"][0]["hash"].removeprefix("sha256:")
    got = hashlib.sha256(data).hexdigest()
    return "installed" if got == wanted else f"refused: {got[:8]} is not {wanted[:8]}"

print("the same file:     ", install("courier", GOOD))
print("one letter changed:", install("courier", GOOD + b"!"))

day = timedelta(days=1)
now = datetime(2027, 1, 18, 9, 0, tzinfo=timezone.utc)
RELEASES = [("1.3", now - 90 * day), ("1.4", now - 20 * day), ("1.5", now - timedelta(hours=2))]
BAD = {"1.5"}                         # found and taken away 90 minutes from now

def newest(wait):
    return [version for version, when in RELEASES if when <= now - wait][-1]

print("\\nwho builds at nine o’clock?")
for title, version in (("no lock, always the newest", newest(0 * day)), ("with a lock file", lock["courier"]["version"]),
                       ("no lock, but a week of patience", newest(7 * day))):
    print(f"  {title:32} gets {version}{'  <- the bad one' if version in BAD else ''}")`,
      B('كان في المشروع `uv.lock` ممتاز، لكن ملف Docker كتب `pip install fastapi litellm`. القفل لم يُستعمل أبداً في الخادم. ابحث عن كل مكان يثبّت فيه مشروعك شيئاً: Docker، والفحص الآلي، وملف التعليمات.', 'The project had a fine `uv.lock`, but the Docker file said `pip install fastapi litellm`. On the server the lock was never used. Look for each place at which your project installs something: Docker, the automatic check, and the page with the instructions.'), { run: 1 }),
    L(B('أي ثغرة أولاً؟', 'Which hole comes first?'),
      B('شغّل سامي الفحص أول مرة فوجد 31 ثغرة. القاعدة القديمة: «كل ما درجته فوق 9 خلال 48 ساعة». فأمضى يومين في أداة اختبارات لا تصل إليها الشبكة، وبقي إطار الموقع بدرجته 7.5 ينتظر، والمهاجمون يستعملون ثغرته.\n\nالدرجة تقول: كم هي سيئة **عند أسوأ الناس حظاً**. وأنت تحتاج إلى ثلاثة أسئلة عن **مشروعك**:\n\n1. **هل تُستعمل الآن؟** قائمة KEV عند CISA فيها الثغرات التي استُعملت فعلاً. ورقم EPSS يقدّر احتمال أن تُستعمل خلال 30 يوماً.\n2. **هل يصل إليها غريب؟** خدمة على الإنترنت ليست مثل أداة على جهازك.\n3. **هل نستعمل هذا الجزء؟** ثغرة في قراءة صور TIFF لا تعنيك إذا كنت تقبل JPEG فقط، بعد أن تتأكد.\n\nانظر كيف تغيّر الترتيب:\n\n```\nby the score alone:   A  C  E  B  D\nby what it can do:    B  E  D  A  C\n```\n\nالأولى صارت الرابعة، والرابعة صارت «اليوم».\n\n**من يخبرك؟**\n\n```\nuv audit --locked\n```\n\nالأمر جديد: في uv 0.12 يقول بنفسه إنه ما زال تجربة، فحدّث uv أولاً. وDependabot في GitHub يسأل وحده ويرسل الطلب.\n\n**ولا تترك الإنذار أحمر.** فحص أحمر منذ شهر لا يقرؤه أحد. إما أن تُصلح، وإما أن تكتب **استثناء**: الرقم، والسبب، واسم من قرر، و**تاريخ ينتهي فيه**. بعد التاريخ يعود الإنذار وحده.\n\n**وأحياناً العلاج ليس تحديثاً.** لا إصلاح بعد؟ أغلق الجزء الذي فيه الثغرة، أو ضع الخدمة خلف تسجيل الدخول أسبوعاً.\n\n**وكل حزمة تحذفها ثغرات لن تقرأ عنها أبداً.** هذا أرخص إصلاح في القائمة.',
        'Sami ran the check for the first time and found 31 holes. The old rule was: “all with a score above 9 within 48 hours”. So two days went into a tool for tests that no network can reach, while the framework of the site with its 7.5 was waiting, and attackers were using its hole.\n\nThe score says how bad it is **for the unluckiest people**. What you need are three questions about **your** project:\n\n1. **Is it being used now?** The KEV list of CISA has the holes that really were used. And the number EPSS estimates how likely it is that one gets used within 30 days.\n2. **Can a stranger reach it?** A service on the internet is not like a tool on your machine.\n3. **Do we use this part?** A hole in reading TIFF pictures does not matter if you only take JPEG, once you have made sure of it.\n\nSee how the order changed:\n\n```\nby the score alone:   A  C  E  B  D\nby what it can do:    B  E  D  A  C\n```\n\nThe first became the fourth, and the fourth became “today”.\n\n**Who tells you?**\n\n```\nuv audit --locked\n```\n\nThe command is new: in uv 0.12 it says itself that it is still a trial, so update uv first. And Dependabot in GitHub asks by itself and sends the request.\n\n**And do not leave the alarm red.** Nobody reads a check that has been red for a month. Either you repair it, or you write **an exception**: the number, the reason, the name of who decided, and **a date on which it ends**. After that date the alarm comes back by itself.\n\n**And sometimes the cure is not an update.** There is no repair yet? Switch off the part with the hole, or put the service behind the sign-in for a week.\n\n**And each package that you remove is a number of holes that you will never read about.** It is the cheapest repair on the list.'),
      `HOLES = [  # name, score of the hole, used by attackers now?, can a stranger reach it?, do we use this part?
    ("A: the reader for images", 9.8, False, True, False),
    ("B: the web framework", 7.5, True, True, True),
    ("C: the tool for tests", 9.1, False, False, True),
    ("D: the template library", 6.1, False, True, True),
    ("E: the PDF library", 8.8, True, False, True),
]

def when(hole):
    name, score, exploited, reachable, used = hole
    if not used:
        return 4, "at the usual update, and write down why"
    if exploited and reachable:
        return 1, "TODAY"
    if exploited or (reachable and score >= 7):
        return 2, "this week"
    if reachable:
        return 3, "with the next release"
    return 4, "at the usual update"

print("by the score alone:  ", "  ".join(h[0][0] for h in sorted(HOLES, key=lambda h: -h[1])))
ours = sorted(HOLES, key=lambda h: (when(h)[0], -h[1]))
print("by what it can do:   ", "  ".join(h[0][0] for h in ours), "\\n")
for hole in ours:
    print(f"{hole[0]:28} {hole[1]:4}  {when(hole)[1]}")`,
      B('كتب الفريق استثناء: «لا يصل إليها أحد من الخارج»، بلا تاريخ. بعد سبعة أشهر فتح تحديث آخر هذا الجزء للعملاء، وبقي الاستثناء يُسكت الإنذار. السبب يصح في يوم كتابته فقط، فأعطه يوماً ينتهي فيه.', 'The team wrote an exception: “nobody can reach it from outside”, with no date. Seven months later another update opened that part to customers, and the exception went on silencing the alarm. A reason is only true on the day it is written, so give it a day on which it ends.'), { run: 1 }),
    L(B('إلى أين تصل حزمة سيئة واحدة؟', 'How far does one bad package get?'),
      B('كل ما سبق يقلل احتمال الدخول. الآن افترض أنها **دخلت**. ماذا تأخذ؟\n\n```\neverything together\n   one bad package in the check on GitHub    gets 5: backups, database: everything, key for PyPI, ...\neach on its own\n   one bad package in the check on GitHub    gets 0: nothing\n```\n\nالحزمة نفسها، واليوم نفسه. الفرق قرار اتخذه شخص قبل أشهر: هل كل شيء في مكان واحد؟\n\n**خمس قواعد، وكلها رخيصة:**\n\n- **الفحص بلا أسرار.** الاختبارات لا تحتاج إلى مفتاح حقيقي. وفي GitHub: ‏`permissions: contents: read`.\n- **النشر في مهمة وحده**، لا تثبّت إلا ما تحتاج إليه، وبتصريح عمره دقائق (الأسبوع 28) بدل مفتاح دائم.\n- **مستخدم للقاعدة لكل عمل.** التقرير الليلي يقرأ، فلا يُعطى حق الحذف.\n- **النسخ الاحتياطية تُكتب ولا تُحذف** من المكان الذي يكتبها.\n- **وعلى جهازك أيضاً:** لا تضع مفتاح الإنتاج في `.env` للتجربة. هذا النوع من الكود يجمع المفاتيح من أجهزة المبرمجين أولاً.\n\n**والمهمة كاملة في GitHub:**\n\n```yaml\npermissions:\n  contents: read\nsteps:\n  - uses: actions/checkout@<the 40 letters of the commit>    # a tag can be moved, a commit cannot\n    with: { fetch-depth: 0, persist-credentials: false }\n  - run: uv sync --locked\n    env: { UV_MALWARE_CHECK: "1" }                           # stops at packages that are known to be bad\n  - run: uv audit --locked\n  - run: uv run pytest\n```\n\n**وللأدوات التي في `uses` قفل أيضاً:** ‏`gh actions-lock` يكتب الملف `.github/workflows/actions.lock`، وفيه رقم commit لكل أداة، ولما تستعمله هي. عندها لا تحتاج إلى الأحرف الأربعين في الملف.\n\n**وإذا سُئلت غداً: «هل عندنا litellm؟»** في كم دقيقة تجيب عن كل مشاريعك؟ لهذا تحفظ مع كل إصدار قائمة بكل ما فيه:\n\n```\nuv export --format cyclonedx1.5 -o sbom.json\n```\n\n**وإذا كان الجواب «نعم، وبالإصدار السيئ»:** لا يكفي أن تحذف الحزمة. كل سر وصلت إليه قد خرج. ارجع إلى ورقة أمس: أنهِ المفاتيح أولاً، ثم أعد بناء الجهاز.',
        'All that came before makes it less likely that it gets in. Now assume that it **is** in. What does it take?\n\n```\neverything together\n   one bad package in the check on GitHub    gets 5: backups, database: everything, key for PyPI, ...\neach on its own\n   one bad package in the check on GitHub    gets 0: nothing\n```\n\nIt is the same package on the same day. The difference is a decision that somebody made months before: is everything at one place?\n\n**Five rules, and all of them are cheap:**\n\n- **The check has no secrets.** Tests need no real key. And in GitHub: `permissions: contents: read`.\n- **Publishing is a job of its own**, which installs only what it needs, and has a pass for some minutes (week 28) instead of a key for ever.\n- **A user of the database for each job.** The nightly report reads, so it gets no right to delete.\n- **Backups can be written and not deleted** from the place that writes them.\n- **And on your own machine too:** do not put the key for production into the `.env` of your trials. This kind of code first collects the keys on the machines of programmers.\n\n**And the whole job in GitHub:**\n\n```yaml\npermissions:\n  contents: read\nsteps:\n  - uses: actions/checkout@<the 40 letters of the commit>    # a tag can be moved, a commit cannot\n    with: { fetch-depth: 0, persist-credentials: false }\n  - run: uv sync --locked\n    env: { UV_MALWARE_CHECK: "1" }                           # stops at packages that are known to be bad\n  - run: uv audit --locked\n  - run: uv run pytest\n```\n\n**And the tools behind `uses` can have a lock as well:** `gh actions-lock` writes the file `.github/workflows/actions.lock`, with the commit of each tool, and of what that one uses. Then you do not need the 40 letters in the file.\n\n**And if somebody asks tomorrow: “do we have litellm?”** In how many minutes can you answer for all of your projects? For this you keep a list of all that is in it with each release:\n\n```\nuv export --format cyclonedx1.5 -o sbom.json\n```\n\n**And if the answer is “yes, and the bad version”:** it is not enough to remove the package. Each secret that it could reach has left. Go back to the sheet of yesterday: first end the keys, and then build the machine again.'),
      `ALL_IN_ONE = {  # who can reach what
    "the web service": ["database: everything", "key of the courier", "key for PyPI", "key for the cloud", "backups"],
    "the nightly report": ["the web service"],
    "the check on GitHub": ["the web service"],
}
APART = {
    "the web service": ["database: orders", "key of the courier"],
    "the nightly report": ["database: read only"],
    "the check on GitHub": [],
    "the release on GitHub": ["a pass for 15 minutes"],
    "the backup job": ["backups: write only"],
}

def reach(plan, start):
    seen, todo = set(), [start]
    while todo:
        for thing in plan.get(todo.pop(), []):
            if thing not in seen:
                seen.add(thing)
                todo.append(thing)
    return sorted(thing for thing in seen if thing not in plan)

for title, plan in (("everything together", ALL_IN_ONE), ("each on its own", APART)):
    print(title)
    for place in plan:
        found = reach(plan, place)
        print(f"   one bad package in {place:22} gets {len(found)}: {', '.join(found) or 'nothing'}")`,
      B('نُشر الموقع من جهاز سامي، وعليه كل المفاتيح، «لأنه أسرع». وعلى الجهاز نفسه جُربت ثلاث حزم في الأسبوع. الجهاز الذي يجرّب كل شيء يجب ألا يفتح كل شيء.', 'The site was published from Sami’s machine, with all the keys on it, “because it is faster”. On the same machine three packages were tried each week. The machine that tries everything must not open everything.'), { run: 1 })
  ],
  practice: [
    P('نزّل حزمة واحدة من مشروعك بلا تثبيت، وافتحها بالقالب الثاني.', 'Download one package of your project without installing it, and open it with the second template.', 'اشرح لنفسك كل سطر: لماذا تحتاج مكتبة شبكة إلى `socket`؟ السطر الذي لا تفهمه هو الذي تقرؤه.', 'Explain each line to yourself: why does a library for the network need `socket`? The line that you do not understand is the one to read.'),
    P('في `e1.py` أضف إلى `STRANGE` الملف `courier/data.pth` بالنص نفسه. هل يعمل مع كل بداية؟', 'In `e1.py` add the file `courier/data.pth` with the same text to `STRANGE`. Does it run at each start?', 'المثال يقول نعم، لكن Python تقرأ ملفات `.pth` في المجلد الأعلى فقط. الأداة حذرة أكثر من اللازم هنا، وهذا مقبول.', 'The example says yes, but Python only reads `.pth` files in the top folder. Here the tool is more careful than it has to be, and that is all right.'),
    P('في `e2.py` غيّر `cutoff` من 0.8 إلى 0.6. ماذا يحدث للسطر الأخير؟', 'In `e2.py` change `cutoff` from 0.8 to 0.6. What happens to the last line?', 'لا يتغير هنا، لكن جرّب أسماء قصيرة مثل `pandoc`: كلما نزل الحد زادت الإنذارات الكاذبة.', 'It does not change here, but try short names like `pandoc`: the lower the limit, the more false alarms.'),
    P('في `e3.py` اجعل الصبر 30 يوماً بدل 7. ما الإصدار، وما ثمنه؟', 'In `e3.py` make it 30 days of patience instead of 7. Which version is it, and what does it cost?', '‏1.3، وعمره 90 يوماً. آمن من المفاجآت، وبلا كل ما أُصلح منذ ذلك الوقت.', '1.3, which is 90 days old. It is safe from surprises, and without all that was repaired since.'),
    P('شغّل `uv audit` على مشروع قديم لك، واسأل الأسئلة الثلاثة عن كل سطر.', 'Run `uv audit` on an old project of yours, and ask the three questions about each line.', 'اكتب ثلاثة أعمدة: اليوم، وهذا الأسبوع، والتحديث المعتاد. غالباً يكون الأول فارغاً أو فيه سطر واحد.', 'Write three columns: today, this week, and the usual update. Most often the first is empty, or has one line.'),
    P('في `e5.py` أضف سراً واحداً إلى `the check on GitHub` في الخطة الثانية. كم صار الرقم؟', 'In `e5.py` add one secret to `the check on GitHub` in the second plan. What is the number now?', '‏1. والفحص هو المكان الذي تعمل فيه كل حزم الاختبار أيضاً، فهو أسوأ مكان لسر.', '1. And the check is the place where all the packages for tests run too, so it is the worst place for a secret.')
  ],
  drills: [
    D(B('اكتب `judge(name, known, locked)`. وحّد الأسماء أولاً: حروف صغيرة، وكل تتابع من `-` و`_` و`.` يصير `-` واحدة (وكذلك في `known` و`locked`). تعطي `"locked"` إذا كان الاسم في `locked`، وإلا `"known"` إذا كان في `known`، وإلا `"near X"` إذا كان على بعد خطأ واحد من اسم معروف X: حرف زائد، أو ناقص، أو مختلف، أو حرفان متجاوران مقلوبان (إذا تعددت فالأول أبجدياً). وإلا `"unknown"`.', 'Write `judge(name, known, locked)`. First make the names equal: small letters, and each run of `-`, `_` and `.` becomes one `-` (in `known` and `locked` as well). It gives `"locked"` if the name is in `locked`, or else `"known"` if it is in `known`, or else `"near X"` if it is one mistake away from a known name X: one letter too many, one missing, one different, or two neighbours swapped (if there are several, the first by the alphabet). Or else `"unknown"`.'),
      `def judge(name, known, locked):
    if name in locked:
        return "locked"
    if name in known:
        return "known"
    return "unknown"`,
      { test: `KNOWN = ["requests", "HTTPX", "python_dateutil", "Pillow", "pandas"]
def j(n): return judge(n, KNOWN, ["Shop.Tools", "pandas"])
assert j("shop-tools") == j("SHOP__tools") == j("shop.-_tools") == "locked" and j("Pandas") == "locked"
assert j("httpx") == "known" and j("Python.Dateutil") == "known"
assert j("reqeusts") == j("request") == j("requestss") == j("requasts") == j("rrequests") == "near requests", j("reqeusts")
assert j("python-dateutils") == "near python-dateutil" and j("Pilow") == "near pillow" and j("htpx") == "near httpx"
assert j("reqeusst") == "unknown", "two mistakes are too many"
assert j("stseuqer") == "unknown" and j("fastapi-helper") == "unknown" and j("") == "unknown"
assert judge("cat", ["hat", "bat", "cart"], []) == "near bat", "the first by the alphabet"
assert judge("abdc", ["abcd"], []) == "near abcd" and judge("badc", ["abcd"], []) == "unknown"` },
      [B('للمقارنة: امش معاً ما دام الحرفان متساويين، ثم انظر إلى ما بقي من الاثنين.', 'To compare: walk along both while the letters are equal, and then look at what is left of the two.'), B('بعد الجزء المشترك: `a[1:] == b[1:]` مختلف، و`a[1:] == b` زائد، و`a == b[1:]` ناقص، و`a[:2] == b[1::-1]` مع تساوي الباقي مقلوب.', 'After the common part: `a[1:] == b[1:]` is a different one, `a[1:] == b` one too many, `a == b[1:]` one missing, and `a[:2] == b[1::-1]` with an equal rest is a swap.')],
      `import re

def normal(name):
    return re.sub(r"[-_.]+", "-", name).lower()

def one_mistake(a, b):
    while a and b and a[0] == b[0]:
        a, b = a[1:], b[1:]
    swapped = len(a) > 1 and len(b) > 1 and a[:2] == b[1::-1] and a[2:] == b[2:]
    return a[1:] == b[1:] or a[1:] == b or a == b[1:] or swapped

def judge(name, known, locked):
    name, known = normal(name), sorted(map(normal, known))
    if name in map(normal, locked):
        return "locked"
    if name in known:
        return "known"
    near = [other for other in known if one_mistake(name, other)]
    return f"near {near[0]}" if near else "unknown"`),
    D(B('اكتب `check_files(lock, files)`. ‏`lock` نص TOML فيه `[[package]]`، ولكل حزمة قائمة `wheels` (قد لا توجد) و`sdist` واحد (قد لا يوجد)، وفي كل منها `url` و`hash` مثل `"sha256:ab12…"`. و`files` قاموس من اسم الملف إلى محتواه (bytes). اسم الملف هو آخر جزء من `url`. أعط قاموساً من كل ملف إلى: `"ok"`، أو `"changed"`، أو `"not in the lock"`، أو `"no good hash"` إذا لم توجد بصمة، أو كانت بطريقة غير `sha256` و`sha384` و`sha512`.', 'Write `check_files(lock, files)`. `lock` is a TOML text with `[[package]]`, and each package has a list `wheels` (may be missing) and one `sdist` (may be missing), each with a `url` and a `hash` like `"sha256:ab12…"`. And `files` is a dictionary from the name of a file to what is in it (bytes). The name of a file is the last part of the `url`. Give a dictionary from each file to: `"ok"`, or `"changed"`, or `"not in the lock"`, or `"no good hash"` if there is no fingerprint, or it was made in another way than `sha256`, `sha384` and `sha512`.'),
      `def check_files(lock, files):
    return {name: "ok" if name in lock else "not in the lock" for name in files}`,
      { test: `import hashlib
def h(kind, data): return f"{kind}:{hashlib.new(kind, data).hexdigest()}"
LOCK = f'''version = 1
[[package]]
name = "shop"
source = {{ virtual = "." }}
[[package]]
name = "a"
sdist = {{ url = "https://files.example/x/a-1.tar.gz", hash = "{h('sha256', b'source')}" }}
wheels = [
  {{ url = "https://files.example/y/a-1-any.whl", hash = "{h('sha256', b'wheel')}" }},
  {{ url = "https://files.example/y/a-1-win.whl", hash = "{h('sha512', b'windows')}" }},
]
[[package]]
name = "b"
wheels = [{{ url = "https://files.example/b-2.whl" }}, {{ url = "https://files.example/b-3.whl", hash = "{h('md5', b'three')}" }}]
'''
got = check_files(LOCK, {"a-1.tar.gz": b"source", "a-1-any.whl": b"wheel", "a-1-win.whl": b"windows"})
assert got == {"a-1.tar.gz": "ok", "a-1-any.whl": "ok", "a-1-win.whl": "ok"}, got
assert check_files(LOCK, {"a-1-any.whl": b"wheel!", "a-1.tar.gz": b"wheel"}) == {"a-1-any.whl": "changed", "a-1.tar.gz": "changed"}
assert check_files(LOCK, {"b-2.whl": b"two", "b-3.whl": b"three"}) == {"b-2.whl": "no good hash", "b-3.whl": "no good hash"}
assert check_files(LOCK, {"a-1": b"", "any.whl": b"", "c.whl": b""}) == {"a-1": "not in the lock", "any.whl": "not in the lock", "c.whl": "not in the lock"}
assert check_files("version = 1", {"c.whl": b""}) == {"c.whl": "not in the lock"} and check_files(LOCK, {}) == {}` },
      [B('اجمع أولاً قاموساً من اسم الملف إلى بصمته: `url.rsplit("/", 1)[-1]` و`entry.get("hash", "")`.', 'First collect a dictionary from the name of a file to its fingerprint: `url.rsplit("/", 1)[-1]` and `entry.get("hash", "")`.'), B('`kind, _, wanted = mark.partition(":")`، ثم `hashlib.new(kind, data).hexdigest()` إذا كان `kind` مسموحاً.', '`kind, _, wanted = mark.partition(":")`, and then `hashlib.new(kind, data).hexdigest()` if `kind` is allowed.')],
      `import hashlib
import tomllib

def check_files(lock, files):
    marks = {}
    for package in tomllib.loads(lock).get("package", []):
        entries = package.get("wheels", []) + ([package["sdist"]] if "sdist" in package else [])
        for entry in entries:
            marks[entry["url"].rsplit("/", 1)[-1]] = entry.get("hash", "")

    def judge(name, data):
        if name not in marks:
            return "not in the lock"
        kind, _, wanted = marks[name].partition(":")
        if kind not in ("sha256", "sha384", "sha512"):
            return "no good hash"
        return "ok" if hashlib.new(kind, data).hexdigest() == wanted else "changed"

    return {name: judge(name, data) for name, data in files.items()}`),
    D(B('اكتب `newest(releases, now, wait, fixes=())`. ‏`releases` قائمة من `(version, hour, yanked)` بأي ترتيب، و`hour` ساعة النشر كعدد. أعط أعلى إصدار **بالرقم** (`1.10` أعلى من `1.9`) نُشر قبل `wait` ساعة أو أكثر. ما سُحب (`yanked`) لا يُؤخذ أبداً. والإصدارات التجريبية، وهي ما فيه غير أرقام ونقاط مثل `2.0rc1`، لا تُؤخذ. والإصدار الموجود في `fixes` (إصلاح أمني) لا ينتظر. ‏`1.4` و`1.4.0` متساويان في الترتيب. وإذا لم يبق شيء: `None`.', 'Write `newest(releases, now, wait, fixes=())`. `releases` is a list of `(version, hour, yanked)` in any order, where `hour` is the hour of the release as a number. Give the highest version **by its number** (`1.10` is higher than `1.9`) that came out `wait` hours ago or earlier. What was taken back (`yanked`) is never taken. Trial versions, which have more than digits and dots like `2.0rc1`, are not taken. A version in `fixes` (a security repair) does not wait. `1.4` and `1.4.0` rank the same. And if nothing is left: `None`.'),
      `def newest(releases, now, wait, fixes=()):
    old = [version for version, hour, yanked in releases if now - hour > wait]
    return max(old)`,
      { test: `R = [("1.9", 100, False), ("1.10", 200, False), ("1.11", 800, False), ("2.0rc1", 100, False), ("1.10.1", 900, False), ("3.0", 50, True)]
assert newest(R, 1000, 168) == "1.11", newest(R, 1000, 168)
assert newest(R, 1000, 201) == "1.10" and newest(R, 1000, 800) == "1.10" and newest(R, 1000, 801) == "1.9"
assert newest(R, 1000, 200) == "1.11", "exactly as old as asked is old enough"
assert newest(R, 1000, 901) is None and newest([], 5, 0) is None
assert newest(R, 1000, 500, fixes={"1.10.1"}) == "1.10.1", "a repair does not wait"
assert newest(R, 1000, 168, fixes={"1.10.1"}) == "1.11" and newest(R, 1000, 5000, fixes={"3.0"}) is None
assert newest([("1.4.0", 1, False), ("1.3.9", 2, False)], 9, 0) == "1.4.0" and newest([("1.4", 1, False), ("1.4.1", 2, False)], 9, 0) == "1.4.1"` },
      [B('الرقم: `[int(part) for part in version.split(".")]`. والتجريبي: `re.fullmatch(r"\\d+(\\.\\d+)*", version)` تعطي `None`.', 'The number: `[int(part) for part in version.split(".")]`. A trial version: `re.fullmatch(r"\\d+(\\.\\d+)*", version)` gives `None`.'), B('`max(good, key=..., default=None)` تحل القائمة الفارغة. والشرط: `not yanked and (now - hour >= wait or version in fixes)`.', '`max(good, key=..., default=None)` deals with an empty list. And the condition is `not yanked and (now - hour >= wait or version in fixes)`.')],
      `import re

def number(version):
    parts = [int(part) for part in version.split(".")]
    while len(parts) > 1 and parts[-1] == 0:
        parts.pop()
    return parts

def newest(releases, now, wait, fixes=()):
    good = [version for version, hour, yanked in releases
            if not yanked and re.fullmatch(r"[0-9]+(\\.[0-9]+)*", version)
            and (now - hour >= wait or version in fixes)]
    return max(good, key=number, default=None)`),
    D(B('اكتب `to_do(holes, exceptions, today)`. كل ثغرة قاموس فيه `id` و`score` و`exploited` و`reachable` و`used`. المستوى: ‏`"usual"` إذا لم نستعمل الجزء. وإلا `"today"` إذا كانت مستعملة من المهاجمين **و**يصل إليها غريب، و`"week"` إذا كانت مستعملة منهم، أو يصل إليها غريب ودرجتها 7 أو أكثر، و`"release"` إذا كان يصل إليها غريب فقط، وإلا `"usual"`. ‏`exceptions` قاموس من `id` إلى `(reason, until)`، والاستثناء يخفي الثغرة فقط إذا كان السبب غير فارغ (المسافات فراغ)، و`today <= until`، ومستواها ليس `"today"`. أعط قائمة `(level, id)` مرتبة: المستوى الأعجل أولاً، ثم الدرجة الأعلى، ثم `id`.', 'Write `to_do(holes, exceptions, today)`. Each hole is a dictionary with `id`, `score`, `exploited`, `reachable` and `used`. The level is `"usual"` if we do not use the part. Or else `"today"` if attackers use it **and** a stranger can reach it, `"week"` if attackers use it, or a stranger can reach it and its score is 7 or more, `"release"` if a stranger can reach it and no more, or else `"usual"`. `exceptions` is a dictionary from `id` to `(reason, until)`, and an exception hides a hole only if the reason is not empty (spaces are empty), `today <= until`, and its level is not `"today"`. Give a list of `(level, id)` in order: the most urgent level first, then the higher score, then `id`.'),
      `def to_do(holes, exceptions, today):
    left = [hole for hole in holes if hole["id"] not in exceptions]
    left.sort(key=lambda hole: -hole["score"])
    return [("today" if hole["score"] >= 9 else "usual", hole["id"]) for hole in left]`,
      { test: `from datetime import date
def H(id, score, flags): return {"id": id, "score": score, "exploited": "e" in flags, "reachable": "r" in flags, "used": "u" in flags}
T = date(2027, 1, 18)
HOLES = [H("A", 9.8, "r"), H("B", 7.5, "eru"), H("C", 9.1, "u"), H("D", 6.1, "ru"), H("E", 8.8, "eu"), H("F", 7.0, "ru"), H("G", 9.9, "er"), H("H", 6.9, "ru")]
got = to_do(HOLES, {}, T)
assert got == [("today", "B"), ("week", "E"), ("week", "F"), ("release", "H"), ("release", "D"), ("usual", "G"), ("usual", "A"), ("usual", "C")], got
def ids(exc): return "".join(id for _, id in to_do(HOLES, exc, T))
assert ids({"E": ("only on the laptop of Sami", T)}) == "BFHDGAC", "the last day still counts"
assert ids({"E": ("only on the laptop", date(2027, 1, 17))}) == "BEFHDGAC", "it has ended, so the alarm is back"
assert ids({"E": ("", T), "F": ("   ", T)}) == "BEFHDGAC", "no reason, no exception"
assert ids({"B": ("we are busy", date(2028, 1, 1))}) == "BEFHDGAC", "what is urgent today has no exception"
assert to_do([H("y", 5, "ru"), H("x", 5, "ru")], {}, T) == [("release", "x"), ("release", "y")] and to_do([], {}, T) == []` },
      [B('دالة `level(hole)` تبدأ بـ `if not hole["used"]`. والترتيب بقائمة: `ORDER = ["today", "week", "release", "usual"]`.', 'A function `level(hole)` that begins with `if not hole["used"]`. And the order by a list: `ORDER = ["today", "week", "release", "usual"]`.'), B('المفتاح: `(ORDER.index(level(h)), -h["score"], h["id"])`. والاستثناء: `exceptions.get(h["id"], ("", today))`.', 'The key: `(ORDER.index(level(h)), -h["score"], h["id"])`. And the exception: `exceptions.get(h["id"], ("", today))`.')],
      `ORDER = ["today", "week", "release", "usual"]

def level(hole):
    if not hole["used"]:
        return "usual"
    if hole["exploited"] and hole["reachable"]:
        return "today"
    if hole["exploited"] or (hole["reachable"] and hole["score"] >= 7):
        return "week"
    return "release" if hole["reachable"] else "usual"

def to_do(holes, exceptions, today):
    def hidden(hole):
        reason, until = exceptions.get(hole["id"], ("", today))
        return bool(reason.strip()) and today <= until and level(hole) != "today"

    left = [hole for hole in holes if not hidden(hole)]
    left.sort(key=lambda hole: (ORDER.index(level(hole)), -hole["score"], hole["id"]))
    return [(level(hole), hole["id"]) for hole in left]`),
    D(B('‏`plan` قاموس من كل مكان إلى قائمة بما يصل إليه: أسرار، أو أماكن أخرى (وهي مفاتيح في `plan`)، وقد تدور الأماكن في حلقة. اكتب `change_after(plan, place)`: قائمة مرتبة بالأسرار التي يجب تبديلها إذا دخلت حزمة سيئة في `place`. ثم `who_gets(plan, secret)`: قائمة مرتبة بالأماكن التي يصل منها شخص إلى `secret`، مباشرة أو عبر غيرها. ثم `worst(plan)`: المكان الذي يُفقد منه أكبر عدد من الأسرار (عند التساوي الأول أبجدياً).', '`plan` is a dictionary from each place to a list of what it can reach: secrets, or other places (which are keys of `plan`), and places may go round in a circle. Write `change_after(plan, place)`: a sorted list of the secrets that have to be changed if a bad package gets into `place`. Then `who_gets(plan, secret)`: a sorted list of the places from which one gets to `secret`, directly or through others. Then `worst(plan)`: the place from which the largest number of secrets is lost (if equal, the first by the alphabet).'),
      `def change_after(plan, place):
    return sorted(plan[place])

def who_gets(plan, secret):
    return sorted(place for place, things in plan.items() if secret in things)

def worst(plan):
    return max(plan, key=lambda place: len(plan[place]))`,
      { test: `P = {"web": ["db", "courier key"], "report": ["web", "mail key"], "check": [], "laptop": ["report", "release", "cloud key"], "release": ["pypi key", "laptop"]}
assert change_after(P, "web") == ["courier key", "db"] and change_after(P, "check") == []
assert change_after(P, "report") == ["courier key", "db", "mail key"], change_after(P, "report")
ALL = ["cloud key", "courier key", "db", "mail key", "pypi key"]
assert change_after(P, "laptop") == ALL and change_after(P, "release") == ALL, "release and laptop go round in a circle"
assert who_gets(P, "db") == ["laptop", "release", "report", "web"] and who_gets(P, "pypi key") == ["laptop", "release"] and who_gets(P, "nothing") == []
assert worst(P) == "laptop" and worst({"b": ["1"], "a": ["2"], "c": []}) == "a" and worst({"x": ["1", "1"], "y": ["1", "2"]}) == "y"
LONG = {n: [n + 1] for n in range(5000)} | {5000: ["end"]}
assert change_after(LONG, 0) == ["end"], "5,000 places in a row, without recursion"` },
      [B('قائمة `todo` ومجموعة `seen`: خذ واحداً، وأضف ما يصل إليه إن لم تره من قبل.', 'A list `todo` and a set `seen`: take one, and add what it reaches if you have not seen it before.'), B('ما يبقى سراً هو ما ليس مفتاحاً في `plan`. والدالتان الأخريان تناديان الأولى.', 'A secret is what is no key of `plan`. And the other two functions call the first.')],
      `def change_after(plan, place):
    seen, todo = {place}, [place]
    while todo:
        for thing in plan.get(todo.pop(), []):
            if thing not in seen:
                seen.add(thing)
                todo.append(thing)
    return sorted(thing for thing in seen if thing not in plan)

def who_gets(plan, secret):
    return sorted(place for place in plan if secret in change_after(plan, place))

def worst(plan):
    return min(plan, key=lambda place: (-len(change_after(plan, place)), place))`)
  ],
  code: [
    C(B('`new_names.py`: ما الذي يُدخله هذا الفرع ولا يوجد في `main`؟', '`new_names.py`: what does this branch bring in that `main` does not have?'), `# new_names.py — what does this branch bring that main does not have?   uv run new_names.py
"""Run it before you merge, above all when an agent has changed the dependencies. It reads two lock files.
It ends with 1 if a person should look."""
import re
import subprocess
import sys
import tomllib
from datetime import datetime, timedelta, timezone
from pathlib import Path

OURS = {"shop-tools"}                      # names of our own packages: never from PyPI
PYPI = "https://pypi.org/simple"
YOUNG = timedelta(days=7)


def packages(text):
    return {one["name"]: one for one in tomllib.loads(text).get("package", [])}


def asked_for(text):
    """The names that somebody wrote by hand. All the others came along with them."""
    project = tomllib.loads(text)
    lines = list(project.get("project", {}).get("dependencies", []))
    for group in project.get("dependency-groups", {}).values():
        lines += [line for line in group if isinstance(line, str)]
    return {re.sub(r"[-_.]+", "-", re.match(r"[\\w.-]+", line)[0]).lower() for line in lines}


def files(one):
    return {(file.get("url", file.get("path")), file.get("hash")) for file in one.get("wheels", []) + [one.get("sdist", {})]}


def remarks(name, new, old, now):
    source = new.get("source", {})
    if name in OURS and source.get("registry") == PYPI:
        yield "OURS, and it came from PyPI"
    if source != (old or {"source": {"registry": PYPI}}).get("source"):
        yield f"comes from another place: {source}"
    if old and old.get("version") == new.get("version") and files(old) - files(new):
        yield "THE SAME VERSION WITH OTHER FILES"
    if not new.get("wheels") and "registry" in source:
        yield "no wheel: installing it runs code of theirs"
    parts = new.get("wheels", []) + [new.get("sdist", {})]
    times = [datetime.fromisoformat(f["upload-time"]) for f in parts if "upload-time" in f]
    if times and now - max(times) < YOUNG:
        yield f"only {(now - max(times)).days} days old"


def main(base="main"):
    before = subprocess.run(["git", "show", f"{base}:uv.lock"], capture_output=True, text=True, encoding="utf-8")
    old = packages(before.stdout) if before.returncode == 0 else {}
    new = packages(Path("uv.lock").read_text(encoding="utf-8"))
    wanted, now, look = asked_for(Path("pyproject.toml").read_text(encoding="utf-8")), datetime.now(timezone.utc), 0
    for name, one in sorted(new.items()):
        if "virtual" in one.get("source", {}) or "editable" in one.get("source", {}):
            continue                       # the project itself
        was = old.get(name)
        if was and all(was.get(key) == one.get(key) for key in ("version", "source")) and files(was) == files(one):
            continue
        notes = list(remarks(name, one, was, now))
        look += bool(notes) or (was is None and name in wanted)
        kind = f"{was['version']} -> {one['version']}" if was else f"NEW {one['version']}"
        print(f"{name:28} {kind:22} {'asked for' if name in wanted else 'came along'}  {'; '.join(notes)}")
    print(f"\\n{look} to look at")
    return 1 if look else 0


if __name__ == "__main__":
    sys.exit(main(*sys.argv[1:]))`, { show: 1 }),
    C(B('`look_inside.py`: افتح حزمة قبل أن تثبّتها', '`look_inside.py`: open a package before you install it'), `# look_inside.py — open a package before you install it
"""pip download --no-deps --only-binary :all: -d box httpx       (downloads the wheel, and runs nothing of it)
python look_inside.py box/httpx-0.29.0-py3-none-any.whl"""
import re
import sys
import zipfile
from pathlib import Path, PurePosixPath

MOST = 5_000_000                           # no more of one file: a small zip can hold gigabytes
CALLS = re.compile(rb"\\b(exec|eval|compile|__import__|b64decode|subprocess|os\\.system|socket|urlopen|marshal)\\b")


def lands(file):
    """Where does the installer put it? \`x.data/purelib/y\` goes to \`y\`; the other \`.data\` folders go elsewhere on the disk."""
    parts = file.parts
    if parts[0].endswith(".data"):
        return PurePosixPath(*parts[2:]) if len(parts) > 2 and parts[1] in ("purelib", "platlib") else None
    return file


def look(path):
    name, version = Path(path).name.lower().split("-")[:2]
    own = {name, f"{name}.py", f"{name}-{version}.dist-info"}
    with zipfile.ZipFile(path) as z:
        files = [info for info in z.infolist() if not info.is_dir()]
        yield f"{len(files)} files, {sum(info.file_size for info in files):,} bytes"
        for info in files:
            file = PurePosixPath(info.filename)
            with z.open(info) as opened:
                data = opened.read(MOST)
            if info.file_size > MOST:
                yield f"too large, so only its beginning was read: {file} ({info.file_size:,} bytes)"
            place = lands(file)
            if file.suffix == ".pth" and re.search(rb"^import", data, re.MULTILINE):
                yield f"RUNS AT EACH START OF PYTHON: {file}"
            elif place is None or ".." in place.parts or place.parts[0].lower() not in own:
                yield f"outside of its own folder: {file}"
            if file.name == "METADATA":
                text = data.decode("utf-8", "replace").split("\\n\\n")[0]
                yield from (line for line in text.splitlines() if line.startswith(("Requires-Dist", "Project-URL", "Home-page")))
            elif file.name == "entry_points.txt":
                yield "new commands: " + ", ".join(re.findall(r"^\\s*([\\w.-]+)\\s*=", data.decode("utf-8", "replace"), re.MULTILINE))
            elif file.suffix == ".py":
                if found := sorted({word.decode() for word in CALLS.findall(data)}):
                    longest = max(map(len, data.splitlines()), default=0)
                    yield f"{file}: {', '.join(found)}" + (f"  (a line of {longest:,} letters!)" if longest > 1000 else "")
            elif file.suffix in (".so", ".pyd", ".dll", ".exe"):
                yield f"a program that you cannot read: {file} ({info.file_size:,} bytes)"


if __name__ == "__main__":
    for line in look(sys.argv[1]):
        print(line)`, { show: 1 })
  ],
  words: [
    W('supply chain attack', 'هجوم يصل إليك عن طريق شيء تثق به وتثبّته', 'an attack that reaches you through something that you trust and install', 'The bad version of litellm was a supply chain attack.'),
    W('dependency confusion', 'أن يأخذ المثبّت حزمة غريب بدل حزمتنا، لأن الاسم واحد', 'when the installer takes the package of a stranger instead of ours, as the name is the same', 'We name the index, so dependency confusion cannot happen.'),
    W('cooldown', 'أيام ننتظرها قبل أن نأخذ إصداراً جديداً', 'some days that we wait before we take a new version', 'Our cooldown for new versions is one week.'),
    W('known exploited', 'ثغرة استعملها المهاجمون فعلاً، لا ثغرة ممكنة فقط', 'a hole that attackers really have used, and not only could use', 'Known exploited holes come first, whatever their score.'),
    W('blast radius', 'كل ما يضيع إذا دخل أحد من مكان واحد', 'all that is lost if somebody gets in at one place', 'Separate keys keep the blast radius small.'),
    W('SBOM', 'قائمة بكل الحزم التي في إصدار واحد، تقرؤها البرامج', 'a list of all packages in one release, which programs can read', 'The SBOM told us in a minute that we do not have it.')
  ],
  read: [
    R('PyPI Blog: LiteLLM and Telnyx incident report', 'https://blog.pypi.org/posts/2026-04-02-incident-report-litellm-telnyx-supply-chain-attack/', 'اقرأ الجدول الزمني، ثم اختر نصيحة واحدة تطبقها اليوم.', 'Read the timeline, and then pick one piece of advice to follow today.'),
    R('uv: Resolution, dependency cooldowns', 'https://docs.astral.sh/uv/concepts/resolution/', 'ابحث في الصفحة عن `exclude-newer`. كيف تستثني حزمة واحدة؟', 'Look for `exclude-newer` on the page. How do you leave out one package?')
  ],
  challenge: B('«هل عندنا هذه الحزمة؟» اختر اسماً من `uv.lock` لم تكتبه بيدك، أي جاء مع غيره. شغّل ساعة، وأجب عن كل مشاريعك: هل هي عندنا؟ وأي إصدار؟ ومن أدخلها (`uv tree --invert --package الاسم`)؟ وأي أسرار يصل إليها المكان الذي تعمل فيه؟ وماذا يتوقف لو حذفناها الآن؟ ثم اكتب سكربتاً صغيراً يقرأ كل ملفات `uv.lock` في مجلد مشاريعك ويجيب عن السؤالين الأولين في ثانية.',
        '“Do we have this package?” Choose a name from `uv.lock` that you did not write by hand, so one that came along with another. Start a clock, and answer for all of your projects: do we have it? Which version? Who brought it in (`uv tree --invert --package NAME`)? Which secrets can the place reach at which it runs? And what stops if we take it out now? Then write a small script that reads all `uv.lock` files in the folder of your projects, and answers the first two questions in a second.'),
  quiz: [
    Q(B('حزمة مثبتة لا يستوردها أي ملف عندك. هل يمكن أن يعمل كودها؟', 'A package is installed, and no file of yours imports it. Can its code run?'), [
      B('نعم، بملف `.pth` مع كل بداية لـ Python', 'yes, through a `.pth` file at each start of Python'),
      B('لا، الكود يعمل فقط بعد `import`', 'no, code only runs after an `import` of it'),
      B('نعم، لكن مرة واحدة وقت التثبيت من wheel', 'yes, but only once, while its wheel is installed'),
      B('لا، ما دامت مكتوبة في `uv.lock`', 'no, as long as it is written in the `uv.lock` file')
    ], B('تقرأ Python ملفات `.pth` عند البداية، وتنفذ كل سطر فيها يبدأ بـ `import`. ما لا تستعمله احذفه بـ `uv remove`.', 'Python reads the `.pth` files when it starts, and runs each line in them that begins with `import`. Remove what you do not use with `uv remove`.')),
    T(B('هكذا يوحّد PyPI الأسماء. اكتب ما يطبعه الكود.\n\n```python\nimport re\nprint(re.sub(r"[-_.]+", "-", "Shop__Tools.Pro").lower())\n```', 'This is how PyPI makes names equal. Write what the code prints.\n\n```python\nimport re\nprint(re.sub(r"[-_.]+", "-", "Shop__Tools.Pro").lower())\n```'), ['shop-tools-pro'], B('كل تتابع من `-` و`_` و`.` يصير شرطة واحدة، والحروف صغيرة. فهذه كلها حزمة واحدة.', 'Each run of `-`, `_` and `.` becomes one dash, and the letters are small. So all of these are one package.'), {}, `import re
print(re.sub(r"[-_.]+", "-", "Shop__Tools.Pro").lower())`),
    Q(B('‏`shop-tools` مكتبتنا الداخلية. كيف نمنع أن تأتي من PyPI؟', '`shop-tools` is a library of our own. How do we stop it from coming from PyPI?'), [
      B('نكتب فهرسنا بجانب اسمها', 'we write our index next to its name'),
      B('نعطيها رقم إصدار كبيراً جداً', 'we give it a very high version number'),
      B('نختار لها اسماً لا يعرفه أحد', 'we choose a name that nobody knows'),
      B('نشغّل `uv audit` قبل كل تثبيت', 'we run `uv audit` before each install')
    ], B('الرقم الأعلى سباق يكسبه الغريب، والاسم السري يظهر في أول خطأ أو ملف منشور. السطر في `tool.uv.sources` يحدد المكان.', 'The higher number is a race that a stranger can win, and a secret name shows in the first error or public file. The line in `tool.uv.sources` fixes the place.')),
    T(B('الصبر أسبوع. اكتب ما يطبعه الكود.\n\n```python\nreleases = [("1.3", 2160), ("1.4", 480), ("1.5", 2)]   # version, age in hours\nprint([version for version, age in releases if age >= 7 * 24][-1])\n```', 'A week of patience. Write what the code prints.\n\n```python\nreleases = [("1.3", 2160), ("1.4", 480), ("1.5", 2)]   # version, age in hours\nprint([version for version, age in releases if age >= 7 * 24][-1])\n```'), ['1.4'], B('الإصدار 1.5 عمره ساعتان، والحد 168 ساعة. إذا كان سيئاً فسيعرف ذلك غيرك قبلك.', 'Version 1.5 is two hours old, and the limit is 168 hours. If it is bad, others will know before you.'), {}, `releases = [("1.3", 2160), ("1.4", 480), ("1.5", 2)]   # version, age in hours
print([version for version, age in releases if age >= 7 * 24][-1])`),
    Q(B('عندك `uv.lock` سليم. متى لا يحميك؟', 'You have a good `uv.lock`. When does it not protect you?'), [
      B('يوم تحدّثه إلى إصدار سيئ', 'on the day you update to a bad version'),
      B('حين يُبدَّل ملف قديم على الخادم', 'when an old file is swapped on the server'),
      B('حين يُنشر إصدار سيئ وأنت نائم', 'when a bad version comes out while you sleep'),
      B('حين يثبّت زميلك من القفل نفسه', 'when a colleague installs from the same lock')
    ], B('القفل يضمن أنه الملف نفسه الذي اخترته، ولا يقول إن اختيارك جيد. لهذا معه أسبوع من الصبر.', 'The lock makes sure that it is the very file that you chose, and does not say that you chose well. So a week of patience goes with it.')),
    Q(B('أي ثغرة تصلحها اليوم؟', 'Which hole do you repair today?'), [
      B('7.5 في إطار الموقع، والمهاجمون يستعملونها', '7.5 in the web framework, and attackers use it'),
      B('9.8 في قارئ صور لا نستعمله', '9.8 in a reader for images which we do not use'),
      B('9.1 في أداة اختبارات على أجهزتنا', '9.1 in a tool for tests on our own machines'),
      B('8.8 في مكتبة بلا إصلاح حتى الآن', '8.8 in a library that has no repair so far')
    ], B('الدرجة تصف الثغرة، ولا تعرف مشروعك. المستعملة الآن والتي يصل إليها غريب تأتي أولاً.', 'A score describes the hole, and does not know your project. What is being used now, and what a stranger can reach, comes first.')),
    T(B('كم سراً يضيع إذا دخلت حزمة سيئة في `report`؟ اكتب ما يطبعه الكود.\n\n```python\nplan = {"report": ["web"], "web": ["db key", "mail key"], "check": []}\nfound = set()\ntodo = ["report"]\nwhile todo:\n    for thing in plan.get(todo.pop(), []):\n        found.add(thing)\n        todo.append(thing)\nprint(len(found - set(plan)))\n```', 'How many secrets are lost if a bad package gets into `report`? Write what the code prints.\n\n```python\nplan = {"report": ["web"], "web": ["db key", "mail key"], "check": []}\nfound = set()\ntodo = ["report"]\nwhile todo:\n    for thing in plan.get(todo.pop(), []):\n        found.add(thing)\n        todo.append(thing)\nprint(len(found - set(plan)))\n```'), ['2'], B('التقرير يصل إلى خدمة الويب، والخدمة إلى السرين. المكان الوسيط نفسه ليس سراً.', 'The report reaches the web service, and that reaches both secrets. The place in between is no secret itself.'), {}, `plan = {"report": ["web"], "web": ["db key", "mail key"], "check": []}
found = set()
todo = ["report"]
while todo:
    for thing in plan.get(todo.pop(), []):
        found.add(thing)
        todo.append(thing)
print(len(found - set(plan)))`),
    Q(B('الإصدار السيئ كان مثبتاً يوماً على جهازك، ثم حذفته. ماذا بقي؟', 'The bad version was on your machine for a day, and then you removed it. What is left to do?'), [
      B('إنهاء كل مفتاح كان يصل إليه', 'end each key that it could reach'),
      B('لا شيء، فالحزمة لم تعد موجودة', 'nothing, as the package is gone'),
      B('تثبيت الإصدار السابق من القفل', 'install the version before it from the lock'),
      B('تشغيل `uv audit` حتى يصير أخضر', 'run `uv audit` until it is green')
    ], B('الحذف يوقف الكود، ولا يعيد ما أرسله. اعتبر كل سر كان هناك معروفاً لغيرك.', 'Removing it stops the code, and does not bring back what it has sent. Treat each secret that was there as known to others.')),
    O(B('وكيل برمجي أضاف حزمة في فرع. رتّب مراجعتك:', 'A coding agent has added a package in a branch. Put your review in order.'), [
      B('اقرأ الأسماء الجديدة في `uv.lock`', 'read the new names in `uv.lock`'),
      B('اسأل: هل نحتاج إليها، أم تكفي عشرة أسطر؟', 'ask: do we need it, or would ten lines do?'),
      B('تأكد أن الاسم صحيح، وانظر إلى عمرها ومصدرها', 'make sure the name is right, and look at its age and source'),
      B('افتح الـ wheel دون تثبيته', 'open the wheel without installing it'),
      B('ثبّتها وشغّل الاختبارات', 'install it and run the tests'),
      B('ادمج الفرع', 'merge the branch')
    ], B('السؤال الأرخص أولاً: حزمة لا نحتاج إليها لا تستحق بقية الخطوات. والتثبيت بعد النظر، لأن ما بعده يعمل بصلاحياتك.', 'The cheapest question comes first: a package that we do not need is not worth the other steps. And you install after looking, as from then on it runs with your rights.'))
  ]
};
