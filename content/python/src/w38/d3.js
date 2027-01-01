// Python week 38, day 3 — work that survives a power cut: a journal, acts with a key, a yes that is bound to what was read, a question that waits for days, and a test that cuts the power at every point.
// Checked 2027-01-01 with Python 3.14.10, pydantic 2.14.4 (and 2.12.5 in the page), SQLite 3.50.4 and 3.39.0, pytest 9.2.0.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('تنقطع الكهرباء في المنتصف', 'The power fails in the middle'),
  goal: B('اليوم يصير الوكيل شيئاً يمكن تركه وحده في الليل: يكمل من حيث توقف، ولا يدفع مرتين، وينتظر جواب إنسان أياماً، ولا يدفع إلا ما وافق عليه إنسان بالضبط.',
        'Today the agent becomes something that can be left alone at night: it goes on where it stopped, it does not pay twice, it waits for days for the answer of a person, and it pays exactly what a person has approved.'),
  learn: [
    L(B('السجل: لا تحفظ أين وقفت', 'The journal: do not keep where you were'),
      B('الساعة التاسعة مساءً. أنهى الوكيل ثلاث خطوات من ست، وانقطعت الكهرباء. ماذا يحدث حين تعود؟\n\nأن يبدأ من الصفر ممكن، لكنك تدفع ثمن الخطوات الثلاث مرتين. والأسوأ أن النموذج لا يجيب الجواب نفسه مرتين: قد يمشي هذه المرة في طريق آخر، ونصف ما فعله في المرة الأولى موجود بالفعل.\n\nيكتب كثيرون كوداً للعودة: «إن كانت الخطوة 4، فاقرأ هذا الملف واقفز إلى هناك». يكبر هذا الكود حتى يصير أطول من العمل نفسه، ولا يجربه أحد إلا يوم الانقطاع. وهناك طريق أبسط: **لا تحفظ أين وقف البرنامج. احفظ كل ما جاءه من الخارج.**\n\nما جاء من الخارج شيئان: ردود النموذج، وأجوبة الأدوات. يُكتب كل منهما في السجل (journal) سطراً سطراً. وبعد الانقطاع تشغّل البرنامج نفسه من سطره الأول، بلا أي كود خاص. يسأل سؤاله الأول، فيجد الجواب في السجل، ولا يذهب إلى النموذج. والثاني كذلك. وحين تنتهي أسطر السجل يكون البرنامج في المكان نفسه، ومعه الرسائل نفسها، فيكمل.\n\nيقوم على هذه الفكرة برنامج كبير اسمه Temporal. ونحن نحتاج منها إلى مئة سطر، وهي `journal.py`.\n\n**وله شرط واحد: لا ساعة في البرنامج ولا حظ.** كل ما يأتي من الخارج مكتوب، وما بقي حساب، والحساب يعطي النتيجة نفسها دائماً. ضع `datetime.now()` في رسالة، فيصير السؤال في المرة الثانية سؤالاً آخر. في آخر المثال يحدث ذلك، فيرفض السجل أن يكمل. وهذا خير من أن يعطيك جواباً عن سؤال لم تسأله. خذ تاريخ اليوم من خارج البرنامج، قيمةً واحدة للجولة كلها.\n\nوإن صححت كلمة في القواعد، وهناك جولات لم تنتهِ؟ يقول السجل: `Changed`. لا تُسكته. دع الجولات المفتوحة تنتهي بالقواعد القديمة، أو ابدأها من جديد باسم آخر، مثل `INV-2101/2`. أدواتنا تقترح ولا تدفع، فالبداية الجديدة تكلف سنتات لا ريالات.',
        'It is nine in the evening. The agent has done three steps of six, and the power fails. What happens when it comes back?\n\nIt can begin from zero, but then you pay for the three steps twice. And what is worse: the model does not give the same answer twice. This time it may go another way, and half of what it did the first time is there already.\n\nMany people write code for the way back: “If this was step 4, read that file, and jump there.” This code grows until it is longer than the work itself, and nobody tries it out before the day of the power cut. There is a simpler way: **do not keep where the program was. Keep all that came to it from outside.**\n\nTwo things come from outside: the replies of the model, and the answers of the tools. Both are written into a journal, line by line. After the power cut you start the same program from its first line, without any special code. It asks its first question, finds the answer in the journal, and does not go to the model. It is the same with the second one. When the lines of the journal are used up, the program is in the same place, with the same messages, and goes on.\n\nA large program called Temporal rests on this idea. We need a hundred lines of it, and they are `journal.py`.\n\n**It has one condition: no clock and no luck in the program.** All that comes from outside is written down, and the rest is working things out, which gives the same result each time. Put `datetime.now()` into a message, and the second time the question is another one. This happens at the end of the example, and the journal refuses to go on. That is better than an answer to a question that you have not asked. Take the date from outside the program, as one value for the whole run.\n\nAnd if you correct a word in the rules while there are runs that have not ended? The journal says: `Changed`. Do not silence it. Let the open runs end with the old rules, or begin them anew under another name, such as `INV-2101/2`. Our tools propose, and they do not pay, so a new beginning costs cents and no riyals.'),
      `# The power fails in the middle of the work. The same program is started again, and goes on where it stopped
import json, sqlite3

db = sqlite3.connect(":memory:")                            # at home this is a file, and it is still there after the power cut
db.execute("CREATE TABLE steps (n INTEGER PRIMARY KEY, asked TEXT, data TEXT)")
LIFE = {"INV-2101": ["mails bags"], "mails bags": ["arrived PO-506"], "arrived PO-506": ["accept D1"]}      # what the model wants next
WORLD = {"mails bags": "see PO-506", "arrived PO-506": "50 gift bags", "accept D1": "pay 690.00 SAR"}

class PowerCut(Exception): pass

class Journal:
    def __init__(self, real): self.n, self.real, self.fresh = 0, real, 0
    def once(self, asked):
        """Was this done before? Then give back what came of it. If not, do it, and write it down"""
        row = db.execute("SELECT asked, data FROM steps WHERE n = ?", (self.n,)).fetchone()
        if row is None:
            row = (asked, json.dumps(self.real(asked)))
            db.execute("INSERT INTO steps VALUES (?, ?, ?)", (self.n, *row))
            self.fresh += 1
        if row[0] != asked: raise RuntimeError(f"step {self.n} was {row[0]!r}, and now it is {asked!r}")
        self.n += 1
        return json.loads(row[1])

def agent(journal, first="INV-2101"):
    last = ""
    while last != "accept D1":
        for call in journal.once(f"model after {last or first}"):
            answer, last = journal.once(call), call
    return answer

def start(cut_after=99, **more):
    calls = []
    def real(asked):                                        # the model and the tools: slow, paid for, and they can fail
        if len(calls) == cut_after: raise PowerCut
        calls.append(asked)
        return WORLD[asked] if asked in WORLD else LIFE[asked.removeprefix("model after ").split(" at ")[0]]
    journal = Journal(real)
    try: print(f"   {agent(journal, **more)} | new steps: {journal.fresh}, from the journal: {journal.n - journal.fresh}")
    except PowerCut: print(f"   POWER CUT after {journal.fresh} new steps")

print("Monday, 21:00"); start(cut_after=3)
print("Monday, 21:20, the same program again"); start()
print("and once more, as somebody was not sure"); start()
print("a program with a clock in it")
try: start(first="INV-2101 at 21:40")
except RuntimeError as error: print("  ", error)`,
      B('كتب فريق كوداً للعودة من كل خطوة، وجرّبه: قطع بعد الخطوة الثانية، فعاد. وبعد شهرين أضاف أحدهم خطوة بين الثانية والثالثة، ولم يتذكر أحد كود العودة. في أول انقطاع حقيقي قفز البرنامج فوق الخطوة الجديدة، وكانت فحص الحساب البنكي.', 'A team wrote code for the way back from each step, and tried it: a cut after the second step, and it came back. Two months later somebody added a step between the second and the third, and nobody remembered the code for the way back. In the first real power cut the program jumped over the new step. It was the check of the bank account.'), { run: 1 }),
    L(B('بين الفعل وكتابته', 'Between doing it and writing it down'),
      B('دفع البرنامج 2,852 ريالاً، وانقطعت الكهرباء قبل أن يكتب «دُفع». تشغّله من جديد، فلا يجد شيئاً مكتوباً، فيدفع مرة ثانية.\n\nاعكس الترتيب إذاً: يكتب «دُفع»، ثم يدفع. والآن تنقطع الكهرباء بينهما، فلا يُدفع شيء أبداً، والسجل يقول إن كل شيء على ما يرام. جرّب الترتيبين في المثال. **بين شيئين في مكانين لا يوجد ترتيب صحيح.** ويبقى لك طريقان:\n\n**1. اجعلهما في مكان واحد.** إذا كان الفعل كتابةً في قاعدة بياناتك أنت، فمعاملة واحدة تكفي: ما كتبته الأداة وسطر السجل معاً، أو لا شيء منهما. هكذا يعمل `journal.use`.\n\n**2. أرسل مع الفعل مفتاحاً.** إذا كان الفعل في الخارج، عند بنك أو شركة شحن، فأرسل معه مفتاحاً (idempotency key، الأسبوع 36)، فلا ينفذه الطرف الآخر مرتين. وإن كان لا يعرف المفاتيح، فاسأله قبل أن تكرر: «هل وصلتك دفعة للفاتورة INV-2093؟».\n\nومن أين يأتي المفتاح؟ هنا يخطئ كثيرون:\n\n| المفتاح | بعد الانقطاع | النتيجة |\n|---|---|---|\n| الوقت، أو رقم عشوائي | مفتاح جديد | دفعتان |\n| `INV-2093 step 4` | قرأ النموذج رسالة أخرى أولاً، فالدفع هو الخطوة 5 | دفعتان |\n| `pay:INV-2093` | المفتاح نفسه دائماً | دفعة واحدة |\n\n**المفتاح يصف الأمر، لا المحاولة.** وهذا أهم مع الوكيل منه مع أي برنامج آخر، فالنموذج يصل إلى الفعل نفسه من طريق مختلف كل مرة. وقد تعمل جولتان على الفاتورة نفسها في مساء واحد. وإذا كانت الفاتورة تُدفع على جزأين، فالأمر هو الجزء: `pay:INV-2093:1`. فكّر في ذلك قبل أن تختار المفتاح.\n\n**ولا يمسك أحد قفلاً والنموذج يفكر.** قد يفكر دقيقة كاملة. إذا فتحت المعاملة قبل السؤال، وقف كل من في المتجر ينتظر. انظر في `journal.ask`: يُسأل النموذج أولاً، ثم يُكتب رده. ولا تُفتح المعاملة إلا حين تعمل أداة.',
        'The program has paid 2,852 SAR, and the power fails before it writes “paid”. You start it again, it finds nothing written down, and it pays a second time.\n\nSo turn it around: it writes “paid”, and then it pays. Now the power fails between the two, nothing is ever paid, and the journal says that all is well. Try both orders in the example. **Between two things in two places there is no right order.** Two ways are left:\n\n**1. Put them in one place.** If the act is something written into your own database, one transaction is enough: what the tool has written and the line in the journal together, or neither of them. This is how `journal.use` works.\n\n**2. Send a key with the act.** If the act is outside, at a bank or with a carrier, send an idempotency key with it (week 36), and the other side will not do it twice. And if the other side knows no keys, ask before you do it again: “Have you got a payment for invoice INV-2093?”\n\nAnd where does the key come from? This is where many go wrong:\n\n| The key | After the power cut | Result |\n|---|---|---|\n| the time, or a random number | a new key | paid twice |\n| `INV-2093 step 4` | the model read another mail first, so the payment is step 5 | paid twice |\n| `pay:INV-2093` | always the same key | paid once |\n\n**The key describes the matter, and not the attempt.** This counts more with an agent than with any other program, as the model comes to the same act by another way each time. And two runs may work on the same invoice in one evening. If an invoice is paid in two parts, then the matter is the part: `pay:INV-2093:1`. Think about this before you choose the key.\n\n**And nobody holds a lock while the model is thinking.** It may think for a whole minute. If you open the transaction before the question, everybody in the shop stands and waits. Look at `journal.ask`: first the model is asked, and then its reply is written. A transaction is open only while a tool is at work.'),
      `# The payment was made, and the power failed before anybody wrote it down. Four programs, and each is cut at each point
import json

class PowerCut(Exception): pass

class World:
    """What survives a power cut: the bank, and our own file. \`point\` is a place in which the power can fail"""
    def __init__(self, cut): self.bank, self.file, self.cut, self.points = {}, {}, cut, 0
    def point(self):
        self.points += 1
        if self.points == self.cut: raise PowerCut
    def transfer(self, key):                                # the bank knows the key of each transfer, and does none of them twice
        self.bank.setdefault(key, 2852.00)
    def write(self, name, value): self.file[name] = value

def pay_then_write(w, start):
    if "paid" not in w.file:
        w.transfer(f"transfer {start}"); w.point(); w.write("paid", True)
    w.point()

def write_then_pay(w, start):
    if "paid" not in w.file:
        w.write("paid", True); w.point(); w.transfer(f"transfer {start}")
    w.point()

def key_of_the_step(w, start):
    """After a power cut the model is asked again, and now it wants to read a mail first. So the payment is step 5, and not step 4"""
    step = 4 if start == 1 else 5
    if "paid" not in w.file:
        w.transfer(f"INV-2093 step {step}"); w.point(); w.write("paid", True)
    w.point()

def key_of_the_matter(w, start):
    if "paid" not in w.file:
        w.transfer("pay:INV-2093"); w.point(); w.write("paid", True)
    w.point()

for program in (pay_then_write, write_then_pay, key_of_the_step, key_of_the_matter):
    results = []
    for cut in (0, 1, 2):                                   # no cut, a cut at the first point, a cut at the second point
        world = World(cut)
        for start in (1, 2):                                # started again after the cut
            try: program(world, start)
            except PowerCut: continue
            break
        results.append(len(world.bank))
    print(f"{program.__name__:18} paid {results[0]}, {results[1]}, {results[2]} times   {'ok' if set(results) == {1} else 'WRONG'}")`,
      B('اختار مبرمج `uuid4()` مفتاحاً لكل دفعة، لأن كل مقال يقول: «استعمل مفتاحاً». كان المفتاح يُصنع عند كل تشغيل. رأى البنك مفتاحين مختلفين، ونفذ الدفعتين كما طُلب منه.', 'A programmer took `uuid4()` as the key of each payment, because every article says “use a key”. The key was made anew at each start. The bank saw two different keys, and carried out both payments, as it was told.'), { run: 1 }),
    L(B('نعم لهذا، ولا لشيء آخر', 'A yes to this, and to nothing else'),
      B('كتبت هدى «نعم». لأي شيء بالضبط؟ كان في الصفحة 2,852.00 ريال إلى حساب محمصة الطائف. وحين يحين الدفع يكون أحدٌ قد غيّر الحساب، أو يقول الوكيل 3,036.00. هل تكفي تلك الـ«نعم»؟\n\nفي الأسبوع 23 كانت الموافقة سطراً في جدول وزراً. واليوم نربطها بما قُرئ. يجمع الكود **كل ما سيحدث، وكل ما يقوم عليه القرار**، من الدفاتر:\n\n- المبلغ، والمورد، والحساب البنكي\n- الفروق التي وُجدت\n- الدليل بنصه: الرسالة نفسها، لا ملخصاً لها\n\nومن هذه القيم يصنع ختماً (seal): بضعة أحرف من `sha256`. يذهب الختم مع الصفحة إلى هدى، ويعود مع «نعم». ولحظة الدفع يحسبه الكود من الدفاتر مرة ثانية. لو تغيرت هللة أو رقم في الحساب، لكان الختم آخر، ولا دفع.\n\nجملة الوكيل على الصفحة أيضاً، وتحتها مكتوب إنها كلامه، لكنها ليست في الختم. هي تشرح، ولا تقرر شيئاً.\n\nوثلاثة شروط أخرى في `approve.py`:\n\n- **من؟** سامي حتى 2,000 ريال، وهدى حتى 50,000.\n- **إلى متى؟** ثلاثة أيام. الموافقة القديمة كانت عن عالم آخر.\n- **كم مرة؟** مرة واحدة. بعد الدفع تصير `paid`، ولا تُفتح بها دفعة ثانية. والدليل أيضاً يُحسب مرة واحدة: خمسون كيساً في سيارة واحدة لا تكمل فاتورتين. يقول ذلك الكود لهدى عند «نعم» الثانية، ويرفضه الجدول نفسه إن نسي الكود.\n\n**والصفحة يكتبها الكود، لا النموذج.** لو كتبها النموذج لكان هو الذي يطلب وهو الذي يشرح، ولقرأت هدى: «كل شيء سليم، أرجو الموافقة».\n\nوقلّل عدد الصفحات. من يقول «نعم» أربعين مرة في اليوم لا يقرأ أياً منها. ما يتطابق إلى آخر هللة يكفيه سطر واحد في قائمة، وتبقى الصفحة الكاملة لما يحتاج إلى عينين.',
        'Huda has written “yes”. To what exactly? There were 2,852.00 SAR on the page, to the account of Taif Roastery. When the time comes to pay, somebody has changed the account, or the agent says 3,036.00. Is that yes enough?\n\nIn week 23 an approval was a line in a table, and a button. Today we bind it to what was read. Code collects **all that would happen, and all that the decision rests on**, from the books:\n\n- the sum, the supplier, and the bank account\n- the differences that were found\n- the proof in its own words: the mail itself, and not a summary of it\n\nOut of these values it makes a seal: a few letters of a `sha256`. The seal goes to Huda with the page, and it comes back with the yes. In the moment of the payment, code works it out from the books once more. If one halala or one digit of the account has changed, the seal is another one, and nothing is paid.\n\nThe sentence of the agent is on the page too, and the page says whose words they are. But it is not in the seal. It explains, and it decides nothing.\n\nThere are three more conditions in `approve.py`:\n\n- **Who?** Sami up to 2,000 SAR, and Huda up to 50,000.\n- **Until when?** Three days. An old approval was about another world.\n- **How often?** Once. After the payment it is `paid`, and it opens no second one. A proof counts once, too: fifty bags in one van do not complete two invoices. Code tells Huda so at her second yes, and if the code forgets it, the table itself refuses.\n\n**And the page is written by code, and not by the model.** If the model wrote it, the one who asks would also be the one who explains, and Huda would read: “Everything is in order, please approve.”\n\nAnd keep the number of pages small. Somebody who says yes forty times a day reads none of them. For what fits to the last halala, one line in a list is enough, and the whole page is for what needs a pair of eyes.'),
      `# Huda said yes. To what exactly? Six attempts to get the money with her yes
import hashlib, json
from datetime import date, timedelta

BOOKS = {"INV-2093": {"supplier": "Taif Roastery", "account": "SA44 … 1234", "owed": 2852.00}}
LIMITS = {"Sami": 2000.00, "Huda": 50_000.00}
paid = {}

def facts(invoice, amount):
    """What would happen now. The account comes from our books, and not from whoever asks"""
    return {"invoice": invoice, "pay": amount, "to": BOOKS[invoice]["supplier"], "account": BOOKS[invoice]["account"]}

def seal(what):
    """The same facts give the same seal, and any other halala or digit gives another one"""
    return hashlib.sha256(json.dumps(what, sort_keys=True).encode()).hexdigest()[:12]

def say_yes(who, invoice, amount, today):
    if amount > LIMITS.get(who, 0): return None
    return {"who": who, "seal": seal(facts(invoice, amount)), "day": today}         # the seal of the page that the person has read

def pay(yes, invoice, amount, today):
    """Everything is looked at again, in the moment in which the money goes"""
    if yes is None: return "no: this person may not say yes to so much"
    if yes["seal"] != seal(facts(invoice, amount)): return "no: this is not what was approved"
    if today - yes["day"] > timedelta(days=3): return f"no: the yes is from {yes['day']}"
    if invoice in paid: return "no: this invoice was paid already"
    paid[invoice] = amount
    return f"{amount:,.2f} SAR to {facts(invoice, amount)['account']}, approved by {yes['who']}"

SUNDAY = date(2027, 1, 3)
yes = say_yes("Huda", "INV-2093", 2852.00, SUNDAY)
print("another amount       ", pay(yes, "INV-2093", 3036.00, SUNDAY))
BOOKS["INV-2093"]["account"] = "SA77 … 3333"                # somebody has changed the account in the books in the meantime
print("another account      ", pay(yes, "INV-2093", 2852.00, SUNDAY))
BOOKS["INV-2093"]["account"] = "SA44 … 1234"
print("a week later         ", pay(yes, "INV-2093", 2852.00, SUNDAY + timedelta(days=7)))
print("a yes of Sami        ", pay(say_yes("Sami", "INV-2093", 2852.00, SUNDAY), "INV-2093", 2852.00, SUNDAY))
print("what Huda has read   ", pay(yes, "INV-2093", 2852.00, SUNDAY))
print("the same yes, twice  ", pay(yes, "INV-2093", 2852.00, SUNDAY))`,
      B('وافق مدير على «تحديث بيانات ثلاثة موردين» في الصباح. كانت الموافقة للوكيل حتى المساء، ولم يُكتب لأي موردين. في الساعة الرابعة قرأ الوكيل رسالة عن حساب جديد، وكان ما زال معه إذن من الصباح.', 'In the morning a manager approved “an update of the data of three suppliers”. The approval was good until the evening, and it did not say which suppliers. At four o\'clock the agent read a mail about a new account, and it still had the permission of the morning.'), { run: 1 }),
    L(B('ثلاثة أيام بين السؤال والجواب', 'Three days between question and answer'),
      B('يسأل الوكيل يوم الأحد: «من طلب 200 كيس هدايا؟». وتجيب سارة يوم الأربعاء. ماذا يعمل في هذه الأثناء؟\n\n**لا شيء.** لا برنامج ينتظر، ولا اتصال مفتوح، ولا `sleep`. السؤال سطر في ملف، ويمكنك أن تطفئ الجهاز.\n\nوكيف يكمل؟ `ask_person` أداة مثل غيرها: طلبها موجود في الرسائل، وجوابها ناقص. كلمات سارة هي هذا الجواب. كأن الأداة عملت ثلاثة أيام ثم أجابت. تكتب الجواب في جدول، وتشغّل البرنامج نفسه من جديد. يقرأ السجل حتى السؤال، فيجد هذه المرة جواباً، ويعطيه للنموذج، ويكمل. لم نكتب للانتظار سطراً واحداً. السجل الذي ينقذنا من انقطاع الكهرباء هو نفسه الذي ينتظر سارة.\n\nانتبه إلى أربعة أشياء:\n\n1. **الجواب الأول هو الذي يُحسب.** السؤال وصل إلى سارة وعمر. في الجدول مفتاح أساسي من الجولة والخطوة، فلا مكان لجوابين.\n2. **الاسم في الجواب:** `Sara: nobody has ordered them`. يجب أن يعرف النموذج من قال ذلك، ويجب أن يعرفه من يقرأ التقرير بعد شهر.\n3. **السؤال مكتوب لمن لم يرَ شيئاً.** «هل هذا صحيح؟» لا يجيب عنه أحد يوم الأربعاء. لهذا تقول بطاقة الأداة: سؤال واحد، لشخص لم يرَ أياً من هذا.\n4. **العالم لم ينتظر.** ما قرأه الوكيل يوم الأحد باقٍ في السجل كما كان. ربما وصلت شحنة يوم الاثنين. لذلك يُفحص كل شيء مرة ثانية **لحظة الفعل**: `accept` ينظر في الدفاتر حين يُستدعى، و`pay` يحسب الختم من جديد. ما قُرئ تاريخ، وما يُفعل يُفعل اليوم.\n\nوإذا لم يجب أحد؟ السؤال الذي لا يراه أحد ليس سؤالاً. يظهر كل صباح في التقرير مع عمره بالأيام، إلى أن يُجاب عنه (اليوم 5).',
        'On Sunday the agent asks: “Who ordered the 200 gift bags?” Sara answers on Wednesday. What is running in the meantime?\n\n**Nothing.** No program waits, no connection is open, and there is no `sleep`. The question is a line in a file, and you can switch the computer off.\n\nAnd how does it go on? `ask_person` is a tool like any other: its request is in the messages, and its answer is missing. The words of Sara are this answer. It is as if the tool had worked for three days, and then answered. You write the answer into a table, and start the same program again. It reads the journal up to the question, finds an answer this time, hands it to the model, and goes on. We did not write one line for the waiting. The journal that saves us in a power cut is the one that waits for Sara.\n\nLook out for four things:\n\n1. **The first answer counts.** The question went to Sara and to Omar. In the table the run and the step are the primary key, so there is no room for two answers.\n2. **The name is in the answer:** `Sara: nobody has ordered them`. The model has to know who said it, and so does somebody who reads the report a month later.\n3. **The question is written for somebody who has seen nothing.** Nobody can answer “Is this right?” on Wednesday. This is why the card of the tool says: one question, for somebody who has not seen any of this.\n4. **The world has not waited.** What the agent read on Sunday is still in the journal as it was. Perhaps a delivery came on Monday. So everything is checked again **in the moment of acting**: `accept` looks into the books when it is called, and `pay` works out the seal anew. What was read is history, and what is done is done today.\n\nAnd if nobody answers? A question that nobody sees is no question. It stands in the report each morning with its age in days, until somebody has answered it (day 5).'),
      `# The agent asks on Sunday, and Sara answers on Wednesday. Nothing waits in the meantime: no program, no open connection
import json

def model(messages):
    """A stand-in for the model. It looks at the last thing that it was told"""
    last = messages[-1]["content"]
    told = last[-1]["content"] if isinstance(last, list) else ""
    if told == "": want = ("ask_person", {"question": "Who ordered the 200 gift bags of INV-2120?"})
    elif "Sara" in told: want = ("refuse", {"because": "Sara says that nobody has ordered them."})
    return {"role": "assistant", "content": [{"type": "tool_use", "id": f"call_{len(messages)}", "name": want[0], "input": want[1]}]}

def waiting(messages):
    """The calls that have no result yet. Here stands what the work waits for, and nowhere else"""
    done = {part["tool_use_id"] for m in messages if isinstance(m["content"], list) for part in m["content"] if part["type"] == "tool_result"}
    return [part for m in messages if isinstance(m["content"], list) for part in m["content"] if part["type"] == "tool_use" and part["id"] not in done]

def go_on(file):
    messages = json.loads(file)
    while not waiting(messages):
        messages.append(model(messages))
    return json.dumps(messages), waiting(messages)[0]

def answer(file, call, text):
    """The words of a person are the result of the call, as if the tool had taken three days"""
    messages = json.loads(file)
    if call["id"] not in [part["id"] for part in waiting(messages)]: return file, "somebody has answered already"
    messages.append({"role": "user", "content": [{"type": "tool_result", "tool_use_id": call["id"], "content": text}]})
    return json.dumps(messages), "thank you"

file, call = go_on(json.dumps([{"role": "user", "content": "INV-2120: 200 gift bags, and we have no order for them."}]))
print("Sunday    ", call["name"], call["input"]["question"], f"({len(file)} characters in a file, and no program runs)")
file, said = answer(file, call, "Sara, Wednesday 2027-01-06: nobody here has ordered them. The van took them back.")
print("Wednesday  Sara:", said)
late, said = answer(file, call, "Omar, Wednesday 2027-01-06: I think that Sami has ordered them.")
print("           Omar:", said)
file, call = go_on(file)
print("           the agent goes on:", call["name"], call["input"])`,
      B('كان وكيل ينتظر الموافقة بحلقة `while not answered: sleep(60)`. وفي كل ليلة خميس تُعاد الخوادم للتحديث. ضاعت كل الأسئلة التي لم تُجب قبل نهاية الأسبوع، وظن الفريق أن الناس لا يجيبون.', 'An agent waited for approvals with the loop `while not answered: sleep(60)`. Every Thursday night the servers were started anew for updates. All questions that had no answer before the end of the week were lost, and the team believed that people do not answer.'), { run: 1 }),
    L(B('اقطع الكهرباء بنفسك', 'Cut the power yourself'),
      B('كيف تعرف أن برنامجك ينجو من انقطاع الكهرباء؟ لا تعرف ذلك بقراءته. في المثال برنامجان متشابهان، وأحدهما يدفع مرتين. والفرق بينهما سطران.\n\nفلا تنتظر الانقطاع، بل اصنعه **عند كل نقطة**:\n\n1. حياة واحدة بلا انقطاع. ماذا في الدفاتر في النهاية؟ وكم نقطة مرّ بها البرنامج؟\n2. ولكل نقطة: دفاتر جديدة، وانقطاع هناك، ثم البرنامج نفسه مرة ثانية.\n3. قارن. يجب أن تنتهي كل حياة بالدفاتر نفسها.\n\nفي العمل الحقيقي اليوم اتصال بقاعدة البيانات يعدّ أوامره، وكل أمر نقطة: 48 نقطة من أول رسالة إلى الدفع، في خمس ثوانٍ. لا تختار أنت النقاط، فالنقطة التي لم تفكر فيها هي التي تهمك.\n\nوثلاثة تفاصيل تجعل الانقطاع حقيقياً:\n\n- **`class PowerCut(BaseException)`**، لا `Exception`. في كل برنامج `except Exception` في مكان ما، والكهرباء لا تسأله.\n- **بعد الانقطاع لا يعمل شيء.** كل أمر بعد تلك النقطة يفشل أيضاً. وإلا كتب `finally` شيئاً في اختبارك لن يكتبه في الواقع.\n- **قارن كل شيء، لا المال وحده.** حذفنا المعاملة من `pay` لنرى هل يلاحظ الاختبار. بقيت الدفعات صحيحة في كل نقطة، فالمفتاح يحميها. لكن الاقتراح انتهى مرة بـ `void` بدل `paid`. كان المال قد ذهب، والتقرير يقول لهدى إنه لم يذهب.\n\nوما الذي لا يثبته هذا الاختبار؟ العالم الخارجي. البنك ليس في ملفنا. لهذا يوجد المفتاح، وتجربته أخرى: أرسل الدفعة نفسها مرتين إلى بيئة الاختبار عند البنك.\n\nو«انقطاع الكهرباء» اسم لأشياء كثيرة: تحديث يعيد تشغيل الجهاز، وحاوية تُنقل، وغطاء حاسوب يُغلق، و`Ctrl+C` من زميل مستعجل.',
        'How do you know that your program survives a power cut? You do not learn it by reading it. The example has two programs that look alike, and one of them pays twice. They differ in two lines.\n\nSo do not wait for the power cut. Make one **at every point**:\n\n1. One life without a power cut. What is in the books at the end? And how many points did the program pass?\n2. For each point: new books, a cut there, and then the same program once more.\n3. Compare. Each life has to end with the same books.\n\nIn the real work of today there is a connection that counts its statements, and each statement is a point: 48 points from the first message to the payment, in five seconds. Do not choose the points yourself. The one that you have not thought of is the one that matters.\n\nThree details make the power cut a real one:\n\n- **`class PowerCut(BaseException)`**, and not `Exception`. Every program has an `except Exception` somewhere, and the power does not ask it.\n- **After the cut nothing works.** Each statement after this point fails too. Otherwise a `finally` writes something in your test that it will not write in real life.\n- **Compare everything, and not only the money.** We took the transaction out of `pay`, to see whether the test notices. The payments were right at each point, as the key protects them. But one proposal ended as `void`, and not as `paid`. The money was gone, and the report would have told Huda that it was not.\n\nAnd what does this test not prove? The world outside. The bank is not in our file. The key is there for this, and it has a trial of its own: send the same payment twice to the test system of the bank.\n\n“Power cut” is a name for many things: an update that starts the computer anew, a container that is moved, a laptop that is closed, and `Ctrl+C` from a colleague in a hurry.'),
      `# Do not wait for a power cut. Make one at each point of the program, and compare the books afterwards
import sqlite3

class PowerCut(Exception): pass

class Power:
    """on(…) is a point at which the power can fail. With cut=3 it fails at the third one"""
    def __init__(self, cut=0): self.cut, self.points = cut, []
    def on(self, name):
        self.points.append(name)
        if len(self.points) == self.cut: raise PowerCut

def new_books():
    db = sqlite3.connect(":memory:", autocommit=True)
    db.executescript("""CREATE TABLE invoices (number TEXT, halalas INTEGER, state TEXT DEFAULT 'open');
                        CREATE TABLE payments (number TEXT, halalas INTEGER);
                        INSERT INTO invoices (number, halalas) VALUES ('INV-2093', 285200), ('INV-2101', 69000);""")
    return db

def careless(db, power):
    for number, halalas in db.execute("SELECT number, halalas FROM invoices WHERE state = 'open'").fetchall():
        db.execute("INSERT INTO payments VALUES (?, ?)", (number, halalas));            power.on(f"{number}: paid, and not yet marked")
        db.execute("UPDATE invoices SET state = 'paid' WHERE number = ?", (number,));   power.on(f"{number}: done")

def careful(db, power):
    for number, halalas in db.execute("SELECT number, halalas FROM invoices WHERE state = 'open'").fetchall():
        db.execute("BEGIN IMMEDIATE")                       # both, or none of them
        db.execute("INSERT INTO payments VALUES (?, ?)", (number, halalas));            power.on(f"{number}: paid, and not yet marked")
        db.execute("UPDATE invoices SET state = 'paid' WHERE number = ?", (number,));   power.on(f"{number}: marked, and not yet kept")
        db.execute("COMMIT");                                                           power.on(f"{number}: done")

def life(program, cut=0):
    """One life with one power cut. Afterwards the same program is started again"""
    db, power = new_books(), Power(cut)
    try: program(db, power)
    except PowerCut:
        if db.in_transaction: db.execute("ROLLBACK")        # the database does this by itself when it is opened again
        program(db, Power())
    return db.execute("SELECT number, count(*), sum(halalas) FROM payments GROUP BY number").fetchall(), power.points

for program in (careless, careful):
    right, points = life(program)
    print(f"{program.__name__}: {len(points)} points")
    for cut, name in enumerate(points, 1):
        after, _ = life(program, cut)
        if after != right: print(f"   cut at “{name}”: {[f'{n} paid {times} times' for n, times, _ in after if times > 1]}")
    print(f"   {sum(life(program, cut)[0] == right for cut in range(1, len(points) + 1))} of {len(points)} cuts end with the right books")`,
      B('عند فريق اختبار واحد للانقطاع، بعد الخطوة الثانية، وكان أخضر دائماً. وفي ليلة تحديث توقف البرنامج بين الدفع وكتابته، في نقطة لم يسأل عنها أحد. وصلت رواتب ذلك الشهر مرتين.', 'A team had one test for a power cut, after the second step, and it was always green. In a night of updates the program was stopped between the payment and the line about it, at a point that nobody had asked about. The salaries of that month arrived twice.'), { run: 1 })
  ],
  practice: [
    P('انسخ من أسفل الصفحة `journal.py` و`approve.py` إلى مجلد `invoices`، وشغّل `uv run python books.py` من جديد. ثم اكتب `work.py` وفيه دالتان: `connect(file)` تفتح القاعدة مع `autocommit=True` وتنشئ جداول السجل، و`work(db, number, model)` تجمع كل شيء بهذا الترتيب: الحلقة، فالباب، فالسجل، فالأدوات. واكتب `twice.py` يشغّلها مرتين بنموذج مكتوب للفاتورة `INV-2101`.', 'Copy `journal.py` and `approve.py` from the bottom of the page into the folder `invoices`, and run `uv run python books.py` again. Then write `work.py` with two functions: `connect(file)` opens the database with `autocommit=True` and makes the tables of the journal, and `work(db, number, model)` puts everything together in this order: the loop, the door, the journal, the tools. And write `twice.py`, which runs it two times with a scripted model for invoice `INV-2101`.', '`gate = Gate("invoices", journal.use(box.use), strange=isinstance(first, Strange))`، و`journal.ask(model)` للحلقة. النتيجة نفسها مرتين، ولم يُسأل النموذج في الثانية: `len(model.asked)` بقي 3.', '`gate = Gate("invoices", journal.use(box.use), strange=isinstance(first, Strange))`, and `journal.ask(model)` for the loop. The same result two times, and the second time the model was not asked: `len(model.asked)` is still 3.', `1 finished | pay 690.00 SAR for INV-2101. The fifty bags came with the cups. (delivery 12) | asked so far: 3
2 finished | pay 690.00 SAR for INV-2101. The fifty bags came with the cups. (delivery 12) | asked so far: 3`),
    P('اكتب `kill.py` للفاتورة `INV-2093` بنموذج يختار رده من `len(messages) // 2`، ويطبع رقم الدور. إذا كان هذا الرقم في `sys.argv`، فاستدعِ `os._exit(1)`. شغّل `uv run python kill.py 1`، ثم `uv run python kill.py`.', 'Write `kill.py` for invoice `INV-2093`, with a model that picks its reply by `len(messages) // 2`, and prints the number of the turn. If this number is in `sys.argv`, call `os._exit(1)`. Run `uv run python kill.py 1`, and then `uv run python kill.py`.', '`os._exit` ينهي البرنامج في الحال، بلا `except` ولا `finally`. في المرة الثانية لا ترى الدور 0: كان في السجل.', '`os._exit` ends the program at once, without `except` or `finally`. The second time you do not see turn 0: it was in the journal.', `the model is asked, turn 1
the model is asked, turn 2
finished | pay 2,852.00 SAR for INV-2093. Huda did not accept the new price.`),
    P('ضع `datetime.now()` في أول الرسالة الأولى داخل `work.py`، وشغّل `twice.py`. اقرأ الخطأ، ثم احذف الساعة. بعد ذلك أعطِ السجل إصداراً: `Journal(db, number, version=box.cards())`، وغيّر كلمة في توثيق `arrived`.', 'Put `datetime.now()` at the beginning of the first message in `work.py`, and run `twice.py`. Read the error, and take the clock out again. Then give the journal a version: `Journal(db, number, version=box.cards())`, and change a word in the docstring of `arrived`.', '`Changed: step 0 of INV-2101 was reply …, and now it is reply …`. يحدث هذا مع الساعة ومع الكلمة. قرر الآن ماذا تفعل بالجولات المفتوحة يوم تحدّث برنامجك، واكتبه في README.', '`Changed: step 0 of INV-2101 was reply …, and now it is reply …`. It comes with the clock, and with the word. Decide now what you do with open runs on the day of an update, and write it into your README.'),
    P('اكتب `yes.py`: اقتراح للفاتورة `INV-2093` بـ `2852_00`، ثم اطبع `page(db, 1)`. قرار من سامي، ثم من هدى، ثم `pay` مرتين. وبعده اقتراح للفاتورة `INV-2101` بالدليل `delivery 12`، وموافقة من سامي، ثم غيّر `iban` المورد في `suppliers`، ثم `pay`.', 'Write `yes.py`: a proposal for invoice `INV-2093` with `2852_00`, and print `page(db, 1)`. A decision of Sami, then one of Huda, and then `pay` two times. After that, a proposal for invoice `INV-2101` with the proof `delivery 12`, a yes of Sami, then change the `iban` of the supplier in `suppliers`, and then `pay`.', 'ستة أجوبة، ودفعة واحدة في جدول `payments`. هذه ثلاثة من الأجوبة. واقرأ الصفحة بعيني هدى: هل تعرف بماذا تجيب؟', 'Six answers, and one payment in the table `payments`. These are three of the answers. And read the page with the eyes of Huda: would you know what to answer?', `Sami can say yes up to 2,000.00 SAR
there is no open yes: paid
the invoice, the account or the books have changed since the yes`),
    P('اكتب `ask.py` للفاتورة `INV-2120`: يبحث النموذج في الرسائل، ثم يسأل «Who ordered the 200 gift bags of INV-2120?»، ثم يرفض. إذا أُعطي البرنامج اسماً وجواباً، فليكتبهما أولاً بـ `answer(...)` لكل سؤال في `questions(db)`. شغّله بلا جواب، ثم أطفئ الجهاز إن أردت، ثم شغّله بجواب سارة، ثم بجواب عمر.', 'Write `ask.py` for invoice `INV-2120`: the model searches the mails, then it asks “Who ordered the 200 gift bags of INV-2120?”, and then it refuses. If the program is given a name and an answer, it first writes them down with `answer(...)` for each question in `questions(db)`. Run it without an answer, switch the computer off if you like, then run it with the answer of Sara, and then with the one of Omar.', 'أولاً `asked`، وبعد جواب سارة `finished`. جواب عمر لا يغيّر شيئاً، فلم يعد هناك سؤال مفتوح.', 'First `asked`, and after the answer of Sara `finished`. The answer of Omar changes nothing, as there is no open question any more.', `asked | Who ordered the 200 gift bags of INV-2120?
finished | pay 0.00 SAR for INV-2120. Nobody in the shop has ordered them.`),
    P('اكتب `test_cut.py`: صنف `Fragile(sqlite3.Connection)` يعدّ أوامر `execute`، ومن الأمر رقم `cut` يرفع `PowerCut` لكل شيء غير `ROLLBACK`. ثم حياة كاملة: `work` فـ `propose` فـ `decide` فـ `pay`، مع انقطاع عند كل أمر. افتح الاتصال بـ `sqlite3.connect(file, autocommit=True, factory=Fragile)`، وقارن الدفعات وحالة الاقتراحات.', 'Write `test_cut.py`: a class `Fragile(sqlite3.Connection)` counts the calls of `execute`, and from number `cut` on it raises `PowerCut` for everything but `ROLLBACK`. Then a whole life: `work`, `propose`, `decide`, `pay`, with a cut at each statement. Open the connection with `sqlite3.connect(file, autocommit=True, factory=Fragile)`, and compare the payments and the states of the proposals.', 'اختبار واحد فيه عشرات الحيوات، ينجح في ثوانٍ. ثم احذف `BEGIN` و`COMMIT` من `pay`: يفشل، ويقول عند أي أمر.', 'One test with dozens of lives passes in a few seconds. Then take `BEGIN` and `COMMIT` out of `pay`: it fails, and says at which statement.')
  ],
  drills: [
    D(B('أكمل `Work.once(asked, do)`. `journal` قائمة من الأزواج `(asked, result)`، و`Work` يعرف رقم خطوته `n`. إذا كانت هذه الخطوة في السجل، فأعد نتيجتها بلا استدعاء `do`. وإذا كان السؤال فيها مختلفاً، فارفع `Changed`. وإلا فاستدعِ `do`، واكتب النتيجة في السجل، وأعدها.', 'Complete `Work.once(asked, do)`. `journal` is a list of pairs `(asked, result)`, and `Work` knows the number of its step, `n`. If this step is in the journal, give back its result without calling `do`. If the question there is a different one, raise `Changed`. Otherwise call `do`, write it down, and give back the result.'),
      `class Changed(Exception):
    pass

class Work:
    def __init__(self, journal):
        self.journal = journal
        self.n = 0

    def once(self, asked, do):
        return do()`,
      { test: `journal, calls = [], []
def do(what):
    calls.append(what)
    return what.upper()
def program(work):
    first = work.once("bags?", lambda: do("po-506"))
    return work.once(f"look at {first}", lambda: do("fifty"))
assert program(Work(journal)) == "FIFTY" and calls == ["po-506", "fifty"]
assert journal == [("bags?", "PO-506"), ("look at PO-506", "FIFTY")]
assert program(Work(journal)) == "FIFTY" and len(calls) == 2, "nothing is done twice"
del journal[1]
assert program(Work(journal)) == "FIFTY" and calls == ["po-506", "fifty", "fifty"], "the second step was lost, so only this one is done again"
def broken():
    raise ConnectionError
work = Work([])
try:
    work.once("x", broken)
except ConnectionError:
    pass
assert work.n == 0 and work.journal == [], "what failed is not in the journal"
try:
    Work(journal).once("cups?", lambda: do("cups"))
    assert False, "another question has to raise Changed"
except Changed:
    pass` },
      [B('الخطوة موجودة في السجل إذا كان `self.n < len(self.journal)`.', 'The step is in the journal if `self.n < len(self.journal)`.'), B('زِد `self.n` في آخر الدالة فقط، بعد أن نجح كل شيء.', 'Add to `self.n` only at the end, when all has worked.')],
      `class Changed(Exception):
    pass

class Work:
    def __init__(self, journal):
        self.journal = journal
        self.n = 0

    def once(self, asked, do):
        if self.n < len(self.journal):
            was, result = self.journal[self.n]
            if was != asked:
                raise Changed(f"step {self.n} was {was!r}, and now it is {asked!r}")
        else:
            result = do()
            self.journal.append((asked, result))
        self.n += 1
        return result`),
    D(B('اكتب `key(act, **matter)`: مفتاح لفعل في الخارج. الفعل أولاً، ثم القيم مرتبة حسب أسمائها، مثل `pay:invoice=INV-2093:part=1`. والأسماء `at` و`step` و`run` و`attempt` تصف المحاولة لا الأمر، فارفع `ValueError` إذا جاء واحد منها. وارفعه أيضاً إذا لم تأتِ أي قيمة.', 'Write `key(act, **matter)`: the key for an act outside. First the act, and then the values, sorted by their names, such as `pay:invoice=INV-2093:part=1`. The names `at`, `step`, `run` and `attempt` describe the attempt and not the matter, so raise a `ValueError` if one of them is given. Raise it too if no value is given at all.'),
      `ATTEMPT = {"at", "step", "run", "attempt"}

def key(act, **matter):
    return act`,
      { test: `assert key("pay", invoice="INV-2093") == "pay:invoice=INV-2093"
assert key("pay", part=1, invoice="INV-2093") == key("pay", invoice="INV-2093", part=1) == "pay:invoice=INV-2093:part=1"
assert key("pay", invoice="INV-2093") != key("refund", invoice="INV-2093")
for wrong in ({"invoice": "INV-2093", "step": 4}, {"invoice": "INV-2093", "at": "10:03"}, {"run": "r1"}, {}):
    try:
        made = key("pay", **wrong)
    except ValueError:
        continue
    assert False, f"{wrong} gave {made}"` },
      [B('`ATTEMPT & matter.keys()` تعطي الأسماء الممنوعة التي جاءت.', '`ATTEMPT & matter.keys()` gives the forbidden names that were used.'), B('`sorted(matter.items())` ترتّب الأزواج حسب الاسم.', '`sorted(matter.items())` sorts the pairs by name.')],
      `ATTEMPT = {"at", "step", "run", "attempt"}

def key(act, **matter):
    if not matter:
        raise ValueError("a key without a matter would be the same for everything")
    if wrong := ATTEMPT & matter.keys():
        raise ValueError(f"{', '.join(sorted(wrong))}: this describes the attempt, and not the matter")
    return ":".join([act, *(f"{name}={value}" for name, value in sorted(matter.items()))])`),
    D(B('اكتب `may_pay(yes, facts, today)`: نص فارغ إذا كان الدفع مسموحاً، وإلا فالسبب الأول: `"no yes"` أو `"used"` أو `"too old"` (أكثر من ثلاثة أيام) أو `"changed"`. `yes` قاموس فيه `seal` و`day` و`used`، أو `None`. والدالة `seal` معطاة، وفيها خطأ: ترتيب المفاتيح يغيّر الختم. أصلحها.', 'Write `may_pay(yes, facts, today)`: an empty text if the payment is allowed, and otherwise the first reason: `"no yes"`, `"used"`, `"too old"` (more than three days), or `"changed"`. `yes` is a dictionary with `seal`, `day` and `used`, or `None`. The function `seal` is given, and it has a fault: the order of the keys changes the seal. Mend it.'),
      `import hashlib, json
from datetime import date, timedelta

def seal(facts):
    return hashlib.sha256(json.dumps(facts).encode()).hexdigest()[:16]

def may_pay(yes, facts, today):
    return ""`,
      { test: `facts = {"invoice": "INV-2093", "pay": 285200, "account": "SA44"}
assert seal({"account": "SA44", "pay": 285200, "invoice": "INV-2093"}) == seal(facts), "the same facts in another order"
assert seal(facts | {"pay": 285201}) != seal(facts)
DAY = date(2027, 1, 3)
yes = {"seal": seal(facts), "day": DAY, "used": False}
assert may_pay(yes, facts, DAY) == "" and may_pay(yes, facts, date(2027, 1, 6)) == ""
assert may_pay(yes, facts, date(2027, 1, 7)) == "too old"
assert may_pay(yes, facts | {"account": "SA77"}, DAY) == "changed"
assert may_pay(yes | {"used": True}, facts, DAY) == "used"
assert may_pay(None, facts, DAY) == "no yes"` },
      [B('`json.dumps(facts, sort_keys=True)` يكتب المفاتيح مرتبة دائماً.', '`json.dumps(facts, sort_keys=True)` always writes the keys in order.'), B('`today - yes["day"] > timedelta(days=3)` للعمر.', '`today - yes["day"] > timedelta(days=3)` for the age.')],
      `import hashlib, json
from datetime import date, timedelta

def seal(facts):
    return hashlib.sha256(json.dumps(facts, sort_keys=True).encode()).hexdigest()[:16]

def may_pay(yes, facts, today):
    if yes is None:
        return "no yes"
    if yes["used"]:
        return "used"
    if today - yes["day"] > timedelta(days=3):
        return "too old"
    if yes["seal"] != seal(facts):
        return "changed"
    return ""`),
    D(B('طلب النموذج أداتين في رد واحد: `mails` أجابت في الحال، و`ask_person` تنتظر شخصاً. واجهة النموذج تريد كل الأجوبة في رسالة واحدة. اكتب `results(reply, answers)`: قائمة `tool_result` بترتيب الطلبات، أو `None` إذا كان جواب واحد ما زال ناقصاً. `answers` قاموس من `id` إلى النص.', 'The model asked for two tools in one reply: `mails` answered at once, and `ask_person` waits for a person. The interface of the model wants all answers in one message. Write `results(reply, answers)`: a list of `tool_result` in the order of the requests, or `None` if one answer is still missing. `answers` is a dictionary from `id` to the text.'),
      `def results(reply, answers):
    return []`,
      { test: `reply = {"role": "assistant", "content": [
    {"type": "text", "text": "I look, and I ask."},
    {"type": "tool_use", "id": "a", "name": "mails", "input": {"word": "bags"}},
    {"type": "tool_use", "id": "b", "name": "ask_person", "input": {"question": "Who ordered them?"}}]}
assert results(reply, {"a": "mail 9"}) is None, "Sara has not answered yet"
assert results(reply, {}) is None
made = results(reply, {"b": "Sara: nobody", "a": "mail 9", "z": "of another run"})
assert made == [{"type": "tool_result", "tool_use_id": "a", "content": "mail 9"}, {"type": "tool_result", "tool_use_id": "b", "content": "Sara: nobody"}], made
assert results(reply, {"a": "", "b": "Sara: nobody"}) is not None, "an empty answer is an answer"` },
      [B('اجمع الطلبات أولاً: `[part for part in reply["content"] if part["type"] == "tool_use"]`.', 'First collect the requests: `[part for part in reply["content"] if part["type"] == "tool_use"]`.'), B('افحص بـ `in`، لا بالقيمة: النص الفارغ جواب.', 'Check with `in`, and not by the value: an empty text is an answer.')],
      `def results(reply, answers):
    calls = [part for part in reply["content"] if part["type"] == "tool_use"]
    if any(call["id"] not in answers for call in calls):
        return None
    return [{"type": "tool_result", "tool_use_id": call["id"], "content": answers[call["id"]]} for call in calls]`),
    D(B('اكتب `bad_cuts(program)`: أسماء النقاط التي ينتهي الانقطاع عندها بعالم خاطئ. `program(world, point)` يغيّر القاموس `world`، ويستدعي `point(name)` حيث قد تنقطع الكهرباء. شغّله مرة بلا انقطاع لتعرف العالم الصحيح والنقاط. ثم لكل نقطة: عالم جديد، وانقطاع هناك، ثم البرنامج مرة ثانية بلا انقطاع، ثم قارن.', 'Write `bad_cuts(program)`: the names of the points at which a power cut leads to a wrong world. `program(world, point)` changes the dictionary `world`, and calls `point(name)` where the power can fail. Run it once without a cut, to learn the right world and the points. Then for each point: a new world, a cut there, the program once more without a cut, and compare.'),
      `class PowerCut(BaseException):
    pass

def bad_cuts(program):
    right, names = {}, []
    program(right, names.append)
    return names`,
      { test: `def careless(world, point):
    if "marked" not in world:
        world["paid"] = world.get("paid", 0) + 1
        point("paid")
        world["marked"] = True
    point("marked")
def with_key(world, point):
    world["paid"] = {"pay:INV-2093"} | world.get("paid", set())
    point("paid")
    world["marked"] = True
    point("marked")
def hides(world, point):
    try:
        careless(world, point)
    except Exception:
        world["marked"] = True
assert bad_cuts(careless) == ["paid"], bad_cuts(careless)
assert bad_cuts(with_key) == []
assert bad_cuts(hides) == ["paid"], "a power cut does not stop at except Exception"
assert bad_cuts(lambda world, point: world.update(done=1)) == []` },
      [B('دالة النقطة لكل انقطاع تعدّ: إذا كان هذا هو العدد المطلوب، فارفع `PowerCut`.', 'The point function of each cut counts: if this is the number that is wanted, raise `PowerCut`.'), B('في المرة الثانية مرّر دالة لا تفعل شيئاً: `lambda name: None`.', 'The second time pass a function that does nothing: `lambda name: None`.')],
      `class PowerCut(BaseException):
    pass

def bad_cuts(program):
    right, names = {}, []
    program(right, names.append)
    bad = []
    for cut, name in enumerate(names, 1):
        passed = []
        def point(here):
            passed.append(here)
            if len(passed) == cut:
                raise PowerCut
        world = {}
        try:
            program(world, point)
        except PowerCut:
            program(world, lambda here: None)
        if world != right:
            bad.append(name)
    return bad`)
  ],
  code: [
    C(B('`journal.py`: يكتب ما جاء من الخارج، فيكمل البرنامج نفسه من حيث توقف', '`journal.py`: writes down what came from outside, so that the same program goes on where it stopped'), `"""journal.py: keeps what came from outside: the replies of the model, and the answers of the tools. Run the same work again, and it goes on where it stopped."""
import hashlib
import json
import sqlite3
from collections.abc import Callable
from typing import Any

from gate import Strange
from loop import Done, Problem, Run

TABLES = """
CREATE TABLE IF NOT EXISTS steps   (run TEXT, n INTEGER, kind TEXT, asked TEXT, data TEXT, at TEXT DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY (run, n)) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS answers (run TEXT, n INTEGER, who TEXT, text TEXT, at TEXT DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY (run, n)) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS runs    (run TEXT PRIMARY KEY, day TEXT, ending TEXT, why TEXT, steps INTEGER, dollars REAL, refused TEXT);
"""
KINDS = {"str": str, "Problem": Problem, "Strange": Strange}


class Changed(Exception):
    """The work asks for something else than the first time. So somebody has changed the program, or there is luck or a clock in it."""


def short(data: Any) -> str:
    return hashlib.sha256(json.dumps(data, sort_keys=True).encode()).hexdigest()[:16]


class Journal:
    """For a connection with autocommit=True. ask = journal.ask(model), use = Gate(who, journal.use(tools)).
    version: all that the model reads besides the messages, so the rules and the cards of the tools."""

    def __init__(self, db: sqlite3.Connection, run: str, version: Any = "") -> None:
        self.db, self.run, self.version, self.n = db, run, version, 0
        self.kept = db.execute("SELECT kind, asked, data FROM steps WHERE run = ? ORDER BY n", (run,)).fetchall()
        self.answers = dict(db.execute("SELECT n, who || ': ' || text FROM answers WHERE run = ?", (run,)).fetchall())

    def _before(self, kind: str, asked: str) -> Any:
        """What came of this step the first time, or None if nobody has done it yet."""
        if self.n >= len(self.kept):
            return None
        was, was_asked, data = self.kept[self.n]
        if (was, was_asked) != (kind, asked):
            raise Changed(f"step {self.n} of {self.run} was {was} {was_asked}, and now it is {kind} {asked}")
        self.n += 1
        return json.loads(data)

    def _write(self, kind: str, asked: str, data: Any) -> None:
        self.db.execute("INSERT INTO steps (run, n, kind, asked, data) VALUES (?, ?, ?, ?, ?)", (self.run, self.n, kind, asked, json.dumps(data)))
        self.n += 1

    def ask(self, model: Callable[[list[dict[str, Any]]], dict[str, Any]]) -> Callable[[list[dict[str, Any]]], dict[str, Any]]:
        def remembered(messages: list[dict[str, Any]]) -> dict[str, Any]:
            asked = short([self.version, messages])
            reply = self._before("reply", asked)
            if reply is None:
                reply = model(messages)                     # this can take a minute, so nothing is locked
                self._write("reply", asked, reply)          # written down before any tool is used
            return reply
        return remembered

    def use(self, tools: Callable[[str, dict[str, Any]], str]) -> Callable[[str, dict[str, Any]], str]:
        def remembered(name: str, values: dict[str, Any]) -> str:
            asked, n = f"{name} {json.dumps(values, sort_keys=True)}", self.n
            kept = self._before("answer", asked)
            if kept is None:
                self.db.execute("BEGIN IMMEDIATE")          # what the tool writes and this line are kept together, or not at all
                try:
                    answer = tools(name, values)
                    kept = {"kind": type(answer).__name__, "text": str(answer)}
                    if isinstance(answer, Done):
                        kept |= {"ending": answer.ending, "data": answer.data}
                    self._write("answer", asked, kept)
                    self.db.execute("COMMIT")
                except BaseException:
                    self.db.execute("ROLLBACK")
                    self.n = n
                    raise
            if kept["kind"] != "Done":
                return KINDS[kept["kind"]](kept["text"])
            if kept["ending"] == "asked" and n in self.answers:
                return self.answers[n]                      # days later: a person has answered, and the work goes on
            return Done(kept["ending"], kept["text"], **kept["data"])
        return remembered


def keep(db: sqlite3.Connection, name: str, run: Run, day: str, refused: list[tuple[str, str]]) -> None:
    """How a run has ended, for the report. When it goes on after an answer, the line is written again."""
    db.execute("""INSERT INTO runs VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT (run) DO UPDATE SET day = excluded.day, ending = excluded.ending,
                  why = excluded.why, steps = excluded.steps, dollars = excluded.dollars, refused = excluded.refused""",
               (name, day, run.ending, run.why, run.steps, run.dollars, json.dumps(refused)))


def questions(db: sqlite3.Connection) -> list[tuple[str, int, str]]:
    """What waits for a person: the run, the step, and the question."""
    return db.execute("""SELECT run, n, data ->> 'text' FROM steps WHERE data ->> 'ending' = 'asked'
                         AND NOT EXISTS (SELECT 1 FROM answers a WHERE a.run = steps.run AND a.n = steps.n) ORDER BY at, run, n""").fetchall()


def answer(db: sqlite3.Connection, run: str, n: int, who: str, text: str) -> bool:
    """The first answer counts. True: this was the first one."""
    return db.execute("INSERT INTO answers (run, n, who, text) SELECT ?1, ?2, ?3, ?4 WHERE EXISTS "
                      "(SELECT 1 FROM steps WHERE run = ?1 AND n = ?2 AND data ->> 'ending' = 'asked') ON CONFLICT DO NOTHING", (run, n, who, text)).rowcount == 1`, { show: 1 }),
    C(B('`approve.py`: موافقة على هذه الفاتورة، وهذا المبلغ، وهذا الحساب', '`approve.py`: a yes to this invoice, this sum, and this account'), `"""approve.py: a yes is a yes to one thing: this invoice, this sum, this account. It is good for three days, and it is used once."""
import sqlite3
from datetime import date, timedelta
from typing import Any

from journal import short
from tools import Books, sar

TABLES = """
CREATE TABLE IF NOT EXISTS proposals (id INTEGER PRIMARY KEY, run TEXT UNIQUE, invoice TEXT, halalas INTEGER, proof TEXT, because TEXT, day TEXT,
    state TEXT DEFAULT 'open' CHECK (state IN ('open', 'yes', 'no', 'paid', 'void')), who TEXT, decided TEXT, seal TEXT, why TEXT DEFAULT '');
CREATE UNIQUE INDEX IF NOT EXISTS one_at_a_time ON proposals (invoice) WHERE state IN ('open', 'yes');
"""
MAY_SAY_YES = {"Sami": 2_000_00, "Huda": 50_000_00}         # up to so many halalas
GOOD_FOR = timedelta(days=3)


def facts(db: sqlite3.Connection, invoice: str, halalas: int, proof: str) -> dict[str, Any]:
    """What would happen now, and what the decision rests on. All of it comes from the books, and nothing from the model."""
    books = Books(db, invoice)
    kind, _, n = proof.partition(" ")
    shown = db.execute("SELECT day || ', ' || sender || ': ' || text FROM mails WHERE id = ?" if kind == "mail" else
                       "SELECT day || ', ' || pieces || ' ' || product || ', counted by ' || counted_by FROM deliveries WHERE id = ?", (n,)).fetchone() if proof else None
    return {"invoice": invoice, "supplier": books.supplier, "pay": sar(halalas), "account": books.ours, "differences": [d.text for d in books.compare()[1]],
            "proof": f"{proof}: {shown[0]}" if shown else "none: we pay only for what was ordered and has arrived"}


def propose(db: sqlite3.Connection, run: str, today: date, invoice: str, halalas: int, because: str, proof: str = "") -> None:
    """Harmless when it is called again: one run makes one proposal."""
    db.execute("INSERT INTO proposals (run, invoice, halalas, proof, because, day) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT (run) DO NOTHING",
               (run, invoice, halalas, proof, because, str(today)))


def page(db: sqlite3.Connection, n: int) -> tuple[str, str]:
    """What a person reads before the yes, and the seal of exactly this page. It goes back with the answer."""
    invoice, halalas, proof, because = db.execute("SELECT invoice, halalas, proof, because FROM proposals WHERE id = ?", (n,)).fetchone()
    now = facts(db, invoice, halalas, proof)
    lines = [f"Pay {now['pay']} SAR to {now['supplier']}, account {now['account'][:4]} … {now['account'][-4:]}, for {invoice}?", *now["differences"], f"Proof: {now['proof']}",
             f"The agent writes: {because}"]
    return "\\n".join(lines), short(now)


def decide(db: sqlite3.Connection, n: int, who: str, yes: bool, seal: str, today: date) -> str:
    """Empty, or why this answer does not count."""
    invoice, halalas, proof, state = db.execute("SELECT invoice, halalas, proof, state FROM proposals WHERE id = ?", (n,)).fetchone()
    if state != "open":
        return f"this was decided already: {state}"
    if halalas > MAY_SAY_YES.get(who, 0):
        return f"{who} can say yes up to {sar(MAY_SAY_YES.get(who, 0))} SAR"
    if seal != short(facts(db, invoice, halalas, proof)):
        return "something has changed since this page was shown. Please read it again"
    other = db.execute("SELECT invoice FROM proposals WHERE proof = ? AND proof != '' AND state IN ('yes', 'paid') AND id != ?", (proof, n)).fetchone()
    if yes and other:
        return f"{other[0]} has a yes with the same proof, and a proof counts once"
    done = db.execute("UPDATE proposals SET state = ?, who = ?, decided = ?, seal = ? WHERE id = ? AND state = 'open'", ("yes" if yes else "no", who, str(today), seal, n)).rowcount
    return "" if done else "somebody else was faster"


def pay(db: sqlite3.Connection, n: int, today: date) -> str:
    """Looks at everything again in the moment in which the money goes. In one transaction: the payment, and the mark that it was made."""
    db.execute("BEGIN IMMEDIATE")
    try:
        invoice, halalas, proof, state, seal, decided = db.execute("SELECT invoice, halalas, proof, state, seal, decided FROM proposals WHERE id = ?", (n,)).fetchone()
        why = ("" if state == "yes" else f"there is no open yes: {state}")
        if not why and today - date.fromisoformat(decided) > GOOD_FOR:
            why = f"the yes is from {decided}, and it was good for {GOOD_FOR.days} days"
        if not why and seal != short(facts(db, invoice, halalas, proof)):
            why = "the invoice, the account or the books have changed since the yes"
        if not why and not db.execute("INSERT INTO payments VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT DO NOTHING",
                                      (f"pay:{invoice}", invoice, Books(db, invoice).ours, halalas, str(today), proof)).rowcount:
            why = "this invoice was paid already, or another one was paid with the same proof"
        if state == "yes":
            db.execute("UPDATE proposals SET state = ?, why = ? WHERE id = ?", ("void" if why else "paid", why, n))
        db.execute("COMMIT")
    except BaseException:
        db.execute("ROLLBACK")
        raise
    return why`, { show: 1 })
  ],
  words: [
    W('journal', 'سجل: يُكتب فيه ما حدث سطراً سطراً', 'a list of what has happened, line by line', 'The reply is in the journal already.'),
    W('in the meantime', 'في هذه الأثناء: بين وقتين', 'between two moments', 'In the meantime no program runs.'),
    W('seal', 'ختم: علامة تثبت أن شيئاً لم يتغير', 'a mark which shows that nothing was changed', 'The seal comes back with the yes.'),
    W('to be bound to', 'مرتبط بشيء واحد لا بغيره', 'to belong to one thing and to no other', 'The yes is bound to this sum.'),
    W('half-finished', 'نصف منجز: بدأ ولم ينتهِ', 'begun, and not yet done', 'A power cut leaves half-finished work.'),
    W('to rest on', 'يستند إلى: يقوم عليه', 'to have something as its reason', 'The decision rests on this mail.')
  ],
  read: [
    R('Temporal: How Workflow replay works', 'https://docs.temporal.io/workflows', 'الفكرة نفسها في برنامج كبير تستعمله شركات: يُعاد البرنامج من أوله، وتأتي الأجوبة من السجل. اقرأ ما تقوله الصفحة عن شرط «لا ساعة ولا حظ».', 'The same idea in a large program that companies use: the program runs again from its beginning, and the answers come from the history. Read what the page says about the condition “no clock and no luck”.'),
    R('SQLite: Atomic Commit', 'https://www.sqlite.org/atomiccommit.html', 'كيف تنجو قاعدة البيانات نفسها من انقطاع الكهرباء: ملف اسمه journal أيضاً. اقرأ القسم 3، ثم القسم 4 عن العودة بعد الانقطاع.', 'How the database itself survives a power cut: with a file that is called a journal too. Read part 3, and then part 4 on the way back after the cut.')
  ],
  challenge: B('خذ برنامجاً قديماً من عندك يفعل شيئين في مكانين: يرسل رسالة ويكتب أنه أرسلها، أو ينقل ملفاً ويحدّث جدولاً. ضع فيه دالة `point(name)` عند كل مكان قد تنقطع فيه الكهرباء، واكتب له `bad_cuts`. كم نقطة تنتهي نهاية خاطئة؟ أصلحها بمعاملة أو بمفتاح، ولا تترك واحدة. ثم اكتب في README جملة واحدة عن كل شيء خارج ملفك: ما المفتاح الذي ترسله؟',
        'Take an old program of yours that does two things in two places: it sends a mail and writes down that it was sent, or it moves a file and updates a table. Put a function `point(name)` in each place where the power can fail, and write `bad_cuts` for it. How many points have a wrong end? Mend them with a transaction or a key, and leave none. Then write one sentence into your README for each thing that is outside of your file: which key do you send?'),
  quiz: [
    Q(B('بعد انقطاع الكهرباء يبدأ البرنامج من سطره الأول. لماذا لا ندفع ثمن الخطوات الثلاث الأولى مرة ثانية؟', 'After a power cut the program begins at its first line. Why are the first three steps not paid for again?'), [
      B('ردود النموذج فيها مكتوبة في السجل، وتُقرأ منه', 'the replies of the model are in the journal, and are read there'),
      B('النموذج يعرف الأسئلة القديمة، ويجيب عنها مجاناً', 'the model knows the old questions, and answers them for free'),
      B('البرنامج يقفز إلى الخطوة الرابعة برقم محفوظ', 'the program jumps to the fourth step with a number that was kept'),
      B('الأدوات ترفض كل طلب جاء إليها من قبل', 'the tools refuse each request that they have had before')
    ], B('لا يقفز شيء: يمرّ البرنامج بكل أسطره، ويجد كل جواب قديم مكتوباً. لهذا لا يحتاج إلى كود خاص للعودة.', 'Nothing jumps: the program goes through all its lines, and finds each old answer written down. This is why it needs no special code for the way back.')),
    Q(B('صححت كلمة في القواعد، وهناك جولتان مفتوحتان. في الصباح: `Changed`. ماذا تفعل؟', 'You corrected a word in the rules, and two runs were open. In the morning: `Changed`. What do you do?'), [
      B('أبدأ الجولتين من جديد باسم آخر، فلم يُدفع شيء بعد', 'begin both anew under another name, as nothing was paid yet'),
      B('أحذف المقارنة من السجل، فالكلمة لا تغيّر شيئاً', 'take the comparison out of the journal, as one word changes nothing'),
      B('أكتب البصمة الجديدة في الأسطر القديمة في القاعدة', 'write the new hash into the old lines of the database'),
      B('أشغّل البرنامج مرات حتى يطابق الجواب القديم', 'run the program again and again until it matches the old one')
    ], B('الردود القديمة كانت عن قواعد أخرى. الحذف والكتابة فوقها يخلطان الاثنين، ولا يلاحظ أحد. والبداية الجديدة تكلف سنتات، لأن الأدوات تقترح فقط.', 'The old replies were about other rules. Taking the check out, or writing over it, mixes the two, and nobody notices. A new beginning costs cents, because the tools only propose.')),
    Q(B('يلغي الوكيل شحنة عند شركة التوصيل. أي مفتاح ترسله؟', 'The agent cancels a parcel at the delivery company. Which key do you send?'), [
      B('`cancel:parcel-88213`', '`cancel:parcel-88213`'),
      B('`cancel:2027-01-03T10:03`', '`cancel:2027-01-03T10:03`'),
      B('`run-17:step-5`', '`run-17:step-5`'),
      B('`uuid4()` عند كل تشغيل', '`uuid4()` at each start')
    ], B('هو الوحيد الذي يبقى كما هو بعد الانقطاع، وفي جولة أخرى، ومن طريق آخر. الثلاثة الأخرى تصف المحاولة.', 'It is the only one that stays the same after a power cut, in another run, and by another way. The other three describe the attempt.')),
    T(B('برنامج يدفع أولاً، ثم يكتب «دُفع». انقطعت الكهرباء بينهما، ثم شُغّل من جديد بلا أي مفتاح. كم مرة دُفع المبلغ؟', 'A program pays first, and then it writes “paid”. The power fails between the two, and the program is started again, without any key. How many times was the sum paid?'), ['2', 'twice', 'two', 'two times', '2 times'], B('لم يُكتب شيء، فيظن البرنامج أنه لم يدفع. وبالترتيب المعكوس يكون الجواب صفراً. لا ينقذك ترتيب، بل مفتاح أو معاملة.', 'Nothing was written down, so the program thinks that it has not paid. With the order turned around, the answer would be zero. No order saves you, but a key does, or a transaction.'), {}),
    Q(B('ماذا يمكن أن يتغير بعد «نعم» دون أن تبطل؟', 'What may change after the yes, without the yes losing its worth?'), [
      B('الجملة التي يشرح بها الوكيل اقتراحه', 'the sentence in which the agent explains its proposal'),
      B('رقم واحد في الحساب البنكي للمورد', 'one digit in the bank account of the supplier'),
      B('عدد القطع في الشحنة التي هي الدليل', 'the number of pieces in the delivery that is the proof'),
      B('هللة واحدة في المبلغ، ولصالح المتجر', 'one halala in the sum, in favour of the shop')
    ], B('الختم يغطي ما سيحدث، وما يقوم عليه القرار. الجملة تشرح ولا تقرر. ولا توجد هللة «صغيرة»: من يقبل واحدة عليه أن يقول أين يقف.', 'The seal covers what would happen, and what the decision rests on. The sentence explains, and decides nothing. And there is no “small” halala: whoever lets one pass has to say where it stops.')),
    T(B('اكتب ما يطبعه الكود.\n\n```python\nimport json\nprint(json.dumps({"pay": 2, "to": 1, "day": 3}, sort_keys=True))\n```', 'Write what the code prints.\n\n```python\nimport json\nprint(json.dumps({"pay": 2, "to": 1, "day": 3}, sort_keys=True))\n```'), ['{"day": 3, "pay": 2, "to": 1}'], B('المفاتيح مرتبة حسب الحروف، مهما كان ترتيبها في القاموس. فالقيم نفسها تعطي النص نفسه، والنص نفسه يعطي الختم نفسه.', 'The keys are in the order of the letters, whatever their order in the dictionary was. So the same values give the same text, and the same text gives the same seal.'), { sp: 0 }, `import json
print(json.dumps({"pay": 2, "to": 1, "day": 3}, sort_keys=True))`),
    Q(B('سأل الوكيل سؤالاً يوم الأحد، والجواب يأتي يوم الأربعاء. ماذا يعمل بينهما؟', 'The agent asked a question on Sunday, and the answer comes on Wednesday. What is running in between?'), [
      B('لا شيء: السؤال سطر في ملف', 'nothing: the question is a line in a file'),
      B('البرنامج نفسه، وينظر كل دقيقة', 'the program itself, and it looks every minute'),
      B('اتصال مفتوح مع النموذج', 'an open connection with the model'),
      B('معاملة مفتوحة تحمي الفاتورة', 'an open transaction that protects the invoice')
    ], B('الانتظار الذي يحتاج إلى برنامج يعمل يضيع مع أول تحديث للجهاز. والمعاملة المفتوحة ثلاثة أيام توقف كل من يكتب في القاعدة.', 'Waiting that needs a running program is lost with the first update of the computer. And a transaction that is open for three days stops everybody who writes to the database.')),
    Q(B('لماذا يرث `PowerCut` من `BaseException` في الاختبار؟', 'Why does `PowerCut` inherit from `BaseException` in the test?'), [
      B('كي لا يمسكه `except Exception` في البرنامج', 'so that no `except Exception` in the program catches it'),
      B('كي يعيد بايثون تشغيل البرنامج بعده وحده', 'so that Python starts the program again by itself'),
      B('كي تنفَّذ كل أقسام `finally` مرتين', 'so that each `finally` is carried out twice'),
      B('كي يظهر في السجل بلون آخر', 'so that it has another colour in the log')
    ], B('الكهرباء لا تسأل البرنامج. لو ورث من `Exception` لابتلعه سطر في مكان ما، وقال الاختبار إن كل شيء سليم.', 'The power does not ask the program. If it were an `Exception`, a line somewhere would swallow it, and the test would say that all is well.')),
    O(B('رتّب طريق الدفع من الاقتراح إلى المال.', 'Put the way of a payment in order, from the proposal to the money.'), [
      B('يقترح الوكيل، ويذكر الدليل', 'The agent proposes, and names the proof'),
      B('يكتب الكود الصفحة من الدفاتر، ومعها الختم', 'Code writes the page from the books, with the seal'),
      B('يقرؤها شخص له هذا الحد، ويقول نعم', 'A person with this limit reads it, and says yes'),
      B('لحظة الدفع تُفتح المعاملة', 'In the moment of the payment, the transaction opens'),
      B('يُحسب الختم من جديد ويُقارن', 'The seal is worked out again and compared'),
      B('تُكتب الدفعة وعلامتها معاً', 'The payment and its mark are written together')
    ], B('الفحص الأخير داخل المعاملة نفسها. لو كان قبلها، لبقيت لحظة بين الفحص والدفع يتغير فيها شيء.', 'The last check is inside the same transaction. If it came before, there would be a moment between the check and the payment in which something can change.'))
  ]
};
