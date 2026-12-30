// Python week 28, day 4 — publishing: do you need PyPI at all, what becomes public and stays public, the README as a page, a rehearsal on TestPyPI and a name taken by a stranger, trusted publishing from GitHub Actions.
// Checked 2026-12-30: installing from Git and from a file was run with uv 0.12.1; the steps on PyPI and GitHub are those of docs.pypi.org and docs.astral.sh on that day, and nothing was published for this lesson.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('النشر: خطوة لا يرجع عنها', 'Publishing: a step that you cannot take back'),
  goal: B('تختار كيف يصل كودك إلى الناس، وتعرف ما الذي يصير علنياً، وتنشر من GitHub بلا كلمة سر محفوظة في أي مكان.',
    'You choose how your code reaches people, know what becomes public, and publish from GitHub without a password that is kept anywhere.'),
  learn: [
    L(B('هل تحتاج إلى PyPI أصلاً؟', 'Do you need PyPI at all?'),
      B('النشر للعالم ليس الخطوة التالية دائماً. اصعد هذا السلم، وقف عند أول درجة تكفيك:\n\n| من يستعملها؟ | الطريق |\n|---|---|\n| أنت، على حاسوبك | `uv add --editable ../saudi-phone` |\n| زملاء لهم حساب في المستودع | `uv add git+https://github.com/you/saudi-phone --tag v0.1.0` |\n| عميل واحد، أو خادم بلا إنترنت | أرسل ملف الـ wheel |\n| شركة فيها عشرات الحزم | فهرس خاص |\n| الناس كلهم | PyPI |\n\nالدرجة الثانية تكفي أغلب الناس. تعمل مع مستودع خاص، بالإذن الذي عندك في Git. ولا تنس **`--tag`**: بدونه تأخذ آخر ما في الفرع، وغداً شيء آخر.\n\n**متى تنشر على PyPI؟** حين تفيد غريباً، وعندك وقت لترد على من يسأل. الحزمة المنشورة وعد بلا نهاية مكتوبة.\n\nوحزمة لا يجوز أن تُنشر أبداً، لأن فيها أسماء عملاء أو أسعاراً؟ أضف هذا السطر، فيرفضها PyPI ولو أخطأ أحد:\n\n```\nclassifiers = ["Private :: Do Not Upload"]\n```\n\nجرّبت البناء معه: ينجح، ولا يتغير شيء إلا هذه البطاقة. PyPI يرفض كل حزمة فيها تصنيف يبدأ بـ `Private ::`.',
        'To publish for the whole world is not always the next step. Go up this ladder, and stop at the first rung that is enough for you:\n\n| Who uses it? | The way |\n|---|---|\n| you, on your computer | `uv add --editable ../saudi-phone` |\n| colleagues who can open the repository | `uv add git+https://github.com/you/saudi-phone --tag v0.1.0` |\n| one client, or a server without internet | send the wheel file |\n| a company with dozens of packages | a private index |\n| everybody | PyPI |\n\nThe second rung is enough for most people. It works with a private repository, with the permission that you have in Git. Do not forget the **`--tag`**: without it you take the latest of the branch, and tomorrow that is something else.\n\n**When do you publish on PyPI?** When it helps a stranger, and you have the time to answer those who ask. A published package is a promise without a written end.\n\nIs it a package that must never be published, because there are names of clients or prices in it? Add this line, and PyPI refuses it even if somebody makes a mistake:\n\n```\nclassifiers = ["Private :: Do Not Upload"]\n```\n\nI tried a build with it: it works, and nothing changes but this card. PyPI refuses every package with a classifier that begins with `Private ::`.'),
      `def way(users, *, repository_access=False, secrets_inside=False, internet=True):
    """The first rung that is enough"""
    if users == "me":
        return "uv add --editable ../package"
    if not internet:
        return "send the wheel file"
    if repository_access:
        return "uv add git+https://... --tag v0.1.0"
    if secrets_inside:
        return "a private index, with 'Private :: Do Not Upload'"
    return "a wheel file" if users == "one client" else "PyPI"

for question in [dict(users="me"), dict(users="colleagues", repository_access=True),
                 dict(users="one client"), dict(users="one client", internet=False),
                 dict(users="the company", secrets_inside=True), dict(users="everybody")]:
    print(f"{str(question):58} -> {way(**question)}")`,
      B('وضعت في `pyproject.toml` المسار `git+https://…` بلا `--tag`. بعد شهر عمل التثبيت الجديد بكود آخر، والخادم القديم بالكود القديم، ورقم النسخة في الاثنين `0.1.0`.', 'You put a `git+https://…` into `pyproject.toml` without a `--tag`. A month later, a new install got different code from the old server, and both said version `0.1.0`.'), { run: 1 }),
    L(B('ما يصير علنياً يبقى علنياً', 'What becomes public stays public'),
      B('في الدقائق الأولى بعد النشر تنسخ برامج كثيرة كل حزمة جديدة. حذفها بعد ذلك لا يحذف النسخ. فانظر **قبل** لا بعد:\n\n- **بريدك.** `uv init` أخذ اسمي وبريدي من إعدادات Git، ووضعهما في `authors` دون أن يسأل. ومن هناك إلى صفحة الحزمة. احذف البريد، أو ضع بريداً للعمل.\n- **المفاتيح.** ملف `.env` داخل مجلد الحزمة يدخل فيها. والأخطر مفتاح في ملف اختبار أو مثال.\n- **أسماء من الواقع.** بيانات تجربة نسختها من ملف عميل حقيقي.\n- **مسارات حاسوبك**: `C:\\Users\\اسمك`.\n\nوإن نشرت مفتاحاً فلا تبدأ بحذف الحزمة. **ألغِ المفتاح أولاً** من موقع صاحبه.\n\n**ورقم النسخة يُستعمل مرة واحدة.** نشرت `0.1.0` ووجدت خطأ؟ لا تستبدل الملف، ولا يعود الاسم نفسه متاحاً حتى لو حذفته. أصلح، وانشر `0.1.1`. والسبب يحميك أنت أيضاً: من ثبّت `0.1.0` أمس يجب أن يحصل على الشيء نفسه غداً.\n\n**ونسخة مكسورة؟** اسحبها (**yank**) من صفحة الحزمة، ولا تحذفها. فلا يختارها المثبّت لأحد جديد، ومن كتب `==0.1.0` بالضبط يستمر برنامجه.',
        'In the first minutes after a release, many programs copy each new package. If you delete it later, the copies are still there. So look **before**, and not after:\n\n- **Your e-mail.** `uv init` took my name and e-mail from the settings of Git, and put them into `authors` without asking. From there they go to the page of the package. Take the e-mail out, or use one for work.\n- **Keys.** A `.env` inside of the package folder goes into it. A key in a test or in an example is even more dangerous.\n- **Names from real life.** Practice data that you copied from the file of a real client.\n- **Paths of your computer**: `C:\\Users\\your-name`.\n\nIf you did publish a key, do not begin by deleting the package. **Cancel the key first**, on the site that it belongs to.\n\n**A version number is used once.** You published `0.1.0`, and found a mistake? You cannot replace the file, and the same name does not become free again even if you delete it. Correct it, and publish `0.1.1`. The reason protects you too: whoever installed `0.1.0` yesterday must get the same thing tomorrow.\n\n**And a broken version?** **Yank** it on the page of the package, and do not delete it. The installer no longer chooses it for anybody new, and those who wrote exactly `==0.1.0` have a program that goes on working.'),
      `import re

RULES = {
    "a token": r"\\b(?:pypi-|ghp_|github_pat_|sk-)[A-Za-z0-9_-]{12,}",
    "a private key": r"-----BEGIN [A-Z ]*PRIVATE KEY-----",
    "a personal path": r"(?i)\\b[a-z]:\\\\users\\\\[^\\\\\\s\\"']+|/home/[^/\\s\\"']+",
    "an e-mail": r"[\\w.+-]+@(?!example\\.)[\\w-]+\\.[a-z]{2,}",
}
files = {                                          # nothing here is real
    "pyproject.toml": 'authors = [{ name = "Sara", email = "sara@her-own-mail.com" }]',
    "src/tidy/core.py": 'BASE = r"C:\\\\Users\\\\sara\\\\data"\\nTOKEN = os.environ["TOKEN"]',
    "tests/test_core.py": 'client = Client("ghp_' + "x" * 20 + '")\\nmail = "a@example.com"',
}
for path, text in files.items():
    for number, line in enumerate(text.splitlines(), 1):
        for kind, rule in RULES.items():
            if re.search(rule, line):
                print(f"{path}:{number}: {kind}")`,
      B('وجدت مفتاحاً في النسخة المنشورة، فحذفتها ونشرت أخرى نظيفة. والمفتاح ما زال يعمل. بعد ثلاثة أيام جاءت فاتورة: من نسخ الحزمة في الدقيقة الأولى لم يحتج إلى صفحتك.', 'You found a key in the published version, deleted it, and published a clean one. The key still worked. Three days later came a bill: whoever copied the package in the first minute had no need of your page.'), { run: 1 }),
    L(B('README هو الصفحة', 'The README is the page'),
      B('ملف `README.md` يصير صفحة الحزمة على PyPI كما هو. وعند الزائر نصف دقيقة. فليجد فيها بالترتيب:\n\n1. **سطر واحد:** ماذا تفعل. لا «مكتبة قوية ومرنة».\n2. **التثبيت:** سطر يُنسخ.\n3. **أصغر مثال يعمل**، ومعه ناتجه.\n4. ما **لا** تفعله. هذا يوفر عليك أسئلة كثيرة.\n5. رابط إلى المصدر والتغييرات.\n\n**الروابط الكاملة فقط.** `[التغييرات](CHANGELOG.md)` وصورة `docs/screen.png` تعملان على GitHub، لأن الملفين بجانبهما. وعلى PyPI لا ملفات بجانب الصفحة، فالرابط مكسور والصورة غائبة. اكتب العنوان كاملاً من `https://`.\n\n**وجرّب المثال آلياً.** أكثر الأمثلة كسراً في العالم هو الذي في README: تغيّر اسم الدالة، ولا يتغير هو. و`python -m doctest README.md` تشغّل كل ما يبدأ بـ `>>>` فيه، وتقارن الناتج.\n\nوبطاقات أخرى في `pyproject.toml`:\n\n```\nclassifiers = [\n    "Development Status :: 4 - Beta",\n    "Programming Language :: Python :: 3.14",\n]\n\n[project.urls]\nSource = "https://github.com/you/saudi-phone"\nChangelog = "https://github.com/you/saudi-phone/blob/main/CHANGELOG.md"\n```\n\nالتصنيفات (**classifiers**) من قائمة ثابتة، وتفيد في البحث. ولا تكتب فيها الرخصة: لها حقلها.',
        'The `README.md` becomes the page of the package on PyPI as it is. A visitor has half a minute. Let them find, in this order:\n\n1. **One line:** what it does. Not “a powerful and flexible library”.\n2. **The install:** a line to copy.\n3. **The smallest example that works**, with its output.\n4. What it does **not** do. This saves you many questions.\n5. A link to the source and to the changes.\n\n**Whole links only.** `[changes](CHANGELOG.md)` and a picture `docs/screen.png` work on GitHub, because both files are next to the page. On PyPI there are no files next to it, so the link is broken and the picture is missing. Write the whole address, from the `https://` on.\n\n**And let a program try the example.** The example in the README is the one that breaks most often in the world: the name of the function changes, and the README does not. A `python -m doctest README.md` runs all that begins with `>>>`, and compares the output.\n\nMore cards in `pyproject.toml`:\n\n```\nclassifiers = [\n    "Development Status :: 4 - Beta",\n    "Programming Language :: Python :: 3.14",\n]\n\n[project.urls]\nSource = "https://github.com/you/saudi-phone"\nChangelog = "https://github.com/you/saudi-phone/blob/main/CHANGELOG.md"\n```\n\nThe **classifiers** come from a fixed list, and help in searching. Do not write the licence there: it has a field of its own.'),
      `import doctest

readme = '''# saudi-phone

Clean and check Saudi mobile numbers.

    uv add saudi-phone

>>> to_e164("055 123 4567")
'+966551234567'
>>> to_e164("0551234567")
'966551234567'

It does not know landlines, and it does not ask whether a number is in use.
'''

def to_e164(raw):
    return "+966" + raw.replace(" ", "")[1:]

test = doctest.DocTestParser().get_doctest(readme, {"to_e164": to_e164}, "README.md", "README.md", 0)
runner = doctest.DocTestRunner(verbose=False)
runner.run(test)
print("examples:", runner.tries, "| wrong:", runner.failures)`,
      B('كتبت في README: «يعمل مع كل الأرقام». فجاءك أول سؤال عن أرقام الأردن، والثاني عن الهواتف الثابتة، والثالث غاضباً. سطر واحد عن حدود الحزمة يكفي.', 'You wrote in the README: “works with all numbers”. The first question was about numbers in Jordan, the second about landlines, and the third one was angry. A single line about the limits of the package is enough.'), { run: 1 }),
    L(B('بروفة، واسم أخذه غريب', 'A rehearsal, and a name that a stranger took'),
      B('**TestPyPI** نسخة من PyPI للتجربة، بحساب منفصل، وقد تُمسح ملفاتها في أي وقت. أضفها إلى `pyproject.toml`:\n\n```\n[[tool.uv.index]]\nname = "testpypi"\nurl = "https://test.pypi.org/simple/"\npublish-url = "https://test.pypi.org/legacy/"\nexplicit = true\n```\n\n```\nuv publish --index testpypi\n```\n\nثم افتح الصفحة واقرأها كغريب، وثبّت منها في مكان نظيف.\n\n**وعند التثبيت فخ يقع فيه كثيرون.** حزمتك هناك تحتاج إلى `httpx`، وهي ليست هناك. فتقول الشروح القديمة: أضف فهرساً ثانياً:\n\n```\npip install --extra-index-url https://test.pypi.org/simple/ saudi-phone     # خطر\n```\n\npip يبحث عن **كل** اسم في **الفهرسين معاً**، ويأخذ الرقم الأكبر أينما كان. وأي غريب يستطيع أن يضع على TestPyPI حزمة باسم `httpx` ورقم `99.0`.\n\nوالخطر أكبر في الشركات: حزمة داخلية اسمها `acme-tools` في فهرس خاص. ينشر غريب على PyPI حزمة بالاسم نفسه ورقم أكبر، فتُثبَّت على خوادم الشركة. وهذا هجوم معروف: **خلط الأسماء** (dependency confusion).\n\n**الحماية:** قل من أين يأتي كل اسم. `explicit = true` تعني «لا تبحث في هذا الفهرس إلا عمّا أطلبه منه بالاسم»:\n\n```\n[tool.uv.sources]\nacme-tools = { index = "company" }\n```\n\nوuv، بخلاف pip، يتوقف عند أول فهرس فيه الاسم، ولا يجمع بينها.',
        '**TestPyPI** is a copy of PyPI for practice, with an account of its own, and its files may be wiped at any time. Add it to `pyproject.toml`:\n\n```\n[[tool.uv.index]]\nname = "testpypi"\nurl = "https://test.pypi.org/simple/"\npublish-url = "https://test.pypi.org/legacy/"\nexplicit = true\n```\n\n```\nuv publish --index testpypi\n```\n\nThen open the page and read it like a stranger, and install from it in a clean place.\n\n**There is a trap in that install, and many fall into it.** Your package needs `httpx`, which is not there. So the old guides say: add a second index:\n\n```\npip install --extra-index-url https://test.pypi.org/simple/ saudi-phone     # dangerous\n```\n\npip looks for **each** name in **both indexes together**, and takes the higher number wherever it is. Any stranger can put a package called `httpx` with the number `99.0` on TestPyPI.\n\nThe danger is greater in companies: an inner package called `acme-tools` in a private index. A stranger publishes a package on PyPI with the same name and a higher number, and it is installed on the servers of the company. This is a known attack: **dependency confusion**.\n\n**The protection:** say where each name comes from. An `explicit = true` means “look in this index only for what I ask from it by name”:\n\n```\n[tool.uv.sources]\nacme-tools = { index = "company" }\n```\n\nAnd uv, unlike pip, stops at the first index that has the name, and does not mix them.'),
      `indexes = {
    "company": {"acme-tools": ["1.2.0", "1.3.0"]},
    "pypi": {"acme-tools": ["99.0.0"], "httpx": ["0.28.1"]},           # a stranger was here
}
number = lambda version: tuple(map(int, version.split(".")))

def mixed(name):
    """pip with --extra-index-url: all of them together, and the highest wins"""
    found = [(number(version), version, index) for index, names in indexes.items() for version in names.get(name, [])]
    return max(found)[1:]

def first_index(name):
    """uv: the first index that has the name, and no other"""
    for index, names in indexes.items():
        if name in names:
            return max(names[name], key=number), index

for name in ("acme-tools", "httpx"):
    print(f"{name:11} mixed: {mixed(name)}   first index: {first_index(name)}")`,
      B('أضفت `--extra-index-url` إلى `requirements.txt` على الخادم، «مؤقتاً». بقي عامين. وكل تثبيت في هذه المدة سأل موقعين، وأخذ الأكبر.', 'You added an `--extra-index-url` to the `requirements.txt` on the server, “for now”. It stayed for two years. Each install in that time asked two sites, and took the higher number.'), { run: 1 }),
    L(B('انشر من GitHub بلا كلمة سر', 'Publish from GitHub without a password'),
      B('الطريق القديم: مفتاح من PyPI تحفظه في أسرار GitHub. من يسرقه ينشر باسمك حتى تنتبه.\n\nوالطريق اليوم **النشر الموثوق** (trusted publishing): تقول لـ PyPI: «اقبل ما يأتي من هذا المستودع، ومن هذا الملف». وعند النشر يثبت GitHub هويته، فيأخذ مفتاحاً يعيش دقائق. لا سر محفوظ، فلا سر يُسرق.\n\n**مرة واحدة:** في حسابك على PyPI، صفحة **Publishing**: اسم المشروع، وصاحب المستودع، واسمه، وملف سير العمل (`release.yml`)، والبيئة (`pypi`). يصح هذا قبل أن توجد الحزمة. لكنه لا يحجز الاسم: قد يأخذه غيرك قبل أول نشر.\n\n**ثم سير عمل من جزأين**، كما في القالب أسفل الصفحة:\n\n- **`build`**: يختبر ويبني ويجرّب الصندوق. لا يملك إذن النشر.\n- **`publish`**: ينزّل الصندوق الجاهز وينشره. وحده يملك `id-token: write`، ولا يشغّل سطراً من كودك ولا من اعتماداته.\n\nلماذا الفصل؟ الاختبارات تشغّل كود عشرات الحزم. لو سُمّمت واحدة منها فلن تجد بجانبها إذن النشر باسمك.\n\n**والبيئة `pypi`** في إعدادات GitHub تقبل شرطاً: لا تعمل إلا بعد موافقة إنسان. ضغطة واحدة، بين الوسم والعالم.\n\n**والوسم والنسخة يجب أن يتفقا:** وسم `v0.2.0` وملف فيه `0.1.0`. افحص هذا في أول خطوة.',
        'The old way: a key from PyPI that you keep in the secrets of GitHub. Whoever steals it publishes in your name until you notice.\n\nThe way of today is **trusted publishing**: you tell PyPI “accept what comes from this repository, and from this file”. At the release, GitHub proves who it is, and gets a key that lives for minutes. No secret is kept, so none can be stolen.\n\n**Once:** in your account on PyPI, on the page **Publishing**: the name of the project, the owner of the repository, its name, the workflow file (`release.yml`), and the environment (`pypi`). You can do this before the package exists. But it does not reserve the name: somebody else may take it before your first release.\n\n**Then a workflow of two parts**, as in the template below:\n\n- **`build`** tests, builds, and tries the box. It has no permission to publish.\n- **`publish`** downloads the finished box and publishes it. It alone has `id-token: write`, and it runs not a line of your code or of what you depend on.\n\nWhy apart? Tests run the code of dozens of packages. If one of them is poisoned, it does not find the permission to publish in your name next to it.\n\n**The environment `pypi`** in the settings of GitHub can have a condition: it runs only after a person has approved. One press of a button, between the tag and the world.\n\n**The tag and the version have to agree:** a tag `v0.2.0`, and a file that says `0.1.0`. Check it in the first step.'),
      `import tomllib

def before_release(tag, pyproject, changelog, published):
    """All reasons not to publish. An empty list: go."""
    version = tomllib.loads(pyproject)["project"]["version"]
    reasons = []
    if tag != f"v{version}":
        reasons.append(f"the tag is {tag}, and the version is {version}")
    if version in published:
        reasons.append(f"{version} was published before: a number is used once")
    if f"## [{version}]" not in changelog:
        reasons.append(f"nothing about {version} in the changelog")
    return reasons

pyproject = '[project]\\nname = "saudi-phone"\\nversion = "0.2.0"\\n'
print(before_release("v0.2.0", pyproject, "## [0.2.0] - 2026-12-30\\n- new: is_mobile", {"0.1.0"}))
for reason in before_release("v0.3.0", pyproject, "## [0.1.0]", {"0.1.0", "0.2.0"}):
    print("stop:", reason)`,
      B('وضعت الاختبار والبناء والنشر في جزء واحد، و`id-token: write` في أعلى الملف كله. كل حزمة في اختباراتك صار بيدها أن تنشر باسمك.', 'You put the tests, the build and the publishing into one job, with `id-token: write` at the top of the whole file. Each package in your tests was now able to publish in your name.'), { run: 1 })
  ],
  practice: [
    P('ضع حزمتك في مستودع على GitHub، وضع وسماً، ثم ثبّتها في مشروع آخر بـ `uv add git+… --tag`. اقرأ ما كُتب في `pyproject.toml`.', 'Put your package into a repository on GitHub, give it a tag, and install it in another project with `uv add git+… --tag`. Read what was written into `pyproject.toml`.', 'سطر في `[tool.uv.sources]` فيه العنوان والوسم.', 'A line in `[tool.uv.sources]`, with the address and the tag.'),
    P('افتح `authors` في كل حزمة صنعتها. أي بريد فيها؟ هل تقبل أن يقرأه كل الناس؟', 'Open the `authors` in each package that you made. Which e-mail is there? Do you accept that everybody can read it?', 'احذف الحقل، أو ضع بريداً مخصصاً للعمل.', 'Take the field out, or put in an e-mail for work.'),
    P('شغّل مثال الفحص على مشروع حقيقي لك: اقرأ كل ملف نصي بـ `rglob` بدلاً من القاموس.', 'Run the example that looks for secrets on a real project of yours: read each text file with an `rglob`, in place of the dictionary.', 'مسارات حاسوبك أكثر مما تظن. وإن وجدت مفتاحاً فألغه اليوم.', 'There are more paths of your computer than you think. If you find a key, cancel it today.'),
    P('ابحث في README لك عن رابط أو صورة بلا `https://`. ثم اقرأ الملف كأنك لا تعرف المشروع: متى فهمت ماذا يفعل؟', 'Look in a README of yours for a link or a picture without an `https://`. Then read it as if you did not know the project: when did you understand what it does?', 'إن كان بعد السطر الثالث فانقل ذلك السطر إلى الأعلى.', 'If it was after the third line, move that line to the top.'),
    P('ابحث على PyPI عن الاسم الذي تريده. مأخوذ؟ جرّب إضافة كلمة تصف العمل، أو اسمك في أوله.', 'Look on PyPI for the name that you want. Is it taken? Try to add a word that describes the work, or your name at the front.', 'اسم واضح أطول خير من قصير غامض.', 'A clear name that is longer is better than a short one that says nothing.'),
    P('افتح صفحة حزمة مشهورة على PyPI، ثم تاريخ نسخها. هل فيها نسخة مكتوب عليها **yanked**؟ وما السبب المكتوب؟', 'Open the page of a famous package on PyPI, and then its release history. Is there a version marked **yanked**? What reason is written there?', 'غالباً خطأ كُشف بعد ساعات، وبعده مباشرة نسخة إصلاح.', 'Mostly a mistake that was found within hours, with a patch right after it.')
  ],
  drills: [
    D(B('اكتب `leaks(files)`: ‏`{مسار: نص}` ← قائمة مرتبة من `(مسار, رقم السطر, نوع)`. الأنواع: `"token"` لكلمة تبدأ بـ `pypi-` أو `ghp_` أو `sk-` وبعدها 12 حرفاً على الأقل (حروف وأرقام و`_` و`-`)، و`"key"` لسطر فيه `-----BEGIN … PRIVATE KEY-----`، و`"email"` لبريد نطاقه ليس `example.com` ولا `example.org`. وسطر آخره `# public` مسموح.', 'Write `leaks(files)`: `{path: text}` -> a sorted list of `(path, line number, kind)`. The kinds: `"token"` for a word that begins with `pypi-`, `ghp_` or `sk-` with at least 12 more characters (letters, digits, `_` and `-`), `"key"` for a line with a `-----BEGIN … PRIVATE KEY-----`, and `"email"` for an e-mail whose domain is not `example.com` or `example.org`. A line that ends in `# public` is allowed.'),
      `import re

def leaks(files):
    return [(path, 1, "token") for path, text in files.items() if "ghp_" in text]
`,
      { test: `x = "x" * 12
files = {
    "b.py": f"a = 1\\nT = 'ghp_{x}'\\nU = 'ghp_short'\\nV = 'sk-{x}' # public",
    "a.toml": 'email = "sara@her-mail.com"\\nother = "a@example.com, b@example.org"',
    "k.pem": "-----BEGIN RSA PRIVATE KEY-----\\nabc\\n-----BEGIN PUBLIC KEY-----\\n-----BEGIN PRIVATE KEY-----",
    "c.md": f"task-{x}, ask-{x}, and pypi-{x}: mail me@shop.example.com"}
assert leaks(files) == [("a.toml", 1, "email"), ("b.py", 2, "token"), ("c.md", 1, "email"), ("c.md", 1, "token"), ("k.pem", 1, "key"), ("k.pem", 4, "key")], leaks(files)
assert leaks({"c.md": f"task-{x} and ask-{x}"}) == [], "task- is not sk-"
assert leaks({}) == []` },
      [B('ضع `\\\\b` قبل البداية: هكذا لا تُحسب `sk-` التي في وسط `task-`.', 'Put a `\\\\b` before the beginning: then the `sk-` in the middle of `task-` does not count.'), B('البريد: `r"[\\\\w.+-]+@(?!example\\\\.(?:com|org)\\\\b)[\\\\w.-]+\\\\.[a-z]{2,}"`.', 'The e-mail: `r"[\\\\w.+-]+@(?!example\\\\.(?:com|org)\\\\b)[\\\\w.-]+\\\\.[a-z]{2,}"`.')],
      `import re

RULES = {
    "token": r"\\b(?:pypi-|ghp_|sk-)[\\w-]{12,}",
    "key": r"-----BEGIN (?:[A-Z]+ )*PRIVATE KEY-----",
    "email": r"[\\w.+-]+@(?!example\\.(?:com|org)\\b)[\\w.-]+\\.[a-z]{2,}",
}

def leaks(files):
    found = []
    for path, text in files.items():
        for number, line in enumerate(text.splitlines(), 1):
            if line.rstrip().endswith("# public"):
                continue
            found += [(path, number, kind) for kind, rule in RULES.items() if re.search(rule, line)]
    return sorted(found)
`),
    D(B('اكتب `broken_on_pypi(readme)`: تعيد، بترتيب ظهورها، أهداف الروابط والصور في Markdown (`[نص](هدف)` و`![نص](هدف)`) التي لن تعمل على PyPI: كل ما لا يبدأ بـ `https://` أو `http://` أو `mailto:` أو `#`. وما بين علامتي ``` كود، فلا يُحسب.', 'Write `broken_on_pypi(readme)`: it returns, in the order in which they appear, the targets of the Markdown links and pictures (`[text](target)` and `![text](target)`) that will not work on PyPI: all that does not begin with `https://`, `http://`, `mailto:` or `#`. What stands between two ``` lines is code, and does not count.'),
      `import re

def broken_on_pypi(readme):
    return re.findall(r"\\((.*?)\\)", readme)
`,
      { test: `fence = "\`" * 3
readme = f"""# tidy
See [the changes](CHANGELOG.md) (and more), ![screen](docs/screen.png), [site](https://example.com/a.md).
{fence}python
print("[not a link](code.py)")
{fence}
[top](#tidy) [mail](mailto:a@example.com) [guide](./docs/guide.md#start) [plain](http://example.com)
"""
assert broken_on_pypi(readme) == ["CHANGELOG.md", "docs/screen.png", "./docs/guide.md#start"], broken_on_pypi(readme)
assert broken_on_pypi("nothing (here)") == []` },
      [B('احذف الكود أولاً بـ `re.sub`، مع `flags=re.S` كي تشمل النقطة السطر الجديد.', 'Take the code away first with a `re.sub`, with `flags=re.S` so that the dot includes new lines.'), B('الهدف بعد `](`: ‏`r"\\\\]\\\\(([^)\\\\s]+)\\\\)"`.', 'The target comes after `](`: `r"\\\\]\\\\(([^)\\\\s]+)\\\\)"`.')],
      `import re

def broken_on_pypi(readme):
    fence = "\`" * 3
    text = re.sub(fence + ".*?" + fence, "", readme, flags=re.S)
    targets = re.findall(r"\\]\\(([^)\\s]+)\\)", text)
    return [target for target in targets if not target.startswith(("https://", "http://", "mailto:", "#"))]
`),
    D(B('اكتب `reasons(tag, version, published)`: لماذا لا ننشر الآن؟ ‏`published` قائمة نسخ منشورة، بعضها محذوف، ولا فرق. الأسباب بهذا الترتيب: `"tag"` إن لم يكن الوسم `v` ثم النسخة، و`"used"` إن نُشر الرقم من قبل، و`"older"` إن لم تكن أكبر من كل المنشور (كأرقام، ولا تُقال مع `"used"`). النسخ كلها `1.2.3`.', 'Write `reasons(tag, version, published)`: why do we not publish now? `published` is a list of published versions; some were deleted, which makes no difference. The reasons, in this order: `"tag"` if the tag is not a `v` and then the version, `"used"` if the number was published before, and `"older"` if it is not greater than all that were published (as numbers, and not said together with `"used"`). All versions are like `1.2.3`.'),
      `def reasons(tag, version, published):
    return ["used"] if version in published else []
`,
      { test: `for case, right in [(("v0.10.0", "0.10.0", ["0.9.0", "0.2.0"]), []), (("0.10.0", "0.10.0", []), ["tag"]), (("v0.9.1", "0.9.0", ["0.9.0"]), ["tag", "used"]),
                   (("v0.9.5", "0.9.5", ["0.10.0"]), ["older"]), (("v1.0.0", "1.0.0", []), []), (("v1.0.0", "1.0.0", ["1.0.0", "2.0.0"]), ["used"])]:
    assert reasons(*case) == right, f"{case}: {reasons(*case)}"` },
      [B('`tuple(map(int, version.split(".")))` للمقارنة.', '`tuple(map(int, version.split(".")))` for the comparison.'), B('`any(...)` على قائمة فارغة خطأ، وهذا ما تريده.', 'An `any(...)` over an empty list is false, which is what you want.')],
      `def reasons(tag, version, published):
    number = lambda text: tuple(map(int, text.split(".")))
    found = []
    if tag != f"v{version}":
        found.append("tag")
    if version in published:
        found.append("used")
    elif any(number(old) > number(version) for old in published):
        found.append("older")
    return found
`),
    D(B('اكتب `find(name, indexes, sources=None)`: ‏`indexes` قائمة مرتبة من `(اسم الفهرس, {حزمة: [نسخ]}, explicit)`. إن كان الاسم في `sources` (`{حزمة: اسم الفهرس}`) فابحث في ذلك الفهرس **وحده**. وإلا فأول فهرس غير explicit فيه الاسم. أعد `(الفهرس, أعلى نسخة)`، وإن لم يوجد فارفع `LookupError`. ولا تذهب أبداً إلى فهرس آخر لحزمة لها مصدر.', 'Write `find(name, indexes, sources=None)`: `indexes` is an ordered list of `(name of the index, {package: [versions]}, explicit)`. If the name is in `sources` (`{package: name of the index}`), look in that index **alone**. Otherwise take the first index that is not explicit and has the name. Return `(index, highest version)`, and raise a `LookupError` if it is nowhere. Never go to another index for a package that has a source.'),
      `def find(name, indexes, sources=None):
    return max((versions[-1], index) for index, packages, explicit in indexes for versions in [packages.get(name)] if versions)[::-1]
`,
      { test: `indexes = [("company", {"acme-tools": ["1.9.0", "1.10.0"], "shared": ["1.0.0"]}, True),
           ("pypi", {"acme-tools": ["99.0.0"], "httpx": ["0.27.0", "0.28.1"], "shared": ["5.0.0"]}, False),
           ("mirror", {"httpx": ["7.0.0"], "rare": ["0.1.0"]}, False)]
assert find("acme-tools", indexes, {"acme-tools": "company"}) == ("company", "1.10.0"), find("acme-tools", indexes, {"acme-tools": "company"})
assert find("httpx", indexes) == ("pypi", "0.28.1"), "the first index that has it"
assert find("shared", indexes) == ("pypi", "5.0.0"), "an explicit index is only used by name"
assert find("rare", indexes) == ("mirror", "0.1.0")
for name, sources in [("httpx", {"httpx": "company"}), ("nothing", None), ("httpx", {"httpx": "no such index"})]:
    try:
        result = find(name, indexes, sources)
    except LookupError:
        pass
    else:
        assert False, f"{name} came from {result}"` },
      [B('رشّح الفهارس أولاً: المصدر وحده، أو كل ما ليس explicit.', 'Filter the indexes first: the source alone, or all that are not explicit.'), B('`max(versions, key=lambda v: tuple(map(int, v.split("."))))`', '`max(versions, key=lambda v: tuple(map(int, v.split("."))))`')],
      `def find(name, indexes, sources=None):
    source = (sources or {}).get(name)
    for index, packages, explicit in indexes:
        allowed = index == source if source else not explicit
        if allowed and packages.get(name):
            return index, max(packages[name], key=lambda version: tuple(map(int, version.split("."))))
    raise LookupError(name)
`),
    D(B('اكتب `review(flow)`: ‏`flow` سير عمل بعد قراءته من YAML. أعد ملاحظات مرتبة: `"top: id-token"` إن كان `id-token` في `permissions` العليا. ولكل job اسمه `X` فيه `id-token: write`: ‏`"X: runs code"` إن كان فيه خطوة `run` لا تبدأ بـ `uv publish`، أو كان يستعمل `actions/checkout`. ولكل خطوة `uses` لا تنتهي بـ `@` وبعدها 40 حرفاً ست عشرياً: `"X: not pinned: ..."`. ولكل خطوة `env` فيها `UV_PUBLISH_TOKEN`: ‏`"X: stored token"`.', 'Write `review(flow)`: `flow` is a workflow after it was read from YAML. Return sorted remarks: `"top: id-token"` if there is an `id-token` in the `permissions` at the top. For each job `X` with `id-token: write`: `"X: runs code"` if it has a `run` step that does not begin with `uv publish`, or uses `actions/checkout`. For each `uses` that does not end in an `@` with 40 hexadecimal digits: `"X: not pinned: ..."`. For each step with a `UV_PUBLISH_TOKEN` in its `env`: `"X: stored token"`.'),
      `def review(flow):
    return ["top: id-token"] if "id-token" in flow.get("permissions", {}) else []
`,
      { test: `sha = "3d3c42e5aac5ba805825da76410c181273ba90b1"
good = {"jobs": {
    "build": {"permissions": {"contents": "read"}, "steps": [{"uses": "actions/checkout@" + sha}, {"run": "uv run pytest"}, {"run": "uv build"}]},
    "publish": {"permissions": {"id-token": "write"}, "steps": [{"uses": "actions/download-artifact@" + sha}, {"run": "uv publish"}]}}}
assert review(good) == [], review(good)
bad = {"permissions": {"id-token": "write"}, "jobs": {
    "all": {"permissions": {"id-token": "write"}, "steps": [{"uses": "actions/checkout@v7"}, {"run": "uv run pytest"}, {"run": "uv publish", "env": {"UV_PUBLISH_TOKEN": "x"}}]},
    "lint": {"steps": [{"uses": "someone/tool@main"}, {"run": "ruff check"}]},
    "late": {"permissions": {"id-token": "write"}, "steps": [{"uses": "actions/checkout@" + sha}, {"run": "uv publish"}]}}}
assert review(bad) == ["all: not pinned: actions/checkout@v7", "all: runs code", "all: stored token", "late: runs code", "lint: not pinned: someone/tool@main", "top: id-token"], review(bad)` },
      [B('اجمع في `set` كي لا تتكرر الملاحظة نفسها، ثم `sorted`.', 'Collect into a `set`, so that no remark is repeated, and then a `sorted`.'), B('`re.search(r"@[0-9a-f]{40}$", uses)`', '`re.search(r"@[0-9a-f]{40}$", uses)`')],
      `import re

def review(flow):
    found = set()
    if "id-token" in flow.get("permissions", {}):
        found.add("top: id-token")
    for name, job in flow["jobs"].items():
        may_publish = job.get("permissions", {}).get("id-token") == "write"
        for step in job["steps"]:
            uses, run = step.get("uses", ""), step.get("run", "")
            if may_publish and (uses.startswith("actions/checkout@") or (run and not run.startswith("uv publish"))):
                found.add(f"{name}: runs code")
            if uses and not re.search(r"@[0-9a-f]{40}$", uses):
                found.add(f"{name}: not pinned: {uses}")
            if "UV_PUBLISH_TOKEN" in step.get("env", {}):
                found.add(f"{name}: stored token")
    return sorted(found)
`)
  ],
  code: [
    C(B('قالب جاهز: `.github/workflows/release.yml`', 'A ready template: `.github/workflows/release.yml`'), `# After the shape in the guide of uv. The long numbers fix each action to one exact version.
name: release
on:
  push:
    tags: ["v[0-9]+.[0-9]+.[0-9]+"]

jobs:
  build:
    runs-on: ubuntu-latest
    permissions:
      contents: read
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
      - uses: astral-sh/setup-uv@1db35dd8eee11c5894872e0b383ae6c406cf738d # v10.4.0
        with:
          enable-cache: false
      - name: The tag and the version agree
        run: test "$GITHUB_REF_NAME" = "v$(uv version --short)"
      - run: uv run pytest
      - run: uv build --no-sources
      - name: The box works in a clean place
        run: uv run --isolated --no-project --with dist/*.whl tests/smoke.py
      - uses: actions/upload-artifact@043fb46d1a93c77aae656e7c1c64a875d1fc6a0a # v7.0.1
        with:
          name: dist
          path: dist/

  publish:
    needs: build
    runs-on: ubuntu-latest
    environment: pypi
    permissions:
      id-token: write
    steps:
      - uses: astral-sh/setup-uv@1db35dd8eee11c5894872e0b383ae6c406cf738d # v10.4.0
        with:
          enable-cache: false
      - uses: actions/download-artifact@3e5f45b2cfb9172054b4087a40e8e0b5a5461e7c # v8.0.1
        with:
          name: dist
          path: dist/
      - run: uv publish`, { show: 1 }),
    C(B('قالب جاهز: `README.md` لحزمة صغيرة', 'A ready template: a `README.md` for a small package'), `# saudi-phone

Clean and check Saudi mobile numbers.

    uv add saudi-phone

    >>> from saudi_phone import to_e164
    >>> to_e164("055 123 4567")
    '+966551234567'

In the terminal:

    saudi-phone < customers.txt > clean.txt

**It does not** know landlines, and it does not ask whether a number is in use.

[Changes](https://github.com/you/saudi-phone/blob/main/CHANGELOG.md) |
[Report a mistake](https://github.com/you/saudi-phone/issues) | MIT licence`, { show: 1 })
  ],
  words: [
    W('irreversible', 'لا يمكن الرجوع عنه', 'That cannot be taken back', 'A release is irreversible, so rehearse it.'),
    W('package index', 'مكان تُسأل فيه الأداة عن الحزم', 'A place where the tool asks for packages', 'The company has a package index of its own.'),
    W('trusted publishing', 'نشر يثبت فيه GitHub هويته بلا مفتاح محفوظ', 'Publishing where GitHub proves who it is, without a stored key', 'With trusted publishing there is no secret to steal.'),
    W('to yank', 'اسحب نسخة كي لا يختارها أحد جديد', 'To withdraw a version, so that nobody new gets it', 'We yanked 0.2.0, and released 0.2.1.'),
    W('classifier', 'بطاقة من قائمة ثابتة تصف الحزمة', 'A label from a fixed list that describes a package', 'One classifier for each version of Python.'),
    W('rehearsal', 'تجربة كاملة قبل المرة الحقيقية', 'A full trial before the real time', 'TestPyPI is the place for a rehearsal.')
  ],
  read: [
    R('PyPI: trusted publishers', 'https://docs.pypi.org/trusted-publishers/', 'كيف تربط مشروعاً على PyPI بمستودعك، ومشروعاً لم يوجد بعد', 'How to join a project on PyPI to your repository, even one that does not exist yet'),
    R('uv: using uv in GitHub Actions', 'https://docs.astral.sh/uv/guides/integration/github/', 'سير العمل الكامل للنشر، وانسخ منه أحدث أرقام الأفعال', 'The whole workflow for a release; copy the latest numbers of the actions from it')
  ],
  challenge: B('اكتب `release_check.py` لحزمتك: يفحص الوسم والنسخة والتغييرات والتسريبات والروابط في README، ويطبع كل سبب للتوقف، ورمز خروجه 1 إن وجد. ثم ضعه أول خطوة في `release.yml`. جرّبه بوسم خاطئ قبل أن تثق به.',
    'Write a `release_check.py` for your package: it checks the tag, the version, the changes, leaks, and the links in the README, prints each reason to stop, and exits with 1 if there is one. Then make it the first step in `release.yml`. Try it with a wrong tag before you trust it.'),
  quiz: [
    Q(B('ثلاثة زملاء في مستودع خاص يحتاجون إلى حزمتك. ما أبسط طريق صحيح؟', 'Three colleagues with access to a private repository need your package. What is the simplest right way?'), [B('التثبيت من Git بوسم', 'Install from Git, with a tag'), B('النشر على PyPI باسم طويل', 'Publish on PyPI under a long name'), B('نسخ المجلد إلى مشاريعهم', 'Copy the folder into their projects'), B('فهرس خاص على خادم جديد للشركة', 'A private index, on a new server')], B('لهم إذن في Git أصلاً. والوسم يثبت النسخة. والفهرس الخاص عمل لا لزوم له مع ثلاثة.', 'They already have the permission in Git, and the tag fixes the version. A private index is work that three people do not need.')),
    Q(B('نشرت `1.0.0` وفيها خطأ. حذفتها. هل تستطيع نشر `1.0.0` مصححة؟', 'You published a `1.0.0` with a mistake, and deleted it. Can you publish a corrected `1.0.0`?'), [B('لا، انشر `1.0.1`', 'No, publish a `1.0.1`'), B('نعم، ما دامت الأولى حُذفت', 'Yes, as the first one is gone'), B('نعم، خلال أول ساعة فقط', 'Yes, but only in the first hour'), B('لا، حتى يمر شهر على الحذف', 'No, not until a month has passed')], B('رقم الملف يُستعمل مرة واحدة، حتى بعد الحذف. فمن ثبّتها يعرف أنها لا تتغير.', 'The name of a file is used once, even after it was deleted. So those who installed it know that it does not change.')),
    Q(B('وجدت مفتاح خدمة حقيقياً داخل نسخة منشورة. ما أول شيء تفعله؟', 'You find the real key of a service inside of a published version. What do you do first?'), [B('ألغي المفتاح عند الخدمة', 'Cancel the key at the service'), B('أحذف النسخة من PyPI', 'Delete the version from PyPI'), B('أنشر نسخة جديدة بلا مفتاح', 'Publish a new version without it'), B('أسحب النسخة وأكتب السبب', 'Yank the version, and write the reason')], B('النسخ خرجت في الدقيقة الأولى. ولا يحميك إلا أن يصير المفتاح بلا قيمة.', 'Copies went out in the first minute. Only one thing protects you: that the key is worth nothing.')),
    Q(B('`![screen](docs/screen.png)` تظهر على GitHub، ولا تظهر على PyPI. لماذا؟', 'A `![screen](docs/screen.png)` shows on GitHub, and not on PyPI. Why?'), [B('لا ملفات بجانب الصفحة هناك', 'No files are next to the page'), B('PyPI يمنع الصور في الصفحات', 'PyPI does not allow any pictures'), B('الصورة أكبر من الحد المسموح', 'The picture is over the size limit'), B('يجب أن تكون الصورة بصيغة SVG هناك', 'It has to be an SVG picture there')], B('المسار النسبي يحتاج إلى مجلد حوله. اكتب العنوان كاملاً من https.', 'A relative path needs a folder around it. Write the whole address, beginning with https.')),
    Q(B('`pip install --extra-index-url https://company/simple acme-tools`. عند الشركة `1.3.0`، ونشر غريب `99.0.0` على PyPI. ماذا يُثبَّت؟', '`pip install --extra-index-url https://company/simple acme-tools`. The company has `1.3.0`, and a stranger published a `99.0.0` on PyPI. What is installed?'), [B('`99.0.0` من الغريب', '`99.0.0`, from the stranger'), B('`1.3.0` من الشركة', '`1.3.0`, from the company'), B('لا شيء، ويسأل pip أيهما', 'Nothing, pip asks which one'), B('الأولى التي تستجيب', 'The one that answers first')], B('pip يجمع الفهرسين ويأخذ الأعلى. قل لكل اسم من أين يأتي.', 'pip puts both indexes together, and takes the highest. Say for each name where it comes from.'), 'found = {"1.3.0": "from the company", "99.0.0": "from the stranger"}\nbest = max(found, key=lambda v: tuple(map(int, v.split("."))))\nprint(f"{best}, {found[best]}")'),
    Q(B('لماذا جزء `publish` منفصل عن الاختبارات في سير العمل؟', 'Why is the `publish` job apart from the tests in the workflow?'), [B('كي لا يرى كود غيرك إذن النشر', 'So that no other code gets its permission'), B('كي يعمل الاثنان في وقت واحد', 'So that both of them run at the same time'), B('لأن PyPI يرفض ما بُني في جزء واحد', 'PyPI refuses what was built in one job'), B('كي تستعمل كل منهما نسخة بايثون أخرى', 'So that each can use another Python version')], B('الاختبارات تشغّل كود كل ما تعتمد عليه. وإذن النشر لا يكون إلا في جزء لا يشغّل شيئاً منه.', 'Tests run the code of all that you depend on. The permission to publish stays in a job that runs none of it.')),
    T(B('الوسم المعتاد للنسخة `0.2.0` في Git هو:', 'The usual Git tag for the version `0.2.0` is:'), ['v0.2.0'], B('وسير العمل يبدأ عند وسم من هذا الشكل. وافحص أنه يساوي ما في pyproject.toml.', 'The workflow starts at a tag of this shape. Check that it equals what is in pyproject.toml.')),
    T(B('أي إذن يحتاج إليه جزء النشر الموثوق في GitHub Actions؟ ‏`permissions: ____: write`', 'Which permission does a job for trusted publishing need in GitHub Actions? `permissions: ____: write`'), ['id-token'], B('به يثبت GitHub هويته لـ PyPI. ضعه في جزء النشر وحده.', 'With it, GitHub proves to PyPI who it is. Put it into the publish job alone.')),
    O(B('رتّب أول نشر لحزمة جديدة.', 'Put in order the first release of a new package.'), [B('افحص الأسرار والبريد في الملفات', 'Look for secrets and e-mails in the files'), B('بروفة على TestPyPI', 'A rehearsal on TestPyPI'), B('ثبّت من هناك واقرأ الصفحة', 'Install from there, and read the page'), B('اربط PyPI بالمستودع', 'Join PyPI to the repository'), B('ادفع الوسم ووافق على النشر', 'Push the tag, and approve the release')], B('كل خطوة قبل الأخيرة يمكن الرجوع عنها. والأخيرة لا.', 'Each step before the last can be taken back. The last one cannot.'))
  ]
};
