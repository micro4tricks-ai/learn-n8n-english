// Python week 22, day 4 — one look for all of the code, mistakes found by a linter, and a check before each commit: ruff and pre-commit.
// Checked 2026-12-30 with ruff 0.17.8 and pre-commit 4.7.0 (neither runs in the page: their output below was copied from real runs).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('كود نظيف: `ruff` و`pre-commit`', 'Clean code: `ruff` and `pre-commit`'),
  goal: B('تترك ترتيب الكود لأداة، وتجعل أداة ثانية تشير إلى الأخطاء الشائعة، ثم تجعلهما تعملان وحدهما قبل كل حفظ في Git.',
    'You leave the look of the code to a tool, let a second one point at the common mistakes, and then make both run by themselves before each commit in Git.'),
  learn: [
    L(B('الترتيب: لا نقاش بعد اليوم', 'The look: no more discussions'),
      B('مسافتان أم أربع؟ علامة واحدة أم اثنتان؟ كل فريق يضيع في هذا وقتاً. فاتركه لأداة ترتب الملف كله بطريقة واحدة:\n\n```\npython -m pip install ruff\npython -m ruff format .\n```\n\nما في المثال مكتوب بيد مستعجلة. وهذا ناتج الأداة:\n\n```\ndef price_list(items, vat=0.15):\n    return {item["name"]: item["net"] * (1 + vat) for item in items}\n\n\nif __name__ == "__main__":\n    print(price_list([{"name": "tea", "net": 9}]))\n```\n\nتغيّر الشكل فقط: المسافات والأسطر وعلامات النص. **المعنى كما هو**، فلا يخاف أحد من تشغيلها.\n\n- `ruff format --check .` لا تغير شيئاً، وتعطي رمز خروج `1` إن بقي ملف غير مرتب. هذه للخادم.\n- `ruff format --diff .` تعرض ما ستفعله.\n- في VS Code: إضافة Ruff، ثم «Format on Save»، فيترتب الملف كلما حفظته.\n\n**أول مرة في مشروع قديم** تغير كل الملفات. فاجعلها في حفظ وحدها في Git، بلا أي تعديل آخر. وإلا ضاع تغييرك الحقيقي بين ألف سطر تغيرت مسافاتها.',
        'Two spaces or four? One kind of quote or the other? Each team loses time on this. So leave it to a tool that puts the whole file in order in one way:\n\n```\npython -m pip install ruff\npython -m ruff format .\n```\n\nThe example was typed in a hurry. This is what the tool makes of it:\n\n```\ndef price_list(items, vat=0.15):\n    return {item["name"]: item["net"] * (1 + vat) for item in items}\n\n\nif __name__ == "__main__":\n    print(price_list([{"name": "tea", "net": 9}]))\n```\n\nOnly the look has changed: spaces, lines and quotes. **The meaning is the same**, so nobody needs to be afraid of running it.\n\n- `ruff format --check .` changes nothing, and gives the exit code `1` if a file is still untidy. That is for the server.\n- `ruff format --diff .` shows what it would do.\n- In VS Code: the Ruff extension and then “Format on Save”, so the file is put in order each time you save it.\n\n**The first time in an older project** it changes all of the files. So make that a commit of its own in Git, with no other change in it. If not, your real change is lost among a thousand lines whose spaces moved.'),
      `def price_list( items,vat = 0.15 ):
  return { item['name'] : item['net']*(1+vat)
     for item in items }
if __name__=='__main__' :
      print( price_list( [ {'name':'tea','net':9} ] ) )`,
      B('رتّبت الملف وأصلحت خطأً في حفظ واحد. وفي المراجعة لم يجد أحد السطر الذي أصلحته.', 'You put the file in order and repaired a mistake in one commit. In the review nobody could find the line that you had repaired.')),
    L(B('الأخطاء الشائعة: `ruff check`', 'The common mistakes: `ruff check`'),
      B('الأداة نفسها فيها عمل ثان: تقرأ الكود، دون أن تشغّله، وتقارنه بقواعد جُمعت من أخطاء الناس.\n\n```\npython -m ruff check .\n```\n\nوعن المثال قالت:\n\n```\nreport.py:1:1: I001 [*] Import block is un-sorted or un-formatted\nreport.py:1:8: F401 [*] `os` imported but unused\nreport.py:3:21: B006 Do not use mutable data structures for parameter defaults\nreport.py:5:26: SIM115 Use a context manager for opening files\nreport.py:6:5: E722 Do not use bare `except`\nreport.py:8:5: F841 Local variable `count` is assigned to but never used\nFound 6 errors.\n[*] 2 fixable with `--fix` (2 unsafe fixes available with `--fix --unsafe-fixes`).\n```\n\nلكل سطر: الملف والسطر والعمود، ثم **رمز القاعدة**، ثم المشكلة. ولا تحفظ الرموز: `ruff rule B006` تشرح القاعدة بمثال قبل وبعد.\n\nثلاثة منها أخطاء حقيقية تعرفها: `seen=[]` تتذكر النداء السابق، و`except:` تبتلع كل شيء حتى إيقاف البرنامج، والملف يبقى مفتوحاً.\n\n**الإصلاح:**\n\n- `ruff check --fix` تصلح ما عليه `[*]`، وهو آمن: حذف استيراد، وترتيب.\n- `--unsafe-fixes` قد تغير ما يفعله البرنامج. لا تستعملها إلا والاختبارات خضراء، واقرأ الفرق بعدها.\n- والباقي بيدك، لأن القرار لك: ماذا تفعل إن لم يُقرأ الملف؟\n\nو`F821` أهمها: اسم غير معرّف، أي خطأ إملائي سيوقف البرنامج يوم يصل إلى ذلك السطر.',
        'The same tool has a second job: it reads the code, without running it, and compares it with rules that were collected from the mistakes of people.\n\n```\npython -m ruff check .\n```\n\nAbout the example it said:\n\n```\nreport.py:1:1: I001 [*] Import block is un-sorted or un-formatted\nreport.py:1:8: F401 [*] `os` imported but unused\nreport.py:3:21: B006 Do not use mutable data structures for parameter defaults\nreport.py:5:26: SIM115 Use a context manager for opening files\nreport.py:6:5: E722 Do not use bare `except`\nreport.py:8:5: F841 Local variable `count` is assigned to but never used\nFound 6 errors.\n[*] 2 fixable with `--fix` (2 unsafe fixes available with `--fix --unsafe-fixes`).\n```\n\nEach line has the file, the line and the column, then the **code of the rule**, and then the problem. Do not learn the codes by heart: `ruff rule B006` explains the rule with an example of before and after.\n\nThree of them are real mistakes that you know: `seen=[]` remembers the call before, `except:` swallows everything, even stopping the program, and the file stays open.\n\n**The repair:**\n\n- `ruff check --fix` repairs what has a `[*]`, and that is safe: taking away an import, sorting.\n- `--unsafe-fixes` may change what the program does. Use it only when the tests are green, and read the difference afterwards.\n- The rest is for you, because it is your decision: what do you do if the file cannot be read?\n\n`F821` is the most important of all: a name that is not defined, so a spelling mistake that will stop the program on the day it comes to that line.'),
      `import os, json

def load(path, seen=[]):
    try:
        data = json.load(open(path))
    except:
        data = []
    count = len(data)
    for row in data :
        seen.append(row['id'])
    return seen`,
      B('حذفت `F841` بـ `--unsafe-fixes`، وبقي `len(data)` وحده في سطر لا يفعل شيئاً. اقرأ ما أصلحته الأداة.', 'You removed the `F841` with `--unsafe-fixes`, and `len(data)` stayed alone in a line that does nothing. Read what the tool has repaired.')),
    L(B('أي قواعد؟ ومتى تخالفها؟', 'Which rules? And when do you break one?'),
      B('بلا أي إعداد تشغّل الأداة نحو أربعمئة قاعدة مختارة، وهي بداية جيدة. لكنها لا تقول شيئاً عن `eval(name)`! فأضف مجموعات تهمك، في `pyproject.toml`:\n\n| المجموعة | تجد |\n|---|---|\n| `S` | الأمان: `eval`، و`verify=False`، وكلمة سر في الكود |\n| `DTZ` | وقت بلا منطقة زمنية |\n| `C90` | دالة فيها طرق كثيرة جداً |\n| `T20` | `print` منسية في خدمة |\n\n```\n[tool.ruff.lint]\nextend-select = ["S", "DTZ", "C90"]\n\n[tool.ruff.lint.per-file-ignores]\n"tests/*" = ["S101"]\n```\n\nو`S101` تمنع `assert`، وهي كل ما في الاختبارات. لذلك الاستثناء لمجلدها.\n\nأضف مجموعة، وأصلح ما ظهر، ثم الثانية. لا تفتح `ALL`: منها ما يناقض بعضه، ومنها ما لا يهمك، وسيتعلم الفريق أن يتجاهل الأداة.\n\n**وحين تكون على حق والأداة لا تعرف** اكتب الرمز **والسبب**:\n\n```\nvalue = eval(rule)  # noqa: S307 - our own settings file, never from a customer\n```\n\n`# noqa` وحدها تخفي كل خطأ في السطر، اليوم وغداً. ومجموعة `RUF` المفعّلة تخبرك إن صار الاستثناء بلا حاجة.\n\nوالقاعدة ليست قانوناً. إن خالفتها في كل ملف، فاحذفها من الإعداد مرة واحدة.',
        'With no settings at all the tool runs about four hundred chosen rules, and that is a good beginning. But it says nothing about `eval(name)`! So add the groups that matter to you, in `pyproject.toml`:\n\n| Group | What it finds |\n|---|---|\n| `S` | security: `eval`, `verify=False`, a password in the code |\n| `DTZ` | a time without a time zone |\n| `C90` | a function with far too many ways through it |\n| `T20` | a `print` that was forgotten in a service |\n\n```\n[tool.ruff.lint]\nextend-select = ["S", "DTZ", "C90"]\n\n[tool.ruff.lint.per-file-ignores]\n"tests/*" = ["S101"]\n```\n\n`S101` forbids `assert`, and tests are made of nothing else. That is why their folder is an exception.\n\nAdd one group, repair what shows up, and then the next. Do not switch on `ALL`: some of its rules contradict each other, some do not matter to you, and the team will learn to look past the tool.\n\n**When you are right and the tool cannot know**, write the code **and the reason**:\n\n```\nvalue = eval(rule)  # noqa: S307 - our own settings file, never from a customer\n```\n\nA bare `# noqa` hides each mistake in the line, today and tomorrow. The `RUF` group, which is on, tells you when an exception is no longer needed.\n\nA rule is not a law. If you break it in every file, take it out of the settings, once.'),
      `from datetime import datetime

API_PASSWORD = "secret123"                            # S105: a password in the code

def due(order):
    return eval(order["rule"]), datetime.now()        # S307: runs whatever is in the text. DTZ005: which time zone?

def grade(paid, late, big, old):                      # C901: count the ways through it
    if paid:
        if late:
            if big:
                return 1
            elif old:
                return 2
        elif big:
            return 3
        else:
            return 4
    elif late:
        if old:
            return 5
        if big:
            return 6
    elif big and old:
        return 7
    return 8`,
      B('أخذت إعداداً جاهزاً من الإنترنت فيه 60 مجموعة. ظهر 900 خطأ، فأوقف الفريق الأداة كلها.', 'You took ready settings from the internet with 60 groups. There were 900 errors, so the team switched the whole tool off.')),
    L(B('قبل كل حفظ: `pre-commit`', 'Before each commit: `pre-commit`'),
      B('الأداة التي تتذكر أن تشغّلها ستنساها يوم الاستعجال. و`pre-commit` تربطها بـ Git: **قبل** كل `git commit` تعمل الفحوص على الملفات التي ستُحفظ، وإن فشل واحد فلا حفظ.\n\nالملف `.pre-commit-config.yaml` في القالب، ثم مرة واحدة على كل جهاز:\n\n```\npython -m pip install pre-commit\npython -m pre_commit install\npython -m pre_commit run --all-files\n```\n\nوحين تحفظ:\n\n```\nruff check...............................................................Passed\nruff format..............................................................Failed\n- files were modified by this hook\n\nno keys in the code......................................................Passed\n```\n\n**`Failed` هنا ليست مشكلة:** رتّبت الأداة الملف بنفسها، والحفظ توقف لترى ما تغير. فاكتب `git add` ثم `git commit` مرة أخرى، وستمر.\n\nوالفحص الثالث في القالب يبحث عن مفتاح سري في الكود. هذا وحده يستحق الأداة: مفتاح دخل تاريخ Git يبقى فيه، ولا علاج له إلا إلغاؤه عند الخدمة.\n\nثلاثة حدود:\n\n- اجعلها سريعة، ثوان قليلة. الاختبارات الطويلة و`mypy` مكانها الخادم.\n- `git commit --no-verify` يتجاوزها. فهي تذكير لك، لا حراسة. والحراسة على الخادم، غداً.\n- ملف الإعداد يُحفظ في Git، لكن `install` يجب أن يشغّلها كل زميل بنفسه. اكتبها في README.',
        'A tool that you have to remember is forgotten on a busy day. `pre-commit` ties it to Git: **before** each `git commit` the checks run on the files that are about to be saved, and if one fails there is no commit.\n\nThe file `.pre-commit-config.yaml` is in the template, and then once on each computer:\n\n```\npython -m pip install pre-commit\npython -m pre_commit install\npython -m pre_commit run --all-files\n```\n\nWhen you commit:\n\n```\nruff check...............................................................Passed\nruff format..............................................................Failed\n- files were modified by this hook\n\nno keys in the code......................................................Passed\n```\n\n**A `Failed` like this is no problem:** the tool has put the file in order by itself, and the commit stopped so that you can see what changed. Type `git add` and `git commit` once more, and it goes through.\n\nThe third check in the template looks for a secret key in the code. That alone is worth the tool: a key that went into the history of Git stays there, and the only cure is to cancel it at the service.\n\nThree limits:\n\n- Keep it quick, a few seconds. Long tests and `mypy` belong on the server.\n- `git commit --no-verify` goes around it. So it reminds you, and does not guard. The guard is on the server, tomorrow.\n- The settings file is saved in Git, but each colleague has to run `install` themselves. Write it into the README.'),
      `import re
import sys
from pathlib import Path

# A check of your own is a small script: it gets the names of the files, prints what it found, and its exit code decides.
SECRET = re.compile(r"sk-[A-Za-z0-9-]{8,}|-----BEGIN [A-Z ]*PRIVATE KEY|(?:password|token)\\s*=\\s*[\\"'][^\\"']{6,}", re.I)

def problems(path):
    for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        if SECRET.search(line):
            yield f"{path.name}:{number}: this looks like a secret; put it in .env"      # do not print the secret itself

def main(names):
    found = [problem for name in names for problem in problems(Path(name))]
    print("\\n".join(found) or "clean")
    return 1 if found else 0

Path("ok.py").write_text('import os\\nkey = os.environ["SHOP_KEY"]\\n', encoding="utf-8")
Path("bad.py").write_text('import os\\nTOKEN = "a1b2c3d4e5"\\n', encoding="utf-8")
print("exit code", main(["ok.py"]))
print("exit code", main(["ok.py", "bad.py"]))
# in the real file the last line is: sys.exit(main(sys.argv[1:]))`,
      B('توقف الحفظ ثلاث مرات في يوم مستعجل، فاعتاد الفريق `--no-verify`. السبب فحص يأخذ دقيقة. أسرعه أو انقله.', 'The commit stopped three times on a busy day, and the team got used to `--no-verify`. The reason was a check that takes a minute. Make it quicker, or move it.'), { run: 1 }),
    L(B('كيف ترى الأداة كودك؟', 'How does the tool see your code?'),
      B('ليست سحراً، ولا بحثاً عن كلمات. بايثون نفسها تحوّل النص إلى **شجرة**: الملف فيه دالة، وفيها `try`، وفيه `except`. والأداة تمشي في الشجرة وتسأل. والمكتبة القياسية تعطيك الشجرة نفسها: `ast`.\n\nلذلك لا ينخدع الفحص بكلمة `except:` داخل نص أو تعليق.\n\n- `ast.parse(source)` تقرأ دون أن تشغّل.\n- `ast.walk(tree)` تمر على كل القطع.\n- لكل قطعة نوع، مثل `ast.Call` لنداء، ورقم سطر `lineno`.\n\nومتى تكتب قاعدة لك؟ حين يتكرر في مراجعاتكم التعليق نفسه: «لا تستعمل `float` للمال»، «كل نداء للشبكة له `timeout`». الجملة التي تكتبها للمرة الخامسة تستحق سطرين من الكود يكتبانها عنك.\n\nوابحث قبلها: ربما القاعدة موجودة. `S113` مثلاً تجد نداء `requests` بلا `timeout`.\n\n**وما لا تراه الشجرة** هو المعنى: هل الخصم صحيح؟ هل الاسم يصف ما تفعله الدالة؟ هل نحتاج إلى هذا الكود أصلاً؟ لهذا الاختبارات، ولهذا تبقى مراجعة الإنسان، وهي درس الغد.',
        'It is not magic, and it is not a search for words. Python itself turns the text into a **tree**: the file has a function in it, the function has a `try`, and that has an `except`. The tool walks through the tree and asks. The standard library gives you the same tree: `ast`.\n\nThat is why a check is not fooled by the word `except:` inside a text or a comment.\n\n- `ast.parse(source)` reads without running.\n- `ast.walk(tree)` goes through all of the pieces.\n- Each piece has a type, such as `ast.Call` for a call, and a line number, `lineno`.\n\nWhen do you write a rule of your own? When the same remark comes back in your reviews: “no `float` for money”, “each call to the network has a `timeout`”. A sentence that you write for the fifth time deserves two lines of code that write it for you.\n\nLook first, though: maybe the rule is there. `S113`, for one, finds a `requests` call without a `timeout`.\n\n**What the tree does not show** is the meaning: is the discount right? Does the name say what the function does? Do we need this code at all? For that there are tests, and for that a person still reviews, which is tomorrow’s lesson.'),
      `import ast

source = '''
import requests

def rates():
    """An except: in a text is not an except."""
    try:
        return requests.get("https://api.example.com/rates").json()
    except:
        return {}

def order(number):
    return requests.get(f"https://api.example.com/orders/{number}", timeout=10).json()
'''

def check(source):
    for node in ast.walk(ast.parse(source)):
        if isinstance(node, ast.ExceptHandler) and node.type is None:
            yield node.lineno, "a bare except hides all mistakes"
        if isinstance(node, ast.Call) and ast.unparse(node.func) in {"requests.get", "requests.post"}:
            if "timeout" not in {word.arg for word in node.keywords}:
                yield node.lineno, f"{ast.unparse(node.func)} without a timeout may wait for ever"

for line, problem in sorted(check(source)):
    print(f"line {line}: {problem}")
print(ast.dump(ast.parse("requests.get(url)").body[0].value))`,
      B('كتبت فحصاً يبحث عن `except:` بـ `in`، فأوقف الحفظ بسبب جملة في توثيق دالة.', 'You wrote a check that looks for `except:` with `in`, and it stopped a commit because of a sentence in a docstring.'), { run: 1 })
  ],
  practice: [
    P('في مشروع محفوظ في Git شغّل `python -m ruff format --diff .`، ثم بلا `--diff`، واحفظ الناتج وحده.', 'In a project that is saved in Git, run `python -m ruff format --diff .`, then without `--diff`, and commit the result on its own.', 'رسالة مثل `5 files reformatted`، والبرنامج يعمل كما كان.', 'A message such as `5 files reformatted`, and the program works as before.', '1 file reformatted'),
    P('شغّل `python -m ruff check .`، واقرأ أول ثلاثة أسطر بصوتك: ما المشكلة، وماذا قد يحدث بسببها؟', 'Run `python -m ruff check .`, and read the first three lines aloud: what is the problem, and what could it lead to?', 'كل سطر فيه ملف ورقم ورمز.', 'Each line has a file, a number and a code.'),
    P('خذ رمزاً لا تعرفه، واكتب `python -m ruff rule` وبعدها الرمز.', 'Take a code that you do not know, and type `python -m ruff rule` with the code after it.', 'شرح قصير: ماذا تفعل القاعدة، ولماذا، ومثال قبل وبعد.', 'A short text: what the rule does, why, and an example of before and after.', '# bare-except (E722)'),
    P('شغّل `python -m ruff check --fix .`، ثم `git diff`.', 'Run `python -m ruff check --fix .`, and then `git diff`.', 'ترى بالضبط ما أصلحته الأداة، وما زالت اختباراتك خضراء.', 'You see exactly what the tool repaired, and your tests are still green.'),
    P('أضف `extend-select = ["S"]`، وشغّلها مرة أخرى.', 'Add `extend-select = ["S"]`, and run it again.', 'قد تظهر `S113` أو `S105` في كود الشهر الماضي.', 'You may see `S113` or `S105` in last month’s code.'),
    P('ركّب `pre-commit` من القالب، ثم اكتب في ملف تجربة سطراً فيه `sk-ant-test-only`، وحاول أن تحفظه.', 'Set up `pre-commit` from the template, then write a line with `sk-ant-test-only` into a trial file, and try to commit it.', 'توقف الحفظ، وظهر اسم الملف ورقم السطر. احذف السطر بعدها.', 'The commit stopped, with the name of the file and the line. Delete the line afterwards.', 'no keys in the code......................................................Failed')
  ],
  drills: [
    D(B('أصلح ما وجدته الأداة في هذا الملف، بلا `# noqa`:\n\n```\n1:8  F401  `os` imported but unused\n3:21 B006  Do not use mutable data structures for parameter defaults\n5:26 SIM115 Use a context manager for opening files\n6:5  E722  Do not use bare `except`\n8:5  F841  Local variable `count` is assigned to but never used\n```\n\nملف غير موجود يعطي قائمة فارغة. أما JSON مكسور فيرفع خطأه ولا يُخفى. وبلا `seen` تبدأ كل مرة من جديد، ومع `seen` تضيف إليها وتعيدها.', 'Repair what the tool found in this file, without a `# noqa`:\n\n```\n1:8  F401  `os` imported but unused\n3:21 B006  Do not use mutable data structures for parameter defaults\n5:26 SIM115 Use a context manager for opening files\n6:5  E722  Do not use bare `except`\n8:5  F841  Local variable `count` is assigned to but never used\n```\n\nA file that is not there gives an empty list. Broken JSON raises its error, and is not hidden. Without `seen` it starts anew each time, and with `seen` it adds to that list and returns it.'),
      'import os, json\n\ndef load(path, seen=[]):\n    try:\n        data = json.load(open(path))\n    except:\n        data = []\n    count = len(data)\n    for row in data :\n        seen.append(row[\'id\'])\n    return seen\n',
      { file: 'report.py', test: 'import ast, json, pathlib, sys\nsys.path.insert(0, ".")\nsource = pathlib.Path("report.py").read_text(encoding="utf-8")\ntree = ast.parse(source)\nassert "noqa" not in source, "repair it, and do not hide it"\nassert "os" not in {a.name for n in ast.walk(tree) if isinstance(n, ast.Import) for a in n.names}, "F401: os is not used"\nassert not any(isinstance(n, ast.ExceptHandler) and (n.type is None or ast.unparse(n.type) in ("Exception", "BaseException")) for n in ast.walk(tree)), "E722: name the error that you expect"\nassert not any(isinstance(d, (ast.List, ast.Dict, ast.Set)) for n in ast.walk(tree) if isinstance(n, ast.FunctionDef) for d in n.args.defaults), "B006"\nassert "count" not in {n.id for n in ast.walk(tree) if isinstance(n, ast.Name)}, "F841: count is not used"\nassert any(isinstance(n, ast.With) for n in ast.walk(tree)) or "read_text" in source, "SIM115: with open(...)"\npathlib.Path("a.json").write_text(json.dumps([{"id": 1}, {"id": 2}]), encoding="utf-8")\npathlib.Path("broken.json").write_text("[{", encoding="utf-8")\nfrom report import load\nassert load("a.json") == [1, 2] and load("a.json") == [1, 2], "the second call remembers the first"\nmine = [9]\nassert load("a.json", mine) is mine and mine == [9, 1, 2], mine\nempty = []\nassert load("a.json", empty) is empty and empty == [1, 2], "an empty list that was given is still that list"\nassert load("nothing.json") == []\ntry:\n    load("broken.json")\nexcept json.JSONDecodeError:\n    pass\nelse:\n    raise AssertionError("broken JSON was hidden")' },
      [B('`seen=None`، ثم `if seen is None: seen = []`. و`seen or []` ترمي قائمة فارغة أعطاك إياها أحد.', '`seen=None`, and then `if seen is None: seen = []`. With `seen or []` you throw away an empty list that somebody gave you.'), B('الخطأ المتوقع واحد: `FileNotFoundError`.', 'You expect one error only: `FileNotFoundError`.')],
      'import json\n\n\ndef load(path, seen=None):\n    if seen is None:\n        seen = []\n    try:\n        with open(path, encoding="utf-8") as file:\n            data = json.load(file)\n    except FileNotFoundError:\n        data = []\n    for row in data:\n        seen.append(row["id"])\n    return seen\n'),
    D(B('الأداة تقول عن هذه الدالة إنها متداخلة جداً. أعد كتابتها بالنتائج نفسها، وبعمق `if` واحد: اخرج مبكراً. ولا تكرر حد المئتين.', 'The tool says that this function is nested too deeply. Write it again with the same results, and never an `if` inside an `if`: leave early. Do not repeat the limit of two hundred.'),
      'def shipping(order):\n    if order is not None:\n        if order["paid"]:\n            if order["city"] == "Jeddah":\n                if order["total"] >= 200:\n                    return 0\n                else:\n                    return 20\n            else:\n                if order["total"] >= 200:\n                    return 0\n                else:\n                    return 25\n        else:\n            return None\n    else:\n        return None\n',
      { file: 'shipping.py', test: 'import ast, pathlib, sys\nsys.path.insert(0, ".")\nfrom shipping import shipping\nassert shipping(None) is None\nfor paid in (True, False):\n    for city in ("Jeddah", "Riyadh"):\n        for total in (0, 199, 200, 500):\n            right = None if not paid else 0 if total >= 200 else 20 if city == "Jeddah" else 25\n            got = shipping({"paid": paid, "city": city, "total": total})\n            assert got == right and (got is None) == (right is None), (paid, city, total, got)\nsource = pathlib.Path("shipping.py").read_text(encoding="utf-8")\ndef depth(node, now=0):\n    now += isinstance(node, (ast.If, ast.IfExp))\n    return max([now, *(depth(child, now) for child in ast.iter_child_nodes(node))])\nassert depth(ast.parse(source)) == 1, "there is still an if inside an if"\nassert source.count("200") == 1, "the limit is written more than once"' },
      [B('ابدأ بما يخرج: `if order is None or not order["paid"]: return None`.', 'Begin with what leaves: `if order is None or not order["paid"]: return None`.'), B('ثم المجاني، ثم السطر الأخير: `return 20 if ... else 25`.', 'Then the free one, and then the last line: `return 20 if ... else 25`.')],
      'def shipping(order):\n    if order is None or not order["paid"]:\n        return None\n    if order["total"] >= 200:\n        return 0\n    return 20 if order["city"] == "Jeddah" else 25\n'),
    D(B('اكتب `worst(text)` لتعرف من أين تبدأ في مشروع قديم. تقرأ ناتج `ruff check --output-format concise`، وتعيد قائمة أزواج `(الرمز، العدد)` من الأكثر إلى الأقل، والمتساوون بترتيب الحروف. الأسطر الأخرى تُترك. ومسار ويندوز قد يبدأ بـ `C:\\`.', 'Write `worst(text)`, to know where to begin in an older project. It reads the output of `ruff check --output-format concise`, and returns a list of pairs `(code, count)`, from the most to the least, and those with the same count in the order of the alphabet. Other lines are left out. A path on Windows may begin with `C:\\`.'),
      'def worst(text):\n    counts = {}\n    for line in text.splitlines():\n        code = line.split(":")[3].split()[0]\n        counts[code] = counts.get(code, 0) + 1\n    return counts\n',
      { test: 'text = r"""app\\money.py:5:12: S307 Use of possibly insecure function; consider using `ast.literal_eval`\nC:\\work\\a.py:1:8: F401 [*] `os` imported but unused\napp/b.py:12:12: F401 [*] `sys` imported but unused\napp/b.py:20:5: E722 Do not use bare `except`\napp/c d.py:9:101: PLW1510 `subprocess.run` without explicit `check` argument\napp/c d.py:10:1: E722 Do not use bare `except`\napp/c d.py:11:1: F401 [*] `F841:1:1: B006` is a strange name\nFound 7 errors.\n[*] 3 fixable with `--fix` (1 unsafe fix available with `--fix --unsafe-fixes`).\n"""\ngot = worst(text)\nassert got == [("F401", 3), ("E722", 2), ("PLW1510", 1), ("S307", 1)], got\nassert worst("All checks passed!\\n") == [] and worst("") == []' },
      [B('تعبير نمطي من أول السطر: مسار، ثم `:رقم:رقم: `، ثم حروف كبيرة وأرقام.', 'A regular expression from the start of the line: a path, then `:number:number: `, then capital letters and digits.'), B('`re.match(r".+?:\\d+:\\d+: ([A-Z]+\\d+) ", line)`، ثم `sorted(counts.items(), key=lambda pair: (-pair[1], pair[0]))`.', '`re.match(r".+?:\\d+:\\d+: ([A-Z]+\\d+) ", line)`, and then `sorted(counts.items(), key=lambda pair: (-pair[1], pair[0]))`.')],
      'import re\nfrom collections import Counter\n\nFINDING = re.compile(r".+?:\\d+:\\d+: ([A-Z]+\\d+) ")\n\n\ndef worst(text):\n    matches = (FINDING.match(line) for line in text.splitlines())\n    counts = Counter(match.group(1) for match in matches if match)\n    return sorted(counts.items(), key=lambda pair: (-pair[1], pair[0]))\n'),
    D(B('اكتب قاعدة لفريقك: `money_as_float(source)` تعيد أرقام الأسطر، مرتبة، التي يُنادى فيها `float(...)` أو `round(...)` داخل أي دالة في اسمها `price` أو `total` أو `vat`. الكلمة داخل نص أو تعليق لا تُحسب، ولا النداء خارج هذه الدوال.', 'Write a rule for your team: `money_as_float(source)` returns the numbers of the lines, in order, where `float(...)` or `round(...)` is called inside any function that has `price`, `total` or `vat` in its name. The word in a text or a comment does not count, and neither does a call outside of these functions.'),
      'def money_as_float(source):\n    return [number for number, line in enumerate(source.splitlines(), 1) if "float(" in line or "round(" in line]\n',
      { test: 'source = """rate = float("0.15")\n\ndef line_total(price, quantity):\n    # float(price) was here\n    note = "round(price)"\n    return round(float(price) * quantity, 2)\n\ndef weight(text):\n    return float(text)\n\ndef add_vat(net):\n    def half(x):\n        return float(x) / 2\n    return half(net) + my.float(net)\n\nasync def fetch_price(name):\n    return (\n        float(await ask(name))\n    )\n"""\ngot = money_as_float(source)\nassert got == [6, 13, 18], got\nassert money_as_float("x = 1\\n") == []' },
      [B('دورتان: `ast.walk` على الملف لتجد الدوال، ثم `ast.walk(function)` على كل دالة وجدتها.', 'Two walks: `ast.walk` over the file to find the functions, and then `ast.walk(function)` over each one that you found.'), B('`isinstance(node.func, ast.Name) and node.func.id in {"float", "round"}`. وضع الأرقام في `set` كي لا يتكرر سطر.', '`isinstance(node.func, ast.Name) and node.func.id in {"float", "round"}`. Put the numbers into a `set`, so that no line comes twice.')],
      'import ast\n\nMONEY = ("price", "total", "vat")\n\n\ndef money_as_float(source):\n    lines = set()\n    for function in ast.walk(ast.parse(source)):\n        if not isinstance(function, ast.FunctionDef | ast.AsyncFunctionDef):\n            continue\n        if not any(word in function.name for word in MONEY):\n            continue\n        for node in ast.walk(function):\n            if isinstance(node, ast.Call) and isinstance(node.func, ast.Name) and node.func.id in {"float", "round"}:\n                lines.add(node.lineno)\n    return sorted(lines)\n'),
    D(B('أكمل فحصاً لـ `pre-commit`: `main(names)` تقرأ كل ملف، وتطبع سطراً لكل مشكلة، وتعيد رمز الخروج: `1` إن وجدت شيئاً، و`0` إن لم تجد. المشكلات: `name:line: secret` لسطر فيه `sk-` بعدها 8 حروف أو أرقام أو شرطات فأكثر، و`name: too big` لملف أكبر من 500,000 بايت (ولا يُقرأ). ملف ليس نصاً (بايتات لا تُفك بـ UTF-8) يُترك. ولا تطبع السر نفسه.', 'Complete a check for `pre-commit`: `main(names)` reads each file, prints one line for each problem and returns the exit code: `1` if it found anything, and `0` if not. The problems are `name:line: secret`, for a line with `sk-` and then 8 or more letters, digits or dashes, and `name: too big`, for a file of more than 500,000 bytes (which is not read). A file that is not text (bytes that are not UTF-8) is left out. Do not print the secret itself.'),
      'def main(names):\n    for name in names:\n        for line in open(name):\n            if "sk-" in line:\n                print(name, line)\n    return 0\n',
      { test: 'import contextlib, io, pathlib\npathlib.Path("a.py").write_text("x = 1\\nKEY = \'sk-ant-abc12345\'\\nrisk-free = 2\\nsk-short\\n", encoding="utf-8")\npathlib.Path("ok.py").write_text("print(\'سلام\')\\n", encoding="utf-8")\npathlib.Path("logo.png").write_bytes(b"\\x89PNG\\xff\\xfe sk-abcdefghijk")\npathlib.Path("big.csv").write_text("sk-abcdefghijk\\n" + "x" * 500_000, encoding="utf-8")\ndef go(names):\n    said = io.StringIO()\n    with contextlib.redirect_stdout(said):\n        code = main(names)\n    return code, said.getvalue().splitlines()\ncode, said = go(["a.py", "ok.py", "logo.png", "big.csv"])\nassert code == 1 and said == ["a.py:2: secret", "big.csv: too big"], (code, said)\nassert go(["ok.py", "logo.png"])[0] == 0, "nothing was found, so it is 0"\nassert go([])[0] == 0' },
      [B('الحجم أولاً: `path.stat().st_size`. ثم `try` حول `read_text(encoding="utf-8")` مع `except UnicodeDecodeError: continue`.', 'The size first: `path.stat().st_size`. Then a `try` around `read_text(encoding="utf-8")`, with `except UnicodeDecodeError: continue`.'), B('التعبير: `sk-[A-Za-z0-9-]{8,}`. وعدّ المشكلات في متغير، ثم `return 1 if found else 0`.', 'The expression is `sk-[A-Za-z0-9-]{8,}`. Count the problems in a variable, and then `return 1 if found else 0`.')],
      'import re\nfrom pathlib import Path\n\nSECRET = re.compile(r"sk-[A-Za-z0-9-]{8,}")\nLIMIT = 500_000\n\n\ndef main(names):\n    found = 0\n    for name in names:\n        path = Path(name)\n        if path.stat().st_size > LIMIT:\n            print(f"{name}: too big")\n            found += 1\n            continue\n        try:\n            lines = path.read_text(encoding="utf-8").splitlines()\n        except UnicodeDecodeError:\n            continue\n        for number, line in enumerate(lines, 1):\n            if SECRET.search(line):\n                print(f"{name}:{number}: secret")\n                found += 1\n    return 1 if found else 0\n')
  ],
  code: [
    C(B('إعداد `ruff` لمشروع حقيقي', 'Settings of `ruff` for a real project'), `# in pyproject.toml, then: python -m ruff check .  and  python -m ruff format .
[tool.ruff]
line-length = 100

[tool.ruff.lint]
extend-select = ["S", "DTZ", "C90"]     # on top of the rules that are on by themselves

[tool.ruff.lint.per-file-ignores]
"tests/*" = ["S101", "S105"]            # assert, and made-up passwords, belong in tests

[tool.ruff.lint.mccabe]
max-complexity = 8                      # C901: a function with more ways through it than this`, { show: 1 }),
    C(B('`.pre-commit-config.yaml`: الأدوات من بيئة مشروعك، وفحص للمفاتيح', '`.pre-commit-config.yaml`: the tools from your own environment, and a check for keys'), `# once: python -m pre_commit install      by hand: python -m pre_commit run --all-files
# start Git from the terminal in which the environment of the project is active
repos:
  - repo: local
    hooks:
      - id: ruff-check
        name: ruff check
        entry: python -m ruff check --fix
        language: system
        types: [python]
      - id: ruff-format              # after the check, because --fix may leave untidy lines
        name: ruff format
        entry: python -m ruff format
        language: system
        types: [python]
      - id: secrets
        name: no keys in the code
        entry: '(sk-ant-|-----BEGIN [A-Z ]*PRIVATE KEY)'
        language: pygrep
        types: [text]
        exclude: '^\\.pre-commit-config\\.yaml$'

# teams often take the hooks from the makers of the tool instead; then rev is the version, for everybody:
#  - repo: https://github.com/astral-sh/ruff-pre-commit
#    rev: v0.17.8
#    hooks: [{id: ruff-check, args: [--fix]}, {id: ruff-format}]`, { show: 1 })
  ],
  words: [
    W('linter', 'أداة تجد الأخطاء الشائعة دون تشغيل', 'a tool that finds common mistakes without running the code', 'The linter found an unused import.'),
    W('formatter', 'أداة ترتب شكل الكود', 'a tool that gives all of the code the same look', 'The formatter changed only the spaces.'),
    W('bare', 'مجرد، بلا شيء معه', 'with nothing after it or around it', 'A bare except catches everything.'),
    W('hook', 'فحص يعمل وحده عند حدث', 'a check that runs by itself when something happens', 'The hook stopped my commit.'),
    W('tidy', 'مرتب', 'in good order', 'The tool keeps our files tidy.'),
    W('clutter', 'فوضى تزيد الشيء صعوبة', 'too many things in the way', 'Unused imports are clutter.')
  ],
  read: [
    R('Ruff: Tutorial', 'https://docs.astral.sh/ruff/tutorial/', 'اقرأ حتى Rule Selection، وطبّقها على ملف لك.', 'Read as far as Rule Selection, and do it with a file of yours.'),
    R('pre-commit: Quick start', 'https://pre-commit.com/#quick-start', 'الخطوات الأربع الأولى فقط. والباقي مرجع.', 'Only the first four steps. The rest is for looking things up.')
  ],
  challenge: B('شغّل الأداة على أقدم مشروع عندك، واحسب بـ `worst` أكثر ثلاث قواعد تكراراً. أصلح واحدة منها في المشروع كله، في حفظ واحد. ماذا تعلمت عن عاداتك في الشهر الأول؟',
    'Run the tool on your oldest project, and use `worst` to find the three rules that come up most. Repair one of them in the whole project, in one commit. What did you learn about your habits in the first month?'),
  quiz: [
    Q(B('ما الذي تغيره `ruff format`؟', 'What does `ruff format` change?'), [B('شكل الكود، لا ما يفعله', 'The look of the code, not what it does'), B('الأخطاء الشائعة فيه', 'The common mistakes in it'), B('أسماء المتغيرات القصيرة وغير الواضحة', 'Short names of variables that are not clear'), B('أنواع المتغيرات الناقصة', 'Types that are missing')], B('المسافات والأسطر وعلامات النص فقط. والأخطاء عمل `ruff check`.', 'Only spaces, lines and quotes. Mistakes are the job of `ruff check`.')),
    Q(B('`F821 Undefined name`: لماذا هذا أهم من `F401` (استيراد غير مستعمل)؟', '`F821 Undefined name`: why does it matter more than `F401` (an unused import)?'), [B('سيوقف البرنامج عند ذلك السطر', 'It will stop the program at that line'), B('لأنه يبطئ تشغيل البرنامج', 'Because it makes the program slower'), B('لأن الأداة تصلحه وحدها', 'Because the tool repairs it by itself'), B('لأنه يخص الأمان والكلمات السرية', 'Because it is about security and passwords')], B('اسم مكتوب خطأً: `NameError` يوم يصل التشغيل إليه، وربما عند عميل. والاستيراد الزائد لا يضر.', 'A name that is spelled wrong: a `NameError` on the day the program comes to it, maybe at a customer. An extra import does no harm.')),
    Q(B('متى تستعمل `--unsafe-fixes`؟', 'When do you use `--unsafe-fixes`?'), [B('مع اختبارات خضراء، وتقرأ الفرق', 'With green tests, and you read the difference'), B('دائماً، فهي أسرع من الإصلاح باليد', 'Always, because it is quicker than doing it by hand'), B('داخل `pre-commit` لكل الفريق', 'In `pre-commit`, for the whole team'), B('لا تُستعمل أبداً في أي مشروع', 'Never, in any project')], B('قد تغير ما يفعله البرنامج. الاختبار يحرس المعنى، وعينك ترى ما تركته وراءها.', 'It may change what the program does. The tests guard the meaning, and your eyes see what it left behind.')),
    Q(B('أي سطر يخالف القاعدة بطريقة صحيحة؟', 'Which line breaks a rule in the right way?'), ['`eval(rule)  # noqa: S307 - our own settings file`', '`eval(rule)  # noqa`', '`eval(rule)  # ruff is wrong about this one here`', '`eval(rule)  # type: ignore[S307]`'], B('الرمز يحصر الاستثناء في قاعدة واحدة، والسبب يخبر من يقرأ بعدك هل ما زال صحيحاً.', 'The code limits the exception to one rule, and the reason tells whoever reads it later whether it still holds.')),
    Q(B('حفظت، فقال `ruff format: Failed - files were modified by this hook`. ماذا تفعل؟', 'You commit, and it says `ruff format: Failed - files were modified by this hook`. What do you do?'), [B('`git add` ثم `git commit` مرة أخرى', '`git add`, and then `git commit` again'), B('`git commit --no-verify` لتتجاوز الفحص', '`git commit --no-verify`, to go around the check'), B('ترتب الملف بيدك سطراً سطراً', 'Put the file in order by hand, line by line'), B('تحذف ملف الإعداد وتعيد التثبيت', 'Delete the settings and install it again')], B('رتبت الأداة الملف وتوقفت لترى. والنسخة المرتبة لم تدخل الحفظ بعد، فأضفها.', 'The tool has put the file in order, and stopped so that you can look. The tidy version is not in the commit yet, so add it.')),
    Q(B('لماذا لا يكفي `pre-commit` وحده لحراسة المشروع؟', 'Why is `pre-commit` alone not enough to guard the project?'), [B('يمكن تجاوزه، أو نسيان تركيبه', 'One can go around it, or forget to install it'), B('لا يعمل إلا على لينكس', 'It only works on Linux'), B('لا يفحص إلا ملفات بايثون', 'It only checks Python files'), B('يعمل بعد الحفظ لا قبله', 'It runs after the commit, and not before')], B('هو على جهاز كل واحد. والحارس الذي لا يتجاوزه أحد يعمل على الخادم، وهو درس الغد.', 'It lives on each person’s computer. The guard that nobody goes around runs on the server, which is tomorrow’s lesson.')),
    T(B('أي أمر يشرح لك القاعدة `B006`؟ اكتبه كاملاً بعد `python -m`.', 'Which command explains the rule `B006` to you? Write all of it after `python -m`.'), ['ruff rule B006', 'python -m ruff rule B006'], B('يعرض الشرح والسبب ومثالاً قبل وبعد، دون إنترنت.', 'It shows the text, the reason and an example, without the internet.')),
    T(B('أي خيار يجعل `ruff format` تفحص فقط ولا تغير شيئاً؟', 'Which option makes `ruff format` only check, and change nothing?'), ['--check', '`--check`', 'ruff format --check'], B('رمز الخروج `1` يعني أن ملفاً غير مرتب، فيتوقف الخادم عنده.', 'An exit code of `1` means that a file is untidy, and the server stops there.')),
    O(B('رتّب إدخال `ruff` إلى مشروع قديم.', 'Put in order: bringing `ruff` into an older project.'), [B('احفظ ما عندك في Git', 'Commit what you have in Git'), B('رتّب كل الملفات بـ `ruff format`', 'Put all of the files in order with `ruff format`'), B('احفظ الترتيب وحده', 'Commit the new look on its own'), B('أصلح ما وجدته `ruff check`، قاعدة قاعدة', 'Repair what `ruff check` found, one rule at a time'), B('ركّب `pre-commit` ليبقى نظيفاً', 'Set up `pre-commit`, so that it stays clean')], B('الترتيب في حفظ وحده يبقي الإصلاحات الحقيقية واضحة لمن يراجعها.', 'With the look in a commit of its own, the real repairs stay easy to see in a review.'))
  ]
};
