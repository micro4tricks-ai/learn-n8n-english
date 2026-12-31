// modules.html: software craft: reading, changing and promising, whatever the language (type «module», assets/js/modules.js).
(function(){
var R = String.raw;
function T(ar, en){ return { ar: ar, en: en }; }
function C(t, body, ex){ var o = { t: T(t[0], t[1]), body: T(body[0], body[1]) }; if(ex) o.ex = ex; return o; }
function K(q, a, ex){ var o = { q: T(q[0], q[1]) }; if(a) o.a = T(a[0], a[1]); if(ex) o.ex = ex; return o; }
function Q(q, o, a, why){ return { q: T(q[0], q[1]), o: o.map(function(x){ return Array.isArray(x) ? T(x[0], x[1]) : x; }), a: a, why: T(why[0], why[1]) }; }

SECTIONS.add({
  page: 'modules', id: 'craft', order: 5, kind: 'ls', type: 'module',
  title: T('حرفة البرمجة: كود يعتمد عليه الناس', 'Software craft: code people rely on'),
  nav: T('حرفة البرمجة', 'Software craft'),
  desc: T('أغلب تكلفة البرنامج تأتي **بعد** النسخة الأولى، عندما يغيّره شخص لم يكن في الغرفة، وغالباً هو أنت. هنا ما لا تعلّمه دروس اللغة: كيف تقرأ كود غيرك، وكيف تفشل بوضوح، وكيف تغيّر دون أن تكسر، وكيف تقدّر وقتاً، وتقول «لا» بلطف.',
    'Most of a program’s cost comes **after** the first version, when somebody who was not in the room has to change it, and often that is you. Here is what language lessons do not teach: how to read other people’s code, fail clearly, change without breaking, estimate time, and say «no» kindly.'),
  items: [
    C(['كيف تقرأ كوداً لم تكتبه؟', 'How do you read code you did not write?'],
      ['لا تقرأ من أول ملف إلى آخره. ادخل من الخارج إلى الداخل:\n\n1. شغّله. مشروع لا يعمل عندك لن تفهمه.\n2. ملاحظات القرارات والـ README، ثم الناس.\n3. **طلب حقيقي واحد**، من نقطة الدخول حتى نهايته، مع نقطة توقف (breakpoint).\n4. أسماء الدوال قبل أجسامها، ثم تأكد أن الأسماء صادقة.\n5. الاختبارات تقول النية، والاختبار الغريب غالباً ذكرى عطل قديم.\n\nوإذا لم تكن لديك مهمة، فابدأ من الملفات التي **تتغير أكثر**: هناك يعيش العمل وتعيش الأعطال. الأمر الأخير في المثال يصلح لأي مستودع.',
       'Do not read from the first file to the last. Go from the outside in:\n\n1. Run it. You will not understand a project that does not run for you.\n2. The decision notes and the README, then the people.\n3. **One real request**, from the entry point to its end, with a breakpoint.\n4. Names of functions before their bodies; then check that the names are honest.\n5. Tests tell the intention, and a strange test is often the memory of an old fault.\n\nWith no task in hand, start from the files that **change most**: the work lives there, and so do the faults. The last command in the example suits any repository.'],
      [{ run: 'git', repo: 'churn', code: R`git init -q .                                             # a small repository to try it on
for change in "prices.py" "prices.py app.py" "prices.py app.py" "prices.py" "readme.md"; do
  for f in $change; do echo "a line" >> $f; done
  git add . && git commit -qm "Change $change"
done
git log --name-only --pretty=format: | grep -v '^$' | sort | uniq -c | sort -rn`, out: '      4 prices.py\n      2 app.py\n      1 readme.md' }]),
    C(['حالات لا يمكن كتابتها', 'States that cannot be written'],
      ['أربعة حقول نعم/لا لشحنة: `packed, sent, delivered, returned`. كم حالة ممكنة؟ 16. وكم منها له معنى؟ خمس. الإحدى عشرة الباقية أعطال تنتظر: «سُلّمت ولم تُرسل».\n\nالحل حقل **واحد** اسمه `state`، وقائمة بالانتقالات المسموحة.\n\n**العلامات:** تعليق يقول «صالح فقط عندما…» بجانب حقل، أو نداء مثل `send(True, False)`: لا أحد يعرف معنى الاثنين. أعطها أسماء.\n\nوحقل نعم/لا واحد مستقل لا بأس به.',
       'Four yes/no fields for a parcel: `packed, sent, delivered, returned`. How many states are possible? 16. How many have a meaning? Five. The other eleven are faults that wait: «delivered but never sent».\n\nThe cure is **one** field called `state`, and a list of allowed moves.\n\n**The signs:** a comment that says «valid only when…» beside a field, or a call like `send(True, False)`: nobody knows what the two mean. Give them names.\n\nOne independent yes/no field is fine.'],
      [{ run: 'py', code: R`from itertools import product
steps = ["packed", "sent", "delivered", "returned"]
possible = list(product([False, True], repeat=4))
sensible = [s for s in possible if all(before or not after for before, after in zip(s, s[1:]))]
print(len(possible), "possible,", len(sensible), "sensible")

MOVES = {"new": {"packed"}, "packed": {"sent"}, "sent": {"delivered"}, "delivered": {"returned"}, "returned": set()}
def move(state, to):
    if to not in MOVES[state]: raise ValueError(f"cannot go from {state} to {to}; allowed: {sorted(MOVES[state]) or 'nothing'}")
    return to
print(move("packed", "sent"))
try: move("packed", "delivered")
except ValueError as e: print("refused:", e)`, out: '16 possible, 5 sensible\nsent\nrefused: cannot go from packed to delivered; allowed: [\'sent\']' }]),
    C(['الفشل ثلاثة أنواع', 'There are three kinds of failure'],
      ['| النوع | مثال | القناة |\n|---|---|---|\n| خطأ في الكود | نسيت معاملاً | استثناء، ويتوقف |\n| نتيجة عادية | البطاقة مرفوضة، صف ناقص | **قيمة تُعاد** مع السبب |\n| العالم يفشل | الشبكة، القرص | استثناء، يُلتقط حيث تستطيع الإعادة |\n\nلغة Go تجبرك على رؤية الخطأ في الطريق العادي، و Rust تكتبه في النوع. وفي بايثون وجافاسكربت **استعِر الفكرة**: ما سيتفرع عنده المنادي يُعاد كنتيجة، والباقي استثناء.\n\nوأخبر بكل الأخطاء **معاً**. نموذج يعيدك خمس مرات لخمسة حقول يفقدك العميل.',
       '| Kind | Example | Channel |\n|---|---|---|\n| a fault in the code | you forgot an argument | an exception, and it stops |\n| an ordinary outcome | the card is refused, a row is incomplete | **a returned value** with the reason |\n| the world fails | network, disk | an exception, caught where you can retry |\n\nGo makes you meet the error on the ordinary road, and Rust writes it in the type. In Python and JavaScript **borrow the idea**: what the caller will branch on is returned as a result; the rest is an exception.\n\nAnd report all the errors **together**. A form that sends you back five times for five fields loses the customer.'],
      [{ run: 'py', code: R`rows = [("Mona", "120"), ("", "80"), ("Omar", "ninety"), ("Sara", "60"), ("Ali", "45")]

def check(row):                                          # returns (order, reasons): an ordinary outcome is not an exception
    name, amount = row
    reasons = [] if name else ["name is empty"]
    if not amount.isdigit(): reasons.append(f"amount is not a number: {amount}")
    return (None, reasons) if reasons else ((name, int(amount)), [])

saved, refused = [], []
for number, row in enumerate(rows, 1):
    order, reasons = check(row)
    if reasons: refused.append((number, reasons))
    else: saved.append(order)
print(len(saved), "saved,", len(refused), "refused")
for number, reasons in refused: print("  row", number, "|", "; ".join(reasons))`, out: '3 saved, 2 refused\n  row 2 | name is empty\n  row 3 | amount is not a number: ninety' }]),
    C(['التقط حيث تستطيع أن تفعل شيئاً', 'Catch where you can do something'],
      ['الدوال السفلى تعرف القليل، والعليا تعرف ماذا أراد المستخدم. لذلك:\n\n- التقط فقط حيث تستطيع **الإعادة**، أو اختيار طريق آخر، أو الشرح. وإلا فاتركه يصعد.\n- وهو يصعد أضف اسم العملية، واحتفظ بالأصل: `cause` في جافاسكربت، و`raise … from e` في بايثون.\n- **سجّل مرة واحدة**، حيث عالجته. وإلا ظهر العطل نفسه خمس مرات فظننتها خمسة.\n- هل تعيد المكتبة المحاولة وحدها؟ حلقتا إعادة **تتضاعفان**: ثلاث في ثلاث تسع.\n\nورسائل الخطأ تصل إلى السجلات والبريد، فلا تضع فيها بيانات الناس.',
       'Low functions know little; high functions know what the user wanted. So:\n\n- Catch only where you can **retry**, choose another road, or explain. Otherwise let it rise.\n- As it rises add the name of the operation, and keep the original: `cause` in JavaScript, `raise … from e` in Python.\n- **Log once**, where you handled it. Otherwise one fault appears five times and you think there are five.\n- Does the library already retry by itself? Two retry loops **multiply**: three times three is nine.\n\nError messages reach logs and mail, so put no personal data in them.'],
      [{ run: 'node', code: R`async function read(path)   { throw new Error("ENOENT: no such file"); }
async function prices(day) { try { return await read(day + ".csv"); } catch (e) { throw new Error("load prices for " + day, { cause: e }); } }
async function report(day) { try { return await prices(day); }        catch (e) { throw new Error("build the daily report", { cause: e }); } }

try { await report("2026-12-20"); }
catch (e) {                                              // the edge: one log line, with the whole road
  const road = []; for (let x = e; x; x = x.cause) road.push(x.message);
  console.log("FAILED " + road.join(" <- "));
}`, out: 'FAILED build the daily report <- load prices for 2026-12-20 <- ENOENT: no such file' }]),
    C(['قلب يقرر، وغلاف ينفّذ', 'A core that decides, a shell that acts'],
      ['القلب يأخذ قيماً عادية، **ومنها «الآن»**، ويعيد قراراً. لا ساعة، ولا قاعدة بيانات، ولا شبكة. والغلاف يقرأ الساعة والقاعدة، ويسأل القلب، وينفّذ جوابه.\n\nلماذا؟ لأن القواعد هي ما يتغير وما يخطئ، وهكذا تُختبر بجدول من الأسطر دون أي تمثيل (mock).\n\n**القاعدة:** إذا احتاج اختبار قاعدة إلى mock، فأخرج القاعدة من الغلاف. وإذا كان السكربت ينقل بيانات فقط، فلا قلب فيه، فلا تخترع واحداً. والفكرة نفسها في n8n: عقدة Code واحدة تقرر، والعقد حولها تقرأ وترسل.',
       'The core takes plain values, **including «now»**, and returns a decision. No clock, no database, no network. The shell reads the clock and the database, asks the core, and carries out its answer.\n\nWhy? Because the rules are what changes and what goes wrong, and this way they are tested with a table of lines and nothing pretended (no mock).\n\n**The rule:** if testing a rule needs a mock, move the rule out of the shell. If a script only moves data, there is no core in it, so do not invent one. The same idea works in n8n: one Code node decides, and the nodes around it read and send.'],
      [{ run: 'py', code: R`from datetime import date

def decide(due, today, reminders_sent, paid):            # the core: values in, a decision out
    late = (today - due).days
    if paid or late < -3:    return "nothing"
    if reminders_sent == 0:  return "remind politely"
    if late > 14:            return "call them"
    return "nothing"

due = date(2026, 12, 10)
for today, sent, paid, expected in [
    (date(2026, 12, 1),  0, False, "nothing"),  (date(2026, 12, 8),  0, False, "remind politely"),
    (date(2026, 12, 12), 1, False, "nothing"),  (date(2026, 12, 25), 1, False, "call them"),
    (date(2026, 12, 25), 1, True,  "nothing")]:
    got = decide(due, today, sent, paid)
    print("ok  " if got == expected else "FAIL", today, got)`, out: 'ok   2026-12-01 nothing\nok   2026-12-08 remind politely\nok   2026-12-12 nothing\nok   2026-12-25 call them\nok   2026-12-25 nothing' }]),
    C(['صاحب الحاجة يكتب الوصف', 'The one who needs it writes the description'],
      ['كودك يحتاج من خدمة البريد شيئاً واحداً: `send(to, text)`. فليصف **هو** ما يحتاجه، بعمليتين أو ثلاث، ولا يستورد مكتبة فيها ستون.\n\nالنتيجة: تغيّر شركة البريد في مكان واحد، وتضع في الاختبار بديلاً من ثلاثة أسطر، والمورّد لا يعرف أن هناك وصفاً أصلاً.\n\nلكن لا تكتب الوصف **قبل** الحاجة: خمس واجهات، لكل واحدة تنفيذ واحد، مرونة لمستقبل متخيل. الاختبار الذي يحتاج بديلاً، أو الحالة الثانية الحقيقية، هما الإذن.',
       'Your code needs one thing from a mail service: `send(to, text)`. Let **it** describe what it needs, in two or three operations, and not import a library with sixty.\n\nThe result: you change the mail company in one place, the test gets a stand-in of three lines, and the supplier does not even know that there is a description.\n\nBut do not write the description **before** the need: five interfaces with one implementation each are flexibility for an imagined future. A test that needs a stand-in, or a real second case, is the permission.'],
      [{ run: 'py', code: R`from typing import Protocol

class Sender(Protocol):                                  # written by the code that needs it
    def send(self, to: str, text: str) -> None: ...

def remind(customers: list[dict], sender: Sender) -> int:
    late = [c for c in customers if c["days_late"] > 0]
    for c in late: sender.send(c["mail"], f"Your invoice is {c['days_late']} days late.")
    return len(late)

class Fake:
    def __init__(self): self.sent = []
    def send(self, to, text): self.sent.append((to, text))

fake = Fake()
print(remind([{"mail": "a@example.com", "days_late": 4}, {"mail": "b@example.com", "days_late": 0}], fake), fake.sent)`, out: '1 [(\'a@example.com\', \'Your invoice is 4 days late.\')]' }]),
    C(['كل ما يُرى يصبح وعداً', 'Whatever is visible becomes a promise'],
      ['إذا وصل الناس إلى شيء فسيستعملونه، حتى ما لم تكتبه في التوثيق: ترتيب القائمة، ونص رسالة الخطأ. هذا اسمه Hyrum’s law. لذلك **الخاص هو الأصل**.\n\nولتغيير وعد: أضف الشكل الجديد، وأعلن، ثم احذف القديم لاحقاً. وإذا كان الكسر لا بد منه فاجعله **يصرخ**، لا يعطي نتيجة مختلفة في صمت.\n\nوأرقام الإصدار لغة هذا الوعد: الأول يكسر، والثاني يضيف، والثالث يصلح. و`0.x` لا يعد بشيء.',
       'If people can reach something, they will use it, including what you never documented: the order of a list, the words of an error message. This is called Hyrum’s law. So **private is the default**.\n\nTo change a promise: add the new form, announce it, then remove the old one later. If a break is unavoidable, make it **shout**, not quietly give a different result.\n\nVersion numbers are the language of this promise: the first breaks, the second adds, the third repairs. And `0.x` promises nothing.'],
      [{ run: 'py', code: R`import warnings
warnings.simplefilter("always")
warnings.showwarning = lambda message, *_: print("  warning:", message)

def total(prices, *, tax_rate=None, tax=None):           # tax was the old name, and people used 15 for 15%
    if tax is not None:
        warnings.warn("tax=15 is old: write tax_rate=0.15. It will be removed in version 3.0", DeprecationWarning)
        tax_rate = tax / 100
    return round(sum(prices) * (1 + (tax_rate or 0)), 2)

print(total([100, 50], tax_rate=0.15))
print(total([100, 50], tax=15))`, out: '172.5\n  warning: tax=15 is old: write tax_rate=0.15. It will be removed in version 3.0\n172.5' }]),
    C(['أنماط ابتلعتها اللغة', 'Patterns that the language swallowed'],
      ['كتاب الأنماط المشهور من 1994. بعضها أصبح سطراً:\n\n| النمط | اليوم |\n|---|---|\n| Strategy | دالة، أو قاموس من الدوال |\n| Builder | معاملات بأسماء، dataclass |\n| Iterator | generator |\n| Singleton | كائن يُنشأ مرة عند البداية **ويُمرَّر** |\n\nوبعضها ما زال يدفع ثمنه: **adapter** حول خدمة خارجية، و**middleware**، و**command** عندما يُؤجَّل العمل أو يُعاد، و**جدول حالات**.\n\n**القاعدة:** النمط عند الاختلاف الحقيقي **الثاني**، لا عند أول اختلاف متخيل.',
       'The famous book of patterns is from 1994. Some have become one line:\n\n| Pattern | Today |\n|---|---|\n| Strategy | a function, or a dictionary of functions |\n| Builder | named arguments, a dataclass |\n| Iterator | a generator |\n| Singleton | an object made once at the start **and passed in** |\n\nOthers still pay for themselves: an **adapter** around an outside service, **middleware**, a **command** when work is delayed or repeated, a **table of states**.\n\n**The rule:** a pattern at the **second** real variation, not at the first imagined one.'],
      [{ run: 'py', code: R`SHIPPING = {                                              # the whole «strategy pattern»
    "pickup":  lambda kg: 0,
    "normal":  lambda kg: 15 + 2 * kg,
    "express": lambda kg: 40 + 5 * kg,
}
for way, price in SHIPPING.items(): print(way, price(3))`, out: 'pickup 0\nnormal 21\nexpress 55' }]),
    C(['الابن الذي نسي', 'The child that forgot'],
      ['الوراثة تشارك الكود، وتربطك بأسرار الأب. في المثال فئة ترث `dict` وتعدّ الكتابات. لكن `update` في الأب لا يستدعي `__setitem__` الذي كتبته، فالعدّاد يكذب.\n\n**القاعدة:** ارث فقط إذا كان الابن يصلح مكان الأب في **كل** مكان، وكنت تملك الاثنين، أو طلب إطار العمل ذلك. وإلا فاحمل الكائن داخلك ومرّر له.',
       'Inheritance shares code, and ties you to the parent’s secrets. In the example a class inherits from `dict` and counts writes. But the parent’s `update` does not call the `__setitem__` you wrote, so the counter lies.\n\n**The rule:** inherit only if the child fits in the parent’s place **everywhere** and you own both, or a framework asks for it. Otherwise hold the object inside you and forward to it.'],
      [{ run: 'py', code: R`class Counting(dict):
    writes = 0
    def __setitem__(self, key, value): self.writes += 1; super().__setitem__(key, value)
a = Counting(); a["x"] = 1; a.update(y=2, z=3)
print("inherits:", a.writes, "write,", len(a), "keys")

class Store:
    def __init__(self): self._data, self.writes = {}, 0
    def set(self, **items): self._data.update(items); self.writes += len(items)
    def __len__(self): return len(self._data)
b = Store(); b.set(x=1); b.set(y=2, z=3)
print("holds:   ", b.writes, "writes,", len(b), "keys")`, out: 'inherits: 1 write, 3 keys\nholds:    3 writes, 3 keys' }]),
    C(['ثبّت قبل أن تنظّف', 'Pin it before you clean it'],
      ['التنظيف يغيّر **الشكل**، ولا يغيّر السلوك. وأبداً لا تجمع الاثنين في commit واحد.\n\n1. سجّل ما يفعله الكود اليوم على مدخلات كثيرة، **حتى ما تظنه خطأ**.\n2. خطوة واحدة. شغّل المقارنة. احفظ. كرر.\n3. وجدت سلوكاً غريباً؟ هو سؤال لصاحب العمل، لا إصلاح تخفيه في التنظيف.\n\nفي المثال تبدو النسخة النظيفة صحيحة، ولكنها أضاعت قاعدة قديمة: 10 قطع بالضبط لها سعر الواحدة. ربما هي خطأ، وربما عقد مع عميل.\n\nونظّف ما **ستغيّره** الآن فقط. الكود الثابت الذي لا يلمسه أحد لا يكلّف شيئاً.',
       'Cleaning changes the **shape**, not the behaviour. Never put both in one commit.\n\n1. Record what the code does today on many inputs, **including what you think is wrong**.\n2. One step. Run the comparison. Save. Repeat.\n3. You found odd behaviour? It is a question for the owner, not a repair to hide inside the cleaning.\n\nIn the example the clean version looks right, but it lost an old rule: exactly 10 pieces pay the single price. Perhaps it is a mistake; perhaps it is a contract with a customer.\n\nAnd clean only what you are **about to change**. Stable code that nobody touches costs nothing.'],
      [{ run: 'py', code: R`def old(n, member):
    p = 0
    if n > 10:
        if member == True: p = n * 8 * 0.9
        else: p = n * 8
    else:
        if member: p = n * 10 * 0.9
        else: p = n * 10
    return round(p, 2)

def clean(n, member):
    price = 8 if n >= 10 else 10
    return round(n * price * (0.9 if member else 1), 2)

cases = [(n, m) for n in range(0, 21) for m in (False, True)]
pinned = {c: old(*c) for c in cases}                     # save this to a file, and keep it with the tests
moved = [(c, pinned[c], clean(*c)) for c in cases if clean(*c) != pinned[c]]
print(f"{len(cases)} cases, {len(moved)} moved")
for case, before, after in moved: print(" ", case, before, "->", after)`, out: '42 cases, 2 moved\n  (10, False) 100 -> 80\n  (10, True) 90.0 -> 72.0' }]),
    C(['نظام قديم: لا تُعِد كتابته', 'An old system: do not rewrite it'],
      ['الكود القديم يبدو سيئاً لأن **أسبابه ضاعت**، لا لأن من كتبه أحمق. قبل أن تقول «نعيد كتابته»:\n\n1. اجعله يُبنى ويعمل عندك. هذا وحده قد يأخذ أسبوعاً.\n2. من ملف الإعدادات اكتب قائمة بكل ما يلمسه.\n3. الجديد في دالة جديدة **بجانب** القديم، يناديها سطر واحد.\n4. وللاستبدال: مسار واحد في كل مرة، خلف المدخل نفسه. شغّل القديم والجديد معاً، وقارن الأجوبة، ثم حوّل.\n\nوإعادة الكتابة الكاملة فقط إذا كان السلوك مكتوباً، ونقل البيانات جُرّب، والقديم يستطيع أن يعمل خلال ذلك.',
       'Old code looks bad because **its reasons were lost**, not because its writer was a fool. Before you say «let us rewrite it»:\n\n1. Make it build and run for you. That alone may take a week.\n2. From the settings file, list everything it touches.\n3. New behaviour goes in a new function **beside** the old, called from one line.\n4. To replace: one path at a time, behind the same entrance. Run old and new together, compare the answers, then switch.\n\nA complete rewrite only if the behaviour is written down, moving the data was rehearsed, and the old system can run meanwhile.']),
    C(['الدَّين التقني حساب، لا شعور', 'Technical debt is a sum, not a feeling'],
      ['الدَّين اختصار **اخترته** وتعرف ثمنه. والفوضى التي لم يخترها أحد فوضى فقط.\n\nاكتب ثلاثة أشياء: ما الذي تركناه؟ وكم يكلّف كل شهر؟ و**متى** نسدد (عند العميل الثاني، أو عندما يتجاوز الألف طلب)؟\n\nثم الحساب: سدد إذا كان الثمن الشهري × العمر الباقي أكبر من الإصلاح. وهذه أيضاً هي الطريقة لتقنع مديراً: بالساعات، لا بكلمة «قبيح».',
       'Debt is a shortcut you **chose**, and you know its price. A mess nobody chose is only a mess.\n\nWrite three things: what did we skip? What does it cost each month? And **when** do we repay (at the second customer, or above a thousand orders)?\n\nThen the sum: repay if the monthly price × the life that remains is more than the repair. This is also how you persuade a manager: with hours, not with the word «ugly».'],
      [{ run: 'py', code: R`debts = [("copied price rule in 3 files", 12, 3.0, 24), ("no tests on the export", 20, 1.5, 24),
         ("old report page", 15, 4.0, 3),      ("manual deploy", 10, 2.5, 36)]
for name, repair, monthly, life in sorted(debts, key=lambda d: d[1] - d[2] * d[3]):
    saved = monthly * life - repair
    print(f"{name:30} {'repair' if saved > 0 else 'leave '} {saved:+6.0f} hours over {life} months")`, out: 'manual deploy                  repair    +80 hours over 36 months\ncopied price rule in 3 files   repair    +60 hours over 24 months\nno tests on the export         repair    +16 hours over 24 months\nold report page                leave      -3 hours over 3 months' }]),
    C(['«يومان» التي أصبحت تسعة', 'The «two days» that became nine'],
      ['قلت أفضل حالة، وسمعها غيرك **وعداً**.\n\n- اسأل أولاً: ما المشكلة التي يحلها هذا؟ الجواب الأرخص كثيراً ما يكون شيئاً آخر.\n- قسّم إلى قطع من يوم أو أقل. وأضف المنسي: الصلاحيات، وتنظيف البيانات، والاختبار، والنشر، وانتظار الناس.\n- أعطِ **مدى** مع افتراضاته: «بين 10 و 15 ساعة، إذا وصل ملف العملاء الأحد».\n- التقدير توقّع، والموعد **قرار**. لا تخلط بينهما.\n\nو«لا» تُقال بخيارات: أقل، أو لاحقاً، أو بوقت أكثر. ولا تقبل أبداً عملاً أكثر بالتاريخ نفسه في صمت.',
       'You said the best case, and somebody heard a **promise**.\n\n- Ask first: what problem does this solve? The cheaper answer is often something else.\n- Split it into pieces of a day or less. Add what is forgotten: access, cleaning data, testing, release, waiting for people.\n- Give a **range** with its assumptions: «between 10 and 15 hours, if the customer file arrives on Sunday».\n- An estimate is a forecast; a deadline is a **decision**. Do not mix them.\n\n«No» is said with options: less, later, or with more time. And never accept more work for the same date in silence.'],
      [{ run: 'py', code: R`tasks = {"read the file": (2, 3, 8), "match customers": (3, 5, 14), "send and log": (1, 2, 6)}      # best, likely, worst hours
print("what people say:", sum(likely for _, likely, _ in tasks.values()), "hours")
print("average of the three:", round(sum(sum(t) / 3 for t in tasks.values()), 1), "hours")
print("say:", f"between {sum(l for _, l, _ in tasks.values())} and {round(sum(sum(t) / 3 for t in tasks.values()))} hours, if the file is as agreed")`, out: 'what people say: 10 hours\naverage of the three: 14.7 hours\nsay: between 10 and 15 hours, if the file is as agreed' }]),
    C(['مراجعة تُفيد ولا تجرح', 'A review that helps and does not hurt'],
      ['**عندما تراجع:** الهدف، ثم الاختبارات، ثم التصميم، ثم التفاصيل. اترك الشكل للأدوات. وضع علامة على كل تعليق: `must` (لا يُدمج دونه)، `question`، `taste` (رأيي فقط). وتكلم عن الكود، لا عن الشخص. والكلام الصعب في حديث خاص.\n\n**عندما تُراجَع:** كل تعليق له جواب: تعديل، أو سبب، أو سؤال. وقارئ لم يفهم **دليل على الكود**، لا على القارئ. وبعد جولتين، تكلما.\n\n**القاعدة:** تغيير صغير له هدف واحد. ولا ترسل كوداً كتبه مساعد ذكي ولا تستطيع شرح كل سطر فيه.',
       '**When you review:** the purpose, then the tests, then the design, then the details. Leave style to tools. Put a label on each comment: `must` (no merge without it), `question`, `taste` (only my view). Talk about the code, not the person. Hard words belong in a private talk.\n\n**When you are reviewed:** every comment gets an answer: a change, a reason, or a question. A reader who did not understand is **evidence about the code**, not about the reader. After two rounds, talk.\n\n**The rule:** a small change with one purpose. And never send code that an assistant wrote if you cannot explain every line of it.']),
    C(['اللغة التالية', 'The next language'],
      ['اختر بحسب **أين يعمل البرنامج ومن يدفع**، لا بحسب الشهرة:\n\n| اللغة | لأي شيء |\n|---|---|\n| JavaScript / TypeScript، Python، SQL | أولاً، ولزمن طويل |\n| Go | خدمات وأدوات: ملف واحد تنسخه إلى الخادم |\n| Rust | عندما يثبت **القياس** أنك تحتاج السرعة أو الذاكرة |\n| C# | شركات تعمل بمنتجات Microsoft، و Unity |\n| Kotlin | تطبيقات Android |\n| Java | أنظمة الشركات الكبيرة |\n\nولغة لها فكرة مختلفة تحسّن لغتك القديمة أيضاً: تعلّم من Go كيف ترى الخطأ، ومن Rust كيف تمنع الحالة الخاطئة.\n\nوللجوال: كثيراً ما يكفي تطبيق ويب أولاً.',
       'Choose by **where the program runs and who pays**, not by fame:\n\n| Language | What for |\n|---|---|\n| JavaScript / TypeScript, Python, SQL | first, and for a long time |\n| Go | services and tools: one file you copy to the server |\n| Rust | when a **measurement** proves that you need the speed or the memory |\n| C# | companies that use Microsoft products, and Unity |\n| Kotlin | Android apps |\n| Java | large companies’ systems |\n\nA language with a different idea also improves the old one: learn from Go how to see an error, and from Rust how to prevent a wrong state.\n\nFor mobile: a web app first is often enough.']),
    C(['جسّ المكتبة قبل أن تثق بها', 'Probe a library before you trust it'],
      ['مثال التوثيق يجرّب اليوم المشمس فقط. قبل أن تبني عليها اكتب خمسة أشياء **تعتقدها**، ثم اكتب عشرة أسطر تفحصها: المدخل الفارغ، والناقص، والزائد، والأنواع، والوقت.\n\nفي المثال اعتقاد واحد خاطئ يفاجئ أغلب الناس: كم صفاً يعطي سطر فارغ في CSV؟\n\nثم اسأل: لماذا هذه؟ ولماذا لا؟ ومتى كان آخر إصدار؟ واحفظ ملف الجس مع الاختبارات: يوم تُرقّي المكتبة سيخبرك بما تغيّر.',
       'The example in the documentation tries only the sunny day. Before you build on it, write five things you **believe**, then ten lines that check them: input that is empty, short, too long; types; time.\n\nOne belief in the example surprises most people: what does a blank line in a CSV give?\n\nThen ask: why this one? why not? when was the last release? Keep the probe with your tests: the day you upgrade the library it will tell you what changed.'],
      [{ run: 'py', code: R`import csv, io
rows = lambda text: list(csv.DictReader(io.StringIO(text)))
beliefs = {
    "empty text gives no rows":        rows("") == [],
    "numbers become int":              rows("a,b\n1,2\n") == [{"a": 1, "b": 2}],
    "a short row fails":               rows("a,b\n1\n") != [{"a": "1", "b": None}],
    "an extra cell is dropped":        rows("a,b\n1,2,3\n") == [{"a": "1", "b": "2"}],
    "a blank line gives an empty row": len(rows("a,b\n1,2\n\n3,4\n")) == 3,
}
for text, true in beliefs.items(): print("true " if true else "WRONG", text)
print(rows("a,b\n1\n"), rows("a,b\n1,2,3\n"))`, out: 'true  empty text gives no rows\nWRONG numbers become int\nWRONG a short row fails\nWRONG an extra cell is dropped\nWRONG a blank line gives an empty row\n[{\'a\': \'1\', \'b\': None}] [{\'a\': \'1\', \'b\': \'2\', None: [\'3\']}]' }])
  ],
  mistakes: [
    C(['«حدث خطأ ما»', '«Something went wrong»'],
      ['`except Exception` عام ابتلع السبب. التقط بالاسم ما تعرف كيف تعالجه، واحتفظ بالأصل مربوطاً، وأعطِ المستخدم رقماً يجده فريقك في السجل.',
       'A broad `except Exception` swallowed the cause. Catch by name what you know how to handle, keep the original attached, and give the user a number that your team can find in the log.']),
    C(['ذاكرة مؤقتة حمّلت مرتين', 'A cache that loaded twice'],
      ['طلبان في اللحظة نفسها، ولم تصل القيمة بعد، فذهب الاثنان. احفظ **الوعد** (promise) لا القيمة، واحذفه إذا فشل، وإلا حفظت الفشل.',
       'Two requests at the same moment; the value had not arrived, so both went. Store the **promise**, not the value, and remove it if it fails, or you have cached the failure.'],
      [{ run: 'node', code: R`let loads = 0;
const load = async key => { loads++; await new Promise(r => setTimeout(r, 10)); return key + " data"; };

const values = new Map();
async function byValue(key) { if (!values.has(key)) values.set(key, await load(key)); return values.get(key); }
await Promise.all([byValue("rates"), byValue("rates")]);
console.log("stored the value:  ", loads, "loads");

loads = 0;
const promises = new Map();
function byPromise(key) {
  if (!promises.has(key)) promises.set(key, load(key).catch(e => { promises.delete(key); throw e; }));
  return promises.get(key);
}
await Promise.all([byPromise("rates"), byPromise("rates")]);
console.log("stored the promise:", loads, "load");`, out: 'stored the value:   2 loads\nstored the promise: 1 load' }]),
    C(['كل تنظيف يكسر الاختبارات', 'Every tidy-up breaks the tests'],
      ['الاختبارات تفحص نداءات **داخلية**: «هل استُدعيت `_step2` مرة؟». اختبر من المدخل الذي يستعمله الناس: هذا المدخل، وهذه النتيجة. واختبار يفشل عشوائياً أسوأ من لا اختبار، لأنه يعلّم الناس تجاهل الأحمر.',
       'The tests check **inner** calls: «was `_step2` called once?». Test through the entrance people use: this input, this result. A test that fails at random is worse than none, because it teaches people to ignore red.']),
    C(['تغيير واحد يلمس تسعة ملفات', 'One change touches nine files'],
      ['المجلدات مقسمة بالنوع: `models`، `utils`، `services`. خذ آخر عشرة تغييرات: إذا لمس كل منها خمسة مجلدات فالحدود في المكان الخطأ. اجمع بالميزة، وابدأ بنقل ميزة واحدة.',
       'The folders are split by kind: `models`, `utils`, `services`. Take the last ten changes: if each touched five folders, the borders are in the wrong place. Group by feature, and begin by moving one.'])
  ],
  tasks: [
    K(['استلمت مشروعاً فيه 200 ملف ومهمة: «أضف خصماً للأعضاء». اكتب أول ساعتين.', 'You received a project with 200 files and a task: «add a discount for members». Write your first two hours.'],
      ['**0:00** شغّله، وشغّل اختباراته. فشلت؟ سجّل أيها قبل أن تلمس شيئاً.\n**0:30** اطلب طلباً واحداً من الواجهة واتبعه: أين يُحسب السعر؟\n**1:00** ابحث عن الحساب نفسه في أماكن أخرى: الفاتورة، والبريد، والتقرير. هذا أكثر ما يُنسى.\n**1:20** ثبّت: سجّل أسعار اليوم لعشرين حالة.\n**1:40** اسأل صاحب العمل سؤالين: هل يجتمع مع خصم الكمية؟ وقبل الضريبة أم بعدها؟\n\nولم تكتب سطراً بعد، وهذا صحيح.',
       '**0:00** Run it, and run its tests. Some fail? Note which, before you touch anything.\n**0:30** Place one order from the screen and follow it: where is the price worked out?\n**1:00** Look for the same sum elsewhere: the invoice, the email, the report. This is what is most often forgotten.\n**1:20** Pin: record today’s prices for twenty cases.\n**1:40** Ask the owner two questions: does it combine with the quantity discount? Before tax or after?\n\nYou have not written a line yet, and that is right.']),
    K(['اختصار يكلّف ساعتين كل شهر، وإصلاحه 15 ساعة. الخدمة ستُستبدل بعد 6 أشهر. ماذا تقول لزميل يريد إصلاحه الآن؟', 'A shortcut costs two hours a month and its repair takes 15 hours. The service will be replaced in 6 months. What do you tell a colleague who wants to repair it now?'],
      ['6 × 2 = 12 ساعة، أقل من 15: **اتركه**. واكتب القرار وسببه، وشرط تغييره: «إذا تأجل الاستبدال بعد يونيو نعيد الحساب»، لأن 8 أشهر تجعله 16.',
       '6 × 2 = 12 hours, less than 15: **leave it**. Write down the decision, its reason, and what would change it: «if the replacement moves beyond June, we do the sum again», because 8 months make it 16.']),
    K(['أصلح هذا النداء دون كسر من يستعمله: `export(orders, True, False, True)`.', 'Repair this call without breaking those who use it: `export(orders, True, False, True)`.'],
      ['1. اعرف المعنى: `header=True, zipped=False, only_paid=True`.\n2. أضف الشكل الجديد بأسماء إجبارية: `def export(orders, *, header=True, zipped=False, only_paid=False)`، والقديم يعمل مع تحذير.\n3. غيّر نداءاتك أنت أولاً.\n4. احذف القديم في الإصدار الكبير التالي، مع سطر في سجل التغييرات.\n\nوانتبه: `only_paid` ليست طريقة تصدير، بل اختيار للبيانات. الأنظف أن يختارها المنادي قبل التصدير.',
       '1. Find out the meaning: `header=True, zipped=False, only_paid=True`.\n2. Add the new form with names required: `def export(orders, *, header=True, zipped=False, only_paid=False)`; the old one works, with a warning.\n3. Change your own calls first.\n4. Remove the old form in the next major version, with a line in the list of changes.\n\nAnd notice: `only_paid` is not a way of exporting; it is a choice of data. It is cleaner for the caller to choose before exporting.']),
    K(['يطلب العميل ميزة إضافية بالموعد نفسه. اكتب رداً من أربعة أسطر.', 'The client asks for one more feature with the same date. Write a reply of four lines.'],
      ['«فكرة جيدة، وأفهم لماذا تريدها قبل المعرض.\nهي تحتاج بين 8 و12 ساعة، والموعد الحالي محسوب دونها.\nنستطيع: (أ) إضافتها وتأجيل تقرير الشهر إلى يناير، أو (ب) تسليم المتفق عليه الخميس وهي بعده بأسبوع، أو (ج) نسخة أبسط بزر تصدير فقط، يوم الخميس.\nأنصح بـ (ج). أيها تختار؟»\n\nلا «لا» جافة، ولا «حاضر» تدفع ثمنها أنت.',
       '«A good idea, and I see why you want it before the exhibition.\nIt needs between 8 and 12 hours, and the present date was worked out without it.\nWe can: (a) add it and move the monthly report to January, or (b) deliver what was agreed on Thursday and this a week later, or (c) a simpler version with only an export button, on Thursday.\nI suggest (c). Which do you choose?»\n\nNo dry «no», and no «sure» that you pay for yourself.'])
  ],
  quiz: [
    Q(['بطاقة العميل مرفوضة. كيف تخبر الدالة من ناداها؟', 'The customer’s card is refused. How does the function tell its caller?'],
      [['قيمة تُعاد مع السبب', 'A returned value with the reason'], ['يتوقف البرنامج', 'The program stops'], ['رسالة في السجل فقط', 'Only a line in the log']], 0,
      ['نتيجة عادية سيتفرع عندها المنادي.', 'It is an ordinary outcome on which the caller will branch.']),
    Q(['أين تسجّل الخطأ؟', 'Where do you log an error?'],
      [['في كل طبقة يمر بها', 'In each layer it passes'], ['مرة واحدة، حيث عالجته', 'Once, where you handled it'], ['لا تسجّله', 'Nowhere']], 1,
      ['الباقي يضيف سياقاً فقط.', 'The others only add context.']),
    Q(['وجدت سلوكاً غريباً وأنت تنظّف. ماذا تفعل؟', 'You found odd behaviour while cleaning. What do you do?'],
      [['تصلحه في الخطوة نفسها', 'Repair it in the same step'], ['تثبّته كما هو وتسأل', 'Pin it as it is, and ask'], ['تحذفه', 'Delete it']], 1,
      ['قد يكون عقداً مع عميل. والتنظيف لا يغيّر السلوك.', 'It may be a contract with a customer. And cleaning does not change behaviour.']),
    Q(['متى تضيف نمط تصميم؟', 'When do you add a design pattern?'],
      [['من البداية', 'From the beginning'], ['عند الاختلاف الحقيقي الثاني', 'At the second real variation'], ['في كل مشروع كبير', 'In every large project']], 1,
      ['المرونة لمستقبل متخيل ثمنها يُدفع اليوم.', 'Flexibility for an imagined future is paid for today.']),
    Q(['ما الذي يجعل كوداً سهل الاختبار دون mock؟', 'What makes code easy to test without a mock?'],
      [['أن يأخذ «الآن» والقيم كمعاملات', 'It takes «now» and values as arguments'], ['أن يكون قصيراً', 'It is short'], ['أن يكون في فئة', 'It is in a class']], 0,
      ['القلب الذي لا يلمس العالم يُختبر بجدول.', 'A core that does not touch the world is tested with a table.']),
    Q(['ما معنى رقم الإصدار 3.0.0 بعد 2.7.4؟', 'What does version 3.0.0 after 2.7.4 mean?'],
      [['إصلاح صغير', 'A small repair'], ['ميزة جديدة فقط', 'Only a new feature'], ['شيء تعتمد عليه قد ينكسر', 'Something you rely on may break']], 2,
      ['الرقم الأول يتغير عند الكسر.', 'The first number changes when something breaks.'])
  ],
  weeks: [['python', 17, 1], ['python', 22, 1], ['python', 42, 1], ['js', 42, 1], ['n8n', 45, 1]],
  links: [
    { t: 'Python: warnings', url: 'https://docs.python.org/3/library/warnings.html' },
    { t: 'Python: typing.Protocol', url: 'https://typing.python.org/en/latest/spec/protocol.html' },
    { t: 'MDN: Error: cause', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/cause' },
    { t: 'Semantic Versioning', url: 'https://semver.org/' },
    { t: 'Hyrum’s Law', url: 'https://www.hyrumslaw.com/' },
    { t: 'Google: Code review guide', url: 'https://google.github.io/eng-practices/review/' }
  ]
});
})();
