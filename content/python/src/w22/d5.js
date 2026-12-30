// Python week 22, day 5 — one command for all checks, the same on GitHub, reading somebody's code, and code that an assistant wrote.
// Checked 2026-12-30: check.py ran with ruff 0.17.8, mypy 2.5.0 and pytest 9.1.1; the workflow uses the current major versions of the two actions (v7).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
const mut = require('./mut');
module.exports = {
  title: B('فحوص تعمل وحدها، ومراجعة الكود', 'Checks that run by themselves, and reviewing code'),
  goal: B('تجمع كل الفحوص في أمر واحد، وتجعل GitHub يشغّله عند كل تغيير، وتراجع كوداً كتبه غيرك، أو كتبه مساعد ذكي، فتجد ما لا تجده الأدوات.',
    'You put all of the checks into one command, let GitHub run it at each change, and review code that somebody else, or an assistant, wrote, to find what no tool finds.'),
  learn: [
    L(B('أمر واحد لكل الفحوص', 'One command for all of the checks'),
      B('عندك الآن أربع أدوات. لا أحد يتذكر أربعة أوامر بترتيبها، فاجمعها في `check.py`:\n\n```\npython check.py\n```\n\nوهذا ناتجه حين أخطأنا في نسبة الضريبة ونسينا مسافة:\n\n```\n== format\nunformatted: File would be reformatted\n== lint\nAll checks passed!\n== types\nSuccess: no issues found in 2 source files\n== tests\nFAILED tests/test_money.py::test_vat - assert 105.0 == 115\nFAILED: format, tests\n```\n\nانظر: الترتيب كشفه الأول، والضريبة الخاطئة كشفها الاختبار وحده. **كل أداة ترى شيئاً لا تراه الأخرى.**\n\nثلاثة قرارات في هذا الملف:\n\n- **يكمل بعد أول فشل**، فترى كل ما عليك مرة واحدة.\n- **يفحص ولا يصلح**: `--check`، لأنه سيعمل على الخادم أيضاً، وهناك لا يرى أحد ما أُصلح.\n- **رمز الخروج** `1` إن فشل شيء، و`0` إن نجح كل شيء. هذا وحده ما يقرؤه الخادم.\n\nو`sys.executable` هي بايثون التي تشغّل الملف، فتعمل الأدوات من بيئة المشروع نفسها، لا من بيئة أخرى على الجهاز.\n\nواكتب في README سطرين: كيف تشغّل البرنامج، وكيف تشغّل الفحوص.',
        'You have four tools now. Nobody remembers four commands in the right order, so put them together in `check.py`:\n\n```\npython check.py\n```\n\nThis is what it says after we got the tax wrong and forgot a space:\n\n```\n== format\nunformatted: File would be reformatted\n== lint\nAll checks passed!\n== types\nSuccess: no issues found in 2 source files\n== tests\nFAILED tests/test_money.py::test_vat - assert 105.0 == 115\nFAILED: format, tests\n```\n\nLook: the first tool found the untidy line, and only the test found the wrong tax. **Each tool sees something that the others do not.**\n\nThree decisions in this file:\n\n- **It goes on after the first failure**, so you see all that is to be done at once.\n- **It checks, and repairs nothing**: `--check`, because it will run on the server too, where nobody sees what was repaired.\n- **The exit code** is `1` if something failed, and `0` if all went well. That is the only thing the server reads.\n\n`sys.executable` is the Python that runs this file, so the tools come from the environment of the project, and not from another one on the computer.\n\nWrite two lines into the README: how to run the program, and how to run the checks.'),
      `"""All of the checks, in one command: python check.py"""

import subprocess
import sys

CHECKS = {
    "format": ["ruff", "format", "--check", "."],
    "lint": ["ruff", "check", "."],
    "types": ["mypy", "app"],
    "tests": ["pytest", "-q"],
}

failed = []
for name, command in CHECKS.items():
    print(f"== {name}", flush=True)
    if subprocess.run([sys.executable, "-m", *command], check=False).returncode != 0:
        failed.append(name)

print("FAILED: " + ", ".join(failed) if failed else "all checks passed")
sys.exit(1 if failed else 0)`,
      B('ملف الفحص يطبع `FAILED` ثم ينتهي برمز `0`. على جهازك تقرأ الكلمة، والخادم يظن أن كل شيء بخير.', 'The check file prints `FAILED`, and then ends with the code `0`. On your computer you read the word, but the server thinks that all is well.')),
    L(B('GitHub يشغّل الفحوص عند كل تغيير', 'GitHub runs the checks at each change'),
      B('على جهازك مكتبة نسيت أن تكتبها في `requirements.txt`، فكل شيء يعمل عندك. وعند العميل: `ModuleNotFoundError`. فالحكم الصحيح **جهاز نظيف لا يعرف عنك شيئاً**.\n\nهذا ما يفعله GitHub Actions: ضع الملف الذي في المثال في `.github/workflows/checks.yml` وارفعه. ومن بعدها، عند كل رفع وكل طلب دمج:\n\n1. يبدأ جهاز لينكس جديد.\n2. ينسخ مشروعك إليه.\n3. يثبت بايثون، ثم المكتبات من ملفك.\n4. يشغّل `python check.py`، ويقرأ رمز الخروج.\n\nوتظهر بجانب التغيير علامة خضراء أو حمراء، ويمكنك أن تفتح السجل وتقرأ ما قاله كل أمر.\n\n- `permissions: contents: read` يعطي العمل حق القراءة فقط. لا يحتاج إلى أكثر.\n- `cache: pip` يحفظ المكتبات بين مرة وأخرى، فيسرع.\n- والأدوات نفسها في `requirements-dev.txt` **بأرقام إصدارات ثابتة**. وإلا صارت الفحوص حمراء يوم تصدر أداة قاعدة جديدة، ولم تغير أنت شيئاً.\n\n**وحين تكون حمراء** لا تعد التشغيل وتأمل. افتح السجل، واقرأ أول خطأ، وشغّل الأمر نفسه عندك. وإن نجح عندك وفشل هناك فاسأل: ما الذي على جهازي وليس هناك؟ مكتبة، أو ملف لم تضفه إلى Git، أو متغير بيئة، أو حرف كبير في اسم ملف: لينكس يفرق بينهما، وويندوز لا.\n\nوالمستودع العام مجاني. وللخاص عدد دقائق مجانية كل شهر. والنشر من هنا يأتي في الأسبوع 24.',
        'On your computer there is a library that you forgot to write into `requirements.txt`, so all works for you. At the customer: `ModuleNotFoundError`. So the right judge is **a clean computer that knows nothing about you**.\n\nThat is what GitHub Actions does: put the file of the example into `.github/workflows/checks.yml`, and push it. From then on, at each push and each pull request:\n\n1. A new Linux computer starts.\n2. It copies your project.\n3. It installs Python, and then the libraries from your file.\n4. It runs `python check.py`, and reads the exit code.\n\nA green or a red mark shows next to the change, and you can open the log and read what each command said.\n\n- `permissions: contents: read` gives the job the right to read, and no more. It needs no more.\n- `cache: pip` keeps the libraries from one time to the next, so it is quicker.\n- The tools themselves are in `requirements-dev.txt`, **with fixed version numbers**. If not, the checks turn red on the day a tool brings out a new rule, and you did not change anything.\n\n**When it is red**, do not run it again and hope. Open the log, read the first error, and run the same command on your computer. If it passes there and fails on the server, ask: what is on my computer, and not there? A library, a file that you did not add to Git, an environment variable, or a capital letter in the name of a file: Linux sees the difference, and Windows does not.\n\nIt is free for a public repository. For a private one there is a number of free minutes each month. Putting a program into use from here comes in week 24.'),
      `# .github/workflows/checks.yml
name: checks
on:
  push:
    branches: [main]
  pull_request:

permissions:
  contents: read

jobs:
  checks:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-python@v7
        with:
          python-version: "3.14"
          cache: pip
      - run: python -m pip install -r requirements.txt -r requirements-dev.txt
      - run: python check.py`,
      B('عطّل أحدهم الاختبار الذي يفشل «مؤقتاً» لتعود العلامة خضراء. فصار الأخضر لا يعني شيئاً.', 'Somebody switched off the failing test, “for now”, so that the mark is green again. Now green means nothing.')),
    L(B('كيف تراجع كود غيرك؟', 'How do you review somebody’s code?'),
      B('الأدوات أخذت عنك المسافات والأسماء الناقصة. فبقي لك المهم، **وبهذا الترتيب**:\n\n1. **ماذا طُلب؟** اقرأ الطلب قبل الكود. نصف الأخطاء كود سليم يفعل شيئاً آخر.\n2. **ماذا لو؟** القائمة فارغة، والقيمة صفر، والخدمة لم ترد، ونُودي مرتين، وتوقف في المنتصف.\n3. **الاختبارات:** هل تفشل لو كان الكود خاطئاً؟ اقلب شرطاً وجرّب.\n4. **الأسرار والبيانات:** هل دخل مفتاح؟ هل يُكتب رقم هاتف في السجل؟\n5. **وأخيراً الشكل:** هل تفهم الاسم بلا شرح؟ هل يمكن حذف شيء؟\n\nفي المثال كود نظيف ترضى عنه الأدوات الأربع. لكنه يسجل الرسالة على أنها أُرسلت **قبل** أن يرسلها. فإن انقطع الاتصال فلن يصل التذكير أبداً، ولن يعرف أحد. السؤال الثاني وحده يكشفه: ماذا لو توقف بين السطرين؟\n\n**واكتب ملاحظتك للناس:**\n\n- عن الكود، لا عن صاحبه: «هذا السطر يفشل إن كانت القائمة فارغة».\n- ومعها مثال أو اختبار يثبتها.\n- وفرّق بين ما **يجب** أن يتغير، وما هو رأي.\n\nوإن كان التغيير 800 سطر، فاطلب تقسيمه. لا أحد يراجع 800 سطر حقاً. وراجع كودك أنت بالطريقة نفسها قبل أن تطلب من غيرك: `git diff`، بعد استراحة.',
        'The tools have taken the spaces and the missing names from you. What matters is left for you, **in this order**:\n\n1. **What was asked for?** Read the request before the code. Half of the mistakes are sound code that does something else.\n2. **What if?** The list is empty, the value is zero, the service did not answer, it was called twice, it stopped in the middle.\n3. **The tests:** would they fail if the code were wrong? Turn a condition around and try.\n4. **Secrets and data:** did a key get in? Is a phone number written into the log?\n5. **The form, last:** do you understand the name without an explanation? Can something be taken away?\n\nThe example is clean code, and all four tools are happy with it. But it notes the message as sent **before** it sends it. If the connection breaks, the reminder never arrives, and nobody will know. Only the second question finds it: what if it stops between the two lines?\n\n**Write your remark for a person:**\n\n- About the code, and not about its author: “this line fails if the list is empty”.\n- With an example or a test that proves it.\n- Say which things **must** change, and which are only your opinion.\n\nIf the change is 800 lines, ask for smaller parts. Nobody really reviews 800 lines. Review your own code in the same way before you ask somebody else: `git diff`, after a break.'),
      `class Mail:
    """Stands in for the mail server: the connection breaks at the second message."""
    def __init__(self):
        self.sent = []

    def send(self, to):
        if len(self.sent) == 1 and not getattr(self, "repaired", False):
            self.repaired = True
            raise ConnectionError("the connection broke")
        self.sent.append(to)

def remind_before(customers, done, mail):
    for customer in customers:
        if customer not in done:
            done.add(customer)                  # noted as sent ...
            mail.send(customer)                 # ... and what if this one fails?

def remind_after(customers, done, mail):
    for customer in customers:
        if customer not in done:
            mail.send(customer)
            done.add(customer)

for remind in (remind_before, remind_after):
    done, mail = set(), Mail()
    for attempt in range(2):                    # it runs again an hour later, as a schedule does
        try:
            remind(["sara", "omar", "huda"], done, mail)
        except ConnectionError as error:
            print("  stopped:", error)
    print(remind.__name__, "->", mail.sent)`,
      B('كتبت عشرين ملاحظة عن الأسماء، ولم تسأل ماذا يفعل الكود. وافقت، ووصل الخطأ إلى العميل.', 'You wrote twenty remarks about names, and did not ask what the code does. You said yes, and the mistake went to the customer.'), { run: 1 }),
    L(B('كود كتبه مساعد ذكي', 'Code that an assistant wrote'),
      B('المساعد يكتب في ثوان كوداً أنيقاً فيه توثيق واختبارات. وهذه هي المشكلة: **يبدو صحيحاً**، فتقرؤه أسرع مما ينبغي. وأنت من يوقّع عليه، لا هو.\n\nوأخطاؤه لها شكل معروف:\n\n- **حدّ مختلف قليلاً:** طلبت «200 فأكثر» فكتب `> 200`.\n- **نصف الطلب:** نسي الجملة الثالثة، ولم يقل.\n- **خطأ مبتلَع:** `except Exception: return 0`، فلا يظهر شيء أبداً.\n- **اسم مخترع:** دالة أو مكتبة لا وجود لها. ولا تثبّت اسماً لا تعرفه قبل أن تفتح صفحته على PyPI: بعض الناس ينشر مكتبات ضارة بأسماء تخترعها المساعدات.\n- **اختبارات تصف الكود لا الطلب:** قرأ كوده وكتب ما يفعله، فتنجح وهو مخطئ. كما في المثال.\n- **أكثر مما طلبت:** ثلاثة أصناف لمسألة من عشرة أسطر.\n\n**طريقة تحميك:**\n\n1. اكتب **أنت** جدول الحالات أولاً، من الطلب: المدخل والناتج.\n2. اطلب قطعة صغيرة، دالة واحدة، ومعها الجدول.\n3. شغّل حالاتك، لا حالاته.\n4. اقرأ كل سطر. ما لا تستطيع شرحه لا تقبله: اسأل، أو احذف.\n5. الفحوص الأربعة، كأي كود.\n\nفي المثال اختباراه ينجحان، وثلاث من حالاتك الخمس تكشفه. والحالات الخمس كتبتها في دقيقتين من نص الطلب، دون أن ترى الكود.',
        'In a few seconds an assistant writes elegant code with documentation and tests. That is the problem: **it looks right**, so you read it faster than you should. And it is you who signs for it.\n\nIts mistakes have a form that is well known:\n\n- **A limit that is slightly different:** you asked for “200 or more”, and it wrote `> 200`.\n- **Half of the request:** it forgot the third sentence, and did not say so.\n- **A swallowed error:** `except Exception: return 0`, so nothing ever shows.\n- **An invented name:** a function or a library that does not exist. Do not install a name that you do not know before you open its page on PyPI: some people publish harmful libraries under names that assistants invent.\n- **Tests that describe the code, and not the request:** it read its own code and wrote down what it does, so they pass while it is wrong. That is the example.\n- **More than you asked for:** three classes for a problem of ten lines.\n\n**A way that protects you:**\n\n1. **You** write the table of cases first, from the request: what goes in and what comes out.\n2. Ask for a small piece, one function, and give it the table.\n3. Run your cases, and not its own.\n4. Read each line. What you cannot explain, you do not take: ask, or delete it.\n5. The four checks, as for any code.\n\nIn the example both of its tests pass, and three of your five cases show the mistakes. You wrote the five in two minutes, from the text of the request, without seeing the code.'),
      `REQUEST = """SAVE10 takes 10% off orders of 200 riyals or more, and never more than 50 riyals.
Any other code is an error, so that the customer learns about the typing mistake."""

def discount(total, code):                       # what the assistant wrote
    """Return the discount for an order."""
    if code == "SAVE10" and total > 200:
        return round(total * 0.10, 2)
    return 0

def its_own_tests():
    assert discount(300, "SAVE10") == 30
    assert discount(100, "SAVE10") == 0

MY_CASES = [                                     # yours, from the request alone
    ("a normal order", (300, "SAVE10"), 30),
    ("below the limit", (199.99, "SAVE10"), 0),
    ("exactly 200", (200, "SAVE10"), 20),
    ("never more than 50", (900, "SAVE10"), 50),
    ("a typing mistake", (300, "SAVE01"), ValueError),
]

its_own_tests()
print("its own tests: passed")
for what, values, expected in MY_CASES:
    try:
        got = discount(*values)
    except Exception as error:
        got = type(error)
    print("ok   " if got == expected else "WRONG", what, "->", got)`,
      B('طلبت منه أن «يصلح الاختبار الفاشل»، فغيّر الاختبار. قل له ماذا يصلح: الدالة، والاختبار لا يُمس.', 'You asked it to “fix the failing test”, and it changed the test. Tell it what to repair: the function; the test is not to be touched.'), { run: 1 }),
    L(B('كم يكفي؟', 'How much is enough?'),
      B('سكربت تشغّله مرة واحدة لا يحتاج إلى أربع أدوات. ونظام يرسل فواتير يحتاج إلى أكثر منها. فاسأل: **ماذا يحدث إن أخطأ، ومتى سنعرف؟**\n\n| المشروع | يكفيه |\n|---|---|\n| سكربت لمرة واحدة | نسخة من البيانات، وتجربة على ثلاثة صفوف |\n| أداة تستعملها كل أسبوع | Git، و`ruff`، واختبار للحساب، وREADME |\n| أداة لعميل، أو فيها مال | كل ما سبق، والأنواع، وفحوص على الخادم، وسجل |\n| خدمة على الإنترنت | كل ما سبق، ومراقبة ونسخ احتياطي (الأسبوع 24) |\n\nوما تعرف أنه ناقص اكتبه في README تحت «ما لا تفعله الأداة». الصراحة أرخص من اكتشاف العميل.\n\n**وقائمة الجاهزية نفسها كود.** ما يُكتب في وثيقة يُنسى، وما يُفحص لا يُنسى. في المثال أداة صغيرة تسأل المشروع: هل `.env` مستثنى من Git؟ هل الإصدارات ثابتة؟ هل فيه اختبار؟ هل يقول README كيف يُشغَّل؟\n\nوكلها أشياء ستسأل عنها أنت في مشروع تفتحه بعد ستة أشهر، وقد نسيت كل شيء عنه.',
        'A script that you run once does not need four tools. A system that sends invoices needs more than that. So ask: **what happens if it is wrong, and when will we know?**\n\n| The project | What is enough |\n|---|---|\n| a script for one time | a copy of the data, and a trial with three rows |\n| a tool that you use each week | Git, `ruff`, a test for the calculation, and a README |\n| a tool for a customer, or with money in it | all of that, with types, checks on the server, and a log |\n| a service on the internet | all of that, with monitoring and backups (week 24) |\n\nWhat you know to be missing, write into the README, under “what this tool does not do”. Being open about it is cheaper than the customer finding out.\n\n**The list of what must be ready is code too.** What stands in a document is forgotten, and what is checked is not. In the example a small tool asks the project: is `.env` kept out of Git? Are the versions fixed? Is there a test? Does the README say how to run it?\n\nThese are all things that you will ask yourself about a project that you open after six months, when you have forgotten everything about it.'),
      `import re
from pathlib import Path

def ready(folder):
    """What is missing before this project goes to somebody else."""
    root = Path(folder)
    def text(name):
        path = root / name
        return path.read_text(encoding="utf-8") if path.exists() else ""

    if ".env" not in text(".gitignore").split():
        yield ".gitignore does not keep .env out of Git"
    for line in text("requirements.txt").splitlines():
        name = line.split("#")[0].strip()
        if name and not re.search(r"==\\d", name):
            yield f"requirements.txt: {name} has no fixed version"
    if not list(root.glob("tests/test_*.py")):
        yield "there is no test"
    if "python " not in text("README.md"):
        yield "README.md does not say how to run it"

shop = Path("shop")
(shop / "tests").mkdir(parents=True, exist_ok=True)
(shop / "requirements.txt").write_text("requests==2.34.2\\npandas\\n", encoding="utf-8")
(shop / "README.md").write_text("# Shop tools\\nVery useful.\\n", encoding="utf-8")
(shop / ".gitignore").write_text(".venv\\n__pycache__\\n", encoding="utf-8")
print(*ready(shop), sep="\\n")

(shop / "requirements.txt").write_text("requests==2.34.2\\npandas==3.0.6  # reports\\n", encoding="utf-8")
(shop / "README.md").write_text("# Shop tools\\nRun: python -m app\\nCheck: python check.py\\n", encoding="utf-8")
(shop / ".gitignore").write_text(".venv\\n.env\\n", encoding="utf-8")
(shop / "tests" / "test_money.py").write_text("def test_nothing(): pass\\n", encoding="utf-8")
print(list(ready(shop)) or "ready")        # and test_nothing? A tool counts; it does not understand`,
      B('أسبوعان في إعداد الأدوات لسكربت يعمل مرة. الجودة وسيلة، والهدف أن تثق بالناتج.', 'Two weeks of setting up tools, for a script that runs once. Quality is a means; the aim is that you can trust the result.'), { run: 1 })
  ],
  practice: [
    P('أضف `check.py` إلى مشروع لك، وشغّله.', 'Add `check.py` to a project of yours, and run it.', 'أسماء الفحوص الأربعة، وآخر سطر `all checks passed` أو أسماء ما فشل.', 'The names of the four checks, and at the end `all checks passed`, or the names of what failed.', 'all checks passed'),
    P('اكسر شيئاً عمداً، وشغّله، ثم اسأل عن رمز الخروج: `$LASTEXITCODE` في PowerShell، أو `echo $?` في لينكس وماك.', 'Break something on purpose, run it, and ask for the exit code: `$LASTEXITCODE` in PowerShell, or `echo $?` on Linux and Mac.', 'الرقم 1. وبعد الإصلاح 0.', 'The number 1, and after the repair 0.', '1'),
    P('ثبّت المكتبات والأدوات في بيئة جديدة فارغة من ملفيك، وشغّل الفحوص فيها.', 'Install the libraries and tools from your two files into a new, empty environment, and run the checks there.', 'إما أن تنجح، وإما أن تجد مكتبة نسيت كتابتها.', 'Either they pass, or you find a library that you forgot to write down.'),
    P('ارفع `checks.yml` إلى مستودع لك على GitHub، وافتح تبويب Actions.', 'Push `checks.yml` to a repository of yours on GitHub, and open the Actions tab.', 'عمل اسمه `checks`، وبعد دقيقة أو اثنتين علامة خضراء أو حمراء.', 'A run with the name `checks`, and after a minute or two a green or a red mark.'),
    P('افتح طلب دمج فيه خطأ مقصود، واقرأ سجل الفحص الذي فشل، ثم أصلحه وارفع مرة أخرى.', 'Open a pull request with a mistake on purpose, read the log of the check that failed, then repair it and push again.', 'تحولت العلامة من حمراء إلى خضراء في الطلب نفسه.', 'The mark turned from red to green in the same request.'),
    P('اطلب من مساعد ذكي دالة صغيرة، بعد أن تكتب لها خمس حالات من الطلب.', 'Ask an assistant for a small function, after you have written five cases for it from the request.', 'جدول `ok` و`WRONG`. وإن نجحت كلها فأضف حالة أصعب.', 'A table of `ok` and `WRONG`. If all pass, add a harder case.')
  ],
  drills: [
    D(B('اكتب `run_all(checks, run)`: `checks` قاموس من الاسم إلى الأمر، و`run(command)` تعيد رمز الخروج، أو ترفع `FileNotFoundError` إن لم تكن الأداة مثبتة. شغّلها كلها ولو فشل واحد. واطبع لكل فحص `ok format` أو `FAILED tests` أو `MISSING types`، وأعد `0` إن نجحت كلها، وإلا `1`. وقائمة فارغة خطأ: `ValueError`.', 'Write `run_all(checks, run)`: `checks` is a dictionary from a name to a command, and `run(command)` returns the exit code, or raises a `FileNotFoundError` if the tool is not installed. Run them all, even if one fails. For each one print `ok format`, `FAILED tests` or `MISSING types`, and return `0` if all of them passed, and otherwise `1`. Nothing to check is a mistake: a `ValueError`.'),
      'def run_all(checks, run):\n    for name, command in checks.items():\n        if run(command) != 0:\n            print("FAILED", name)\n            return 1\n    return 0\n',
      { test: 'import contextlib, io\nCODES = {"a": 0, "b": 1, "c": None, "d": 5, "e": 0}\nran = []\ndef run(command):\n    ran.append(command)\n    if CODES[command[0]] is None:\n        raise FileNotFoundError(command[0])\n    return CODES[command[0]]\ndef go(checks):\n    ran.clear()\n    said = io.StringIO()\n    with contextlib.redirect_stdout(said):\n        code = run_all(checks, run)\n    return code, said.getvalue().splitlines()\ngot = go({"format": ["a"], "tests": ["b"], "types": ["c"], "lint": ["d"], "last": ["e"]})\nassert got == (1, ["ok format", "FAILED tests", "MISSING types", "FAILED lint", "ok last"]), got\nassert len(ran) == 5\nassert go({"format": ["a"], "last": ["e"]}) == (0, ["ok format", "ok last"])\nassert go({"format": ["a"], "types": ["c"]})[0] == 1, "a tool that is missing did not check anything"\ntry:\n    run_all({}, run)\n    ok = False\nexcept ValueError:\n    ok = True\nassert ok, "no checks at all is not a success"' },
      [B('متغير `failed = False` قبل الحلقة، ولا `return` داخلها.', 'A variable `failed = False` before the loop, and no `return` inside it.'), B('`try` حول `run(command)` وحده. وأداة غائبة تُحسب فشلاً.', 'A `try` around `run(command)` alone. A missing tool counts as a failure.')],
      'def run_all(checks, run):\n    if not checks:\n        raise ValueError("there is nothing to check")\n    failed = False\n    for name, command in checks.items():\n        try:\n            result = "ok" if run(command) == 0 else "FAILED"\n        except FileNotFoundError:\n            result = "MISSING"\n        print(result, name)\n        failed = failed or result != "ok"\n    return 1 if failed else 0\n'),
    D(B('هذا ما طُلب: «رسوم التأخير 2% من المبلغ عن كل أسبوع **كامل**، ولا شيء في الأيام السبعة الأولى كلها، ولا تزيد أبداً عن 10% من المبلغ. وعدد أيام سالب خطأ». وهذا ما كتبه المساعد. راجعه وأصلحه، مقرباً إلى هللتين.', 'This was the request: “The late fee is 2% of the amount for each **full** week, nothing for all of the first seven days, and never more than 10% of the amount. A negative number of days is an error.” This is what the assistant wrote. Review it and repair it, rounded to two places.'),
      'def late_fee(total, days):\n    """Return the late fee: 2% per week, with a maximum of 10%."""\n    try:\n        if days < 7:\n            return 0\n        weeks = days / 7\n        return round(min(total * 0.02 * weeks, 10), 2)\n    except Exception:\n        return 0\n',
      { test: 'for total, days, right in ((1000, 0, 0), (1000, 6, 0), (1000, 7, 0), (1000, 8, 20), (1000, 13, 20), (1000, 14, 40), (1000, 34, 80), (1000, 35, 100), (1000, 70, 100), (50, 14, 2), (99.99, 21, 6.0)):\n    got = late_fee(total, days)\n    assert got == right, f"late_fee({total}, {days}) gave {got}, and the request says {right}"\ndef raises(kind, *values):\n    try:\n        late_fee(*values)\n    except kind:\n        return True\n    return False\nassert raises(ValueError, 1000, -1), "a negative number of days"\nassert raises(TypeError, "1000", 14), "a text is a mistake of whoever calls, and must not become 0"' },
      [B('«الأيام السبعة الأولى كلها»: اليوم السابع بلا رسوم أيضاً. و«أسبوع كامل»: قسمة `//`.', '“All of the first seven days”: the seventh day is free too. “A full week”: the division `//`.'), B('الحد 10% **من المبلغ**: `total * 0.10`، لا عشرة ريالات. واحذف `try` كلها.', 'The limit is 10% **of the amount**: `total * 0.10`, and not ten riyals. Take the whole `try` away.')],
      'def late_fee(total, days):\n    """2% of the amount for each full week, nothing for the first seven days, at most 10%."""\n    if days < 0:\n        raise ValueError(f"days cannot be negative: {days}")\n    if days <= 7:\n        return 0\n    return round(min(total * 0.02 * (days // 7), total * 0.10), 2)\n'),
    D(B('اكتب الاختبارات **من الطلب**، قبل أن ترى أي كود: «`split_bill(total, people)` تقسم مبلغاً بالهللات (عدد صحيح) على الناس، وتعيد قائمة. مجموعها يساوي المبلغ **بالضبط**، ولا يزيد أحد عن غيره بأكثر من هللة، ومن يدفع أكثر يأتي أولاً. وصفر أشخاص أو أقل، أو مبلغ سالب: `ValueError`». الملف `bill.py`.', 'Write the tests **from the request**, before you see any code: “`split_bill(total, people)` divides an amount in halalas (a whole number) among people, and returns a list. Its sum is **exactly** the amount, nobody pays more than one halala above another, and those who pay more come first. Zero people or fewer, or a negative amount: a `ValueError`.” The file is `bill.py`.'),
      'from bill import split_bill\n\n\ndef test_even():\n    assert split_bill(100, 4) == [25, 25, 25, 25]\n',
      mut('bill', 'def split_bill(total, people):\n    if people < 1:\n        raise ValueError("at least one person")\n    if total < 0:\n        raise ValueError("a negative amount")\n    share, rest = divmod(total, people)\n    return [share + 1] * rest + [share] * (people - rest)\n',
        [['the rest is lost', '[share + 1] * rest + [share] * (people - rest)', '[share] * people'], ['the first one pays all of the rest', '[share + 1] * rest + [share] * (people - rest)', '[share + rest] + [share] * (people - 1)'], ['those who pay more come last', '[share + 1] * rest + [share] * (people - rest)', '[share] * (people - rest) + [share + 1] * rest'], ['zero people are not refused', 'if people < 1', 'if people < 0'], ['a negative number of people is not refused', 'if people < 1', 'if people == 0'], ['a negative amount is not refused', 'if total < 0', 'if False'], ['nothing to pay is refused', 'if total < 0', 'if total <= 0'], ['one person is refused', 'if people < 1', 'if people < 2'], ['it gives decimals', 'share, rest = divmod(total, people)', 'share, rest = total / people, 0']]),
      [B('`split_bill(1000, 3)` هي `[334, 333, 333]`. ولأن الباقي 1 فقط فأضف حالة باقيها 2، مثل 11 على 3.', '`split_bill(1000, 3)` is `[334, 333, 333]`. Its rest is only 1, so add a case with a rest of 2, such as 11 among 3.'), B('الحدود: شخص واحد، ومبلغ صفر، وصفر أشخاص، و1- شخص، ومبلغ سالب.', 'The limits: one person, an amount of zero, zero people, -1 people, a negative amount.')],
      'import pytest\n\nfrom bill import split_bill\n\n\n@pytest.mark.parametrize("total, people, expected", [\n    (100, 4, [25, 25, 25, 25]),\n    (1000, 3, [334, 333, 333]),\n    (11, 3, [4, 4, 3]),\n    (2, 3, [1, 1, 0]),\n    (0, 2, [0, 0]),\n    (75, 1, [75]),\n])\ndef test_shares(total, people, expected):\n    shares = split_bill(total, people)\n    assert shares == expected\n    assert sum(shares) == total\n\n\n@pytest.mark.parametrize("total, people", [(100, 0), (100, -1), (-1, 2)])\ndef test_what_makes_no_sense_is_refused(total, people):\n    with pytest.raises(ValueError):\n        split_bill(total, people)\n'),
    D(B('اكتب مساعداً للمراجع: `look_at(diff)` تقرأ ناتج `git diff`، وتعيد قائمة نصوص لما يستحق النظر، بترتيب ظهوره:\n\n- `app/pay.py: verify=False` و`app/pay.py: except Exception` لسطر **مضاف** فيه أحدهما.\n- `tests/test_pay.py: assert removed` لسطر `assert` **محذوف** من ملف داخل `tests/`.\n\nوأسطر `+++` و`---` عناوين، وليست تغييراً.', 'Write a helper for the reviewer: `look_at(diff)` reads the output of `git diff`, and returns a list of texts for what deserves a look, in the order in which it comes:\n\n- `app/pay.py: verify=False` and `app/pay.py: except Exception`, for an **added** line with one of them in it.\n- `tests/test_pay.py: assert removed`, for an `assert` line that was **taken away** from a file inside `tests/`.\n\nThe lines with `+++` and `---` are headings, and not a change.'),
      'def look_at(diff):\n    found = []\n    for line in diff.splitlines():\n        if "verify=False" in line:\n            found.append(line)\n    return found\n',
      { test: 'diff = """diff --git a/app/pay.py b/app/pay.py\nindex 1..2 100644\n--- a/app/pay.py\n+++ b/app/pay.py\n@@ -1,4 +1,6 @@\n import json\n-    r = requests.get(url, verify=False)\n+    try:\n+        r = requests.get(url, timeout=5, verify=False)\n+    except Exception:\n+        return None\n     except Exception as old:\n-assert url\ndiff --git a/tests/test_pay.py b/tests/test_pay.py\n--- a/tests/test_pay.py\n+++ b/tests/test_pay.py\n@@ -3,3 +3,3 @@\n def test_pay():\n-    assert pay(100) == 115\n+    assert pay(100)\n-    # assert later\ndiff --git a/tests/test_old.py b/tests/test_old.py\ndeleted file mode 100644\n--- a/tests/test_old.py\n+++ /dev/null\n@@ -1,2 +0,0 @@\n-def test_old():\n-    assert old() == 1\n"""\ngot = look_at(diff)\nassert got == ["app/pay.py: verify=False", "app/pay.py: except Exception", "tests/test_pay.py: assert removed", "tests/test_old.py: assert removed"], got\nassert look_at("") == []' },
      [B('احفظ اسم الملف من سطر `--- a/...` أو `+++ b/...`. وفي ملف محذوف يكون الثاني `/dev/null`، فابق على الأول.', 'Keep the name of the file from the line `--- a/...` or `+++ b/...`. For a deleted file the second one is `/dev/null`, so stay with the first.'), B('السطر المحذوف: `line[1:].strip().startswith("assert ")`، فلا يُحسب التعليق.', 'For a line that was taken away: `line[1:].strip().startswith("assert ")`, so a comment does not count.')],
      'RISKY = ("verify=False", "except Exception")\n\n\ndef look_at(diff):\n    found, name = [], ""\n    for line in diff.splitlines():\n        if line.startswith(("--- ", "+++ ")):\n            path = line[4:]\n            if path != "/dev/null":\n                name = path[2:]\n        elif line.startswith("+"):\n            found += [f"{name}: {risk}" for risk in RISKY if risk in line]\n        elif line.startswith("-") and name.startswith("tests/") and line[1:].strip().startswith("assert "):\n            found.append(f"{name}: assert removed")\n    return found\n'),
    D(B('راجع هذه الدالة بالسؤال الثاني: ماذا لو توقفت في المنتصف؟ `move(source, target, amount)` تنقل كمية بين مخزنين (قاموسان: صنف إلى عدد). أصلحها بحيث إما أن يتم كل شيء، وإما ألا يتغير شيء: صنف ليس في المصدر، أو كمية غير كافية، أو كمية ليست أكبر من صفر: `ValueError`، والمخزنان كما كانا. و`amounts` قاموس فيه عدة أصناف. وصنف وصل إلى صفر يُحذف من المصدر.', 'Review this function with the second question: what if it stops in the middle? `move(source, target, amounts)` moves goods between two stores (dictionaries from an item to a number). Repair it so that either everything is done, or nothing changes: for an item that is not in the source, not enough of it, or an amount that is not above zero, a `ValueError`, with both stores as they were. `amounts` is a dictionary with several items. An item that comes down to zero is taken out of the source.'),
      'def move(source, target, amounts):\n    for item, amount in amounts.items():\n        source[item] = source[item] - amount\n        if source[item] < 0:\n            raise ValueError(f"not enough {item}")\n        target[item] = target[item] + amount\n',
      { test: 'def stores():\n    return {"tea": 5, "mint": 2, "coffee": 9}, {"tea": 1}\na, b = stores()\nmove(a, b, {"tea": 2, "mint": 2})\nassert a == {"tea": 3, "coffee": 9} and b == {"tea": 3, "mint": 2}, (a, b)\nfor amounts in ({"tea": 2, "mint": 3}, {"coffee": 1, "milk": 1}, {"tea": 1, "coffee": 0}, {"tea": 1, "coffee": -4}):\n    a, b = stores()\n    try:\n        move(a, b, amounts)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError(f"{amounts} was accepted")\n    assert (a, b) == stores(), f"{amounts} was refused, but something moved already: {a} {b}"\na, b = stores()\nmove(a, b, {})\nassert (a, b) == stores()' },
      [B('حلقتان: الأولى تفحص كل شيء ولا تغير شيئاً، والثانية تغير.', 'Two loops: the first checks everything and changes nothing, and the second makes the change.'), B('`source.get(item, 0) < amount` تجمع حالتي الغائب والناقص. و`target.get(item, 0) + amount`.', '`source.get(item, 0) < amount` covers both the missing item and too few. And `target.get(item, 0) + amount`.')],
      'def move(source, target, amounts):\n    for item, amount in amounts.items():\n        if amount <= 0:\n            raise ValueError(f"the amount of {item} must be above zero: {amount}")\n        if source.get(item, 0) < amount:\n            raise ValueError(f"not enough {item}")\n    for item, amount in amounts.items():\n        source[item] -= amount\n        target[item] = target.get(item, 0) + amount\n        if source[item] == 0:\n            del source[item]\n')
  ],
  code: [
    C(B('`requirements-dev.txt`: أدوات العمل، منفصلة عما يحتاجه البرنامج', '`requirements-dev.txt`: the tools, apart from what the program needs'), `# python -m pip install -r requirements.txt -r requirements-dev.txt
# fixed versions: a new rule must come on the day you choose, and not in the middle of other work
pytest==9.2.0
coverage==7.18.1
mypy==2.5.0
ruff==0.17.8
pre-commit==4.7.0`, { show: 1 }),
    C(B('نص تعطيه للمساعد مع جدول حالاتك', 'A text for the assistant, together with your table of cases'), `# The cases come from the request and from you. The assistant gets them, and may not change them.
CASES = [
    ("a normal order", {"total": 300, "code": "SAVE10"}, 30),
    ("exactly at the limit", {"total": 200, "code": "SAVE10"}, 20),
    ("a typing mistake", {"total": 300, "code": "SAVE01"}, "ValueError"),
]

def order_for(name, rule, cases):
    """The text that you give to an assistant for one small function."""
    lines = [f"Write one Python function {name}. The rule:", rule, "", "It must give exactly these results:"]
    lines += [f"- {what}: {name}(**{values!r}) -> {expected}" for what, values, expected in cases]
    lines += ["", "No class, no new library, no 'except Exception'.",
              "If the rule leaves a question open, ask it instead of guessing.",
              "Do not change these cases, and do not write other tests in their place."]
    return "\\n".join(lines)

print(order_for("discount", "SAVE10 takes 10% off from 200 riyals on. Any other code is an error.", CASES))`)
  ],
  words: [
    W('to review', 'يراجع عملاً لغيره', 'to read the work of somebody and say what you think', 'Please review my change today.'),
    W('remark', 'ملاحظة', 'a short thing that you say about something', 'She wrote one remark about the empty list.'),
    W('to approve', 'يوافق على', 'to say that something is good enough', 'Two people approve each change.'),
    W('elegant', 'أنيق', 'simple and pleasant to look at', 'Elegant code can still be wrong.'),
    W('to sign for', 'يتحمل المسؤولية بتوقيعه', 'to take the responsibility for something', 'You sign for the code, not the tool.'),
    W('readiness', 'جاهزية', 'the state of being prepared', 'The list checks the readiness of the project.')
  ],
  read: [
    R('GitHub Docs: Building and testing Python', 'https://docs.github.com/en/actions/tutorials/build-and-test-code/python', 'المثال الأول، وقسم Caching dependencies. انتبه: أرقام الإصدارات فيه أقدم مما في درسك.', 'The first example, and the part on caching dependencies. Note that its version numbers are older than those in your lesson.'),
    R('Google: What to look for in a code review', 'https://google.github.io/eng-practices/review/reviewer/looking-for.html', 'صفحة واحدة بالترتيب نفسه تقريباً: التصميم والعمل قبل الشكل.', 'One page, in nearly the same order: the design and what it does come before the form.')
  ],
  challenge: B('راجع مشروع زميل، أو مشروعك من الشهر الثالث كأنه لغيرك. اكتب ثلاث ملاحظات فقط: لكل واحدة مثال يثبتها، وهل هي لازمة أم رأي.',
    'Review a project of a colleague, or your own from month 3 as if it were somebody else’s. Write only three remarks, each with an example that proves it, and say whether it must change or is an opinion.'),
  quiz: [
    Q(B('كتبت `check.py` يطبع `FAILED` عند الفشل. لماذا بقي GitHub أخضر؟', 'You wrote a `check.py` that prints `FAILED` when something fails. Why did GitHub stay green?'), [B('الملف انتهى برمز الخروج `0`', 'The file ended with the exit code `0`'), B('الكلمة يجب أن تكون بحروف صغيرة', 'The word has to be in small letters'), B('GitHub لا يشغّل ملفات بايثون مباشرة', 'GitHub does not run Python files directly'), B('الفحوص تعمل على طلبات الدمج فقط', 'The checks run on pull requests only')], B('الخادم لا يقرأ النص، بل الرمز. `sys.exit(1)` هي ما يجعله أحمر.', 'The server does not read the text, only the code. It is `sys.exit(1)` that makes it red.')),
    Q(B('كل شيء ينجح عندك، ويفشل على GitHub بـ `ModuleNotFoundError`. ما السبب الأقرب؟', 'All passes on your computer, and on GitHub there is a `ModuleNotFoundError`. What is the most likely reason?'), [B('مكتبة عندك ليست في ملف المتطلبات', 'A library you have is not in the requirements file'), B('GitHub يستعمل نسخة أقدم من مشروعك', 'GitHub uses an older version of your project'), B('خادم GitHub بلا اتصال بالإنترنت أصلاً', 'The computer of GitHub has no internet at all'), B('الاختبارات تعمل بترتيب آخر هناك', 'The tests run in another order there')], B('الجهاز النظيف لا يعرف إلا ما كتبته. لهذا هو الحكم الصحيح.', 'The clean computer knows only what you wrote down. That is why it is the right judge.')),
    Q(B('ما أول شيء تقرؤه حين تراجع تغييراً؟', 'What do you read first when you review a change?'), [B('ما الذي طُلب منه أن يفعل', 'What it was asked to do'), B('أسماء المتغيرات في أول ملف', 'The names of variables in the first file'), B('عدد الأسطر المضافة والمحذوفة', 'The number of lines added and removed'), B('هل المسافات والأسطر مرتبة', 'Whether spaces and lines are tidy')], B('كود سليم يفعل شيئاً آخر هو أكثر خطأ يفوت المراجع. والشكل عمل الأدوات.', 'Sound code that does something else is the mistake that reviewers miss most. The form is for the tools.')),
    Q(B('كتب المساعد الدالة واختباراتها، وكلها خضراء. لماذا لا يكفي هذا؟', 'The assistant wrote the function and its tests, and all are green. Why is that not enough?'), [B('قد تصف الاختبارات كوده، لا طلبك', 'The tests may describe its code, not your request'), B('اختبارات المساعد لا تعمل خارج موقعه', 'Its tests do not run outside of its website'), B('الأخضر يعني أن الاختبارات لم تعمل', 'Green means that the tests did not run'), B('المساعد لا يعرف كيف يكتب `assert`', 'An assistant does not know how to write `assert`')], B('الفهم الخاطئ نفسه في الكود وفي الاختبار، فيتفقان. حالاتك أنت تأتي من الطلب.', 'The same misunderstanding is in the code and in the test, so they agree. Your own cases come from the request.')),
    Q(B('اقترح المساعد `pip install fastpdf-tools`، ولا تعرف هذا الاسم. ماذا تفعل؟', 'The assistant suggests `pip install fastpdf-tools`, a name that you do not know. What do you do?'), [B('تفتح صفحته على PyPI ومصدره أولاً', 'Open its page on PyPI, and its source, first'), B('تثبته في بيئة وحده، فلا ضرر منه أبداً', 'Install it in an environment of its own, so it can do no harm'), B('تثبته، فكل ما على PyPI مفحوص وآمن', 'Install it: all that is on PyPI is checked and safe'), B('تسأل المساعد نفسه إن كان الاسم آمناً', 'Ask the same assistant whether the name is safe')], B('قد يكون اسماً مخترعاً سجله شخص آخر بكود ضار. والبيئة المنفصلة لا تمنعه من قراءة ملفاتك.', 'It may be an invented name that somebody registered with harmful code. A separate environment does not stop it from reading your files.')),
    Q(B('سكربت تنقل به ملفات مرة واحدة ثم تحذفه. ما الذي يستحق وقتك؟', 'A script moves some files once, and then you delete it. What is worth your time?'), [B('نسخة من الملفات، وتجربة صغيرة', 'A copy of the files, and a small trial'), B('أنواع كاملة و`mypy --strict`', 'Full types, and `mypy --strict`'), B('فحوص على GitHub عند كل رفع', 'Checks on GitHub at each push'), B('تغطية اختبارات فوق 90%', 'A test coverage above 90%')], B('الضرر هنا ضياع الملفات، والنسخة تحمي منه. والبقية لما سيعيش ويتغير.', 'The harm here is losing files, and a copy protects you from it. The rest is for what will live and change.')),
    T(B('أي اسم في بايثون يعطيك مسار بايثون التي تعمل الآن، لتشغّل بها أداة من البيئة نفسها؟', 'Which name in Python gives you the path of the Python that is running now, so that you can start a tool from the same environment?'), ['sys.executable', 'executable'], B('`[sys.executable, "-m", "ruff", ...]` تضمن أن الأداة من بيئة المشروع.', '`[sys.executable, "-m", "ruff", ...]` makes sure that the tool comes from the environment of the project.')),
    T(B('في أي مجلد من مشروعك يبحث GitHub عن ملفات العمل؟ اكتب المسار.', 'In which folder of your project does GitHub look for workflow files? Write the path.'), ['.github/workflows', '.github/workflows/', '/.github/workflows', '.github\\workflows'], B('أي ملف `.yml` فيه يصير عملاً، ويظهر في تبويب Actions.', 'Each `.yml` file in it becomes a workflow, and shows in the Actions tab.')),
    O(B('رتّب العمل مع مساعد ذكي على دالة جديدة.', 'Put in order: working with an assistant on a new function.'), [B('تكتب حالاتك من الطلب', 'You write your cases from the request'), B('تطلب دالة واحدة صغيرة', 'You ask for one small function'), B('تشغّل حالاتك عليها', 'You run your cases on it'), B('تقرأ كل سطر وتفهمه', 'You read each line, and understand it'), B('تشغّل `check.py` ثم تحفظ', 'You run `check.py`, and then commit')], B('الحالات قبل الكود، وإلا أثّر كوده في ما تتوقعه. والقراءة قبل الحفظ دائماً.', 'The cases come before the code, or its code will shape what you expect. And always read before you commit.'))
  ]
};
