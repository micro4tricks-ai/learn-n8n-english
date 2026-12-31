// modules.html: building software with AI coding agents (type «module», assets/js/modules.js).
// Principles only: commands, prices and model names change every month, so they stay in the official links.
(function(){
var R = String.raw;
function T(ar, en){ return { ar: ar, en: en }; }
function C(t, body, ex){ var o = { t: T(t[0], t[1]), body: T(body[0], body[1]) }; if(ex) o.ex = ex; return o; }
function Q(q, o, a, why){ return { q: T(q[0], q[1]), o: o.map(function(x){ return Array.isArray(x) ? T(x[0], x[1]) : x; }), a: a, why: T(why[0], why[1]) }; }
SECTIONS.add({
  page: 'modules', id: 'codeagents', order: 17, kind: 'ls', type: 'module',
  title: T('البناء بمساعدة وكلاء البرمجة', 'Building with AI coding agents'),
  nav: T('وكلاء البرمجة', 'Coding agents'),
  desc: T('كيف تعمل مع `Claude Code` أو `Codex` أو `GitHub Copilot` كما يعمل المحترف: مهمة محددة، وخطة، وخطوات صغيرة، ودليل على أن العمل صحيح. الشرح هنا للمبادئ التي تبقى، أما الأوامر والأسعار فتتغير كل شهر، وروابطها الرسمية في آخر القسم.',
    'How to work with `Claude Code`, `Codex` or `GitHub Copilot` the way a professional does: a clear task, a plan, small steps, and proof that the work is right. This section teaches the principles that last; commands and prices change every month, so follow the official links at the end.'),
  items: [
    C(['ما الوكيل؟ وماذا يحدث في كل دورة؟', 'What is an agent, and what happens in each turn?'],
      ['النموذج لا يفعل إلا شيئاً واحداً: يكتب نصاً. البرنامج الذي حوله هو الذي يفتح الملفات ويشغّل الأوامر ثم يعيد إليه النتيجة، فيكتب الخطوة التالية. هذه الحلقة (اقرأ، اقترح، شغّل، انظر) هي **الوكيل**.\n\nويترتب على ذلك أمران:\n- **الحدود الحقيقية في البرنامج لا في الكلام.** جملة «لا تحذف شيئاً» رجاء، أما قاعدة الصلاحيات فمنع.\n- **كل ما قيل يُرسَل من جديد في كل دورة.** انظر كيف يكبر المُرسَل في هذا المثال مع أن طلبك سطر واحد.',
       'The model does one thing only: it writes text. The program around it opens files, runs commands and hands the result back, and then the model writes the next step. That loop (read, propose, run, look) is the **agent**.\n\nTwo things follow:\n- **Real limits live in the program, not in words.** «Do not delete anything» is a request; a permission rule is a barrier.\n- **Everything said is sent again on every turn.** Watch how the amount sent grows in this example, although your request is one line.'],
      [{ run: 'py', code: R`history = ["fix the total in the invoice"]          # your request
results = {"read invoice.py": 4200, "run the tests": 9000, "edit invoice.py": 600}

total = 0
for step, size in results.items():
    sent = sum(len(m) for m in history)              # the whole history goes out again
    total += sent
    print(f"{step:16} sends {sent:6} characters")
    history += [step, "x" * size]                    # the result joins the history
print("sent in all:", total)`, out: 'read invoice.py  sends     28 characters\nrun the tests    sends   4243 characters\nedit invoice.py  sends  13256 characters\nsent in all: 17527' }]),
    C(['ما لا يراه الوكيل', 'What the agent cannot see'],
      ['يعرف الوكيل ما وُضع أمامه فقط. وحين تنقصه معلومة فإنه **يملأ الفراغ بالإجابة الأكثر شيوعاً ويكمل** دون أن يخبرك غالباً. وهذا ما لا يراه عادةً:\n- الخادم الحقيقي وحجم البيانات فيه، والسجلات القديمة الغريبة.\n- حدود الخدمات التي تتصل بها (كم طلباً في الدقيقة مثلاً).\n- قواعد العمل التي لم يكتبها أحد، وما اتُّفق عليه في مكالمة.\n- ما تنوي بناءه بعد شهر.\n\nلذلك قد يكون التعديل صحيحاً داخل ملفه وضاراً بالنظام كله. **القاعدة:** اكتب قبل كل مهمة الحقائق القليلة التي لا يُظهرها الكود.',
       'An agent knows only what is put in front of it. When a fact is missing it **fills the gap with the most common answer and carries on**, usually without telling you. What it normally does not see:\n- the live server, the size of its data, and the odd old records;\n- the limits of the services you call (requests per minute, for example);\n- business rules nobody wrote down, and what was agreed on a call;\n- what you plan to build next month.\n\nSo a change can be correct inside its file and harmful to the system. **Rule:** before each task, write down the few facts the code does not show.']),
    C(['اكتب المهمة كأنها عقد صغير', 'Write the task as a small contract'],
      ['كل ما لم تذكره سيختاره الوكيل نيابة عنك. المهمة الجيدة أربعة أجزاء: **النتيجة**، و**الحدود** (الملفات المسموح بها)، و**ما ليس مطلوباً**، و**شروط قبول** يستطيع أي شخص أن يجيب عنها بنعم أو لا. ولإعادة تسمية متغير تكفي جملة واحدة.\n\nأضف في النهاية: «قبل أن تبدأ، اكتب ما تراه غير واضح». هذا السؤال أرخص مكان تصحح فيه سوء الفهم.',
       'Whatever you leave out, the agent chooses for you. A good task has four parts: the **result**, the **limits** (which files may change), what is **out of scope**, and **acceptance conditions** anyone could answer with yes or no. For renaming a variable, one sentence is enough.\n\nAdd at the end: «before you start, list what is unclear». That question is the cheapest place to fix a misunderstanding.'],
      [{ code: T('النتيجة: صفحة الحجز ترفض حجزين متداخلين للقاعة نفسها.\nالحدود: عدّل booking.py وtest_booking.py فقط. لا مكتبات جديدة.\nغير مطلوب: تغيير شكل الصفحة، أو تعديل الحجوزات القديمة.\nالقبول:\n1. حجز 10:00-11:00 ثم 10:30-11:30 للقاعة نفسها: يُرفض.\n2. حجز 10:00-11:00 ثم 11:00-12:00: يُقبل (التلامس ليس تداخلاً).\n3. الوقت نفسه في قاعة أخرى: يُقبل.\n4. حجز ملغى لا يمنع حجزاً جديداً.\n5. نهاية قبل البداية: يُرفض برسالة واضحة.\nقبل أن تبدأ: اكتب ما تراه غير واضح، ثم خطة من صفحة واحدة. لا تعدّل شيئاً بعد.',
          'Result: the booking page refuses two overlapping bookings of the same room.\nLimits: change booking.py and test_booking.py only. No new libraries.\nOut of scope: the look of the page, or old bookings.\nAcceptance:\n1. 10:00-11:00 then 10:30-11:30 in the same room: refused.\n2. 10:00-11:00 then 11:00-12:00: accepted (touching is not overlapping).\n3. The same time in another room: accepted.\n4. A cancelled booking does not block a new one.\n5. End before start: refused with a clear message.\nBefore you start: list what is unclear, then a one-page plan. Do not edit anything yet.') }]),
    C(['خطة أولاً، ثم خطوات صغيرة', 'Plan first, then small steps'],
      ['إذا كانت المهمة تمس أكثر من ملف أو منطقة لا تعرفها، فاطلب ثلاث مراحل: **استكشاف** دون تعديل، ثم **أسئلة**، ثم **خطة في ملف**: الهدف والطريقة والملفات والاختبارات والمخاطر وما ليس داخلاً. احذف الزيادات هنا، فحذف سطر من خطة أرخص من حذف مئة سطر من الكود.\n\nبعد ذلك: جزء صغير يعمل، ثم فحص، ثم `git commit`، ثم الجزء التالي. الـ commit هنا **نقطة حفظ**: إذا فسد شيء فارجع بـ Git إلى آخر نقطة سليمة. ولا تطلب من الوكيل بالكلام أن «يعيد النسخة القديمة»، فقد تحصل على خليط لم يجربه أحد.',
       'When a task touches more than one file, or a part you do not know, ask for three stages: **explore** without editing, then **questions**, then a **plan in a file**: goal, approach, files, tests, risks and what is not included. Remove the extras here: deleting a line of a plan is cheaper than deleting a hundred lines of code.\n\nAfter that: one small working piece, a check, `git commit`, then the next piece. A commit here is a **save point**: if something breaks, go back with Git to the last good one. Do not ask the agent in words to «bring back the old version»; you may get a mixture nobody has tested.']),
    C(['أعطه طريقة ليتحقق بنفسه', 'Give it a way to check itself'],
      ['أمر واحد ينتهي بـ «نجح» أو «فشل» يحوّل التخمين إلى تصحيح: اختبارات، أو فحص أنواع، أو لقطة شاشة للصفحة، أو طلب تجريبي للـ API. إن لم يكن عندك أمر كهذا، فاجعله أول مهمة قبل الميزة نفسها.\n\n- **أنت** تكتب القيم المتوقعة، لا الوكيل. فمن كتب الكود بفهم خاطئ سيكتب الاختبار بالفهم نفسه.\n- الاختبار الجديد يجب أن **يفشل قبل التعديل** وينجح بعده.\n- «انتهيت» ليست دليلاً. الدليل هو الأمر وناتجه **بعد آخر تعديل**.',
       'One command that ends in «pass» or «fail» turns guessing into correcting: tests, a type check, a screenshot of the page, or a sample request to the API. If you have no such command, make it the first task, before the feature.\n\n- **You** write the expected values, not the agent. Whoever wrote the code with a wrong understanding writes the test with the same one.\n- A new test must **fail before the change** and pass after it.\n- «Done» is not evidence. The command and its output **after the last edit** are.']),
    C(['أين تكتب القاعدة؟', 'Where does a rule belong?'],
      ['لكل أداة حالة تناسبها:\n\n| القاعدة | مكانها |\n|---|---|\n| صحيحة لكل مهمة في المشروع | ملف التعليمات (`CLAUDE.md` أو `AGENTS.md`) |\n| خطوات تتكرر لعمل معيّن | skill |\n| لا يجوز كسرها أبداً | قاعدة منع أو hook |\n| قراءة كثيرة أو رأي مستقل | sub-agent |\n| نظام خارج المشروع | أمر جاهز أولاً، ثم MCP |\n\n**ملف التعليمات** قصير لأنه يُرسَل دائماً: أوامر التشغيل والاختبار، وأين توجد الأشياء، وما يخالف المعتاد، والممنوع. أضف سطراً بعد خطأ تكرر، واحذف ما كان سيفعله من تلقاء نفسه.\n\nو**الـ hook** برنامج صغير يعمل عند لحظة ثابتة، قبل الكتابة مثلاً، ويستطيع أن يرفض. هذا نموذج لفكرته (صيغة الأدوات الحقيقية مختلفة قليلاً):',
       'Each tool suits one case:\n\n| The rule | Its place |\n|---|---|\n| True for every task in the project | the instruction file (`CLAUDE.md` or `AGENTS.md`) |\n| Steps repeated for one kind of job | a skill |\n| Must never be broken | a deny rule or a hook |\n| A lot of reading, or a fresh opinion | a sub-agent |\n| A system outside the project | a ready command first, then MCP |\n\nThe **instruction file** is short because it is always sent: how to run and test, where things are, what differs from the usual, what is forbidden. Add a line after a repeated mistake, and delete what it would do anyway.\n\nA **hook** is a small program that runs at a fixed moment, such as before a write, and can refuse. This is a model of the idea (real tools use a slightly different format):'],
      [{ run: 'py', code: R`import json
from pathlib import PurePosixPath

PROTECTED = {".env", "id_rsa", "secrets.json"}

def guard(message):
    """0 = allow, 2 = refuse. Anything unclear is refused."""
    try:
        path = PurePosixPath(json.loads(message)["path"])
    except (ValueError, KeyError, TypeError):
        return 2, "no readable path"
    if ".." in path.parts or path.is_absolute():
        return 2, "outside the project"
    if path.name.lower() in PROTECTED:
        return 2, "protected file"
    return 0, "ok"

for m in ['{"path": "src/app.py"}', '{"path": "config/.ENV"}', '{"path": "../notes.txt"}', '{}']:
    print(*guard(m), "<-", m)`, out: '0 ok <- {"path": "src/app.py"}\n2 protected file <- {"path": "config/.ENV"}\n2 outside the project <- {"path": "../notes.txt"}\n2 no readable path <- {}' }]),
    C(['الصلاحيات والأسرار', 'Permissions and secrets'],
      ['قسّم الأوامر إلى ثلاث مجموعات:\n- **مسموح دون سؤال:** القراءة، وتشغيل الاختبارات، وعرض Git.\n- **بسؤال:** تثبيت مكتبة، والرفع (`push`)، والشبكة، وأي شيء خارج مجلد المشروع.\n- **ممنوع:** ملفات الأسرار، ومفاتيح مجلدك الشخصي، والإنتاج، وكل ما لا يمكن الرجوع عنه.\n\nاعمل في مجلد مخصص للمشروع، لا في `Documents`. ولا تُطفئ كل الأسئلة إلا داخل جهاز وهمي مؤقت لا يحزنك فقده. النسخة على GitHub تحمي المشروع وحده، لا جهازك.\n\nأما **الأسرار**: فكل ما يقرؤه الوكيل قد يصل إلى مزوّد الخدمة أو إلى سجل أو إلى commit. اذكر له اسم المتغير لا قيمته. والمفتاح الذي لصقته في المحادثة يُعدّ مكشوفاً: غيّره.',
       'Sort commands into three groups:\n- **Allowed without asking:** reading, running tests, viewing Git.\n- **Ask first:** installing a library, `push`, the network, anything outside the project folder.\n- **Denied:** secret files, the keys in your home folder, production, and anything that cannot be undone.\n\nWork in a folder of its own for the project, not in `Documents`. Turn all questions off only inside a throw-away virtual machine you would not miss. A copy on GitHub protects the project, not your computer.\n\nAs for **secrets**: whatever the agent reads may reach the provider, a log or a commit. Give it the name of the variable, not its value. A key you pasted into the chat counts as leaked: replace it.']),
    C(['نص غريب داخل الجلسة', 'Outside text inside the session'],
      ['صفحة ويب أو بلاغ (`issue`) أو بريد قد يحتوي على أوامر، والنموذج **لا يملك طريقة مضمونة للتمييز بين الأمر والبيانات**. يكتمل الخطر حين تجتمع ثلاثة أشياء في جلسة واحدة:\n1. بيانات خاصة.\n2. نص كتبه غيرك.\n3. طريق لإرسال شيء إلى الخارج.\n\n**القاعدة:** أزل واحداً منها على الأقل. جلسة تقرأ الويب لا تحمل مفاتيحك، وجلسة عندها بيانات العملاء لا تفتح روابط. واقرأ أي skill أو hook أو إضافة قبل تثبيتها، فهي تعمل بصلاحيات حسابك.',
       'A web page, an issue or an email can contain orders, and the model has **no dependable way to tell an order from data**. The danger is complete when three things meet in one session:\n1. private data,\n2. text written by someone else,\n3. a way to send something out.\n\n**Rule:** remove at least one of them. A session that reads the web does not hold your keys, and a session with customer data does not open links. And read any skill, hook or plugin before you install it, because it runs with the rights of your account.']),
    C(['راجع ما كتبه', 'Review what it wrote'],
      ['قبل أن تفتح الفروق (`diff`)، قل أي الملفات تتوقع أن تراها. ثم اقرأ بهذا الترتيب: **الاختبارات**، ثم مسارات الخطأ، ثم البيانات، ثم المسار الرئيسي أخيراً. واقرأ في كل مرة: السطور **المحذوفة**، والمكتبات الجديدة، وقيم الإعدادات.\n\nوهناك علامة تستطيع آلة أن تراها: اختبارات أُضعفت لكي تنجح. هذا البرنامج يعدّ التحققات قبل التعديل وبعده، لكنه لا يرى قيمة متوقعة تغيّرت، ولذلك تبقى قراءتك لازمة.',
       'Before you open the diff, say which files you expect to see. Then read in this order: the **tests**, the error paths, the data, and the main path last. Every time, read the **removed** lines, the new libraries and the values of settings.\n\nOne sign can be seen by a machine: tests weakened so that they pass. This program counts the checks before and after the change. It does not see an expected value that was edited, so your own reading is still needed.'],
      [{ run: 'py', code: R`import ast

def strength(source):
    asserts = skips = 0
    for node in ast.walk(ast.parse(source)):
        if isinstance(node, ast.Assert):
            asserts += 1
        if isinstance(node, ast.Attribute) and node.attr.startswith("skip"):
            skips += 1
    return asserts, skips

before = """
def test_total():
    assert total([]) == 0
    assert total([200]) == 200
    assert total([200, 50]) == 250
"""
after = """
@pytest.mark.skip
def test_total():
    assert total([200]) == 200
"""
a, b = strength(before), strength(after)
print(f"asserts {a[0]} -> {b[0]}, skips {a[1]} -> {b[1]}:", "REVIEW" if b[0] < a[0] or b[1] > a[1] else "ok")`, out: 'asserts 3 -> 1, skips 0 -> 1: REVIEW' }]),
    C(['متى تبدأ جلسة جديدة؟', 'When to start a fresh session'],
      ['مهمة جديدة = جلسة جديدة. وعلامات الجلسة المتعبة: يناقض نفسه، ويعيد فتح ما حُسم، ويغيّر الأسماء.\n\nوإذا فشل إصلاح الخطأ نفسه **مرتين**، فتوقف: ارجع إلى آخر commit سليم، وافتح جلسة جديدة، وأعطها **رسالة الخطأ كما هي** لا نظريتك القديمة. المحاولات الفاشلة نفسها تملأ الذاكرة وتجرّه إلى الطريق الخطأ، وجملة «انسَ ما قلناه» لا تحذف شيئاً.\n\nقبل أن تغلق جلسة طويلة، اطلب ملف تسليم: ما تم، وما تقرر ولماذا، وما بقي، والخطوة التالية.',
       'A new task means a new session. Signs of a tired one: it contradicts itself, reopens settled questions and renames things.\n\nWhen the same fault survives **two** repairs, stop: go back to the last good commit, open a new session, and give it the **raw error message**, not your old theory. Failed attempts fill the memory too and pull it back to the wrong road, and «forget what we said» removes nothing.\n\nBefore you close a long session, ask for a handover file: what is done, what was decided and why, what is open, and the next step.']),
    C(['إن لم تكن مبرمجاً', 'If you are not a programmer'],
      ['أنت لا تستطيع الحكم على الكود، لكنك تستطيع الحكم على **السلوك**. صف كل عملية من بدايتها إلى نتيجتها، ومعها أربع حالات: حقل فارغ، وضغطتان متتاليتان، وانقطاع الاتصال، ومستخدم ليس له حق. واكتب ما تتوقعه **قبل** أن تجرّب.\n\nوبعد كل خطوة اطلب ثلاثة أشياء: قائمة الملفات التي تغيرت، وما حُذف، و**ما لم يُفحص**.\n\n**الحد الفاصل:** نموذج أولي أو أداة داخلية صغيرة، نعم. أما الدفع وتسجيل الدخول والبيانات الصحية وبيانات الناس، فيراجعها مختص قبل النشر.',
       'You cannot judge the code, but you can judge the **behaviour**. Describe each action from its start to its result, with four extra cases: an empty field, a double click, a lost connection, and a user who has no right to it. Write down what you expect **before** you try.\n\nAfter every step ask for three things: the list of changed files, what was removed, and **what was not checked**.\n\n**The line:** a prototype or a small internal tool, yes. Payments, sign-in, health data and other people’s data are reviewed by a qualified person before launch.'])
  ],
  mistakes: [
    C(['مكتبة لا وجود لها', 'A library that does not exist'],
      ['الاسم المحتمل ليس اسماً حقيقياً. الأسوأ أن المهاجمين يسجّلون هذه الأسماء المتوقعة، فيُثبَّت البرنامج الضار دون أي خطأ. افحص كل اسم جديد في الموقع الرسمي (عمره، ومالكه، ورابط الكود) قبل التثبيت. هذا البرنامج يُخرج الأسماء التي لا تعرفها:',
       'A likely name is not a real one. Worse, attackers register the names a model is likely to invent, so the harmful package installs without any error. Check every new name on the official registry (its age, owner and source link) before you install it. This program prints the names you do not know:'],
      [{ run: 'py', code: R`import ast, sys

KNOWN = {"requests", "openpyxl"}          # the libraries your project really uses
source = """
import csv, json
import requests
from openpyxl import Workbook
import fast_invoice_utils
"""
names = set()
for node in ast.walk(ast.parse(source)):
    if isinstance(node, ast.Import):
        names |= {a.name.split(".")[0] for a in node.names}
    elif isinstance(node, ast.ImportFrom) and node.level == 0:
        names.add(node.module.split(".")[0])
print("check before installing:", sorted(names - KNOWN - sys.stdlib_module_names))`, out: 'check before installing: [\'fast_invoice_utils\']' }]),
    C(['طلب صغير لمس عشرة ملفات', 'A small request touched ten files'],
      ['السبب غياب الحدود، أو زيادات بقيت في الخطة. اكتب الملفات المسموح بها، وقارن بعد كل خطوة، وأرجع الباقي، واجعل كل «تحسين» مهمة مستقلة. سجّل نقطة البداية أولاً، فالمقارنة بـ `HEAD` لا تُظهر شيئاً بعد أن يعمل الوكيل commit.',
       'The cause is a missing boundary, or extras left in the plan. Write down the allowed files, compare after each step, put the rest back, and make every «improvement» a task of its own. Note the starting point first: once the agent has committed, comparing with `HEAD` shows nothing.'],
      [{ run: 'git', repo: 'scope', code: R`git init -q -b main
mkdir src && echo "a" > src/booking.py && echo "b" > src/page.py
git add . && git commit -q -m "start"
START=$(git rev-parse HEAD)

echo "a2" > src/booking.py; echo "b2" > src/page.py; echo "x" > helper.py
git add . && git commit -q -m "agent work"

echo "src/booking.py" > allowed.txt
git diff --name-only $START | grep -vxFf allowed.txt | sed 's/^/OUT OF SCOPE: /'`, out: 'OUT OF SCOPE: helper.py\nOUT OF SCOPE: src/page.py' }]),
    C(['حذف صامت أثناء «التنظيف»', 'Silent deletion during a «clean-up»'],
      ['حين يعيد الوكيل كتابة ملف كامل، قد يختفي تحقق أو ميزة بدا أنها غير مستخدمة. عُدّ السطور المحذوفة (`git diff --numstat`) واسأل عن سبب كل حذف. وقبل إعادة ترتيب كود قديم، اكتب اختباراً يصف سلوكه الحالي.',
       'When an agent rewrites a whole file, a check or a feature that looked unused can vanish. Count the removed lines (`git diff --numstat`) and ask why each one went. Before rearranging old code, write a test that records how it behaves today.']),
    C(['الموافقة دون قراءة', 'Clicking «allow» without reading'],
      ['سببها كثرة الأسئلة غير المهمة. اسمح للأوامر الآمنة بقاعدة ثابتة، فيقلّ عدد الأسئلة ويصبح كل سؤال جديراً بالقراءة.',
       'It comes from too many unimportant questions. Allow the safe commands with a fixed rule, so that questions become few and each one is worth reading.']),
    C(['نصيحة صحيحة لكنها قديمة', 'Advice that is real but outdated'],
      ['تدريب النموذج توقف عند تاريخ معيّن. اذكر الإصدارات المثبتة عندك، وأعطه صفحة التوثيق الحالية، ولا تسأله أبداً: «ما أحدث إصدار؟».',
       'The model’s training stopped at a date. State the versions you have installed, give it the current documentation page, and never ask it «what is the latest version?».']),
    C(['لا أحد يفهم الكود', 'Nobody understands the code any more'],
      ['علامته أن كل سؤال يعود إلى الوكيل. لا تدمج جزءاً لا تستطيع شرحه بصوت مسموع، واكتب بعض الكود بيدك، وصغّر التعديلات. **من يدمج الكود هو المسؤول عنه**، لا الأداة.',
       'The sign is that every question goes back to the agent. Do not merge a part you cannot explain aloud, write some code by hand, and keep changes small. **Whoever merges the code answers for it**, not the tool.'])
  ],
  tasks: [
    { q: T('ظهر خطأ في حساب المجموع، وفي المشروع 8 نقاط حفظ. اكتب أمراً يجعل Git يجد أول commit أفسد الحساب دون أن تقرأ أي كود.', 'A total is suddenly wrong and the project has 8 save points. Make Git find the first commit that broke it, without reading any code.'),
      a: T('`git bisect run` يشغّل فحصك على نقاط من المنتصف: 0 تعني سليم، و1 تعني فاسد. ثلاث محاولات تكفي لثماني نقاط، لأن كل محاولة تحذف النصف. هذه هي فائدة الخطوات الصغيرة.', '`git bisect run` runs your check on the middle points: 0 means good and 1 means bad. Three tries are enough for eight points, because each one removes half. This is what small steps buy you.'),
      ex: [{ run: 'git', repo: 'bisect', code: R`git init -q -b main
for i in 1 2 3 4 5 6 7 8; do
  if [ $i -lt 6 ]; then echo "print(2 + 2)" > total.py; else echo "print(2 + 3)" > total.py; fi
  echo "$i" > note.txt
  git add . && git commit -q -m "step $i"
done
printf 'test "$(python total.py | tr -d "\\r")" = "4"\n' > check.sh
git bisect start HEAD HEAD~7 > /dev/null
git bisect run bash check.sh > /dev/null 2>&1
git show -s --format="first bad: %s" refs/bisect/bad`, out: 'first bad: step 6' }] },
    { q: T('حوّل هذا الطلب إلى شروط قبول: «أريد زر تصدير للعملاء».', 'Turn this wish into acceptance conditions: «I want an export button for customers».'),
      a: T('مثال: 1) الملف `CSV` بترميز UTF-8 وتظهر الأسماء العربية سليمة في Excel. 2) فيه الأعمدة: الاسم والهاتف والمدينة، لا غير. 3) يصدّر ما يظهر بعد التصفية، لا كل العملاء. 4) إذا لم توجد نتائج ينزل ملف فيه العناوين فقط. 5) من ليس مديراً لا يرى الزر، والرابط المباشر يرفضه أيضاً. لاحظ كم قراراً كان الوكيل سيتخذه عنك.', 'For example: 1) a UTF-8 `CSV` file whose Arabic names open correctly in Excel. 2) The columns are name, phone and city, nothing else. 3) It exports what the filter shows, not every customer. 4) With no results, the file holds the headings only. 5) Someone who is not a manager does not see the button, and the direct link refuses them too. Notice how many decisions the agent would have made for you.') },
    { q: T('أي أداة تناسب كل حالة: (أ) تنسيق الكود بعد كل تعديل دون استثناء، (ب) خطوات إصدار نسخة جديدة، (ج) البحث في 300 ملف عن مكان دالة، (د) أمر تشغيل الاختبارات؟', 'Which tool fits each case: (a) format the code after every edit, no exceptions, (b) the steps of releasing a version, (c) searching 300 files for where a function is used, (d) the command that runs the tests?'),
      a: T('(أ) hook، لأن الآلة تستطيع الحكم ولا استثناء. (ب) skill، لأنها خطوات تتكرر ولا تلزم في كل مهمة. (ج) sub-agent، فيقرأ هو ويعود إليك بالملخص وتبقى جلستك نظيفة. (د) ملف التعليمات، لأنه يلزم في كل مهمة.', '(a) A hook: a machine can decide and there are no exceptions. (b) A skill: repeated steps that not every task needs. (c) A sub-agent: it does the reading and returns a summary, so your session stays clean. (d) The instruction file: every task needs it.') },
    { q: T('قال الوكيل: «أصلحت الخطأ وكل الاختبارات ناجحة». ما ثلاثة أشياء تطلبها أو تفحصها قبل أن تصدق؟', 'The agent says: «I fixed the bug and all tests pass». Name three things to ask for or check before you believe it.'),
      a: T('الأمر الذي شُغّل وناتجه بعد آخر تعديل. فروق ملفات الاختبار: هل نقص تحقق أو تغيرت قيمة متوقعة؟ هل كان هناك اختبار يفشل بسبب هذا الخطأ قبل الإصلاح؟ ثم شغّله أنت مرة واحدة.', 'The command it ran and its output after the last edit. The diff of the test files: did a check disappear or an expected value change? Was there a test that failed because of this bug before the fix? Then run it yourself once.') }
  ],
  quiz: [
    Q(['كتبت في ملف التعليمات: «لا تقرأ ملف `.env`». ما الذي ينقص؟', 'You wrote in the instruction file: «do not read `.env`». What is missing?'],
      [['لا شيء، ملف التعليمات يُقرأ في بداية كل جلسة', 'Nothing, the file is read at the start of every session'], ['قاعدة منع في صلاحيات الأداة نفسها', 'A deny rule in the permissions of the tool itself'], ['تكرار الجملة بحروف كبيرة في آخر الملف', 'Repeating the sentence in capitals at the end of the file'], ['نقل الجملة إلى أول رسالة في المحادثة', 'Moving the sentence to the first message of the chat']], 1,
      ['ملف التعليمات نص قد يتجاهله النموذج. الممنوع يحتاج إلى حاجز في البرنامج الذي حوله.', 'The instruction file is text the model may ignore. Something forbidden needs a barrier in the program around it.']),
    Q(['فشل إصلاح الخطأ نفسه مرتين. ما الخطوة الأفضل؟', 'The same bug survived two repairs. What is the best next step?'],
      [['أن تكتب: انسَ ما سبق وجرّب مرة ثالثة', 'Write: forget all that and try a third time'], ['أن تطلب منه إعادة كتابة الملف كله من الصفر', 'Ask it to rewrite the whole file from nothing'], ['الرجوع إلى آخر commit سليم وجلسة جديدة برسالة الخطأ', 'Go back to the last good commit and open a new session with the error'], ['اختيار نموذج أقوى في الجلسة نفسها والمتابعة', 'Pick a stronger model in the same session and go on']], 2,
      ['المحاولات الفاشلة باقية في الذاكرة وتجرّه إلى الطريق نفسه، والكود تغيّر مرتين بلا فائدة.', 'The failed attempts stay in its memory and pull it back to the same road, and the code has changed twice for nothing.']),
    Q(['ما الذي يجعل جلسة تقرأ صفحات الويب خطرة فعلاً؟', 'What makes a session that reads web pages truly dangerous?'],
      [['أن تكون الصفحات طويلة فتملأ الذاكرة', 'The pages are long and fill the memory'], ['أن تحمل معها بيانات خاصة وتستطيع الإرسال إلى الخارج', 'It also holds private data and can send things out'], ['أن تكون الصفحات بلغة غير لغة المشروع', 'The pages are in another language than the project'], ['أن يكون النموذج من الفئة الخفيفة الرخيصة', 'The model is one of the light and cheap ones']], 1,
      ['نص غريب وبيانات خاصة وطريق إلى الخارج: إذا اجتمعت الثلاثة فقد ينفّذ النموذج أمراً مكتوباً في الصفحة.', 'Outside text, private data and a way out: when the three meet, the model may carry out an order written in the page.']),
    Q(['من الأفضل أن يكتب القيم المتوقعة في الاختبار المهم؟', 'Who should write the expected values of an important test?'],
      [['الوكيل الذي كتب الكود، لأنه يعرفه جيداً', 'The agent that wrote the code, since it knows it well'], ['لا أحد، تكفي نسبة التغطية المرتفعة', 'Nobody, a high coverage figure is enough'], ['الوكيل بعد أن يشغّل الكود ويرى الناتج', 'The agent, after running the code and seeing the output'], ['شخص يعرف ما يجب أن يحدث في العمل', 'A person who knows what should happen in the business']], 3,
      ['من فهم المطلوب خطأً سيكرر الخطأ في الكود وفي الاختبار، فينجحان معاً.', 'Whoever misunderstood the request repeats the mistake in both the code and the test, and the two agree with each other.']),
    Q(['ما أول ما تقرؤه في فروق كتبها وكيل؟', 'What do you read first in a diff written by an agent?'],
      [['ملفات الاختبار وما حُذف منها', 'The test files and what was removed from them'], ['أطول ملف، لأن فيه معظم العمل', 'The longest file, since most of the work is there'], ['التعليقات، لأنها تشرح القصد', 'The comments, since they explain the intent'], ['رسالة الـ commit، فهي تلخص كل شيء', 'The commit message, since it sums everything up']], 0,
      ['إذا أُضعفت الاختبارات، فكل علامة خضراء بعدها بلا معنى.', 'If the tests were weakened, every green mark after that means nothing.']),
    Q(['متى يناسب sub-agent أكثر من غيره؟', 'When does a sub-agent fit best?'],
      [['حين تعتمد كل خطوة على الخطوة السابقة', 'When each step depends on the one before'], ['حين تريد خفض مجموع الـ tokens', 'When you want to lower the total number of tokens'], ['حين تحتاج إلى قراءة كثيرة وتريد الخلاصة فقط', 'When a lot must be read and you want only the summary'], ['حين يعدّل اثنان الملف نفسه معاً', 'When two of them edit the same file together']], 2,
      ['له ذاكرة منفصلة، فتبقى جلستك نظيفة. لكنه لا يقلل المجموع، والخطوات المتتابعة أفضل في جلسة واحدة.', 'It has a memory of its own, so your session stays clean. It does not lower the total, and dependent steps are better in one session.'])
  ],
  weeks: [['python', 22, 5], ['n8n', 17, 1], ['n8n', 2, 5], ['js', 28, 1]],
  links: [
    { t: T('توثيق Claude Code', 'Claude Code documentation'), url: 'https://code.claude.com/docs/en/overview' },
    { t: T('Claude Code: أفضل الممارسات', 'Claude Code: best practices'), url: 'https://code.claude.com/docs/en/best-practices' },
    { t: T('توثيق Codex', 'Codex documentation'), url: 'https://developers.openai.com/codex/' },
    { t: T('توثيق GitHub Copilot', 'GitHub Copilot documentation'), url: 'https://docs.github.com/en/copilot' },
    { t: 'AGENTS.md', url: 'https://agents.md/' },
    { t: 'Git: git bisect', url: 'https://git-scm.com/docs/git-bisect' }
  ]
});
})();
