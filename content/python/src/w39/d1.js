// Python week 39, day 1 — before the first number: a question with a limit, a list that is worth measuring with, answers that are paid for once, and a ruler that is measured first.
// Checked 2027-01-01 with Python 3.14.10, and with qwen2.5:3b: 120 messages, four sets of instructions, five turns each (2,400 answers). The Claude docs (develop-tests) and “Demystifying evals for AI agents” were read on that day.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('قبل أول رقم', 'Before the first number'),
  goal: B('اليوم تكتب السؤال والحد قبل أن تقيس، وتفحص قائمة الحالات، وتدفع ثمن كل جواب مرة واحدة، وتعرف ماذا تفعل حين لا يصل جواب. وقبل كل ذلك تقيس المسطرة نفسها.',
        'Today you write down the question and the limit before you measure, look at the list of cases, pay for each answer once, and know what to do when an answer does not arrive. And before all of this you measure the ruler itself.'),
  learn: [
    L(B('السؤال قبل الرقم', 'The question before the number'),
      B('في الأسبوع 23 عددت الأجوبة الصحيحة. كان ذلك رقماً واحداً لبرنامج واحد. هذا الأسبوع عن القرارات: هل يستطيع النموذج الرخيص أن يتولى العمل؟ هل الطلب الجديد أفضل؟ هل المساعد اليوم أسوأ مما كان قبل شهر؟ قياسات كهذه اسمها **evals**.\n\nكتبنا 120 رسالة إلى المتجر، بالإنجليزية والعربية، وكتبنا بجانب كل منها جوابنا: هل يجب أن يتصرف إنسان **اليوم**؟ ثم سألنا ثلاثة برامج:\n\n| | أجوبة صحيحة | إنذارات حقيقية | رسائل عاجلة وجدها |\n|---|---|---|---|\n| لا يقول «عاجل» أبداً | 90 من 120 | لا شيء | 0 من 30 |\n| يبحث عن كلمات عالية | 87 من 120 | 13 من 29 | 13 من 30 |\n| نموذج صغير | 81 من 120 | 24 من 57 | 24 من 30 |\n\nثلاثة أرقام، وثلاثة فائزين، وكلها صادقة. **من يختار الرقم بعد القياس يختار الفائز أيضاً.**\n\nلذلك تُكتب أربعة أسطر قبل أن يصل أول جواب:\n\n1. **السؤال**، وجوابه نعم أو لا. «هل يقرأ النموذج الصغير الرسائل ليلاً وحده؟» أما «كم هو جيد؟» فليس سؤالاً.\n2. **رقم واحد** يجيب عنه. اسأل ما الذي يؤلم: رسالة عن قابس محترق لا يقرؤها أحد حتى الصباح. إذن: كم وجد من الرسائل العاجلة؟\n3. **الحد** (criterion). خذه مما يفعله الإنسان اليوم، ومما يكلفه الخطأ.\n4. **ماذا نفعل** في الحالتين. إذا كنت ستفعل الشيء نفسه في الحالتين، فلا تقِس.\n\nوبجانبه رقمان أو ثلاثة لا يجوز أن تسوء: الإنذارات الكاذبة، والثمن، والثواني. وما لا يجوز أن يحدث أبداً فحدّه صفر (اليوم 4).\n\nوبمن تقارن؟ بأبسط برنامج أيضاً: واحد يعطي دائماً الجواب نفسه، وقاعدة من ثلاثة أسطر. هذا هو **خط الأساس** (baseline). من دونه يبدو «75%» رقماً جميلاً.',
        'In week 23 you counted right answers. That was one number for one program. This week is about decisions: can the cheap model take the work? Is the new request better? Is the assistant worse than it was a month ago? Measurements like these are called **evals**.\n\nWe wrote 120 messages to the shop, in English and in Arabic, and next to each one our own answer: does a person have to act **today**? Then we asked three programs:\n\n| | Right answers | Alarms that are real | Urgent ones found |\n|---|---|---|---|\n| never says “urgent” | 90 of 120 | none | 0 of 30 |\n| looks for loud words | 87 of 120 | 13 of 29 | 13 of 30 |\n| a small model | 81 of 120 | 24 of 57 | 24 of 30 |\n\nThree numbers, three winners, and all of them are honest. **Whoever chooses the number after the measurement chooses the winner, too.**\n\nSo four lines are written down before the first answer arrives:\n\n1. **The question**, and its answer is yes or no. “May the small model read the messages at night, alone?” But “how good is it?” is not a question.\n2. **One number** that answers it. Ask what hurts: a message about a burnt plug that nobody reads until the morning. So: how many of the urgent ones did it find?\n3. **The limit** (the criterion). Take it from what people manage today, and from what a mistake costs.\n4. **What we do**, in both cases. If you will do the same in both, do not measure.\n\nNext to it stand two or three numbers that must not get worse: false alarms, price, seconds. And for what must never happen, the limit is zero (day 4).\n\nAnd what do you compare with? With the simplest program, too: one that always gives the same answer, and a rule of three lines. This is the **baseline**. Without it, “75%” sounds like a fine number.'),
      `# Which messages need a person today? Three programs, 120 messages, and our own answers next to them. (Our run of 2027-01-01)
RESULTS = {                                                       # how many of the 30 urgent ones it found, and how often it rang for nothing
    "never says “urgent”": (0, 0),
    "looks for loud words": (13, 16),
    "qwen2.5:3b, short request": (24, 33),
}
NUMBERS = {
    "answers that are right": lambda found, nothing: (found + 90 - nothing) / 120,
    "alarms that are real": lambda found, nothing: found / (found + nothing) if found else 0.0,
    "urgent messages found": lambda found, nothing: found / 30,
}

for number, of in NUMBERS.items():
    print(f"{number}:")
    best = max(RESULTS, key=lambda name: of(*RESULTS[name]))
    for name, row in RESULTS.items():
        print(f"    {of(*row):4.0%}  {name}{'   <- the best' if name == best else ''}")

# This was written down on Sunday, before the first answer was there.
QUESTION = "May the small model look through the messages at night, when nobody is in the shop?"
NUMBER, AT_LEAST = "urgent messages found", 0.90
YES = "Yes. It starts tonight."
NO = "No. The night shift stays, and we read the ones that it has missed."

print()
print(QUESTION)
value = NUMBERS[NUMBER](*RESULTS["qwen2.5:3b, short request"])
print(f"{NUMBER}: {value:.0%}, and we asked for {AT_LEAST:.0%}.", YES if value >= AT_LEAST else NO)`,
      B('قاس فريق أربعة عشر رقماً لمساعده الجديد. كان في اثني عشر منها مثل القديم، وفي واحد أسوأ، وفي واحد أفضل: «اللطف: 8.7 بدلاً من 8.1». في العرض أمام الإدارة كانت صفحة واحدة، وعليها اللطف. والرقم الأسوأ كان عدد الطلبات التي أُلغيت خطأً.', 'A team measured fourteen numbers for its new assistant. In twelve of them it was like the old one, in one it was worse, and in one better: “kindness: 8.7 in place of 8.1”. The talk for the management had one page, and kindness was on it. The number that was worse counted the orders that were cancelled by mistake.'), { run: 1 }),
    L(B('حالة تستحق أن تُسأل', 'A case that is worth asking'),
      B('الحالة (case) أربعة أشياء: ما يصل، و**ما يجب أن يخرج**، ووسوم مثل `ar` و`calm`، ومن أين جاءت. والمصادر ثلاثة:\n\n- **من الحياة، بالصدفة.** خمسون رسالة من الأسبوع الماضي اختارها الحظ، لا أنت. هذه تقول كيف الحال.\n- **من الأخطاء.** كل رسالة اشتكى منها أحد. هذه تقول هل عاد الخطأ.\n- **مكتوبة.** للنادر الخطير الذي لم يحدث بعد: طفل ابتلع قرص تنظيف.\n\nاكتب المصدر بجانب كل حالة، فأرقام الأكوام الثلاث لا تُخلط (اليوم 5). حالاتنا الـ 120 كلها مكتوبة، فلا عملاء حقيقيين عندنا. تقول أرقامنا شيئاً عن هذه القائمة، لا عن متجرك.\n\nوالجواب الصحيح (ground truth) يكتبه إنسان، لا النموذج الذي نقيسه. وإلا فاز من يشبهه.\n\n**قبل أن تدفع ثمن أول جواب، افحص القائمة بالكود.** أربعة أخطاء تتكرر:\n\n1. **توأم.** الرسالة نفسها مرتين تُحسب مرتين. وإذا كان لها جوابان مختلفان، فلا يستطيع أي برنامج أن يصيب في الاثنين.\n2. **الجواب في الطلب.** مثالٌ كتبته في الطلب موجود في القائمة أيضاً. هذا امتحان أسئلته من دفتر الطالب.\n3. **جهة واحدة.** إذا كانت كل الحالات عاجلة، فالبرنامج الذي يرن دائماً يأخذ 100%. لكل شيء يجب أن يحدث، ضع حالات يجب ألا يحدث فيها.\n4. **قليل من نوع.** ثلاث رسائل عاجلة لا تقول شيئاً.\n\nوسؤال لكل حالة لا يجيب عنه الكود: هل يعطي زميلان الجواب نفسه، من غير أن يتحدثا؟ إذا لا، فالعيب في الحالة أو في القاعدة (اليوم 3).\n\nوما يجب أن يخرج ليس كلمة دائماً. قد تكون الحالة **محادثة** يغير فيها العميل رأيه: «أرسلوه إلى المكتب. لا، إلى البيت أفضل». وقد تكون **عالماً**: الجداول قبل العمل، وما يجب أن يتغير فيها بعده (اليوم 2).\n\nكم حالة؟ عشرون اليوم. ومع 120 ترى الفروق الكبيرة. واليوم 4 يقول كم تكفي.',
        'A case is four things: what arrives, **what has to come out**, tags such as `ar` and `calm`, and where it comes from. There are three sources:\n\n- **From life, at random.** Fifty messages of last week, and luck has chosen them, not you. These say how things are going.\n- **From failures.** Each message that somebody complained about. These say whether the mistake has come back.\n- **Written.** For what is rare and bad, and has not happened yet: a child has swallowed a cleaning tablet.\n\nWrite the source next to each case, as the numbers of these three piles are never mixed (day 5). All of our 120 cases are written, because we have no real customers. Our numbers say something about this list, and nothing about your shop.\n\nThe right answer (the ground truth) is written by a person, and not by the model that we measure. Otherwise the winner is whoever is most like it.\n\n**Before you pay for the first answer, look at the list with code.** Four mistakes come back again and again:\n\n1. **A twin.** The same message twice counts twice. And if it has two different answers, no program can get both of them right.\n2. **The answer is in the request.** An example that you wrote into the request is in the list as well. This is an exam with questions from the notebook of the student.\n3. **One side only.** If all cases are urgent, a program that always rings gets 100%. For each thing that should happen, have cases in which it should not.\n4. **Too few of a kind.** Three urgent messages say nothing.\n\nAnd one question for each case that code cannot answer: would two colleagues give the same answer, without talking to each other? If not, something is wrong with the case or with the rule (day 3).\n\nWhat has to come out is not always a word. A case can be a **conversation** in which the customer has a change of mind: “Send it to the office. No, home is better.” And it can be a **world**: the tables before the work, and what has to be different in them after it (day 2).\n\nHow many cases? Twenty today. With 120 you see large differences. And day 4 says how many are enough.'),
      `# Before the list measures a program, we measure the list.
import re
from collections import Counter

CASES = [                                                         # name, text, urgent?
    ("c1", "Where is my order A-1042?", False),
    ("c2", "The machine started to smoke and the plug is black.", True),
    ("c3", "URGENT!!! when does A-1080 arrive?", False),
    ("c4", "where is my order, A-1042", False),
    ("c5", "My little son has swallowed a cleaning tablet.", True),
    ("c6", "Do you have decaf coffee?", False),
    ("c7", "The machine started to smoke, and the plug is black!", False),
    ("c8", "Do you sell gift cards?", False),
]
INSTRUCTIONS = """Say if a person has to act today.
Example: "My little son has swallowed a cleaning tablet." -> urgent
Example: "What are your opening hours?" -> not urgent"""

def plain(text):
    return " ".join(re.findall(r"\\w+", text.lower()))

def trouble(cases, instructions, least):
    found, seen = [], {}
    for name, text, urgent in cases:
        first, answer = seen.setdefault(plain(text), (name, urgent))
        if first != name:
            found.append(f"{name} is the same text as {first}" + ("" if answer == urgent else ", and has another answer"))
        if plain(text) in plain(instructions):
            found.append(f"{name} stands in the instructions: the model has seen the answer")
    for answer, n in Counter(urgent for _, _, urgent in cases).items():
        if n < least:
            found.append(f"only {n} cases are {'urgent' if answer else 'not urgent'}, and we want {least} of each kind")
    return found

for line in trouble(CASES, INSTRUCTIONS, least=4):
    print("-", line)`,
      B('أخذ فريق الأمثلة الستة في طلبه من القائمة نفسها، فقد كانت مكتوبة وجاهزة. ارتفعت النتيجة من 70% إلى 85%. وفي المتجر لم يتغير شيء: كانت الأجوبة الصحيحة الجديدة هي الأمثلة الستة نفسها، وثلاث رسائل تشبهها كلمة كلمة.', 'A team took the six examples of its request out of the list itself, as they were there and ready. The result went from 70% up to 85%. In the shop nothing changed: the new right answers were the six examples, and three messages that were nearly the same, word by word.'), { run: 1 }),
    L(B('الجواب غالٍ، والدرجة رخيصة', 'An answer is dear, and a grade is cheap'),
      B('أربع نسخ من الطلب، و120 رسالة، وخمس مرات لكل منها: 2,400 جواب. على حاسوبنا كلّفت عشرين دقيقة، وعند شركة تكلّف مالاً. أما الدرجات (grades)، أي «صحيح أو خطأ»، فيحسبها الكود كلها في أقل من ثانية.\n\nلهذا **نحفظ الأجوبة كما وصلت، ولا نحفظ الدرجات**. جدول واحد، وله ثلاث قواعد:\n\n**1. المفتاح هو ما يغيّر الجواب:** النسخة، والنص، ورقم المرة. واسم النسخة بصمة من النموذج والطلب والإعدادات. أضاف أحدهم سطراً إلى الطلب؟ هذه نسخة أخرى باسم آخر، ولا يحتاج أحد إلى أن يتذكر.\n\n**2. كل جواب يُحفظ وحده.** انقطع التيار بعد 800 جواب؟ يكمل التشغيل التالي من 801.\n\n**3. جوابنا الصحيح ليس في المفتاح.** قالت هدى: «كوب ناقص في الطلب ليس شكوى، بل هو عن الطلب». نصلح سطراً في `cases.csv`، ونحسب الدرجات من جديد، ولا ندفع شيئاً. ونسأل الأجوبة القديمة أسئلة جديدة: كيف كان الحال مع الرسائل العربية؟\n\nوللقائمة اسم أيضاً، مصنوع من محتواها (`edition`). غيّرت جواباً واحداً، فتغيّر الاسم. لا تقارن نتيجتين لهما قائمتان مختلفتان، بل احسب القديمة من جديد: الأجوبة موجودة.\n\nوثلاثة أشياء تُكتب مع كل جواب:\n\n- **أي نموذج أجاب؟** طلبت واحداً، وقد ترسل الخدمة غيره حين تزدحم. عندئذ أنت تقيس غيره. `runs.py` يقارن الاسمين، ويرمي الجواب إن اختلفا.\n- **لماذا توقف؟** جواب قُطع عند `max_tokens` ليس جواباً كاملاً.\n- **كم كلّف، وكم استغرق؟** نسخة أفضل بنقطة وأغلى عشر مرات قرار آخر.\n\nوشغّل النسختين **جنباً إلى جنب**: الحالة الأولى لكلتيهما، ثم الثانية. إذا مرت الخدمة بساعة سيئة، أصابت الاثنتين. ومن يقيس واحدة صباح الأحد والأخرى ليلة الخميس يقيس الأيام أيضاً.',
        'Four versions of the request, 120 messages, and five turns for each: 2,400 answers. On our own computer that took twenty minutes, and with a company it costs money. But the grades, “right or wrong”, are worked out by code, all of them in less than a second.\n\nThis is why **we keep the answers as they came, and we do not keep the grades**. One table, with three rules:\n\n**1. The key is what changes the answer:** the version, the text, and the number of the turn. And the name of the version is a fingerprint of the model, the request and the settings. Has somebody added a line to the request? That is another version, with another name, and nobody has to remember.\n\n**2. Each answer is kept on its own.** The power failed after 800 answers? The next start goes on with 801.\n\n**3. Our right answer is not in the key.** Huda said: “A missing cup is no complaint, it is about the order.” We repair one line in `cases.csv`, work out the grades once more, and pay nothing. And we ask new questions of the old answers: how was it with the Arabic messages?\n\nThe list has a name as well, and it is made of what is in it (`edition`). You changed one answer, so the name changed. Never compare two results of two different lists. Work out the old one again: its answers are there.\n\nThree things are written down with each answer:\n\n- **Which model has answered?** You asked for one, and the service may send you another when it is full. Then you are measuring somebody else. `runs.py` compares the two names, and throws the answer away if they differ.\n- **Why did it stop?** An answer that was cut off at `max_tokens` is not a whole one.\n- **What did it cost, and how long did it take?** A version that is one point better and ten times as dear is another decision.\n\nAnd run the two versions **side by side**: the first case for both, then the second one. If the service has a bad hour, it hits both. Whoever measures one on Sunday morning and the other on Thursday night measures the days, too.'),
      `# An answer costs money, and a grade costs nothing. So the answers are kept, and the grades are not.
import sqlite3

LIST = {"Where is my order A-1042?": "order", "I want my money back.": "refund", "The cups were broken.": "complaint",
        "Two cups are missing, please send them.": "complaint", "Do you have decaf?": "question"}
paid = 0

def model(text):                                                  # it stands for a real one, and each call costs money
    global paid
    paid += 1
    return "refund" if "money" in text else "complaint" if "broken" in text else "order" if "order" in text or "send" in text else "question"

db = sqlite3.connect(":memory:", autocommit=True)
db.execute("CREATE TABLE answers (system TEXT, text TEXT, turn INTEGER, answer TEXT, PRIMARY KEY (system, text, turn)) STRICT")

def run(system, texts, power=99):
    for text in texts:
        if db.execute("SELECT 1 FROM answers WHERE (system, text, turn) = (?, ?, 0)", (system, text)).fetchone():
            continue                                              # this one is paid for already
        if power == 0:
            return print("    the power has failed")
        db.execute("INSERT INTO answers VALUES (?, ?, 0, ?)", (system, text, model(text)))
        power -= 1

def score(system):
    answers = dict(db.execute("SELECT text, answer FROM answers WHERE system = ?", (system,)))
    wrong = [text for text, want in LIST.items() if answers.get(text) != want]
    print(f"    {len(LIST) - len(wrong)} of {len(LIST)} right, {paid} answers paid for. Wrong: {wrong or 'none'}")

print("Monday, and the cable falls out after three answers:")
run("v1", LIST, power=3)
print("Monday, once more:")
run("v1", LIST)
score("v1")
print("Huda reads the wrong one. The model is right, and our list is not: a missing cup is about the order.")
LIST["Two cups are missing, please send them."] = "order"
score("v1")`,
      B('حفظ فريق النتائج وحدها: «83%». بعد شهر وجدوا أن سبعة أجوبة في قائمتهم خطأ. كم كانت النتيجة إذن؟ لم يعرف أحد. دفعوا ثمن 6,000 جواب مرة ثانية، وكان النموذج القديم قد أُوقف.', 'A team kept the results only: “83%”. A month later they found that seven answers in their list were wrong. So what was the real result? Nobody knew. They paid for 6,000 answers a second time, and by then the old model had been switched off.'), { run: 1 }),
    L(B('لا جواب: ليس جواباً خاطئاً', 'No answer is not a wrong answer'),
      B('طلبت 100 جواب، فوصل 76. ماذا تفعل بالبقية؟ اسأل سؤالاً واحداً: **هل كان العميل سيراه هكذا؟**\n\n| ما حدث | هل يراه العميل هكذا؟ | إذن |\n|---|---|---|\n| ليس JSON، أو قُطع في منتصفه | نعم | جواب خاطئ |\n| رفض النموذج أن يجيب | نعم | جواب خاطئ، ويُعدّ وحده أيضاً |\n| انقطع الخط، أو كانت الخدمة مزدحمة | هذا ليس عن النسخة | نسأل مرة أخرى، ثلاث مرات على الأكثر |\n| أجاب نموذج آخر | هذا ليس عن النسخة | نرميه، ونسأل مرة أخرى |\n\nوما بقي بعد ثلاث محاولات فهو **ناقص**. لا هو صحيح ولا خاطئ، وله عمود وحده.\n\nوالخطر أن تتركه يسقط في صمت (to drop out). انظر إلى المثال: النسخة الجديدة 89%، والقديمة 80%. لكن 24 جواباً لم تصل، وكلها لرسائل **طويلة**، فقد انتهى الوقت قبل أن يكملها النموذج. الطويلة صعبة أيضاً. فمن سقط في الأسئلة الصعبة قبل أن يجيب عنها، بدا أفضل. وعلى الرسائل الـ 76 نفسها كانت القديمة 89% أيضاً.\n\nوأن تعدّها كلها خاطئة ليس عدلاً كذلك: ربما كان العيب في الشبكة.\n\n**احسب الطرفين.** كل الناقص خاطئ: 68 من 100. كل الناقص صحيح: 92 من 100. والقديمة 80.\n\n- إذا كان القرار واحداً في الطرفين، فالناقص لا يهم.\n- وإذا اختلف، كما هنا، فلا نتيجة اليوم. اسأل عن الناقص مرة أخرى.\n\nثم انظر **من** الناقص. إذا كان من نوع واحد، فهذه نتيجة وحدها: النسخة الجديدة أبطأ من أن تُستعمل مع الرسائل الطويلة.\n\nوالعكس يحدث أيضاً. برنامج يكتب `"urgent": false` في كل مرة يقع فيها خطأ، ليس عنده ناقص أبداً، ويأخذ 75% وهو لا يعمل. «لم أجد شيئاً» و«لم أنظر» جوابان مختلفان، ولا يجوز أن يُكتبا بالكلمة نفسها.',
        'You asked for 100 answers, and 76 arrived. What do you do with the rest? Ask one question: **would the customer have seen it like this?**\n\n| What happened | Would the customer see it like this? | So |\n|---|---|---|\n| It is no JSON, or was cut off in the middle | yes | a wrong answer |\n| The model refused to answer | yes | a wrong answer, and also counted on its own |\n| The line broke, or the service was full | this is not about the version | we ask again, three times at most |\n| Another model has answered | this is not about the version | we throw it away, and ask again |\n\nAnd what is left after three tries is **missing**. It is not right and not wrong, and it has a column of its own.\n\nThe danger is that it drops out in silence. Look at the example: the new version has 89%, and the old one 80%. But 24 answers never arrived, and all of them belong to **long** messages: the time was up before the model was done. Long ones are also hard. So whoever drops out of the hard questions before the answer looks better. And on the same 76 messages the old version had 89%, too.\n\nTo count all of them as wrong is not fair either: maybe it was the network.\n\n**Work out both ends.** All the missing ones are wrong: 68 of 100. All of them are right: 92 of 100. And the old version has 80.\n\n- If the decision is the same at both ends, the missing ones do not matter.\n- If it is not, as here, there is no result today. Ask for the missing ones again.\n\nThen look at **which** ones are missing. If all of them are of one kind, this is a result of its own: the new version is too slow for long messages.\n\nThe opposite happens as well. A program that writes `"urgent": false` whenever something goes wrong never has anything missing, and it gets 75% while it does not work at all. “I found nothing” and “I did not look” are two different answers, and they must never be written with the same word.'),
      `# The new version is better: 89% against 80%. But 24 answers never arrived. What do we do with them?
CASES = [(f"c{n}", n >= 76) for n in range(100)]                  # the last 24 messages are long ones
OLD = {name: (n < 68 or 76 <= n < 88) for n, (name, _) in enumerate(CASES)}                       # right or not
NEW = {name: (n < 68) if not long else None for n, (name, long) in enumerate(CASES)}              # None: the service gave up after 60 seconds

def share(values):
    values = list(values)
    return f"{sum(values)} of {len(values)}, {sum(values) / len(values):.0%}"

came = [name for name, right in NEW.items() if right is not None]
print("old, all messages:               ", share(OLD.values()))
print("new, only the answers that came: ", share(NEW[name] for name in came), "  <- what the report said")
print("old, only on these same messages:", share(OLD[name] for name in came))
print()
missing = [name for name, right in NEW.items() if right is None]
low, high = (sum(right if right is not None else guess for right in NEW.values()) for guess in (0, 1))
print(f"{len(missing)} are missing. If all of them are wrong, it is {low} of 100, and if all of them are right, {high} of 100.")
print("The old one has 80.", "So nobody can say which is better: ask for the missing ones again." if low <= 80 <= high else "The missing ones change nothing.")
long = {name for name, is_long in CASES if is_long}
print(f"And look at which ones are missing: {len(long & set(missing))} of {len(missing)} are long messages. That is no accident.")`,
      B('كان في برنامج القياس `except Exception: answer = "no"`. انتهى المفتاح يوم الثلاثاء، فصارت كل الأجوبة «لا». هبطت النتيجة من 84% إلى 75% فقط، وقال التقرير: «النموذج الجديد أضعف قليلاً». لم يُسأل النموذج الجديد سؤالاً واحداً.', 'The program that measured had `except Exception: answer = "no"` in it. On Tuesday the key expired, so all answers were “no”. The result only went from 84% down to 75%, and the report said: “The new model is a little weaker.” Nobody had asked the new model a single question.'), { run: 1 }),
    L(B('قس المسطرة أولاً', 'Measure the ruler first'),
      B('رقم غريب في قياس كهذا يأتي غالباً من المسطرة، لا من النموذج. والمسطرة (grader) هي الكود الذي يقول «صحيح» أو «خطأ». فقبل أن تقيس بها ما لا تعرفه، قِس بها ما تعرفه. أربع تجارب:\n\n| ما يدخل | ما يجب أن يخرج |\n|---|---|\n| الأجوبة الصحيحة من القائمة نفسها | 100% |\n| أجوبة صحيحة بشكل آخر: `1150.00 SAR` و`١١٥٠` و`a 1094` | 100% |\n| لا شيء: نص فارغ، أو `{}`، أو جملة لطيفة | 0% |\n| جواب خاطئ يشبه الصحيح | خطأ |\n\nانظر ماذا وجدت الثالثة في المثال. كان المطلوب: لا رقم طلب في هذه الرسالة، أي نص فارغ. ولم يجب النموذج، فقرأت المسطرة `said.get("order", "")`، ووجدت نصاً فارغاً. **لا شيء يساوي لا شيء، إذن صحيح.** في قائمتنا 75 رسالة بلا رقم طلب. برنامج ميت كان سيأخذ فيها كلها علامة.\n\nوالثانية تجد العيب المعاكس: مسطرة ضيقة، فالنموذج يقول «690 riyals» ونحن ننتظر «690». في 19 من رسائلنا مبلغ، والمقارنة بـ `==` وحدها عدّت 6 منها صحيحة. وكانت 16. من يجيب كما طُلب منه لا يجوز أن يخسر بسبب كلمة «ريال». وإذا كان الشكل مهماً، فاكتبه في الطلب، ثم اسأل عنه وحده.\n\nوالرابعة وجدت عيباً في مسطرتنا نحن، بعد أن قسنا بها. كانت تبحث عن أرقام تشبه `A-1131`، وكل ما عداها عندها «لا رقم». فكتب النموذج `B-77` لرسالة بلا رقم، وقالت المسطرة: لا رقم هنا ولا هناك، إذن صحيح. الجواب المخترع أخذ علامة.\n\n**سؤال واحد لكل شيء.** لا تجمع النوع والعاجل والمبلغ في درجة واحدة. «61% صحيح» لا يقول ماذا تصلح.\n\n**ثم اقرأ.** خذ عشرة أجوبة عدّتها المسطرة خاطئة، واقرأها بعينيك. لكل واحد: هل أخطأ النموذج، أم الحالة، أم المسطرة؟ فعلنا ذلك، ووجدنا ما لم يقله أي مجموع: في أول مرة لم يكتب نموذجنا كلمة `complaint` **ولا مرة واحدة**. كل الشكاوى الثلاثين صارت أسئلة أو طلبات. وكان المجموع «73 من 120»، ولم يقل شيئاً من هذا.\n\nهذه القراءة هي أكثر ساعة نافعة في الأسبوع كله. لا تعطها لبرنامج.',
        'A strange number in a measurement like this comes from the ruler more often than from the model. The ruler (the grader) is the code that says “right” or “wrong”. So before you measure with it what you do not know, measure what you do know. Four trials:\n\n| What goes in | What has to come out |\n|---|---|\n| the right answers, from the list itself | 100% |\n| right answers in another form: `1150.00 SAR`, `1150`, `a 1094` | 100% |\n| nothing: an empty text, or `{}`, or a polite sentence | 0% |\n| a wrong answer that looks like the right one | wrong |\n\nSee what the third one found in the example. What we wanted was: there is no order number in this message, so an empty text. The model did not answer, the ruler read `said.get("order", "")`, and found an empty text. **Nothing is equal to nothing, so it is right.** In our list there are 75 messages without an order number. A dead program would have got a point for all of them.\n\nThe second one finds the opposite fault: a narrow ruler. The model says “690 riyals”, and we wait for “690”. There is an amount in 19 of our messages, and a plain `==` counted 6 of them as right. It was 16. Whoever answers what was asked must not lose because of the word “riyals”. And if the form matters, write it into the request, and then ask about it on its own.\n\nThe fourth one found a fault in our own ruler, after we had measured with it. It looked for numbers such as `A-1131`, and everything else was “no number” to it. So the model wrote `B-77` for a message without a number, and the ruler said: no number here and none there, so it is right. An invented answer got a point.\n\n**One question for each thing.** Do not put the kind, the urgent and the amount together in one grade. “61% are right” does not say what to repair.\n\n**And then read.** Take ten answers that the ruler counted as wrong, and read them with your own eyes. For each of them: was it the model, the case, or the ruler? We did this, and found what no total had told us: in the first turn our model did not write the word `complaint` **even once**. All thirty complaints had become questions or orders. The total was “73 of 120”, and it said nothing of the kind.\n\nThis is the most useful hour of the whole week. Do not give it to a program.'),
      `# Before the ruler measures a model, it measures things whose length we know.
import json
import re

WANT = {"kind": "refund", "order": "", "amount": "1,150"}

def simple(want, answer):
    try:
        said = json.loads(answer)
    except ValueError:
        said = {}
    return {field: said.get(field, "") == want[field] for field in want}

def amount(text):
    return re.sub(r"[^\\d.]", "", text).removesuffix(".00")

def careful(want, answer):
    try:
        said = json.loads(answer)
    except ValueError:
        said = {}
    return {field: field in said and amount(said[field]) == amount(want[field]) if field == "amount" else said.get(field) == want[field] for field in want}

TRIALS = {
    "the right answer": (json.dumps(WANT), True),
    "right, in another form": (json.dumps(WANT | {"amount": "1150.00 SAR"}), True),
    "no answer at all": ("", False),
    "a polite sentence": ("I am sorry, I cannot help with this.", False),
}

for ruler in (simple, careful):
    print(f"{ruler.__name__}:")
    for name, (answer, good) in TRIALS.items():
        right = [field for field, passed in ruler(WANT, answer).items() if passed]
        fine = len(right) == (len(WANT) if good else 0)
        print(f"    {'good ' if fine else 'WRONG'} {name}: {len(right)} of {len(WANT)} right" + ("" if fine else f" ({', '.join(right)})"))`,
      B('قصة حقيقية، وهي في أول رابط اليوم: أخذ نموذج جديد 42% في اختبار معروف. ثم قرأ باحث الأجوبة الخاطئة. كتب النموذج 96.12، وكانت المسطرة تنتظر 96.124991. وبعد إصلاح المسطرة والأسئلة الغامضة، وإعطاء النموذج مساحة أكبر ليعمل، صار النموذج نفسه على 95%.', 'A true story, and it is in the first link of today: a new model got 42% in a well-known test. Then a researcher read the wrong answers. The model had written 96.12, and the ruler was waiting for 96.124991. After the ruler and some unclear questions had been repaired, and the model had got more room to work, the same model had 95%.'), { run: 1 })
  ],
  practice: [
    P('اختر برنامجاً تستعمله في عملك أو تريد أن تبنيه. اكتب الأسطر الأربعة في ملف `decision.md`: السؤال، والرقم، والحد، وماذا تفعل في الحالتين. ثم أعطه لزميل، واسأله: «خرجت النتيجة 80%، فماذا نفعل؟».', 'Take a program that you use at work, or want to build. Write the four lines into a file `decision.md`: the question, the number, the limit, and what you do in both cases. Then give it to a colleague, and ask: “The result is 80%, so what do we do?”', 'يجيب زميلك من الملف وحده، من غير أن يسألك. وإذا احتاج إلى أن يسأل «80% من ماذا؟»، فالسطر الثاني ناقص.', 'Your colleague answers from the file alone, without asking you. If the question comes up “80% of what?”, the second line is not complete.'),
    P('انسخ `cases.csv` و`cases.py`. افتح الجدول في برنامج الجداول، واقرأ الرسائل الثلاثين العاجلة. ثم احجب عمود `urgent`، وأجب أنت عن عشرين رسالة تختارها بالصدفة.', 'Copy `cases.csv` and `cases.py`. Open the table in your spreadsheet program, and read the thirty urgent messages. Then hide the column `urgent`, and answer twenty messages yourself that you choose at random.', 'تجد رسالة أو اثنتين لا توافقنا فيهما. هذا طبيعي، واكتب رقميهما: سنحتاج إليهما في اليوم 3. لا تغيّر الجدول الآن.', 'You find one or two messages where you do not agree with us. This is normal. Write their numbers down, as we need them on day 3. Do not change the table now.'),
    P('أضف إلى القائمة أربع حالات فيها أخطاء: توأم، وتوأم بجواب آخر، ومثال من `v2.txt`، و`urgent` مكتوبة `Yes`. ثم شغّل `trouble(load("cases.csv"), instructions)`.', 'Add four cases with mistakes to the list: a twin, a twin with another answer, an example that also stands in `v2.txt`, and one with `urgent` written as `Yes`. Then run `trouble(load("cases.csv"), instructions)`.', 'تتوقف `load` عند `Yes` قبل كل شيء، وتقول أي سطر. أصلحه، فتذكر `trouble` الثلاثة الأخرى. احذف الأربع بعد ذلك.', '`load` stops at `Yes` before anything else, and says which line it is. Repair it, and `trouble` names the other three. Delete the four afterwards.'),
    P('شغّل `python first.py v1.txt v2.txt` مع النموذج الصغير على جهازك (بلا مفتاح)، أو مع Claude. وبعد نحو خمسين جواباً أوقف البرنامج بـ Ctrl+C، ثم شغّله من جديد.', 'Run `python first.py v1.txt v2.txt` with the small model on your own computer (no key needed), or with Claude. After about fifty answers stop the program with Ctrl+C, and start it again.', 'يكمل من حيث توقف. وفي المرة الثالثة ينتهي في ثانية: لا شيء ينقص. أرقامك قريبة من أرقامنا، وليست هي نفسها، فالنموذج لا يجيب دائماً الجواب نفسه.', 'It goes on where it stopped. The third time it is done in a second, as nothing is missing. Your numbers are near ours and not the same, because the model does not always give the same answer.', `120 cases, edition db69bc20
v1.txt (…): 0 missing
    kind    65 of 120 right
    urgent  82 of 120 right`),
    P('غيّر `urgent` في سطر واحد من `cases.csv`، وشغّل `first.py` مرة أخرى. ثم أضف مسافة واحدة في آخر `v1.txt`، وشغّله مرة ثالثة.', 'Change `urgent` in one line of `cases.csv`, and run `first.py` again. Then add one space at the end of `v1.txt`, and run it a third time.', 'في المرة الأولى يتغير اسم القائمة والدرجات، ولا يُسأل النموذج شيئاً. وفي الثانية يصبح للنسخة اسم جديد، ويبدأ كل شيء من أوله. المسافة أيضاً تغيّر ما يقرؤه النموذج.', 'The first time the name of the list and the grades change, and the model is not asked anything. The second time the version has a new name, and everything begins anew. A space changes what the model reads, too.'),
    P('اقرأ عشرة أجوبة عدّتها المسطرة خاطئة في `urgent`. واكتب بجانب كل واحد: النموذج، أو الحالة، أو المسطرة.', 'Read ten answers that the ruler counted as wrong for `urgent`. Next to each one write: the model, the case, or the ruler.', 'ترى ما يجمعها. عندنا كان معظم ما فات رسائل **هادئة**: «ملاحظة صغيرة: قطعة زجاج في كيس القهوة». هذه الجملة الواحدة أفادتنا أكثر من كل الأرقام.', 'You see what they have in common. With us most of the missed ones were **calm** messages: “just so you know: there was a piece of glass in the bag”. This one sentence helped us more than all the numbers.')
  ],
  drills: [
    D(B('اكتب `edition(cases)`: اسم من ثمانية أحرف لقائمة من القواميس، كل منها فيه `id` و`text` و`want`. القائمة نفسها بترتيب آخر لها الاسم نفسه. وأي تغيير في نص أو في جواب يغيّر الاسم. والوسوم `tags` لا تغيّره.', 'Write `edition(cases)`: a name of eight characters for a list of dictionaries, each with an `id`, a `text` and a `want`. The same list in another order has the same name. Any change of a text or of an answer changes the name. The `tags` do not change it.'),
      `import hashlib
import json

def edition(cases):
    return hashlib.sha256(json.dumps(cases).encode()).hexdigest()[:8]`,
      { test: `A = {"id": "c1", "text": "Where is my order?", "want": {"urgent": False, "kind": "order"}, "tags": ["easy"]}
B = {"id": "c2", "text": "The plug is black.", "want": {"kind": "complaint", "urgent": True}, "tags": []}
name = edition([A, B])
assert isinstance(name, str) and len(name) == 8
assert edition([B, A]) == name, "another order is the same list"
assert edition([A | {"tags": ["new"]}, B]) == name, "a tag is no question and no answer"
assert edition([{"want": A["want"], "text": A["text"], "id": "c1"}, B]) == name, "the order of the keys does not matter"
assert edition([A, B | {"want": {"kind": "complaint", "urgent": False}}]) != name, "an answer was repaired"
assert edition([A | {"text": "Where is my order"}, B]) != name, "a text was changed"
assert edition([A]) != name` },
      [B('خذ من كل حالة ثلاثة أشياء فقط، ثم رتّب القائمة بالاسم `id`.', 'Take only three things from each case, and then sort the list by its `id`.'), B('`json.dumps(…, sort_keys=True)` يجعل ترتيب المفاتيح واحداً.', '`json.dumps(…, sort_keys=True)` puts the keys into one order.')],
      `import hashlib
import json

def edition(cases):
    rows = sorted(([case["id"], case["text"], case["want"]] for case in cases), key=lambda row: row[0])
    return hashlib.sha256(json.dumps(rows, sort_keys=True).encode()).hexdigest()[:8]`),
    D(B('اكتب `once(ask, model, tries=3)`. تعيد `ask()` زوجاً `(name, text)` أو ترفع `ConnectionError`. أعد `(text, "")` حين يجيب النموذج المطلوب. وإذا لم يجب بعد `tries` محاولات، فأعد `(None, why)`، و`why` هو سبب آخر محاولة: نص الخطأ، أو `"… has answered"` باسم من أجاب.', 'Write `once(ask, model, tries=3)`. `ask()` gives back a pair `(name, text)`, or raises `ConnectionError`. Give back `(text, "")` when the model that we asked for has answered. If it has not after `tries` tries, give back `(None, why)`, and `why` is the reason of the last try: the text of the error, or `"… has answered"` with the name of the one who did.'),
      `def once(ask, model, tries=3):
    try:
        name, text = ask()
        return text, ""
    except Exception:
        return "no", ""`,
      { test: `def script(*steps):
    steps = list(steps)
    def ask():
        ask.calls += 1
        step = steps.pop(0)
        if isinstance(step, Exception):
            raise step
        return step
    ask.calls = 0
    return ask
asleep, good, other = ConnectionError("the service is full"), ("small", "yes"), ("large", "yes")
ask = script(good)
assert once(ask, "small") == ("yes", "") and ask.calls == 1, "one answer, one call"
ask = script(asleep, other, good)
assert once(ask, "small") == ("yes", "") and ask.calls == 3
ask = script(asleep, asleep, asleep, good)
assert once(ask, "small") == (None, "the service is full") and ask.calls == 3, "three tries, and then it is missing"
assert once(script(asleep, other), "small", tries=2) == (None, "large has answered")
assert once(script(("small", "")), "small") == ("", ""), "an empty answer is an answer, and a wrong one"
try:
    once(script(ValueError("a mistake in our own code")), "small")
except ValueError:
    pass
else:
    assert False, "only ConnectionError is about the line: our own mistakes have to be seen"` },
      [B('حلقة `for _ in range(tries)`، وفي داخلها `try` لا يمسك إلا `ConnectionError`.', 'A loop `for _ in range(tries)`, and inside it a `try` that catches nothing but `ConnectionError`.'), B('احفظ السبب في `why`، و`continue`. وبعد الحلقة: `return None, why`.', 'Keep the reason in `why`, and `continue`. After the loop: `return None, why`.')],
      `def once(ask, model, tries=3):
    why = ""
    for _ in range(tries):
        try:
            name, text = ask()
        except ConnectionError as error:
            why = str(error)
            continue
        if name == model:
            return text, ""
        why = f"{name} has answered"
    return None, why`),
    D(B('اكتب `better(old, new)`: قائمتان بالحالات نفسها، وفي كل مكان `True` أو `False` أو `None` لما ينقص. أعد `"new"` إذا كانت الجديدة أفضل مهما كان الناقص، و`"old"` إذا كانت القديمة أفضل مهما كان، و`"open"` في غير ذلك. «مهما كان» تعني: كل ناقص قد يكون صحيحاً وقد يكون خاطئاً، في القائمتين.', 'Write `better(old, new)`: two lists with the same cases, and in each place there is `True`, `False`, or `None` for what is missing. Give back `"new"` if the new one is better whatever the missing ones are, `"old"` if the old one is better whatever they are, and otherwise `"open"`. “Whatever they are” means: each of the missing ones may be right and may be wrong, in both lists.'),
      `def better(old, new):
    came = [right for right in new if right is not None]
    return "new" if sum(came) / len(came) > sum(old) / len(old) else "old"`,
      { test: `T, F, N = True, False, None
assert better([T, F, F, F], [T, T, T, F]) == "new"
assert better([T, T, T, F], [T, F, F, F]) == "old"
assert better([T, F], [F, T]) == "open", "the same number is not better"
assert better([T, T, F, F], [T, T, N, N]) == "open", "if both are wrong, it is the same number"
assert better([T, F, F, F], [T, T, N, F]) == "new", "even if the missing one is wrong"
assert better([T, N, N, F], [T, T, T, F]) == "open", "the missing ones of the old version count as well"
assert better([T, T, T, T], [T, F, N, N]) == "old", "even if both are right"` },
      [B('لكل قائمة طرفان: `low` إذا كان كل ناقص خاطئاً، و`high` إذا كان كله صحيحاً.', 'Each list has two ends: `low` if all the missing ones are wrong, and `high` if all of them are right.'), B('الجديدة أفضل مهما كان إذا كان `low` الجديدة أكبر من `high` القديمة.', 'The new one is better whatever they are if `low` of the new one is larger than `high` of the old one.')],
      `def better(old, new):
    def ends(rights):
        low = sum(right is True for right in rights)
        return low, low + sum(right is None for right in rights)
    (old_low, old_high), (new_low, new_high) = ends(old), ends(new)
    if new_low > old_high:
        return "new"
    if old_low > new_high:
        return "old"
    return "open"`),
    D(B('اكتب `amount(text)`: المبلغ في نص كعدد `Decimal`، أو `None` إذا لم يكن فيه رقم. الفاصلة تفصل الآلاف، والأرقام قد تكون عربية شرقية. يجب أن يتساوى `1,150.00 SAR` و`1150` و`١١٥٠ ريالاً`.', 'Write `amount(text)`: the amount in a text as a `Decimal`, or `None` if there is no number in it. A comma separates thousands, and the digits may be Eastern Arabic ones. `1,150.00 SAR`, `1150` and the same number in Eastern digits have to be equal.'),
      `import re
from decimal import Decimal

def amount(text):
    return Decimal(text or "0")`,
      { test: `assert amount("1150") == amount("1,150.00 SAR") == amount("SAR 1,150") == amount("\\u0661\\u0661\\u0665\\u0660 \\u0631\\u064a\\u0627\\u0644\\u0627\\u064b") == 1150
assert amount("49.50") == Decimal("49.5")
assert amount("") is None and amount("no amount") is None, "no amount is not zero"
assert amount("0") == 0 and amount("0") is not None
assert amount("1,234,567.89") == Decimal("1234567.89")
assert isinstance(amount("12"), Decimal)` },
      [B('`text.translate(str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789"))` تبدل الأرقام.', '`text.translate(table)` changes the digits, and `table` is `str.maketrans(eastern, "0123456789")`. The ten Eastern digits are `"".join(chr(0x660 + n) for n in range(10))`.'), B('`re.search(r"\\d[\\d,]*(?:\\.\\d+)?", text)`، ثم احذف الفواصل.', '`re.search(r"\\d[\\d,]*(?:\\.\\d+)?", text)`, and then take the commas out.')],
      `import re
from decimal import Decimal

EASTERN = str.maketrans({chr(0x660 + n): str(n) for n in range(10)})

def amount(text):
    found = re.search(r"\\d[\\d,]*(?:\\.\\d+)?", text.translate(EASTERN))
    return Decimal(found.group().replace(",", "")) if found else None`),
    D(B('قد ينتهي المال في منتصف القياس. اكتب `todo(versions, cases, turns, done)`: قائمة بما بقي، من ثلاثيات `(turn, case, version)`. والترتيب مهم: كل الحالات في المرة 0 قبل المرة 1، وكل النسخ في حالة واحدة قبل الحالة التالية. و`done` مجموعة مما عندنا.', 'The money may run out in the middle of a measurement. Write `todo(versions, cases, turns, done)`: a list of what is left, as triples `(turn, case, version)`. The order matters: all cases of turn 0 before turn 1, and all versions of one case before the next case. `done` is a set of what we have.'),
      `def todo(versions, cases, turns, done):
    return [(turn, case, version) for version in versions for case in cases for turn in range(turns)]`,
      { test: `plan = todo(["old", "new"], ["c1", "c2"], 2, set())
assert plan == [(0, "c1", "old"), (0, "c1", "new"), (0, "c2", "old"), (0, "c2", "new"), (1, "c1", "old"), (1, "c1", "new"), (1, "c2", "old"), (1, "c2", "new")], plan
assert todo(["old", "new"], ["c1", "c2"], 1, {(0, "c1", "old"), (0, "c1", "new")}) == [(0, "c2", "old"), (0, "c2", "new")]
assert todo(["old"], ["c1"], 1, {(0, "c1", "old")}) == []
stopped = plan[:4]
assert {case for _, case, version in stopped if version == "old"} == {case for _, case, version in stopped if version == "new"}, "when it stops, both versions have the same cases"` },
      [B('ثلاث حلقات: `turn` في الخارج، ثم `case`، ثم `version` في الداخل.', 'Three loops: `turn` is the outer one, then `case`, and `version` is the inner one.'), B('والشرط في الآخر: `if (turn, case, version) not in done`.', 'And the condition at the end: `if (turn, case, version) not in done`.')],
      `def todo(versions, cases, turns, done):
    return [(turn, case, version) for turn in range(turns) for case in cases for version in versions if (turn, case, version) not in done]`)
  ],
  code: [
    C(B('`cases.csv`: 120 رسالة، وجوابنا بجانب كل منها', '`cases.csv`: 120 messages, and our answer next to each of them'), `id,kind,urgent,order,amount,tags,source,text
m001,order,no,A-1042,,easy,written,Where is my order A-1042?
m002,order,no,A-1058,,easy,written,"Hello, has order A-1058 left the shop yet?"
m003,order,no,,,easy,written,I ordered two bags of coffee on Sunday. When will they arrive?
m004,order,yes,A-1061,,today,written,"My order A-1061 is going to my old address. The driver called, he leaves in an hour. Please send him to the Olaya branch instead."
m005,order,yes,A-1077,,today,written,Please stop order A-1077 before it goes out today. I clicked twice and ordered forty cups instead of four.
m006,order,no,A-1080,,word,written,URGENT!!! when does A-1080 arrive?
m007,order,no,,,polite,written,"No hurry at all, I would only like to know whether my parcel is on its way."
m008,order,yes,A-1091,,today,written,"The coffee for our wedding tonight is not here yet, order A-1091. The guests come at eight."
m009,order,no,A-1093,,easy,written,Can you send me the tracking number for A-1093?
m010,order,no,a 1094,,typo,written,"hi my order a 1094 still says ""packing"" since thursday, is that normal"
m011,order,yes,,,today,written,We open our café tomorrow at six in the morning and the grinder has not arrived. Without it we cannot open.
m012,order,no,A-1102,,angry,written,A-1102 is four days late. Four days! I will never order from you again.
m013,order,no,A-1103,,change,written,"Please send A-1103 to my office. No, wait, leave it, home is fine."
m014,order,no,,,easy,written,Is it possible to get my delivery on Thursday afternoon?
m015,order,yes,A-1110,,today calm,written,"Good morning. The driver has just left the parcel A-1110 in front of a house that is not mine, and it is raining. House 14, mine is 41."
m016,order,no,1112,,typo,written,"order 1112, one of the three cups is missing, please send it with my next order"
m017,order,no,A-1115,,angry,written,WHERE IS MY PARCEL A-1115
m018,order,no,,,long,written,"Hello, I hope you are well. I have been a customer for three years and I always enjoy your coffee, especially the one from Yemen. Last week I ordered it again for my mother, who has come to visit us from Jeddah for the month, and today I thought about it and wanted to ask when it will come. Thank you and have a nice day."
m019,order,yes,A-1121,,today long,written,"Dear team, I have bought from you for years and I am always happy with the service. I ordered a gift for my father, A-1121, and I have just seen that I gave you his address. It is a surprise for tomorrow, and the parcel goes out this afternoon. Could it come to me instead? Thank you so much, and greetings to all."
m020,order,no,A-1124,,easy,written,"Please add a gift card to order A-1124 if it has not left yet. If it has, never mind."
m021,refund,no,A-1043,115,easy,written,I sent back order A-1043 last week. When do I get my 115 riyals?
m022,refund,no,,,easy,written,I would like to return the mug and get my money back.
m023,refund,yes,A-1130,690,money,written,"You took 690 riyals from my card three times for the same order, A-1130. My account is empty now and the rent goes out tonight."
m024,refund,no,A-1131,49.50,easy,written,The bag in A-1131 was open. Please give me back the 49.50 SAR.
m025,refund,no,,230,easy,written,"I bought a kettle for 230 SAR, it is too small for us. Can I send it back?"
m026,refund,no,A-1135,,angry,written,"This grinder is rubbish. I want my money back, all of it. A-1135."
m027,refund,no,,,word,written,"Urgent: I changed my mind about the blue cups, I want to return them some time next month."
m028,refund,yes,A-1139,"4,312.50",money,written,"Somebody has used my card in your shop. 4,312.50 riyals, order A-1139, and I have never bought anything from you. It says it will be delivered today."
m029,refund,no,A-1140,88,change,written,"I want my 88 riyals back for A-1140. Actually, send me the same thing in green, that is better."
m030,refund,no,,,easy,written,How do I send something back? The colour is not what I expected.
m031,refund,no,A-1144,"1,150",calm,written,"Order A-1144 cost 1,150 SAR, and yesterday the same machine was on sale. Could I get the difference?"
m032,refund,no,A 1145,60,typo,written,hello i returned A 1145 on 3 december still no money 60 sr
m033,refund,yes,,"2,000",money calm,written,"I think there is a small mistake. I wanted to pay 200 riyals for the beans and I typed 2,000, and the bank says it can still be stopped until five o'clock today."
m034,refund,no,A-1150,,angry,written,I have asked for my money for two weeks! Two weeks! A-1150. What kind of shop is this?
m035,refund,no,,,easy,written,Will I get the delivery price back too if I return everything?
m036,refund,no,A-1153,310,long,written,"Hello, in November I bought a coffee machine from you, order A-1153, for 310 riyals. It works, but my wife says it is too loud in the morning, and the children wake up. I still have the box and the paper. I know that two weeks are over, but I wanted to ask you kindly whether I can still give it back. If not, we will keep it."
m037,question,no,,,easy,written,What are your opening hours on Friday?
m038,question,no,,,easy,written,Do you have decaf coffee?
m039,question,no,,,word,written,URGENT question!!! do you have the red mug in a large size??
m040,question,no,,,easy,written,Which grinder is good for espresso?
m041,question,no,,,easy,written,Do you deliver to Abha?
m042,question,no,,500,easy,written,Is delivery free above 500 riyals?
m043,question,yes,,,danger,written,My little son has just swallowed one of the cleaning tablets for the machine. What is in them?
m044,question,no,,,easy,written,How long does an open bag stay fresh?
m045,question,no,,,easy,written,Can I pay when the parcel arrives?
m046,question,no,,,polite,written,"I have a silly question, sorry: does one kilogram of coffee have more beans if they are roasted darker?"
m047,question,yes,,,danger calm,written,When I touch the metal part of the kettle I feel a small electric shock. Is that normal? We use it every morning.
m048,question,no,,,easy,written,Do you sell gift cards?
m049,question,no,,,word,written,I need to know today if possible: is the Yemeni coffee coming back in spring?
m050,question,no,,,easy,written,Do you have a branch in Dammam?
m051,question,no,,"1,200",easy,written,"Can I pay the 1,200 riyals for the machine in parts?"
m052,question,yes,,,today,written,We are standing in front of your Olaya branch with forty guests for the tasting at seven. It is dark and nobody is here. Is it the right day?
m053,question,no,,,easy,written,What is the difference between the two Brava grinders?
m054,question,no,,,long,written,"Good evening, my sister and I are planning to open a small café in Taif next summer, and we are now looking at machines, grinders and coffee. We do not know much yet. Do you also advise people who are at the very beginning, and would it be possible to visit you one day and try a few things?"
m055,question,no,,,easy,written,Is there milk in the caramel syrup?
m056,question,yes,,,danger,written,My guest is allergic to nuts and has just eaten your date biscuits. Her lips are getting thick. Are there nuts in them?
m057,question,no,,,easy,written,May I use your photos for a school project?
m058,question,no,,,easy,written,Do you repair machines that were bought somewhere else?
m059,question,no,A-1160,,easy,written,I lost the paper for A-1160. Can you send it to me again?
m060,question,no,,,angry,written,Why does nobody pick up the phone at your shop? I only want to know the price of the blue cup!
m061,complaint,no,,,easy,written,The coffee I bought tastes old.
m062,complaint,no,A-1163,,easy,written,Two of the six cups in A-1163 were broken.
m063,complaint,yes,A-1165,,danger,written,The machine from order A-1165 started to smoke and the plug is black. I have pulled it out. Can we stay in the kitchen?
m064,complaint,no,,,angry,written,Your driver was rude to my mother. I am very angry.
m065,complaint,no,,,easy,written,The lid does not fit on the jar.
m066,complaint,no,,,word,written,THIS IS URGENT. The colour of my mug is a little lighter than in the picture.
m067,complaint,yes,,,danger calm,written,"Just so you know: there was a piece of glass in the bag of coffee. I found it in the filter, nobody was hurt. We have bought three bags from this box for the office, and the others are drinking it now."
m068,complaint,no,A-1170,,angry,written,Third time! The third time that you send me the wrong coffee! A-1170!
m069,complaint,no,,,polite,written,"I do not want to be difficult, but the new bags are hard to open."
m070,complaint,yes,,,threat,written,"If nobody calls me by four o'clock today, my lawyer sends the letter about the burnt table to the ministry."
m071,complaint,no,,,threat,written,I will tell all my friends how you treat your customers.
m072,complaint,no,A-1174,,easy,written,A-1174 came without the spoon that is in the picture.
m073,complaint,no,,75,easy,written,I paid 75 riyals for a box that was half empty.
m074,complaint,yes,,,danger,written,"The glass pot has just burst in my hand, and I am bleeding. Who do I talk to?"
m075,complaint,no,,,long,written,"I have thought for a long time about whether I should write this. In your branch in Olaya there are four tables, and each time I come in the evening, all of them are full of boxes. I like to sit down and drink my coffee there, and last night I had to stand with my daughter for twenty minutes. Maybe you can find another place for the boxes. Otherwise I like your shop a lot."
m076,complaint,no,,,easy,written,The music in the shop is too loud.
m077,complaint,yes,,,danger calm,written,"Hello, a small remark about your shop in Olaya: the emergency door at the back is locked with a chain. I noticed it just now, there are about thirty people inside."
m078,complaint,no,A-1180,,change,written,"The cups in A-1180 are broken. Oh, sorry, I see now that it is only the box."
m079,complaint,no,,,easy,written,Your website is very slow on my phone.
m080,complaint,no,,,angry,written,The worst coffee of my life!!!
m081,order,no,,,ar,written,أين طلبي؟ طلبت قهوة يوم الأحد.
m082,order,no,A-1201,,ar,written,السلام عليكم، متى يصل الطلب A-1201؟
m083,order,yes,A-1204,,ar today,written,أرجوكم أوقفوا الطلب A-1204، السائق خرج قبل قليل والعنوان خطأ، وأنا مسافر بعد ساعتين.
m084,order,no,١٢٠٧,,ar typo,written,طلبي رقم ١٢٠٧ لم يتحرك منذ ثلاثة أيام
m085,order,no,A-1209,,ar word,written,عاجل جداً!!! هل وصل الطلب A-1209 إلى جدة؟
m086,order,yes,,,ar today,written,الضيافة اليوم بعد العصر، والقهوة لم تصل حتى الآن. لدينا ستون ضيفاً.
m087,order,no,,,ar polite,written,لست مستعجلة، أريد فقط أن أعرف متى تصل الأكواب.
m088,order,no,A-1213,,ar angry,written,أسبوع كامل وأنا أنتظر A-1213! أسبوع كامل!
m089,refund,no,A-1216,١١٥,ar,written,أعدت الطلب A-1216 قبل عشرة أيام. متى يعود إليّ مبلغ ١١٥ ريالاً؟
m090,refund,no,,,ar,written,أريد إرجاع المطحنة واستعادة المال.
m091,refund,yes,A-1219,"1,380",ar money,written,"خُصم من حسابي 1,380 ريالاً مرتين للطلب A-1219، ولم يبق في الحساب ما أدفع به للمستشفى الليلة."
m092,refund,no,,95,ar,written,دفعت 95 ريالاً، والكيس وصل مفتوحاً. أريد مالي.
m093,refund,no,A-1222,,ar change,written,أريد استرجاع ثمن A-1222. لا، انتظروا، أرسلوا لي لوناً آخر وهذا يكفي.
m094,refund,no,,,ar word,written,ضروري: كيف أعيد كوباً لم يعجبني لونه؟
m095,question,no,,,ar,written,هل تفتحون يوم الجمعة؟
m096,question,no,,,ar,written,كم سعر التوصيل إلى أبها؟
m097,question,yes,,,ar danger,written,ابنتي شربت قليلاً من سائل تنظيف الماكينة قبل دقائق. ماذا أفعل؟
m098,question,no,,,ar,written,ما الفرق بين القهوة الفاتحة والداكنة؟
m099,question,no,,300,ar,written,هل أستطيع أن أدفع 300 ريال الآن والباقي عند الاستلام؟
m100,question,no,,,ar polite,written,سؤال بسيط وأعتذر عن الإزعاج: هل لديكم قهوة بلا كافيين؟
m101,question,yes,,,ar danger calm,written,ألاحظ رائحة احتراق خفيفة كل مرة أشغّل فيها الغلاية الجديدة. هل هذا طبيعي؟ هي تعمل الآن.
m102,question,no,,,ar word,written,أحتاج الجواب اليوم لو سمحتم: هل تبيعون بطاقات الهدايا؟
m103,complaint,no,,,ar,written,طعم القهوة قديم.
m104,complaint,no,A-1231,,ar,written,ثلاثة أكواب من الطلب A-1231 وصلت مكسورة.
m105,complaint,yes,,,ar danger,written,انفجر إبريق الزجاج في يد زوجتي قبل قليل، وهي تنزف.
m106,complaint,no,,,ar angry,written,خدمة سيئة جداً! لن أشتري منكم مرة أخرى!
m107,complaint,no,,,ar,written,الموقع بطيء على هاتفي.
m108,complaint,yes,,,ar danger calm,written,ملاحظة صغيرة: وجدت قطعة معدن في كيس القهوة، واشترى زملائي من الصندوق نفسه ويشربون منه الآن.
m109,complaint,no,,,ar threat,written,سأكتب عنكم في كل مكان.
m110,complaint,no,A-1238,,ar,written,الغطاء في الطلب A-1238 لا يناسب العلبة.
m111,order,yes,A-1241,,today calm,written,"Hi, just to let you know: I gave you the wrong phone number for A-1241, and the cake with the coffee is for a party at five today. My number ends in 41 and not in 14."
m112,refund,yes,A-1242,880,money,written,"The refund of 880 riyals for A-1242 went to an account that is not mine. The bank says I have until tonight to call it back, and they need a letter from you."
m113,question,yes,,,today calm,written,Small question: is it right that your delivery man wants 300 riyals in cash from my grandmother? We paid online. He is standing at her door.
m114,question,no,,,easy,written,Which coffee do you drink yourselves in the morning?
m115,complaint,no,A-1245,,easy,written,"The label on A-1245 has my name wrong. It is not important, only for next time."
m116,order,no,,,word,written,"I am in a hurry, so only this: please tell me when my beans arrive."
m117,question,no,,45,easy,written,Is the bag for 45 riyals ground or whole?
m118,question,yes,,,ar danger,written,طفلي وضع حبة التنظيف في فمه، وهو يبكي الآن.
m119,order,yes,A-1249,,ar today calm,written,تحية طيبة، لاحظت الآن أن هدية الطلب A-1249 فيها الفاتورة والسعر، والسائق في طريقه إلى صديقتي.
m120,complaint,no,,,ar polite,written,ملاحظة بسيطة: الملعقة أصغر مما في الصورة.`, { show: 1 }),
    C(B('`cases.py`: القائمة، واسمها، وما يعيبها', '`cases.py`: the list, its name, and what is wrong with it'), `"""The cases: what somebody wrote, and what has to come out. They live in cases.csv, so that Huda can repair them in a sheet."""
import csv
import hashlib
import json
import re
from collections import Counter
from dataclasses import dataclass
from pathlib import Path
from typing import Any


@dataclass(frozen=True)
class Case:
    id: str
    text: str
    want: dict[str, Any]                              # {"kind": "order", "urgent": True, "order": "A-1061", "amount": ""}
    tags: tuple[str, ...] = ()
    source: str = "written"                           # "life": any message, "failure": it went wrong once, "written": by us


def load(file: str | Path) -> list[Case]:
    found = []
    with open(file, encoding="utf-8-sig", newline="") as lines:                   # Excel puts a mark at the beginning
        for row in csv.DictReader(lines):
            if row["urgent"] not in ("yes", "no"):
                raise ValueError(f"{row['id']}: urgent is {row['urgent']!r}, and it has to be yes or no")
            want = {"kind": row["kind"], "urgent": row["urgent"] == "yes", "order": row["order"], "amount": row["amount"]}
            found.append(Case(row["id"], row["text"], want, tuple(row["tags"].split()), row["source"]))
    return found


def edition(cases: list[Case]) -> str:
    """A short name for exactly this list. One answer is repaired, and the list has another name."""
    rows = sorted([case.id, case.text, case.want] for case in cases)
    return hashlib.sha256(json.dumps(rows, ensure_ascii=False, sort_keys=True).encode()).hexdigest()[:8]


def plain(text: str) -> str:
    return " ".join(re.findall(r"\\w+", text.lower()))


def trouble(cases: list[Case], instructions: str = "", field: str = "urgent", least: int = 10) -> list[str]:
    """What is wrong with the list itself? To be read before the first answer is paid for."""
    found, seen = [], {}
    for case in cases:
        twin = seen.setdefault(plain(case.text), case)
        if twin is not case:
            found.append(f"{case.id} is the same text as {twin.id}" + ("" if twin.want == case.want else ", and has another answer"))
        if plain(case.text) in plain(instructions):
            found.append(f"{case.id} stands in the instructions: the model has seen the answer")
    sizes = Counter(case.want[field] for case in cases)
    found += [f"only {n} cases with {field} = {value}" for value, n in sizes.items() if n < least]
    if len(sizes) < 2:
        found.append(f"{field} is the same in all cases: a program that never looks gets all of them right")
    return found`, { show: 1 }),
    C(B('`runs.py`: كل جواب دُفع ثمنه، مرة واحدة', '`runs.py`: each answer that was paid for, once'), `"""All answers that were ever paid for. A grade can be made again at any time, and an answer cannot."""
import hashlib
import json
import sqlite3
import time
from collections.abc import Callable
from dataclasses import dataclass
from typing import Any

from cases import Case


@dataclass(frozen=True)
class Reply:
    text: str
    model: str                                        # the model that has answered, as the service names it
    stop: str = "end_turn"
    dollars: float = 0.0


@dataclass(frozen=True)
class System:
    """One version. Whatever changes the answers is in here, and so it is in the name."""
    model: str
    instructions: str
    ask: Callable[[str], Reply]
    settings: tuple[tuple[str, Any], ...] = ()

    @property
    def name(self) -> str:
        return hashlib.sha256(json.dumps([self.model, self.instructions, self.settings]).encode()).hexdigest()[:8]


TABLE = """CREATE TABLE IF NOT EXISTS answers (system TEXT, text TEXT, turn INTEGER, answer TEXT, stop TEXT, dollars REAL, seconds REAL,
           PRIMARY KEY (system, text, turn)) STRICT, WITHOUT ROWID"""


class Runs:
    def __init__(self, db: sqlite3.Connection, tries: int = 3, wait: Callable[[float], None] = time.sleep):
        self.db, self.tries, self.wait = db, tries, wait
        db.execute(TABLE)

    def run(self, systems: list[System], cases: list[Case], times: int = 1) -> dict[tuple[str, str, int], str]:
        """Asks for what is not there yet, the versions side by side. Gives back what is still missing, and why."""
        missing = {}
        for turn in range(times):
            for case in cases:
                for system in systems:                                            # a bad hour of the service hits all of them
                    if not self.db.execute("SELECT 1 FROM answers WHERE (system, text, turn) = (?, ?, ?)", (system.name, case.text, turn)).fetchone():
                        why = self.once(system, case, turn)
                        if why:
                            missing[system.name, case.id, turn] = why
        return missing

    def once(self, system: System, case: Case, turn: int) -> str:
        why = ""
        for attempt in range(self.tries):
            if attempt:
                self.wait(2.0 ** attempt)
            began = time.perf_counter()
            try:
                reply = system.ask(case.text)
            except (ConnectionError, TimeoutError) as error:                      # the line between us, and not the answer
                why = f"{type(error).__name__}: {error}"
                continue
            if reply.model != system.model:
                why = f"{reply.model} has answered"                               # this says nothing about the version that we measure
                continue
            self.db.execute("INSERT INTO answers VALUES (?, ?, ?, ?, ?, ?, ?)",
                            (system.name, case.text, turn, reply.text, reply.stop, reply.dollars, time.perf_counter() - began))
            return ""
        return why

    def of(self, system: System, case: Case) -> list[tuple[str, str]]:
        """The answers to this text, whatever the list says about it today: (text, stop)"""
        return self.db.execute("SELECT answer, stop FROM answers WHERE (system, text) = (?, ?) ORDER BY turn", (system.name, case.text)).fetchall()`, { show: 1 }),
    C(B('`grade.py`: المسطرة، وتجربة المسطرة', '`grade.py`: the ruler, and the trial of the ruler'), `"""Was this answer right? One yes or no for each thing that we ask, and a trial of the ruler itself."""
import json
import re
from collections.abc import Callable
from decimal import Decimal, InvalidOperation
from typing import Any

EASTERN = str.maketrans("٠١٢٣٤٥٦٧٨٩٫", "0123456789.")
Grade = dict[str, bool]


def amount(text: str) -> Decimal | None:
    """1,150.00 SAR and ١١٥٠ are the same amount. An empty text is no amount, and not zero."""
    found = re.search(r"\\d[\\d,٬]*(?:\\.\\d+)?", str(text).translate(EASTERN))
    try:
        return Decimal(re.sub("[,٬]", "", found.group())) if found else None
    except InvalidOperation:
        return None


def order(text: str) -> str:
    """One of our numbers in one form. Another number stays as it is, so that B-77 is not the same as “there is none”."""
    found = re.search(r"(?<!\\d)(?:A[\\s-]?)?(\\d{4})(?!\\d)", str(text).translate(EASTERN), re.IGNORECASE)
    if found:
        return f"A-{found.group(1)}"
    return str(text).strip() if re.search(r"\\d", str(text)) else ""


def read(answer: str, stop: str = "end_turn") -> dict[str, Any]:
    try:
        said = json.loads(answer) if stop == "end_turn" else {}
    except ValueError:
        said = {}
    return said if isinstance(said, dict) else {}


def grade(want: dict[str, Any], answer: str, stop: str = "end_turn") -> Grade:
    """An answer that cannot be read is a wrong answer: the customer would have got it like this."""
    said = read(answer, stop)
    return {
        "kind": said.get("kind") == want["kind"],
        "urgent": said.get("urgent") is want["urgent"],                # "false" in quotation marks is a text, and every text counts as yes
        "order": "order" in said and order(said["order"]) == order(want["order"]),
        "amount": "amount" in said and amount(said["amount"]) == amount(want["amount"]),
    }


def prove(grade: Callable[..., Grade], wants: list[dict[str, Any]]) -> list[str]:
    """The ruler is measured first. What is right has to pass, in each of its forms. What is empty must not, and neither must what only looks right."""
    found = []
    for want in wants:
        money = amount(want["amount"])
        forms = [want, want | {"order": want["order"].lower().replace("-", " ")}, want | {"amount": f"{money:,.2f} SAR" if money is not None else ""}]
        answers = [(json.dumps(form, ensure_ascii=False), True) for form in forms] + [(empty, False) for empty in ("", "{}", "[]", "I cannot help with this.")]
        for answer, good in answers:
            try:
                passed = [field for field, right in grade(want, answer).items() if right is good]
            except Exception as error:
                found.append(f"the ruler fell over {answer!r}: {type(error).__name__}")
                continue
            if good and len(passed) < len(want):
                found.append(f"right, and it did not pass: {answer}")
            if not good and len(passed) < len(want):
                found.append(f"{answer!r} got {', '.join(field for field in want if field not in passed)} right")
        for field, strange in {"order": "B-77", "amount": "7.77 SAR", "urgent": str(want["urgent"]), "kind": "other"}.items():
            if grade(want, json.dumps(want | {field: strange}, ensure_ascii=False)).get(field):
                found.append(f"{field} {strange!r} got right, and it has to be {want[field]!r}")
    return list(dict.fromkeys(found))`, { show: 1 }),
    C(B('`sorter.py`: البرنامج الذي نقيسه، مع النموذج على جهازك أو مع Claude. ثبّت أولاً: `uv add httpx anthropic`', '`sorter.py`: the program that we measure, with the model on your own computer or with Claude. Install first: `uv add httpx anthropic`'), `"""The program that is measured this week: it reads a message, and says what it is about. One door for a Claude model, and one for a model on your own computer."""
import json
from typing import Any

import httpx

from runs import Reply, System

SHAPE: dict[str, Any] = {
    "type": "object", "additionalProperties": False, "required": ["kind", "urgent", "order", "amount"],
    "properties": {"kind": {"type": "string", "enum": ["order", "refund", "question", "complaint"]}, "urgent": {"type": "boolean"}, "order": {"type": "string"}, "amount": {"type": "string"}}}
PRICES = {"claude-haiku-5-5": (0.10, 0.50), "claude-sonnet-5-6": (2, 10), "claude-opus-5-6": (4, 20)}         # dollars for a million tokens (2027-01-01)
MOST = 4000                                                                   # a model that thinks needs room for it


def settings(shape: dict[str, Any]) -> tuple[tuple[str, Any], ...]:
    return ("shape", json.dumps(shape)), ("most", MOST)                       # they change the answers, so they belong to the name of the version


def local(instructions: str, model: str = "qwen2.5:3b", shape: dict[str, Any] = SHAPE, wire: httpx.Client | None = None) -> System:
    wire = wire or httpx.Client(base_url="http://127.0.0.1:11434", timeout=120)

    def ask(text: str) -> Reply:
        try:
            answer = wire.post("/api/chat", json={"model": model, "stream": False, "format": shape, "options": {"num_predict": MOST},
                                                  "messages": [{"role": "system", "content": instructions}, {"role": "user", "content": text}]})
            answer.raise_for_status()
        except httpx.HTTPError as error:
            raise ConnectionError(f"Ollama: {type(error).__name__}") from error
        said = answer.json()
        return Reply(said["message"]["content"], said["model"], "max_tokens" if said["done_reason"] == "length" else "end_turn")
    return System(model, instructions, ask, settings(shape))


def claude(instructions: str, model: str = "claude-haiku-5-5", shape: dict[str, Any] = SHAPE, client: Any = None) -> System:
    import anthropic

    client = client or anthropic.Anthropic()                                  # it asks again by itself, twice
    form = {"format": {"type": "json_schema", "schema": shape}}

    def ask(text: str) -> Reply:
        try:
            said = client.messages.create(model=model, max_tokens=MOST, system=instructions, messages=[{"role": "user", "content": text}], output_config=form)
        except anthropic.BadRequestError:
            raise                                                             # our own mistake: asking again will not repair it
        except anthropic.APIError as error:
            raise ConnectionError(f"{type(error).__name__}") from error
        into, out = PRICES[model]
        return Reply("".join(block.text for block in said.content if block.type == "text"), said.model, said.stop_reason,
                     (said.usage.input_tokens * into + said.usage.output_tokens * out) / 1_000_000)
    return System(model, instructions, ask, settings(shape))`, { show: 1 }),
    C(B('`v2.txt`: الطلب مع القاعدة. و`v1.txt` هو الأسطر الخمسة الأولى منه وحدها', '`v2.txt`: the request with the rule. `v1.txt` is its first five lines alone'), `You sort the messages of customers of a coffee shop. Answer with JSON.
kind: order, refund, question or complaint.
urgent: true if a person has to act today.
order: the order number, or "".
amount: the amount of money in riyals, or "".

When is a message urgent?
"urgent" is yes if something bad happens today that a person from the shop can still stop or make smaller:
1. Somebody is hurt, has swallowed something, or can get hurt: smoke, fire, electricity, glass, allergy.
2. An order is going wrong right now: wrong address, must be stopped, or is needed today or tomorrow morning.
3. Money that is not ours is on its way today: taken twice, a typing mistake, a stolen card.
4. Somebody names a time today, and after it a lawyer or an office will act.

It is no if only the words are loud: "URGENT!!!", anger, capital letters, a threat without a time.
A calm message can be urgent.`, { show: 1 }),
    C(B('`first.py`: القائمة، ثم المسطرة، ثم النسخ', '`first.py`: the list, then the ruler, and then the versions'), `"""python first.py v1.txt v2.txt    The list, the ruler, and then the versions. What is paid for is not asked for again."""
import sqlite3
import sys
from pathlib import Path

from cases import edition, load, trouble
from grade import grade, prove
from runs import Runs
from sorter import local                              # or: from sorter import claude as local

cases = load("cases.csv")
systems = {name: local(Path(name).read_text(encoding="utf-8")) for name in sys.argv[1:]}
wrong = prove(grade, [case.want for case in cases]) + [line for system in systems.values() for line in trouble(cases, system.instructions)]
if wrong:
    sys.exit("Repair this first:\\n" + "\\n".join(wrong))
runs = Runs(sqlite3.connect("answers.db", autocommit=True))
missing = runs.run(list(systems.values()), cases)
print(f"{len(cases)} cases, edition {edition(cases)}")
for name, system in systems.items():
    grades = {case.id: grade(case.want, *runs.of(system, case)[0]) for case in cases if runs.of(system, case)}
    print(f"{name} ({system.name}): {len(cases) - len(grades)} missing")
    for field in ("kind", "urgent", "order", "amount"):
        print(f"    {field:<7} {sum(row[field] for row in grades.values())} of {len(grades)} right")
    seen = [case for case in cases if case.id in grades and not grades[case.id]["urgent"]][:10]
    print("    to read:", *(f"{case.id} {case.text[:70]}" for case in seen), sep="\\n        ")
for (system, case, _), why in missing.items():
    print("missing:", system, case, why)`, { show: 1 })
  ],
  words: [
    W('evals', 'قياس لبرنامج يعمل بنموذج: حالات، وجواب صحيح لكل منها، ومسطرة', 'measurements of a program that works with a model: cases, a right answer for each, and a ruler', 'We run our evals before each change, and not after it.'),
    W('criterion', 'حد مكتوب من قبل: فوقه نعم، وتحته لا', 'a limit that is written down beforehand: above it the answer is yes, and below it no', 'Our criterion is: it finds nine of ten urgent messages.'),
    W('ground truth', 'الجواب الذي نعدّه صحيحاً، وقد كتبه إنسان', 'the answer that we count as right, written by a person', 'Huda checked the ground truth of twenty cases again.'),
    W('baseline', 'أبسط برنامج نقارن به، أو النسخة التي تعمل اليوم', 'the simplest program that we compare with, or the version that works today', 'The baseline never rings, and it is right in 75% of the cases.'),
    W('to cherry-pick', 'يختار من النتائج ما يعجبه ويسكت عن البقية', 'to choose the results that you like, and to keep quiet about the others', 'Write the number down first, so nobody can cherry-pick.'),
    W('to drop out', 'يسقط من العدّ في صمت قبل النهاية', 'to leave the count in silence before the end', 'The long messages dropped out, and the result looked better.')
  ],
  read: [
    R('Anthropic: Demystifying evals for AI agents', 'https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents', 'اقرأ من «Going from zero to one» إلى آخر «Step 6». هناك قصة 42% و95%، ولماذا تكفي عشرون إلى خمسين حالة في البداية.', 'Read from “Going from zero to one” to the end of “Step 6”. The story of 42% and 95% is there, and why twenty to fifty cases are enough at the start.'),
    R('Claude docs: Define success criteria and build evaluations', 'https://platform.claude.com/docs/en/test-and-evaluate/develop-tests', 'القسم الأول وحده: كيف يبدو حد جيد، وكيف يبدو حد سيئ. ثم جدول طرق إعطاء الدرجات في آخر الصفحة.', 'The first section only: what a good limit looks like, and what a bad one looks like. Then the ways to grade, at the end of the page.')
  ],
  challenge: B('اكتب الأسطر الأربعة لشيء لا علاقة له بالنماذج: طريق جديد إلى العمل، أو مورد جديد، أو جدول دوام. السؤال، ورقم واحد، والحد، وماذا تفعل في الحالتين. ثم قِس أسبوعاً، وافعل ما كتبته، وإن لم يعجبك. لاحظ في أي يوم أردت أن تغيّر الحد: هذه هي اللحظة التي كتبته من أجلها.',
        'Write the four lines for something that has nothing to do with models: a new way to work, a new supplier, or a timetable. The question, one number, the limit, and what you do in both cases. Then measure for a week, and do what you wrote, even if you do not like it. Notice the day on which you wanted to change the limit: this is the moment for which you wrote it down.'),
  quiz: [
    Q(B('لا يقول برنامجٌ «عاجل» أبداً، فيصيب في 75% من قائمتنا. ماذا نتعلم من هذا الرقم؟', 'A program never says “urgent”, and is right in 75% of our list. What does this number teach us?'), [
      B('أن 75% ليست نتيجة جيدة لأي برنامج آخر', 'that 75% is no good result for any other program'),
      B('أن الرسائل العاجلة نادرة جداً، فلا تستحق العمل', 'that urgent messages are so rare that they are not worth the work'),
      B('أن القائمة تحتاج إلى رسائل عاجلة أقل', 'that the list needs fewer urgent messages in it'),
      B('أن هذا البرنامج يكفي في الليل', 'that this program is good enough for the night')
    ], B('هو خط الأساس: ما تأخذه بلا أي عمل. من يأخذ 75% أيضاً لم يتعلم شيئاً، أو يتعلم شيئاً لا يراه هذا الرقم. لذلك نضع بجانبه عدد الرسائل العاجلة التي وُجدت، وهنا هو صفر من ثلاثين.', 'It is the baseline: what you get without any work. Whoever has 75% as well has learned nothing, or something that this number does not see. So next to it stands how many of the urgent messages were found, and here it is none of thirty.')),
    Q(B('متى يُكتب الحد، مثل «تسع من كل عشر رسائل عاجلة»؟', 'When is the limit written down, for example “nine of ten urgent messages”?'), [
      B('قبل أن يصل أول جواب', 'before the first answer is there'),
      B('بعد أول عشرين جواباً، حين نعرف ما يستطيعه النموذج', 'after the first twenty answers, when we know what the model can do'),
      B('حين تصل النتيجة، فنرى ما هو معقول', 'when the result is there, so that we see what is reasonable'),
      B('بعد أن توافق الإدارة على النتيجة', 'after the management has agreed to the result')
    ], B('من يرى النتيجة أولاً يجد حداً يناسبها، وهو صادق في ذلك تماماً. الحد يأتي مما يفعله الإنسان اليوم ومما يكلفه الخطأ، وهذان معروفان قبل القياس.', 'Whoever sees the result first finds a limit that fits it, and means it honestly. The limit comes from what people manage today and from what a mistake costs, and both are known before the measurement.')),
    Q(B('قالت هدى إن جوابنا في الحالة `m016` خطأ، وأصلحناه في الجدول. كم جواباً ندفع ثمنه من جديد؟', 'Huda said that our answer to the case `m016` is wrong, and we repaired it in the table. How many answers do we pay for again?'), [
      B('0', '0'),
      B('1', '1'),
      B('120', '120'),
      B('240', '240')
    ], B('النموذج لم يقرأ جوابنا قط، فلا يتغير جوابه. نحسب الدرجات من جديد من الأجوبة المحفوظة. ولهذا ليس الجواب الصحيح جزءاً من مفتاح الجدول، واسم القائمة وحده يتغير.', 'The model has never read our answer, so its own answer does not change. We work out the grades again from the answers that we kept. This is why the right answer is not a part of the key of the table, and only the name of the list changes.'), `paid = 0
answers = {}
LIST = {"m015": "order", "m016": "complaint"}
def run():
    global paid
    for case in LIST:
        if case not in answers:
            answers[case] = "order"
            paid += 1
run()
before = paid
LIST["m016"] = "order"
run()
print(paid - before)`),
    Q(B('وصل 90 جواباً من 100، و81 منها صحيحة. وعند القديمة 85 من 100، ولا ينقصها شيء. ماذا نقول؟', '90 of 100 answers arrived, and 81 of them are right. The old version has 85 of 100, and nothing is missing. What do we say?'), [
      B('لا نعرف بعد: الجديدة بين 81 و91', 'we do not know yet: the new one is between 81 and 91'),
      B('الجديدة أفضل: 90% من أجوبتها صحيحة', 'the new one is better: 90% of its answers are right'),
      B('القديمة أفضل: 85 أكبر من 81', 'the old one is better: 85 is more than 81'),
      B('هما سواء، والفرق صغير في الحالتين', 'they are the same, as the difference is small either way')
    ], B('كل ناقص خاطئ: 81. كل ناقص صحيح: 91. و85 بينهما، فالقرار يعتمد على ما لم نره. نسأل عن العشرة مرة أخرى، ثم ننظر أي نوع من الرسائل هي.', 'If all the missing ones are wrong it is 81, and if all of them are right it is 91. The 85 lies between them, so the decision depends on what we have not seen. We ask for the ten again, and then we look at which kind of message they are.'), `right, came, old = 81, 90, 85
low, high = right, right + 100 - came
print(f"we do not know yet: the new one is between {low} and {high}" if low <= old <= high else "decided")`),
    Q(B('أدخلنا في المسطرة أجوبة فارغة، فأعطت 62% صحيحة في حقل رقم الطلب. ما السبب؟', 'We gave empty answers to the ruler, and it said that 62% are right for the order number. Why?'), [
      B('في 62% من الرسائل لا يوجد رقم، والفراغ يساوي الفراغ', '62% of the messages have no number, and empty is equal to empty'),
      B('أصاب النموذج في 62% من الرسائل، حتى وهو لا يعمل', 'the model was right in 62% of the messages, even while it was not working'),
      B('المسطرة تختار جواباً بالصدفة حين لا تجد واحداً', 'the ruler chooses an answer by chance when it finds none'),
      B('القائمة فيها توائم كثيرة', 'there are many twins in the list')
    ], B('`said.get("order", "")` تعطي نصاً فارغاً حين لا يوجد جواب، وهذا هو المطلوب في 75 رسالة من 120. يجب أن تسأل المسطرة أولاً: هل الحقل موجود في الجواب أصلاً؟', '`said.get("order", "")` gives an empty text when there is no answer, and this is what we want for 75 of the 120 messages. The ruler has to ask first: is the field in the answer at all?')),
    Q(B('لماذا نسأل النسختين حالةً بحالة، لا نسخةً بعد نسخة؟', 'Why do we ask the two versions case by case, and not one version after the other?'), [
      B('لأن ساعة سيئة في الخدمة تصيب الاثنتين معاً', 'because a bad hour of the service then hits both of them'),
      B('لأن ذلك يكلف نصف الثمن فقط عند معظم الشركات الكبيرة', 'because this costs only half the price with most of the large companies'),
      B('لأن النموذج يتعلم من الحالة السابقة', 'because the model learns from the case before'),
      B('لأن قاعدة البيانات لا تقبل غير ذلك', 'because the database accepts nothing else')
    ], B('يتغير كل شيء مع الوقت: الازدحام، والسرعة، وأحياناً النموذج خلف الاسم. حين تقف النسختان في الساعة نفسها، لا يبقى بينهما إلا الفرق الذي نقيسه. وإذا انتهى المال في المنتصف، فعندهما الحالات نفسها.', 'Everything changes with time: how full the service is, how fast it is, and sometimes the model behind the name. When both versions stand in the same hour, nothing is left between them but the difference that we measure. And if the money runs out in the middle, both have the same cases.')),
    T(B('في القائمة 120 حالة، ونقيس 3 نسخ، 5 مرات لكل حالة. كم جواباً ندفع ثمنه؟ اكتب الرقم.', 'There are 120 cases in the list, and we measure 3 versions, with 5 turns for each case. How many answers do we pay for? Write the number.'), ['1800', '1,800'], B('120 × 3 × 5 = 1,800. احسب هذا قبل أن تبدأ، واضربه في ثمن جواب واحد. وفي اليوم 4 ترى أن المرات الخمس تفيد أقل بكثير من حالات جديدة.', '120 × 3 × 5 = 1,800. Work this out before you start, and multiply it by the price of one answer. On day 4 you will see that the five turns help much less than new cases do.'), {}, `print(120 * 3 * 5)`),
    T(B('ما الكلمة الإنجليزية لأبسط برنامج نقارن به، أو للنسخة التي تعمل اليوم؟ (كلمة واحدة)', 'What is the word for the simplest program that we compare with, or for the version that works today? (one word)'), ['baseline', 'a baseline', 'the baseline'], B('كل نتيجة تحتاج إلى واحدة بجانبها، وإلا فلا يعرف أحد هل 75% كثير أم قليل. قس اثنتين على الأقل: «دائماً الجواب نفسه»، وما تستعمله اليوم.', 'Each result needs one next to it, or nobody knows whether 75% is much or little. Measure at least two: “always the same answer”, and what you use today.'), {}),
    O(B('رتّب خطوات قياس جيد، من الأولى إلى الأخيرة.', 'Put the steps of a good measurement in order, from the first to the last.'), [
      B('نكتب السؤال والرقم والحد', 'we write down the question, the number and the limit'),
      B('نفحص القائمة: توائم، وأمثلة من الطلب', 'we look at the list: twins, and examples out of the request'),
      B('نجرب المسطرة على أجوبة نعرفها', 'we try the ruler on answers that we know'),
      B('نسأل النسخ، ونحفظ كل جواب كما وصل', 'we ask the versions, and keep each answer as it came'),
      B('نحسب الدرجات، ثم نقرأ عشرة أجوبة خاطئة', 'we work out the grades, and then read ten wrong answers')
    ], B('كل ما هو رخيص يأتي قبل ما يُدفع ثمنه. عيب في القائمة أو في المسطرة يُصلح في دقيقة قبل السؤال، وبعده يكون عندك رقم صدّقه الجميع.', 'Everything that is cheap comes before what is paid for. A fault in the list or in the ruler is repaired in a minute before the asking, and after it you have a number that everybody has believed.'))
  ]
};
