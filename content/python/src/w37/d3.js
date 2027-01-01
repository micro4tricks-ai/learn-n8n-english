// Python week 37, day 3 — search in two ways: words with FTS5, rights and dates before the search, two lists into one with codes first, one language in the index, and the famous repairs with what each of them did to our own questions.
// Checked 2027-01-01 with Python 3.14.10, SQLite 3.50.4 (and 3.39.0 in the page), and Ollama 0.40.19 with nomic-embed-text and qwen2.5:3b. All tables were measured with our handbook and 70 questions; the numbers for the documentation of Python with 13,597 pieces and 40 questions.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ابحث بطريقتين', 'Search in two ways'),
  goal: B('تجمع البحث بالكلمات والبحث بالمعنى في قائمة واحدة، وتسأل «هل يحق له؟ وهل ما زال صحيحاً؟» قبل البحث لا بعده. وتجعل السؤال العربي يجد الصفحة الإنجليزية. ثم تجرّب الإصلاحات المشهورة بالأرقام، فبعضها يضر.',
    'You bring the search by words and the search by meaning into one list, and you ask “may they read it, and is it still true?” before the search and not after it. An Arabic question finds an English page. Then you try the famous repairs with numbers, as some of them do harm.'),
  learn: [
    L(B('الكلمات ما زالت مهمة', 'Words still matter'),
      B('بعد الأمس قد تقول: «عندي بحث بالمعنى، فلا أحتاج إلى الكلمات». ثم يكتب سامي `E11`، فيأتي `E04` أولاً. للمعنى هما شيء واحد: عطل في الآلة. وللكلمات هما كلمتان.\n\nفي SQLite بحث بالكلمات جاهز، اسمه **FTS5**: جدول يحفظ لكل كلمة أين هي. ويعمل جيداً بثلاثة أشياء:\n\n1. **الترتيب بـ `bm25`.** الكلمة النادرة تزن أكثر من الشائعة، والنص القصير يسبق الطويل. والرقم الأصغر أفضل، فالترتيب تصاعدي.\n2. **الكلمة بأشكالها.** ‏`porter` يجعل `grinder` تجد `Grinders`. وهو للإنجليزية وحدها. وللعربية كتبنا `fold` في `store.py`، فتصير الإرجاع والارجاع كلمة واحدة (الأسبوع 10).\n3. **السؤال ليس أمراً.** لـ FTS5 لغته: علامة الاستفهام خطأ، و`NOT` أمر. فنضع كل كلمة بين علامتي تنصيص، ونترك كلمات مثل `what` و«هل»، ونجمع الباقي بـ `OR`. وبلا `OR` يجب أن تكون الكلمات كلها في القطعة.\n\nثم انظر إلى السطر الأخير: من سأل عن `voucher` وجد صفحة الضمان، بسبب كلمة `long`. هذا البحث لا يعرف أن القسيمة بطاقة هدايا.\n\nقسناه بأسئلتنا السبعين، في كم منها كانت القطعة الصحيحة بين أول ثلاث: **الكلمات 49، والمعنى 62.** وكل منهما يجد ما يفوت الآخر.',
        'After yesterday you may say: “I have a search by meaning, so I do not need the words.” Then Sami types `E11`, and `E04` comes first. For the meaning they are one thing: a fault of the machine. For the words they are two words.\n\nSQLite brings a search by words with it, called **FTS5**: a table that keeps for each word where it stands. Three things make it work well:\n\n1. **The order by `bm25`.** A rare word weighs more than a common one, and a short text comes before a long one. The smaller number is the better one, so the order is ascending.\n2. **A word in its forms.** With `porter`, `grinder` finds `Grinders`. This is for English only. For Arabic we wrote `fold` in `store.py`, which makes `الإرجاع` and `الارجاع` one word (week 10).\n3. **A question is not a command.** FTS5 has a language of its own: a question mark is an error, and `NOT` is a command. So we put each word in quotes, leave out words such as `what`, and join the others with `OR`. Without `OR`, all of the words have to stand in the piece.\n\nThen look at the last line: whoever asked about a `voucher` found the page on warranties, because of the word `long`. This search does not know that a voucher is a gift card.\n\nWe measured it with our seventy questions. For how many was the right piece one of the first three? **Words 49, meaning 62.** And each of them finds what the other one misses.'),
      `# A search by words. FTS5 is a part of SQLite: it keeps an index of words, and bm25 puts the best first
import re
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE VIRTUAL TABLE words USING fts5 (place, text, tokenize = 'porter unicode61')")
db.executemany("INSERT INTO words VALUES (?, ?)", [
    ("Brava 200 > E11", "The pump finds no pressure. Take out the filter and let water run for 30 seconds."),
    ("Brava 200 > E15", "It is too hot. Switch it off for 30 minutes and leave the lid open."),
    ("Gift cards > Rules", "A gift card is valid for two years. Nobody can change it into money."),
    ("Warranty > How long", "Machines: two years. Grinders: one year. The date on the invoice counts."),
    ("Delivery > What it costs", "20 SAR, and nothing from 200 SAR on."),
])
EMPTY = {"what", "does", "a", "is", "the", "how", "for", "can", "i", "do", "it", "my", "be", "makes"}

def search(asked):
    return [place for place, in db.execute("SELECT place FROM words WHERE words MATCH ? ORDER BY bm25(words)", (asked,))]

def asked(question):
    """Each word in quotes, so that it is a word and not a command. OR: one of them is enough."""
    words = [word for word in re.findall(r"\\w+", question.casefold()) if word not in EMPTY]
    return " OR ".join(f'"{word}"' for word in words)

question = "What does E11 mean?"
try:
    search(question)
except sqlite3.OperationalError as error:
    print("the question as it is:", error)
print("all of its words:", search("what does e11 mean"))
print("one is enough:", search(asked(question)))
for question in ("My grinder makes a noise", "For how long can a voucher be used?"):
    print(f"{question} {search(asked(question))}")`,
      B('يقول الدليل عن E11: دع الماء يجري في الآلة. ويقول عن E15: هي ساخنة جداً، فلا تصب فيها ماءً بارداً أبداً. بحث بالمعنى وحده أعطى موظفاً كتب E15 صفحة E11. فتشقق السخان.', 'About E11 the handbook says: let water run through the machine. About E15 it says: it is too hot, never pour cold water into it. A search by meaning alone gave the page on E11 to somebody who had typed E15. The boiler cracked.'), { run: 1 }),
    L(B('قبل البحث، لا بعده', 'Before the search, and not after it'),
      B('عن كل صفحة سؤالان لا يُتركان لنموذج: **هل يحق لهذا السائل أن يقرأها؟ وهل هي صحيحة في هذا اليوم؟** الجواب في رأس الصفحة (`for` و`from` و`replaces`)، وSQL يقرأه.\n\nلكن متى نسأل؟ يأخذ كثيرون أقرب ثلاث صفحات، ثم يحذفون ما لا يحق. في المثال أقرب ثلاث لسارة: صفحتان للمديرين، وقائمة أسعار قديمة. حُذفت كلها، فقال البرنامج «غير موجود»، والصفحة الصحيحة هي الرابعة. **فالشرط يدخل في البحث نفسه، قبل أن نأخذ الأوائل.**\n\nوأربع قواعد:\n\n1. **من يسأل جزء من البحث.** في `find.py` لا يمكن أن تبحث بلا `groups` و`day`. ليست لهما قيمة افتراضية، فلا ينساهما أحد.\n2. **قرار الحقوق في مكان واحد.** تأتي المجموعات من تسجيل الدخول، بالدالة نفسها التي تحمي صفحات برنامجك (الأسبوع 35). و«أنا مدير» في نص السؤال نص، وليست حقاً.\n3. **لا تقل «وجدت ثلاث صفحات لا يحق لك أن تراها».** هذا أيضاً خبر.\n4. **الصفحة الجديدة تُخفي القديمة يوم تبدأ، لا يوم تُكتب.** قائمة 2027 في المثال جاهزة من الآن، ولا تظهر قبل مارس.\n\nوإن اختلفت صفحتان ولم تقل أي منهما إنها حلّت محل الأخرى؟ لا يقرّر البحث بينهما. يُظهرهما معاً، ومعهما تاريخاهما، ويُبلّغ من يكتب الدليل. هذا موضوع الغد.',
        'There are two questions about each page that are not for a model: **may this person read it, and is it true on this day?** The answers stand in the head of the page (`for`, `from` and `replaces`), and SQL can read them.\n\nBut when do we ask? Many people take the nearest three pages, and then take away what is not allowed. In the example the nearest three for Sara are two pages for managers and an old price list. All of them were taken away, and the program said “not there”, while the right page was the fourth. **So the condition goes into the search itself, before we take the first ones.**\n\nAnd four rules:\n\n1. **Who asks is a part of the search.** In `find.py` you cannot search without `groups` and `day`. They have no default, so nobody can forget them.\n2. **Rights are decided in one place.** The groups come from the sign-in, by the same function that protects the pages of your program (week 35). “I am a manager” in the text of a question is text, and not a right.\n3. **Do not say “I found three pages that you may not see”.** That is news too.\n4. **A new page hides the old one on the day when it begins, and not on the day when it is written.** The list for 2027 in the example is ready now, and nobody sees it before March.\n\nWhat if two pages disagree, and neither of them says that it replaces the other? The search does not decide between them. It shows both with their dates, and tells the person who writes the handbook. That is for tomorrow.'),
      `# May this person read it, and is it true on this day? Ask before the search, and not after it
import json
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE pages (name TEXT PRIMARY KEY, readers TEXT, since TEXT, replaces TEXT, near REAL)")      # near: how near it is to the question
db.executemany("INSERT INTO pages VALUES (?, ?, ?, ?, ?)", [
    ("what we pay for coffee", "managers", "2026-07-15", "", 0.81),
    ("prices for cafés", "managers", "2026-08-01", "", 0.79),
    ("price list 2025", "everyone", "2025-01-15", "", 0.77),
    ("price list 2026", "everyone", "2026-09-01", "price list 2025", 0.76),
    ("price list 2027", "everyone", "2027-03-01", "price list 2026", 0.75),
    ("delivery", "everyone", "2026-05-01", "", 0.61),
])
ALLOWED = """readers IN (SELECT value FROM json_each(:groups)) AND since <= :day
             AND name NOT IN (SELECT replaces FROM pages WHERE since <= :day)"""

def after(most=3, **who):
    """First the nearest three, and then take away what is not allowed."""
    return [name for name, in db.execute(f"SELECT name FROM (SELECT * FROM pages ORDER BY near DESC LIMIT {most}) WHERE {ALLOWED}", who)]

def before(most=3, **who):
    """Only what is allowed is searched."""
    return [name for name, in db.execute(f"SELECT name FROM pages WHERE {ALLOWED} ORDER BY near DESC LIMIT {most}", who)]

print("What does a bag of coffee cost? Two people ask it in February\\n")
for name, groups in (("Sara", ["everyone"]), ("Huda", ["everyone", "managers"])):
    who = {"groups": json.dumps(groups), "day": "2027-02-01"}
    print(f"{name}, taken away after the search: {after(**who)}")
    print(f"{name}, asked before the search:     {before(**who)}\\n")`,
      B('كتب موظف «زيادات» في مربع البحث. لم يفتح البرنامج له شيئاً، لكنه قال بأدب: «4 نتائج مخفية، منها: إنهاء عقود مارس.docx». عرف الفرع كله قبل الغداء.', 'Somebody typed “pay rise” into the search box. The program opened nothing, but it was polite: “4 results are hidden, among them: contracts that end in March.docx”. The whole branch knew before lunch.'), { run: 1 }),
    L(B('قائمتان تصيران واحدة', 'Two lists become one'),
      B('درجة `bm25` مثل ‎-4.2، والتشابه مثل 0.71. رقمان من عالمين، فلا يُجمعان. ننسى الدرجات وننظر إلى **المكان في القائمة**: كل قائمة تعطي القطعة `1 / (60 + المكان)`، ثم نجمع. فمن كان عالياً في القائمتين فاز. اسم هذه الطريقة reciprocal rank fusion، أو RRF.\n\nوهل الجمع أفضل؟ قسنا على دليلنا (70 سؤالاً)، وعلى توثيق بايثون كله (40 سؤالاً):\n\n| | الدليل: الأولى | أول 3 | أول 5 | بايثون: الأولى | أول 3 | أول 5 |\n|---|---|---|---|---|---|---|\n| الكلمات | 34 | 49 | 54 | 9 | 21 | 22 |\n| المعنى | 49 | 62 | 63 | 19 | 22 | 25 |\n| معاً | 43 | 60 | 64 | 15 | 24 | 26 |\n\n**ليس أفضل في كل شيء.** أصاب المعنى وحده المكان الأول أكثر. ووجد الجمع أكثر بين أول خمس، وهذا ما نحتاج إليه، لأن النموذج سيقرأ الخمس. وله فائدة أخرى: إن توقف Ollama بقيت الكلمات.\n\n**وللرموز قاعدة وحدها.** كلمة فيها حروف وأرقام، مثل E11 وC2 وBR1023، اسم: هي في القطعة أو ليست فيها. فمن يحملها يتقدم. في المثال سبقت E04 ‏E11 بشعرة، إلى أن جاءت القاعدة.\n\nوانظر إلى السؤال الثالث: نزل الجواب من المكان الأول إلى الثالث، لأن كلمة `go` وجدت صفحة «Before you go». لا طريقة تربح كل سؤال. لذلك تقيس، ولا تحكم بمثال واحد.',
        'A score of `bm25` looks like -4.2, and a similarity like 0.71. These are numbers from two worlds, and you cannot add them. So we forget the scores, and look at the **place in the list**: each list gives a piece `1 / (60 + its place)`, and we add that up. Whoever stands high in both lists wins. This is called reciprocal rank fusion, or RRF.\n\nAnd is it better to have both? We measured it with our handbook (70 questions), and with the whole documentation of Python (40 questions):\n\n| | Handbook: first | First 3 | First 5 | Python: first | First 3 | First 5 |\n|---|---|---|---|---|---|---|\n| Words | 34 | 49 | 54 | 9 | 21 | 22 |\n| Meaning | 49 | 62 | 63 | 19 | 22 | 25 |\n| Both | 43 | 60 | 64 | 15 | 24 | 26 |\n\n**It is not better in everything.** The meaning alone had the right piece in the first place more often. Both together found more among the first five, and that is what we need, as the model will read five. And there is another gain: if Ollama is down, the words are still there.\n\n**Codes have a rule of their own.** A word with letters and digits, such as E11, C2 or BR1023, is a name: it stands in the piece, or it does not. So whoever has it comes first. In the example E04 was ahead of E11 by a hair, until the rule came.\n\nAnd look at the third question: the answer went down from the first place to the third, as the word `go` had found the page “Before you go”. No way wins with every question. That is why you measure, and do not judge by one example.'),
      `# Two lists become one, by the places in them. Three questions, with the lists that our own search gave
import re

def merge(*lists, k=60):
    """Each list gives a piece 1 / (k + its place). Whoever stands high in both has the most."""
    points = {}
    for found in lists:
        for place, name in enumerate(found, start=1):
            points[name] = points.get(name, 0) + 1 / (k + place)
    return sorted(points, key=points.get, reverse=True)

def codes_first(found, question):
    """A word with letters and digits is a name: E11, C2, BR1023. Who has it comes first."""
    codes = re.findall(r"\\b(?=\\w*[A-Za-z])(?=\\w*\\d)\\w+", question)
    return sorted(found, key=lambda name: not any(code in name.split() for code in codes))

QUESTIONS = {
    "For how long can a voucher be used?": ("gift cards",
        ["warranty", "days that are left", "gift cards", "returns", "annual leave"],
        ["gift cards", "delete the data", "the courier broke it", "recall", "points"]),
    "The screen says E11": ("code E11",
        ["code E11", "the first minute", "code E04", "another address", "code E15"],
        ["code E04", "code E40", "code E15", "code E11", "the blue light"]),
    "Somebody says he will go to court": ("a lawyer calls",
        ["delete the data", "before you go", "the first minute", "not covered", "a lawyer calls"],
        ["a lawyer calls", "the first minute", "illness", "delete the data", "at the door"]),
}
print(f"{'place of the right piece':38}{'words':>8}{'meaning':>9}{'both':>7}{'codes first':>13}")
for question, (right, words, meaning) in QUESTIONS.items():
    both = merge(words, meaning)
    places = [found.index(right) + 1 for found in (words, meaning, both, codes_first(both, question))]
    print(f"{question:38}{places[0]:>8}{places[1]:>9}{places[2]:>7}{places[3]:>13}")`,
      B('جمع مبرمج الدرجتين. ودرجة `bm25` سالبة، والأصغر فيها أفضل. فكان أفضل ما وجدته الكلمات ينزل إلى آخر القائمة. وبقي الأمر شهرين، لأن البحث ظل «يعمل» ويعطي خمس نتائج كل مرة.', 'A programmer added the two scores. But `bm25` is negative, and smaller is better. So the best that the words had found went to the end of the list. It took two months until somebody noticed, as the search still “worked”, and gave five results each time.'), { run: 1 }),
    L(B('السؤال بلغة والصفحة بلغة', 'The question in one language, the page in another'),
      B('نموذج التضمين عندنا صُنع للإنجليزية. يقارن العربية بالعربية جيداً، ولا يجسر بين اللغتين. وهناك نماذج لكثير من اللغات، مثل `bge-m3` و`qwen3-embedding`. لم نجرّبها هنا، فقِسها بأسئلتك. وهذا علاج يعمل مع أي نموذج: **لغة واحدة يلتقي فيها الجميع**.\n\n- كل قطعة عربية يُضاف لها سطر إنجليزي تُوجد به. يُكتب مرة واحدة، حين تتغير القطعة.\n- والسؤال العربي يُبحث به مرتين: كما هو، وبالإنجليزية.\n\nقسنا الخطوتين، كل واحدة وحدها ثم معاً. في كم سؤال كانت القطعة بين أول ثلاث:\n\n| | كل الأسئلة (70) | عربي وصفحته عربية (6) | عبر اللغتين (6) |\n|---|---|---|---|\n| بلا ترجمة | 60 | 6 | 1 |\n| السؤال فقط | 60 | 4 | 3 |\n| القطع فقط | 63 | 6 | 4 |\n| الاثنان | **65** | **6** | **6** |\n\nانظر إلى السطر الثاني: ترجمة السؤال وحدها أضرّت بالعربي، لأن السؤال الإنجليزي جلب صفحات إنجليزية دفعت الصفحة العربية إلى الخلف. نصف العلاج قد يكون أسوأ من لا شيء.\n\nوالترجمة من `qwen2.5:3b`، نموذج صغير في حاسوبك، وفيها أخطاء. في المثال صارت «رخصة الرافعة» مفتاحاً. لا بأس: **السطر يجد، ولا يجيب**. من يجيب يقرأ النص الأصلي. والأسطر في ملف `english.json`، يفتحه إنسان ويصحّحه.\n\n(ولم يصلح العكس: ترجمة هذا النموذج إلى العربية خلطت فيها حروف صينية.)',
        'Our embedding model was made for English. It compares Arabic with Arabic well, but it is no bridge between the two. There are models for many languages, such as `bge-m3` and `qwen3-embedding`. We have not tried them here, so measure them with your own questions. This cure works with any model: **one language in which all of them meet**.\n\n- Each Arabic piece gets a line in English to be found by. It is written once, when the piece changes.\n- And an Arabic question is used twice for the search: as it is, and in English.\n\nWe measured the two steps, each alone and then together. For how many questions was the piece one of the first three?\n\n| | All questions (70) | Arabic, and so is the page (6) | Across the languages (6) |\n|---|---|---|---|\n| No translation | 60 | 6 | 1 |\n| The question only | 60 | 4 | 3 |\n| The pieces only | 63 | 6 | 4 |\n| Both | **65** | **6** | **6** |\n\nLook at the second line: to translate the question alone did harm to the Arabic ones, as the English question brought in English pages, and they pushed the Arabic page back. Half of a cure can be worse than none.\n\nThe translations come from `qwen2.5:3b`, a small model on your own computer, and they have mistakes. In the example the licence for the forklift has become a key. That is all right: **the line finds, and does not answer**. Whoever answers reads the original. And the lines are in a file, `english.json`, which a person can open and correct.\n\n(The other way round did not work: when this model translated into Arabic, there were Chinese letters in it.)'),
      `# One language in the index: an Arabic piece gets an English line. It is found by that line, and nobody reads an answer from it
import re
import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE pieces (id INTEGER PRIMARY KEY, place TEXT, text TEXT);                               -- what is read
CREATE VIRTUAL TABLE texts USING fts5 (piece UNINDEXED, body, tokenize = 'porter unicode61');      -- what a piece is found by: one text or more
""")
PIECES = [
    ("الرافعة", "لا يقود الرافعة إلا من معه رخصتها. ولا يقف أحد تحت حمل مرفوع."),
    ("الزيارة", "يزور الفني كل مقهى مرة في الشهر. ويبدّل مرشّح الماء كل ثلاثة أشهر."),
]
# These lines are from qwen2.5:3b, as it wrote them. They are kept in english.json, where a person can correct them
ENGLISH = {
    "الرافعة": "The lift may only be operated by the person with the key. No one may stand under a raised load.",
    "الزيارة": "The technician visits each coffee shop once a month. The water filter is changed every three months.",
}
for id, (place, text) in enumerate(PIECES, start=1):
    db.execute("INSERT INTO pieces VALUES (?, ?, ?)", (id, place, text))
    db.execute("INSERT INTO texts VALUES (?, ?)", (id, f"{place}\\n{text}"))

def search(question):
    asked = " OR ".join(f'"{word}"' for word in re.findall(r"\\w+", question))
    return db.execute("""SELECT pieces.text, body FROM texts JOIN pieces ON pieces.id = piece
                         WHERE texts MATCH ? ORDER BY bm25(texts) LIMIT 1""", (asked,)).fetchall()

question = "Who operates the lift?"
print("before:", search(question))
for id, (place, _) in enumerate(PIECES, start=1):
    db.execute("INSERT INTO texts VALUES (?, ?)", (id, ENGLISH[place]))
for text, body in search(question):
    print("found by:", body)
    print("to read: ", text)`,
      B('أعطوا النموذج الذي يجيب السطر الإنجليزي بدل النص العربي، لأنه «يفهم الإنجليزية أكثر». فأجاب: «من معه مفتاح الرافعة يقودها». والقاعدة الأصلية تشترط رخصة. وكان المفتاح معلّقاً بجانب الباب.', 'They gave the English line to the model that answers, in place of the Arabic text, as “it understands English better”. It said: “Who has the key may drive the forklift.” The real rule asks for a licence. And the key hung next to the door.'), { run: 1 }),
    L(B('إصلاحات مشهورة: جرّب ثم صدّق', 'Famous repairs: try first, and then believe'),
      B('في كل مقالة عن هذا الموضوع إصلاحات جاهزة. جرّبنا أربعة منها بـ `qwen2.5:3b`، وبالأسئلة السبعين نفسها. في كم سؤال كانت القطعة الصحيحة هي الأولى، وفي كم كانت بين أول خمس؟\n\n| الإصلاح | الأولى: قبل | بعد | أول 5: قبل | بعد | ثوانٍ لكل سؤال |\n|---|---|---|---|---|---|\n| السؤال مكتوب من جديد | 49 | 47 | 63 | 62 | 0.4 |\n| جواب متخيّل | 49 | 45 | 63 | 60 | 0.8 |\n| السؤال مقسّم | 48 | 49 | 69 | 67 | 0.9 |\n| قارئ ثانٍ | 48 | **53** | 69 | 69 | 1.6 |\n\n(جُرّب الأولان على البحث بالمعنى وحده، والأخيران على البحث كله. وبحثنا كل مرة بالسؤال الأصلي أيضاً، فبدونه كانت النتائج أسوأ.)\n\n- **اكتب السؤال من جديد** بكلمات الدليل. يساعد من كتب جملة غامضة: «أحد يحتاج إلى مال قبل آخر الشهر» صعدت قطعته من المكان 4 إلى 2. ويضر السؤال الذي فيه رمز: E11 نزلت من 2 إلى 4.\n- **اكتب جواباً متخيّلاً، وابحث به.** الجواب يشبه الصفحة أكثر من السؤال. لكن النموذج الصغير تخيّل مبالغ وهاتفاً ودولارات، فابتعد. ولا تُظهر هذا الجواب لأحد أبداً.\n- **قسّم السؤال** الذي يطلب شيئين. قسّم النموذج 25 سؤالاً، وأكثرها يطلب شيئاً واحداً. وحتى سؤال فيه شيئان حقاً، «كم التوصيل، وهل يدفع العميل عند الباب؟»، نزل من المكان 5 إلى 8.\n- **قارئ ثانٍ (reranker):** يأتي البحث بعشر قطع، ويقرؤها نموذج مع السؤال ويرتّبها. رفع 13 سؤالاً وأنزل 7.\n\nالقارئ الثاني وحده بدا أفضل. هل 13 مقابل 7 تحسّن أم حظ؟ نعرف الجواب في اليوم الخامس. ومع ذلك **ليس في `find.py`**. انظر إلى العمود الأخير من النتائج: بين أول خمس لم يتغير شيء. والنموذج الذي يجيب يقرأ الخمس كلها، فلا ندفع ثانية ونصفاً من أجل ترتيب داخلها. يستحق ثمنه حين يرى الناس نتيجة واحدة، أو حين تأتي بخمسين قطعة ولا يُقرأ منها إلا خمس. وهناك نماذج صُنعت لهذا العمل وحده، مثل `rerank-3`، ولم نجرّبها.\n\nوالمثال هو القارئ الثاني بأجوبته الحقيقية: سؤالان أصلحهما، وسؤال أفسده. وانظر كيف تُستعمل إجابته: **ما سمّاه يأتي أولاً، ثم الباقي كما كان.** فلا تضيع قطعة، ولو كتب رقماً غير موجود.\n\n**ترتيب العمل:** أصلح النص والقطع أولاً، ثم اجمع الطريقتين، ثم قِس إصلاحاً واحداً كل مرة. كل إصلاح يطلب من نموذج شيئاً يضيف ثمناً وتأخيراً ومكاناً جديداً للخطأ.',
        'Every article on this subject has repairs ready for you. We tried four of them with `qwen2.5:3b`, and with the same seventy questions. For how many was the right piece the first one, and for how many was it one of the first five?\n\n| The repair | First: before | After | First 5: before | After | Seconds for a question |\n|---|---|---|---|---|---|\n| The question written again | 49 | 47 | 63 | 62 | 0.4 |\n| An imagined answer | 49 | 45 | 63 | 60 | 0.8 |\n| The question split | 48 | 49 | 69 | 67 | 0.9 |\n| A second reader | 48 | **53** | 69 | 69 | 1.6 |\n\n(The first two were tried with the search by meaning alone, and the last two with the whole search. We always searched with the original question too: without it the results were worse.)\n\n- **Write the question again** in the words of the handbook. It helps somebody who wrote a vague sentence: the piece for “Somebody needs money before the end of the month” went up from place 4 to 2. It harms a question with a code: E11 went down from 2 to 4.\n- **Write an imagined answer, and search with that.** An answer looks more like the page than a question does. But the small model imagined amounts, a phone number and dollars, and moved away. And never show this answer to anybody.\n- **Split a question** that asks for two things. The model split 25 questions, and most of them ask for one thing. And even one that really has two, “What does delivery cost, and can the customer pay at the door?”, went down from place 5 to 8.\n- **A second reader (a reranker):** the search brings ten pieces, and a model reads them with the question and sorts them. It moved 13 questions up and 7 down.\n\nOnly the second reader looked better. Is 13 against 7 a real gain, or luck? Day 5 has the answer. And still **it is not in `find.py`**. Look at the last column of the results: among the first five nothing has changed. The model that answers reads all five, so we do not pay a second and a half for the order inside them. It is worth its price if people see one result only, or if you bring fifty pieces and only five are read. There are models that were made for this work alone, such as `rerank-3`, and we have not tried them.\n\nThe example is the second reader with its real answers: two questions that it repaired, and one that it spoiled. And look how its answer is used: **what it has named comes first, and then the rest as it was.** So no piece gets lost, even if it writes a number that does not exist.\n\n**The order of work:** repair the text and the pieces first, then bring the two ways together, and then measure one repair at a time. Each repair that asks a model for something adds a price, a delay, and a new place for mistakes.'),
      `# A second reader: a model reads the question and the ten pieces, and says which ones answer it. It sorts, and throws nothing away
def second(found, read, most=10):
    """What the reader has named comes first, and then all the rest in its old order."""
    shown = found[:most]
    try:
        named = read(shown)
    except ConnectionError as error:
        print(f"  (no second reader: {error})")
        return found
    first = [shown[number - 1] for number in dict.fromkeys(named) if 1 <= number <= len(shown)]
    return first + [name for name in found if name not in first]

# What our search by meaning found, and the numbers that qwen2.5:3b gave when it had read the ten pieces
TRIALS = [
    ("Somebody needs money before the end of the month", "an advance", [4],
        ["counting", "how the money goes back", "the till", "an advance", "on the shelf", "a complaint", "in the morning"]),
    ("The customer sent a screenshot of the transfer. Do we send the goods?", "by transfer", [3, 1],
        ["what the customer does", "a complaint", "by transfer", "what we do", "at the door", "recall", "the way back"]),
    ("The lights went out. Is the milk still good?", "milk and cake", [2, 7],
        ["milk and cake", "the fridge", "the till", "code E04", "code E11", "recall", "code E15"]),
]
for question, right, answer, found in TRIALS:
    after = second(found, lambda pieces: answer)
    print(f"{question}\\n  the right piece: place {found.index(right) + 1}, and then {after.index(right) + 1}")

def off(pieces):
    raise ConnectionError("Ollama is down")

print("\\nAnd on a bad day:")
found = TRIALS[0][3]
print("  a number that does not exist:", second(found, lambda pieces: [99, 4])[:2])
print("  the list is as it was:", second(found, off) == found)`,
      B('قرأ فريق أن «الجواب المتخيّل» يرفع النتائج، فأضافه في يوم واحد بلا قياس. صار كل سؤال أبطأ بثانية. وبعد شهر قاسوا: كان البحث قبله أفضل. الأرقام في المقالة كانت صحيحة، لنصوص أخرى ونموذج آخر.', 'A team read that “imagined answers” improve the results, and added them in one day, without measuring. Each question became a second slower. A month later they measured: the search had been better before. The numbers in the article were right, for other texts and another model.'), { run: 1 })
  ],
  practice: [
    P('في المثال الأول احذف `porter ` من `tokenize`.', 'In the first example take `porter ` out of `tokenize`.', 'لم يعد سؤال `My grinder makes a noise` يجد شيئاً: في الصفحة `Grinders`، وهي الآن كلمة أخرى.', '`My grinder makes a noise` finds nothing any more: the page says `Grinders`, and that is another word now.'),
    P('في المثال الثاني اجعل اليوم `"2027-03-01"`.', 'In the second example make the day `"2027-03-01"`.', 'تظهر `price list 2027` وتختفي `price list 2026`، ولم يغيّر أحد شيئاً في ذلك الصباح. وعند `after` تبقى سارة بلا نتيجة.', '`price list 2027` appears and `price list 2026` is gone, and nobody had to change anything that morning. With `after`, Sara still gets nothing.'),
    P('في المثال الثالث اجعل `k=1`.', 'In the third example make it `k=1`.', 'يصعد جواب السؤال الثالث من المكان 3 إلى 2: كلما صغر `k` زاد وزن المكان الأول في أي قائمة. جرّب `k=1000`: لا يتغير شيء هنا.', 'The answer to the third question goes up from place 3 to 2: the smaller `k` is, the more the first place in any list counts. Try `k=1000`: nothing changes here.'),
    P('في المثال الرابع اسأل بالعربية: `question = "الرافعة"`، ثم `question = "الرافعه"` بالهاء.', 'In the fourth example ask in Arabic: `question = "الرافعة"`, and then `question = "الرافعه"`, as many people spell it.', 'الأول يجد القطعة بنصها العربي، قبل السطر الإنجليزي وبعده. والثاني يطبع `before: []` ولا شيء بعده: هي كلمة أخرى هنا. في `store.py` تجعلهما `fold` كلمة واحدة.', 'The first one finds the piece by its Arabic text, before the English line and after it. The second one prints `before: []` and nothing more: it is another word here. In `store.py` it is `fold` that makes them one.'),
    P('ضع `chat.py` و`find.py` و`english.py` بجانب ملفات الأمس، ونفّذ `ollama pull qwen2.5:3b`، ثم `python english.py` ثم `python find.py`.', 'Put `chat.py`, `find.py` and `english.py` next to the files of yesterday, run `ollama pull qwen2.5:3b`, and then `python english.py` and `python find.py`.', 'يطبع `english.py` ‏12 سطراً جديداً و89 نصاً. ثم يجد `find.py` لكلمة `voucher` بطاقة الهدايا أولاً، ولـ`E11` رمزه أولاً. والسؤال الثالث لا يجد ثمن الكيلو: هو للمديرين، و`find.py` يبحث لـ`everyone`.', '`english.py` prints 12 new lines and 89 texts. Then `find.py` finds the gift card first for a `voucher`, and for `E11` its own code first. The third question does not find the price for a kilogram: that page is for managers, and `find.py` searches for `everyone`.'),
    P('افتح `english.json` وصحّح سطراً خاطئاً. ثم احذف `store.db` وشغّل `english.py` مرة أخرى.', 'Open `english.json` and correct a line that is wrong. Then delete `store.db`, and run `english.py` again.', 'تُبنى قاعدة البيانات كلها من جديد، ولا يُسأل النموذج شيئاً: الأسطر من ملفك، والأرقام من `numbers.db` إلا رقم السطر الذي صحّحته.', 'The whole database is built again, and the model is not asked for anything: the lines come from your file, and the numbers from `numbers.db`, except for the line that you have corrected.')
  ],
  drills: [
    D(B('اكتب `asked(question, empty)`: تحوّل سؤالاً إلى ما يفهمه FTS5. الكلمات بحروف صغيرة، بلا ما في `empty`، وكل كلمة مرة واحدة بين علامتي تنصيص، وبينها ` OR `. وإن لم تبق كلمة فأعد `""`.', 'Write `asked(question, empty)`: it turns a question into something that FTS5 understands. The words are in lower case and without those in `empty`, each word stands once and in quotes, and ` OR ` is between them. If no word is left, return `""`.'),
      `def asked(question, empty):
    return " OR ".join(question.split())`,
      { test: `import sqlite3
empty = {"what", "does", "the", "is", "a", "or", "not"}
assert asked("What does E11 mean?", empty) == '"e11" OR "mean"', asked("What does E11 mean?", empty)
assert asked('The "blue" light, the BLUE light!', empty) == '"blue" OR "light"', "each word once"
assert asked("What is the?", empty) == ""
assert asked("كم يوماً؟", empty) == '"كم" OR "يوماً"', asked("كم يوماً؟", empty)
db = sqlite3.connect(":memory:")
db.execute("CREATE VIRTUAL TABLE t USING fts5 (body)")
db.execute("INSERT INTO t VALUES ('near the door')")
for question in ("Is it NEAR (the door)?", "door AND", "a* OR b:c -door", "it's 50% off; DROP TABLE"):
    db.execute("SELECT * FROM t WHERE t MATCH ?", (asked(question, empty),)).fetchall()
assert db.execute("SELECT count(*) FROM t WHERE t MATCH ?", (asked("NEAR what?", empty),)).fetchone() == (1,), "near is a word here, and no command"` },
      [B('`re.findall(r"\\w+", question.casefold())` لا تأخذ علامات. لكن تشكيل «يوماً» ليس من `\\w`، فأضف مداه: `[\\w\\u064B-\\u0652]+`.', '`re.findall(r"\\w+", question.casefold())` takes no signs. But the small marks of Arabic are not in `\\w`, so add their range: `[\\w\\u064B-\\u0652]+`.'), B('`dict.fromkeys(…)` تحذف المكرر وتحفظ الترتيب.', '`dict.fromkeys(…)` takes out repeats and keeps the order.')],
      `import re

def asked(question, empty):
    words = [word for word in re.findall(r"[\\w\\u064B-\\u0652]+", question.casefold()) if word not in empty]
    return " OR ".join(f'"{word}"' for word in dict.fromkeys(words))`),
    D(B('اكتب `readable(pages, groups, day)`: ‏`pages` قائمة قواميس فيها `name` و`for` و`from` و`replaces`. أعد أسماء الصفحات التي يحق للمجموعات أن تقرأها، وبدأت في `day` أو قبله، ولم تحلّ محلها صفحة بدأت. التواريخ نصوص مثل `"2027-02-01"`. والصفحة التي لا يقرأها السائل تُخفي القديمة أيضاً.', 'Write `readable(pages, groups, day)`: `pages` is a list of dictionaries with `name`, `for`, `from` and `replaces`. Return the names of the pages that the groups may read, that began on `day` or before it, and that were not replaced by a page that has begun. Dates are texts such as `"2027-02-01"`. A page that this person may not read still hides the old one.'),
      `def readable(pages, groups, day):
    return [page["name"] for page in pages if page["for"] in groups]`,
      { test: `pages = [
    {"name": "returns-2025", "for": "everyone", "from": "2025-01-15", "replaces": ""},
    {"name": "returns-2026", "for": "everyone", "from": "2026-09-01", "replaces": "returns-2025"},
    {"name": "returns-2027", "for": "everyone", "from": "2027-03-01", "replaces": "returns-2026"},
    {"name": "prices", "for": "everyone", "from": "2026-01-01", "replaces": ""},
    {"name": "prices-new", "for": "managers", "from": "2026-06-01", "replaces": "prices"},
]
assert readable(pages, {"everyone"}, "2027-02-01") == ["returns-2026"], readable(pages, {"everyone"}, "2027-02-01")
assert readable(pages, {"everyone"}, "2027-03-01") == ["returns-2027"], "it begins on that day"
assert readable(pages, {"everyone", "managers"}, "2026-08-31") == ["returns-2025", "prices-new"]
assert readable(pages, {"everyone"}, "2026-02-01") == ["returns-2025", "prices"]
assert readable(pages, set(), "2027-02-01") == [], "nobody has signed in"
assert readable(pages, {"everyone"}, "2024-01-01") == []` },
      [B('أولاً مجموعة ما حلّ محله غيره: `{page["replaces"] for page in pages if page["from"] <= day}`.', 'First the set of what was replaced: `{page["replaces"] for page in pages if page["from"] <= day}`.'), B('هذه المجموعة لا تسأل عن الحقوق: القديم لم يعد صحيحاً لأحد.', 'That set does not ask about rights: what is old is no longer true for anybody.')],
      `def readable(pages, groups, day):
    replaced = {page["replaces"] for page in pages if page["from"] <= day}
    return [page["name"] for page in pages if page["for"] in groups and page["from"] <= day and page["name"] not in replaced]`),
    D(B('اكتب `merge(*lists, k=60)`: تجمع القوائم بالأماكن، وتعيد الأسماء من الأعلى إلى الأدنى. الاسم المكرر في قائمة واحدة يُحسب بأول مكان له. وعند التساوي يسبق من كان مكانه أفضل في أي قائمة، ثم الترتيب الأبجدي.', 'Write `merge(*lists, k=60)`: it brings the lists together by the places in them, and returns the names from the highest to the lowest. A name that stands twice in one list counts with its first place. If two are equal, the one with the better place in any list comes first, and then the alphabetical order counts.'),
      `def merge(*lists, k=60):
    return list(dict.fromkeys(name for found in lists for name in found))`,
      { test: `assert merge(["a", "b", "c"], ["c", "a", "d"]) == ["a", "c", "b", "d"], merge(["a", "b", "c"], ["c", "a", "d"])
assert merge(["x", "y"], []) == ["x", "y"], "the model is off, and one list is left"
assert merge() == []
assert merge(["b"], ["a"]) == ["a", "b"], "equal points and equal places"
assert merge(["p", "q", "p", "p"], ["q", "p"]) == ["p", "q"], "twice in one list must not count twice"
assert merge(["one", "two", "three"], ["four", "two", "five"])[0] == "two", "second in both beats first in one"
assert merge(["a", "m"], ["b", "m"], k=0)[:2] == ["m", "a"] or merge(["a", "m"], ["b", "m"], k=0) == ["a", "b", "m"]
assert merge(["a"] + ["f"] * 3 + ["z"], ["z"]) [0] == "z"` },
      [B('`enumerate(dict.fromkeys(found), start=1)` تعطي الأماكن بلا تكرار.', '`enumerate(dict.fromkeys(found), start=1)` gives the places without repeats.'), B('احفظ قاموسين: النقاط، وأفضل مكان. ثم المفتاح `(-points[name], best[name], name)`.', 'Keep two dictionaries: the points, and the best place. Then the key is `(-points[name], best[name], name)`.')],
      `def merge(*lists, k=60):
    points, best = {}, {}
    for found in lists:
        for place, name in enumerate(dict.fromkeys(found), start=1):
            points[name] = points.get(name, 0) + 1 / (k + place)
            best[name] = min(best.get(name, place), place)
    return sorted(points, key=lambda name: (-points[name], best[name], name))`),
    D(B('اكتب `codes(question)`: قائمة الأسماء التي فيها حرف إنجليزي ورقم معاً، بحروف كبيرة، مرة لكل منها، وبالترتيب. ‏`E-11` و`E 11` يكتبهما الناس أيضاً: حرف واحد أو حرفان، ثم شرطة أو مسافة، ثم رقمان أو أكثر. هذا يصير `E11`.', 'Write `codes(question)`: a list of the names that have an English letter and a digit in them, in capital letters, each once, and in their order. People also write `E-11` and `E 11`: one or two letters, then a hyphen or a space, and then two digits or more. This becomes `E11`.'),
      `def codes(question):
    return [word for word in question.split() if word.isalnum()]`,
      { test: `assert codes("The screen says E11") == ["E11"]
assert codes("e-11 again, and then E 15!") == ["E11", "E15"], codes("e-11 again, and then E 15!")
assert codes("Run C2, then c2 once more") == ["C2"], codes("Run C2, then c2 once more")
assert codes("Where is BR1023?") == ["BR1023"]
assert codes("We have 200 cups and 3 bags") == [], codes("We have 200 cups and 3 bags")
assert codes("Is delivery free for 220 SAR?") == []
assert codes("الشاشة تقول E40") == ["E40"]
assert codes("I paid on 12 May") == [] and codes("") == [], codes("I paid on 12 May")
assert codes("He is at 45 King Road") == [], codes("He is at 45 King Road")` },
      [B('صِل أولاً ما كُتب مفرّقاً: `re.sub(r"\\b([A-Za-z]{1,2})[- ](\\d{2,})\\b", r"\\1\\2", question)`. لكن `at 45` تشبهه: اشترط للمسافة حرفاً واحداً.', 'First join what was written apart: `re.sub(r"\\b([A-Za-z]{1,2})[- ](\\d{2,})\\b", r"\\1\\2", question)`. But `at 45` looks the same: with a space, allow one letter only.'), B('ثم `re.findall(r"\\b(?=\\w*[A-Za-z])(?=\\w*\\d)\\w+", …)` و`dict.fromkeys`.', 'Then `re.findall(r"\\b(?=\\w*[A-Za-z])(?=\\w*\\d)\\w+", …)`, and `dict.fromkeys`.')],
      `import re

def codes(question):
    joined = re.sub(r"\\b([A-Za-z]{1,2})-(\\d{2,})\\b", r"\\1\\2", question)
    joined = re.sub(r"\\b([A-Za-z]) (\\d{2,})\\b", r"\\1\\2", joined)
    return list(dict.fromkeys(word.upper() for word in re.findall(r"\\b(?=\\w*[A-Za-z])(?=\\w*\\d)\\w+", joined)))`),
    D(B('اكتب `second(found, read, most=10)`: قارئ ثانٍ. ‏`read(pieces)` تأخذ أول `most` من `found`، وتعيد أرقامها (من 1) والأفضل أولاً. ما سمّاه القارئ يأتي أولاً، ثم كل الباقي بترتيبه القديم. رقم غير موجود أو مكرر لا يُحسب. وإن رمت `read` أي `Exception` فالقائمة كما كانت. ولا تسأله عن قطعة واحدة أو قائمة فارغة.', 'Write `second(found, read, most=10)`: a second reader. `read(pieces)` gets the first `most` of `found`, and returns their numbers (from 1), the best first. What the reader has named comes first, and then all the rest in its old order. A number that does not exist, or that comes again, does not count. If `read` raises any `Exception`, the list stays as it was. Do not ask it about a single piece, or an empty list.'),
      `def second(found, read, most=10):
    return [found[number - 1] for number in read(found[:most])]`,
      { test: `seen = []
def reader(*numbers):
    def read(pieces):
        seen.append(list(pieces))
        return list(numbers)
    return read
assert second(["a", "b", "c", "d"], reader(3, 1)) == ["c", "a", "b", "d"]
assert second(["a", "b", "c", "d"], reader(4), most=2) == ["a", "b", "c", "d"] and seen[-1] == ["a", "b"], "it has seen two pieces only"
assert second(["a", "b", "c"], reader(2, 2, 0, -1, 99)) == ["b", "a", "c"], second(["a", "b", "c"], reader(2, 2, 0, -1, 99))
assert second(["a", "b"], reader()) == ["a", "b"]
def off(pieces):
    raise ConnectionError("the model is off")
assert second(["a", "b"], off) == ["a", "b"], "a search without the second reader is still a search"
before = len(seen)
assert second(["a"], reader(1)) == ["a"] and second([], reader(1)) == [] and len(seen) == before, "nothing to sort"` },
      [B('الرقم صحيح إن كان `1 <= number <= len(shown)`، و`shown = found[:most]`.', 'A number is right if `1 <= number <= len(shown)`, with `shown = found[:most]`.'), B('اجمع الأرقام، ثم الباقي: `first + [number for number in range(1, len(found) + 1) if number not in first]`.', 'Work with numbers, and then add the rest: `first + [number for number in range(1, len(found) + 1) if number not in first]`.')],
      `def second(found, read, most=10):
    shown = found[:most]
    if len(shown) < 2:
        return list(found)
    try:
        numbers = read(shown)
    except Exception:
        return list(found)
    first = [number for number in dict.fromkeys(numbers) if 1 <= number <= len(shown)]
    return [found[number - 1] for number in first + [number for number in range(1, len(found) + 1) if number not in first]]`)
  ],
  code: [
    C(B('`chat.py`: باب واحد إلى نموذج المحادثة في حاسوبك', '`chat.py`: one door to the chat model on your computer'), `"""chat.py: one door to a chat model on your own computer. Its answer has the shape that you asked for, or there is an error."""
import json
from typing import Any

import httpx


class NoModel(Exception):
    """There is no answer that we can use."""


class Chat:
    def __init__(self, model: str = "qwen2.5:3b", url: str = "http://127.0.0.1:11434", wire: httpx.Client | None = None) -> None:
        self.model = model
        self.wire = wire or httpx.Client(base_url=url, timeout=120)

    def ask(self, rules: str, text: str, shape: dict[str, Any], most: int = 400) -> dict[str, Any]:
        """\`shape\` is a JSON schema, and \`most\` the largest number of tokens for the answer."""
        request = {"model": self.model, "stream": False, "format": shape, "options": {"temperature": 0, "num_predict": most, "num_ctx": 8192},
                   "messages": [{"role": "system", "content": rules}, {"role": "user", "content": text}]}
        try:
            answer = self.wire.post("/api/chat", json=request)
        except httpx.TransportError as error:
            raise NoModel(f"Ollama does not answer ({type(error).__name__}). Is it running?") from error
        if answer.is_error:
            raise NoModel(f"{answer.status_code}: {answer.text[:200]}")
        done = answer.json()
        if done.get("done_reason") == "length":
            raise NoModel(f"the answer was longer than {most} tokens, and was cut off")      # half a JSON is no answer
        return json.loads(done["message"]["content"])`, { show: 1 }),
    C(B('`find.py`: القطع التي يحق لهذا السائل أن يقرأها، الأفضل أولاً', '`find.py`: the pieces that this person may read, the best first'), `"""find.py: the pieces that may hold the answer, for one person on one day. By words, by meaning, and the lists made into one."""
import json
import re
import sqlite3
from collections.abc import Collection, Sequence
from dataclasses import dataclass
from datetime import date
from typing import NamedTuple

import numpy as np

from meaning import Meaning, NoMeaning
from store import fold

ALLOWED = """pages.readers IN (SELECT value FROM json_each(:groups)) AND pages.since <= :day
  AND pages.name NOT IN (SELECT replaces FROM pages WHERE since <= :day)"""    # may be read, is in force on that day, and is not replaced
EMPTY = frozenset("""a an and are at be been by can could did do does for from get had has have he her his how i if in is it its many me much my no not of
off on or our out she should so that the their them then there they this to us was we what when where which who whom why will with would you your
في من على الى عن مع هل ما ماذا متى كم اين كيف اي هو هي هذا هذه ان او لا لم كل عند حتى انا نحن""".split())


class Found(NamedTuple):
    id: int
    page: str
    place: str
    text: str
    since: str
    author: str                                                                 # "" is one of us


@dataclass
class Find:
    db: sqlite3.Connection
    meaning: Meaning | None
    groups: Collection[str]                                                     # who asks belongs to the search: there is no search without it
    day: date

    def by_words(self, question: str, most: int = 20) -> list[int]:
        return self._match([word for word in re.findall(r"\\w+", fold(question)) if word not in EMPTY], " OR ")[:most]

    def by_code(self, question: str) -> list[int]:
        """E11, C2, BR1023: a word with letters and digits is a name. It is there, or it is not."""
        return self._match(re.findall(r"\\b(?=\\w*[a-z])(?=\\w*\\d)\\w+", fold(question)), " AND ")

    def by_meaning(self, question: str, most: int = 20) -> list[int]:
        if not self.meaning:
            return []
        rows = self._rows("""SELECT piece, vector FROM texts JOIN pieces ON pieces.id = piece JOIN pages ON pages.name = page
                             WHERE model = :model AND {}""", model=self.meaning.model)      # the numbers of two models cannot be compared
        if not rows:
            return []
        table = np.frombuffer(b"".join(vector for _, vector in rows), dtype="float32").reshape(len(rows), -1)
        near = table @ self.meaning.question(question)
        return list(dict.fromkeys(rows[n][0] for n in np.argsort(-near, stable=True)))[:most]

    def both(self, *questions: str, most: int = 5) -> list[Found]:
        """One question, or the same one in several ways. What has the code comes first."""
        exact = {id for question in questions for id in self.by_code(question)}
        lists = [self.by_words(question) for question in questions]
        try:
            lists += [self.by_meaning(question) for question in questions]
        except NoMeaning:
            pass                                                                # half a search is better than none
        return [self.piece(id) for id in sorted(merge(*lists), key=lambda id: id not in exact)[:most]]

    def piece(self, id: int) -> Found:
        return Found(*self.db.execute("""SELECT id, page, place, text, since, author FROM pieces JOIN pages ON name = page
                                         WHERE id = ?""", (id,)).fetchone())

    def _match(self, words: Sequence[str], between: str) -> list[int]:
        if not words:
            return []
        rows = self._rows("""SELECT piece FROM words JOIN texts ON texts.id = words.rowid JOIN pieces ON pieces.id = piece JOIN pages ON pages.name = page
                             WHERE words MATCH :asked AND {} ORDER BY bm25(words), piece""",
                          asked=between.join(f'"{word}"' for word in words))    # in quotes: a question is not a command of FTS5
        return list(dict.fromkeys(piece for piece, in rows))

    def _rows(self, query: str, **values: str) -> list[tuple]:
        return self.db.execute(query.format(ALLOWED), values | {"groups": json.dumps(sorted(self.groups)), "day": self.day.isoformat()}).fetchall()


def merge(*lists: Sequence[int], k: int = 60) -> list[int]:
    """By the places in the lists, and not by their scores, which have nothing to do with each other."""
    points: dict[int, float] = {}
    for found in lists:
        for place, id in enumerate(found, start=1):
            points[id] = points.get(id, 0) + 1 / (k + place)
    return sorted(points, key=points.__getitem__, reverse=True)


if __name__ == "__main__":
    from store import open_store

    find = Find(open_store("store.db"), Meaning(sqlite3.connect("numbers.db")), {"everyone"}, date.today())
    for question in ("How long can a voucher be used?", "The screen says E11", "What do we pay for a kilogram of Colombia?"):
        print(question)
        for found in find.both(question, most=3):
            print("   ", found.page, "|", found.place)`, { show: 1 }),
    C(B('`english.py`: سطر إنجليزي لكل قطعة عربية', '`english.py`: a line in English for each Arabic piece'), `"""english.py: one language in the index. An Arabic piece gets an English line to be found by. Nobody ever reads an answer from that line."""
import json
import re
import sqlite3
from pathlib import Path

from chat import Chat
from store import add_text

SHAPE = {"type": "object", "properties": {"text": {"type": "string"}}, "required": ["text"]}


def is_arabic(text: str) -> bool:
    return bool(re.search(r"[\\u0621-\\u064A]", text))


def to_english(chat: Chat, text: str) -> str:
    return chat.ask("Translate the text into English. Only the translation.", text, SHAPE)["text"]


def save(path: Path, lines: dict[str, str]) -> None:
    """All of it or nothing: half a file would stop every start after this one."""
    new = path.with_suffix(".new")
    new.write_text(json.dumps(lines, ensure_ascii=False, indent=1), encoding="utf-8")
    new.replace(path)


def add_english(db: sqlite3.Connection, chat: Chat, path: str | Path = "english.json") -> int:
    """The lines are kept in a file that a person can read and correct: {Arabic: English}."""
    path = Path(path)
    lines = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {}
    due = db.execute("SELECT id, place || char(10) || text FROM pieces WHERE id NOT IN (SELECT piece FROM texts GROUP BY piece HAVING count(*) > 1)")
    due = [(id, text) for id, text in due if is_arabic(text)]
    for id, text in due:
        if text not in lines:
            lines[text] = to_english(chat, text)
            save(path, lines)
        db.execute("BEGIN IMMEDIATE")
        add_text(db, id, lines[text])
        db.execute("COMMIT")
    return len(due)


if __name__ == "__main__":
    from meaning import Meaning
    from store import fill, mirror, open_store

    store = open_store("store.db")
    mirror(store, "handbook")
    print("new English lines:", add_english(store, Chat()))
    print("texts that got their numbers:", fill(store, Meaning(sqlite3.connect("numbers.db"))))`, { show: 1 })
  ],
  words: [
    W('full-text search', 'بحث بالكلمات نفسها، بفهرس يعرف أين كل كلمة', 'a search by the words themselves, with an index that knows where each word stands', 'Full-text search finds E11 at once.'),
    W('hybrid search', 'بحث يجمع الكلمات والمعنى', 'a search that uses both words and meaning', 'Hybrid search found 64 of 70 among the first five.'),
    W('rank fusion', 'جمع قوائم مرتبة بالمكان فيها، لا بدرجاتها', 'bringing sorted lists together by place, and not by score', 'Rank fusion does not care what the scores mean.'),
    W('reranker', 'نموذج يقرأ النتائج مع السؤال ويعيد ترتيبها', 'a model that reads the results with the question and sorts them again', 'The reranker made it better, and slower.'),
    W('pre-filter', 'شرط يُطبّق قبل اختيار أوائل النتائج', 'a condition that is applied before the first results are chosen', 'Access rights must be a pre-filter.'),
    W('stemming', 'رد الكلمة إلى أصلها قبل المقارنة', 'taking a word back to its stem before comparing', 'With stemming, grinder also finds grinders.')
  ],
  read: [
    R('SQLite: FTS5', 'https://www.sqlite.org/fts5.html', 'صفحة طويلة. اقرأ الجزء 3 (كيف تُكتب الأسئلة)، والجزء عن `bm25()`.', 'A long page. Read part 3 (how queries are written), and the part on `bm25()`.'),
    R('Voyage AI: Rerankers', 'https://docs.voyageai.com/docs/reranker', 'نموذج صُنع للترتيب وحده. انظر إلى الطلب والجواب، وإلى حد عدد القطع.', 'A model that was made for sorting alone. Look at the request and the answer, and at the limit for the number of pieces.')
  ],
  challenge: B('اكتب عشرة أسئلة عن الدليل بكلماتك، ثلاثة منها بالعربية وواحد فيه رمز، واكتب القطعة الصحيحة لكل منها قبل أن تبحث. ثم اطبع مكانها ثلاث مرات: في `by_words`، وفي `by_meaning`، وفي `both`. ابحث عن سؤال نفعه الجمع، وعن سؤال أضرّه. أي كلمة في السؤال كانت السبب؟ وهل تصلحها بإضافتها إلى `EMPTY`، أم تفسد بذلك سؤالاً آخر؟',
    'Write ten questions about the handbook in your own words, three of them in Arabic and one with a code, and write down the right piece for each before you search. Then print its place three times: in `by_words`, in `by_meaning` and in `both`. Look for a question that gained from bringing the lists together, and for one that lost. Which word of the question was the reason? Can you repair it by adding that word to `EMPTY`, or do you spoil another question with that?'),
  quiz: [
    Q(B('سأل سامي عن E11، فجاءت قطعة E04 أولاً في البحث بالمعنى. لماذا؟', 'Sami asked about E11, and the search by meaning gave the piece on E04 first. Why?'), [
      B('في المعنى هما شيء واحد: عطل في الآلة', 'by meaning they are one thing: a fault of the machine'),
      B('نموذج التضمين لا يقرأ الحروف الإنجليزية الكبيرة', 'the embedding model cannot read capital letters'),
      B('قطعة E04 أقصر، والنص القصير يسبق دائماً', 'the piece on E04 is shorter, and a short text always wins'),
      B('أرقام E11 لم تُحسب بعد، فغابت عن البحث', 'E11 has no numbers yet, so the search did not see it')
    ], B('الأرقام تقيس عمّ يتحدث النص، والرمز اسم لا موضوع. لذلك نبحث عن الرموز كما هي مكتوبة، ومن يحمل الرمز يتقدم.', 'The numbers measure what a text is about, and a code is a name and no subject. So we look for codes as they are written, and whoever has the code comes first.')),
    Q(B('يأخذ الكود أقرب ثلاث قطع، ثم يحذف ما لا يحق للسائل. تقول سارة: «البرنامج لا يجد صفحة أعرف أنها لي». ما العلاج؟', 'The code takes the nearest three pieces, and then removes those that the person may not read. Sara says: “It does not find a page that I know I may read.” What is the cure?'), [
      B('اجعل شرط الحق جزءاً من البحث نفسه', 'make the condition on rights a part of the search itself'),
      B('خذ عشر قطع بدل ثلاث، ثم احذف ما لا يحق', 'take ten pieces and not three, and then remove the others'),
      B('أظهر أسماء القطع المحذوفة بلا نصها', 'show the names of the removed pieces, without their text'),
      B('اكتب في قواعد النموذج أن يتجاهل الصفحات السرية', 'tell the model in its rules to ignore the secret pages')
    ], B('قد تكون العشر كلها للمديرين أيضاً، فالعدد يؤخر المشكلة ولا يحلها. وأسماء الصفحات خبر. والقواعد المكتوبة للنموذج ليست قفلاً.', 'All ten may be for managers too, so a larger number puts the problem off and does not solve it. Names of pages are news. And rules that are written for a model are no lock.')),
    Q(B('لماذا نجمع القائمتين بالأماكن، لا بالدرجات؟', 'Why do we bring the two lists together by places, and not by scores?'), [
      B('الدرجتان من عالمين، ولا معنى لجمعهما', 'the scores come from two worlds, and their sum means nothing'),
      B('المكان في القائمة أدق دائماً من الدرجة', 'a place in a list is always more exact than a score'),
      B('‏FTS5 يرتّب القطع، لكنه لا يعطي أي درجة', 'FTS5 sorts the pieces, but it gives no score at all'),
      B('جمع الدرجات أبطأ بكثير من جمع الأماكن', 'adding up scores takes far longer than adding up places')
    ], B('درجة `bm25` سالبة والأصغر أفضل، والتشابه بين 0 و1 غالباً والأكبر أفضل. والمكان أقل دقة في الحقيقة، لكنه يعني الشيء نفسه في القائمتين.', 'A score of `bm25` is negative and smaller is better, and a similarity is mostly between 0 and 1 and larger is better. A place is less exact in fact, but it means the same in both lists.')),
    Q(B(`ماذا يطبع هذا؟

\`\`\`python
points = {}
for found in (["a", "b", "c"], ["c", "b", "d"]):
    for place, name in enumerate(found, start=1):
        points[name] = points.get(name, 0) + 1 / (60 + place)
print(max(points, key=points.get))
\`\`\``, `What does this print?

\`\`\`python
points = {}
for found in (["a", "b", "c"], ["c", "b", "d"]):
    for place, name in enumerate(found, start=1):
        points[name] = points.get(name, 0) + 1 / (60 + place)
print(max(points, key=points.get))
\`\`\``), ['c', 'b', 'a', 'd'], B('‏c أول في قائمة وثالث في الأخرى: 1/61 + 1/63 = 0.03227. وb ثانٍ في الاثنتين: 2/62 = 0.03226، فسبقه c بشعرة. وa أول، لكن في قائمة واحدة، فله النصف تقريباً.', 'c is first in one list and third in the other: 1/61 + 1/63 = 0.03227. b is second in both: 2/62 = 0.03226, so c is ahead by a hair. a is first too, but in one list only, and has about half of that.'),
      `points = {}
for found in (["a", "b", "c"], ["c", "b", "d"]):
    for place, name in enumerate(found, start=1):
        points[name] = points.get(name, 0) + 1 / (60 + place)
print(max(points, key=points.get))`),
    Q(B('ترجم فريق السؤال العربي وحده، ولم يضف شيئاً إلى القطع. فنزلت القطع العربية التي كانت صحيحة. لماذا؟', 'A team translated the Arabic question only, and added nothing to the pieces. Arabic pieces that had been right went down. Why?'), [
      B('السؤال الإنجليزي جلب قطعاً إنجليزية سبقتها', 'the English question brought in English pieces, and they went ahead'),
      B('الترجمة حذفت كلمات من السؤال العربي الأصلي', 'the translation took words out of the Arabic question'),
      B('صار السؤال أطول مما يستطيع النموذج قراءته', 'the question became longer than the model can read'),
      B('نموذج التضمين لا يعرف من العربية شيئاً', 'the embedding model knows no Arabic at all')
    ], B('لكل قائمة صوت. قائمتان من السؤال الإنجليزي لا تعرفان القطعة العربية، فغلبتا. وحين صار لكل قطعة عربية سطر إنجليزي صوّتت القوائم الأربع لها.', 'Each list has a vote. The two lists of the English question do not know the Arabic piece, and they won. When each Arabic piece had a line in English, all four lists voted for it.')),
    Q(B('في فبراير كُتبت صفحة أسعار 2027، وفي رأسها `from: 2027-03-01` و`replaces: prices-2026`. ماذا تجد سارة اليوم؟', 'In February somebody wrote the page with the prices for 2027. Its head says `from: 2027-03-01` and `replaces: prices-2026`. What does Sara find today?'), [
      B('صفحة 2026، إلى أن يأتي أول مارس', 'the page for 2026, until the first of March'),
      B('الصفحتين معاً، ومع كل واحدة تاريخها', 'both pages, each of them with its date'),
      B('صفحة 2027، فهي الأحدث في المجلد', 'the page for 2027, as it is the newest in the folder'),
      B('لا شيء: واحدة أُلغيت، والأخرى لم تبدأ', 'nothing: one is replaced, and the other has not begun')
    ], B('شرط الإلغاء يسأل عن التاريخ أيضاً: `SELECT replaces FROM pages WHERE since <= :day`. وبلا هذا الجزء تختفي الصفحة القديمة يوم تُكتب الجديدة، ولا يبقى شيء حتى مارس.', 'The condition on what is replaced asks for the date too: `SELECT replaces FROM pages WHERE since <= :day`. Without that part the old page is gone on the day when the new one is written, and there is nothing until March.')),
    T(B('في `SELECT place FROM words WHERE words MATCH ? ORDER BY …`: ماذا تكتب بعد `ORDER BY` كي تأتي أفضل قطعة أولاً؟', 'In `SELECT place FROM words WHERE words MATCH ? ORDER BY …`: what do you write after `ORDER BY`, so that the best piece comes first?'), ['bm25(words)', 'rank', 'bm25(words) ASC', 'rank ASC', 'bm25(words) LIMIT 5', 'ORDER BY bm25(words)', 'ORDER BY rank'], B('‏`bm25(words)` رقم سالب، والأصغر أفضل، فالترتيب تصاعدي بلا `DESC`. ومن كتب `DESC` رأى أسوأ القطع أولاً. و`rank` في FTS5 عمود خفي فيه الرقم نفسه.', '`bm25(words)` is a negative number, and smaller is better, so the order is ascending and without `DESC`. With `DESC` the worst pieces come first. And `rank` is a hidden column of FTS5 with the same number.'), { sp: 0 },
      `import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE VIRTUAL TABLE words USING fts5 (place)")
db.executemany("INSERT INTO words VALUES (?)", [("coffee and tea and milk and cake and bread",), ("coffee",), ("tea",), ("milk",), ("coffee and tea",)])
by = lambda order: [place for place, in db.execute(f"SELECT place FROM words WHERE words MATCH 'coffee' ORDER BY {order}")]
print("bm25(words)" if by("bm25(words)")[0] == "coffee" == by("rank")[0] != by("bm25(words) DESC")[0] else "something else")`),
    T(B('أي كلمة تضعها بين الكلمات في سؤال FTS5 كي تكفي واحدة منها؟ اكتبها كما يفهمها.', 'Which word do you put between the words of a query for FTS5, so that one of them is enough? Write it as FTS5 understands it.'), ['OR', '"OR"', "'OR'", '" OR "', 'OR '], B('بحروف كبيرة: `or` الصغيرة كلمة عادية يبحث عنها FTS5 في النص. وإن لم تضع شيئاً بين الكلمات فالمعنى `AND`: يجب أن تكون كلها في القطعة.', 'In capital letters: a small `or` is a normal word, and FTS5 looks for it in the text. If there is nothing between the words, it means `AND`: all of them have to stand in the piece.'), { cs: 1 },
      `import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE VIRTUAL TABLE words USING fts5 (text)")
db.executemany("INSERT INTO words VALUES (?)", [("milk",), ("tea",), ("milk and tea",)])
count = lambda asked: db.execute("SELECT count(*) FROM words WHERE words MATCH ?", (asked,)).fetchone()[0]
print("OR" if (count("milk OR tea"), count("milk or tea"), count("milk tea")) == (3, 0, 1) else "something else")`),
    O(B('رتّب ما يحدث لسؤال واحد، من تسجيل الدخول إلى القطع الخمس.', 'Put in order what happens to one question, from the sign-in to the five pieces.'), [
      B('تسجيل الدخول يعطي مجموعات من يسأل', 'the sign-in gives the groups of the person who asks'),
      B('يبقى ما يحق له أن يقرأه، وما هو صحيح اليوم', 'what they may read, and what is true today, is kept'),
      B('بحث بالكلمات وبحث بالمعنى، ولكل منهما قائمة', 'a search by words and one by meaning, each with its list'),
      B('القائمتان تصيران واحدة، بالأماكن', 'the two lists become one, by the places in them'),
      B('ما فيه الرمز نفسه يتقدم', 'what has the very same code goes to the front'),
      B('تُؤخذ أول خمس قطع', 'the first five pieces are taken')
    ], B('الحق أولاً، كي لا يأخذ الممنوع مكاناً في قائمة. والرمز بعد الجمع، لأنه يغلب كل مكان. والقص إلى خمس في الآخر، وإلا ضاعت القطعة الصحيحة قبل أن تتقدم.', 'Rights come first, so that nothing forbidden takes a place in a list. The code comes after the lists are one, as it beats every place. And the cut to five comes last, or the right piece may be lost before it can go to the front.'))
  ]
};
