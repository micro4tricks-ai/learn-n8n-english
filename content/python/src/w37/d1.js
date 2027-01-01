// Python week 37, day 1 — meaning in numbers: an arrow with a direction and a length, an embedding model on your own computer, what these numbers do not say, paying once, and choosing a model with your own questions.
// Checked 2027-01-01 with Python 3.14.10, NumPy 2.4.6, httpx 0.28.1 and Ollama 0.40.19 with nomic-embed-text. The numbers in the examples come from that model (the first 128 of 768, one byte each); the table of pairs and the 64 questions were measured with our own handbook.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('المعنى في أرقام', 'Meaning in numbers'),
  goal: B('تحوّل النص إلى أرقام تقول عمّ يتحدث، فيجد صفحة «بطاقات الهدايا» من سأل عن «القسيمة». وتعرف ما لا تقوله هذه الأرقام، وتدفع ثمنها مرة واحدة، وتختار النموذج بأسئلتك أنت.',
    'You turn a text into numbers that say what it is about, so that somebody who asks about a “voucher” finds the page on gift cards. You know what these numbers do not say, you pay for them once, and you choose the model with questions of your own.'),
  learn: [
    L(B('سهم له اتجاه وطول', 'An arrow has a direction and a length'),
      B('لمتجر هدى دليل: ثلاثون صفحة عن الإرجاع والضمان والإجازات وأعطال الآلات. تبحث سارة فيه عن كلمة «voucher» فلا تجد شيئاً. الصفحة موجودة، لكن عنوانها «Gift cards». البحث يقارن حروفاً، وسارة تسأل عن معنى. هذا الأسبوع تبني برنامجاً يجد الصفحة، ثم يجيب منها، ويُري سارة الجملة التي جاء منها الجواب. واسم هذه الطريقة **RAG** ‏(retrieval-augmented generation): ابحث أولاً، ثم أجب مما وجدت.\n\nونبدأ بفكرة واحدة: **النص يصير قائمة أرقام**، واسمها متجه (vector). خذ رقمين فقط: كم يتحدث النص عن القهوة، وكم يتحدث عن المال. فكل نص سهم على ورقة:\n\n- **الاتجاه** يقول عمّ يتحدث النص.\n- **الطول** يقول كم فيه من ذلك. قائمة أسعار طويلة، وسطر واحد عن سعر: سهم طويل وسهم قصير، في اتجاه واحد.\n\nونقارن سهمين بطريقتين:\n\n- **حاصل الضرب النقطي** (dot product): اضرب كل رقمين متقابلين، واجمع. وهو يكبر مع الطول.\n- **تشابه جيب التمام** (cosine similarity): اقسم ذلك على الطولين، فلا يبقى إلا الاتجاه. ‏1 للاتجاه نفسه، و0 لنصين لا علاقة بينهما.\n\nفي المثال سؤال عن سعر. في العمود الأول تسبق صفحة القهوة (6.5) السطر الذي فيه السعر (3.8)، لأنها أطول. وفي الثاني يساوي السطر القائمة كلها، وتأتي القهوة في الآخر.\n\n**والحيلة التي يستعملها الجميع:** اجعل طول كل سهم 1، مرة واحدة، حين تحفظه. بعدها يكون حاصل الضرب وحده هو جيب التمام، ولا شيء أسرع منه على الحاسوب.',
        'Huda’s shop has a handbook: thirty pages on returns, the warranty, leave, and the faults of machines. Sara searches it for the word “voucher” and finds nothing. The page is there, but it is called “Gift cards”. The search compares letters, and Sara asks about a meaning. This week you build a program that finds the page, then answers from it, and shows Sara the sentence from which the answer came. This way of working is called **RAG** (retrieval-augmented generation): first find, and then answer from what was found.\n\nWe begin with one idea: **a text becomes a list of numbers**, which is called a vector. Take only two numbers: how much a text speaks about coffee, and how much about money. Then each text is an arrow on a sheet of paper:\n\n- Its **direction** says what the text is about.\n- Its **length** says how much of that is in it. A long price list, and one line about a price: a long arrow and a short one, in the same direction.\n\nThere are two ways to compare two arrows:\n\n- The **dot product**: multiply each two numbers that stand opposite each other, and add them up. It grows with the length.\n- The **cosine similarity**: divide that by both lengths, and only the direction is left. It is 1 for the same direction, and 0 for two texts that have nothing to do with each other.\n\nThe example has a question about a price. In the first column the page on coffee (6.5) comes before the line with the price (3.8), as it is longer. In the second one the line is as good as the whole list, and coffee comes last.\n\n**The trick that everybody uses:** make each arrow 1 long, once, when you save it. From then on the dot product alone is the cosine, and nothing is faster for a computer.'),
      `import math

# what a text talks about: (coffee, money)
pages = {
    "a long price list":         [4.0, 18.0],
    "one line about a price":    [0.4, 1.8],
    "how to store coffee beans": [9.0, 1.0],
}
question = [0.5, 2.0]                                          # "what does it cost?"

def length(a):
    return math.hypot(*a)

def cosine(a, b):
    return math.sumprod(a, b) / (length(a) * length(b))

print(f"{'':27}{'dot product':>12}{'cosine':>8}")
for name, page in pages.items():
    print(f"{name:27}{math.sumprod(question, page):>12.1f}{cosine(question, page):>8.3f}")

# make each length 1, once, and the dot product alone is the cosine
def unit(a):
    return [x / length(a) for x in a]

print()
for name, page in pages.items():
    print(f"{name:27}{math.sumprod(unit(question), unit(page)):>20.3f}")`,
      B('سهم طوله صفر لا اتجاه له، والقسمة على طوله تعطي `nan`. ودالة `argmax` في NumPy تعدّ `nan` أكبر من كل رقم: صفحة فارغة واحدة صارت الجواب الأول لكل سؤال.', 'An arrow of length zero has no direction, and to divide by its length gives `nan`. For `argmax` in NumPy a `nan` is larger than any number: one empty page became the first answer to every question.'), { run: 1 }),
    L(B('نموذج يكتب الأرقام', 'A model writes the numbers'),
      B('لا أحد يكتب هذه الأرقام بيده. يكتبها **نموذج تضمين** (embedding model): يدخل نص، وتخرج مئات الأرقام. نستعمل `nomic-embed-text` مع Ollama: يعمل في حاسوبك، وحجمه 274 ميجابايت، ويعطي 768 رقماً لكل نص. ولا اسم لأي رقم منها، فلا تبحث عن «رقم القهوة». المعنى في الاتجاه كله.\n\n```\nollama pull nomic-embed-text\n```\n\nترسل إلى `/api/embed` قائمة نصوص، فتصل قائمة متجهات. وهناك أربع قواعد:\n\n1. **نموذج واحد للصفحات وللسؤال.** أرقام نموذجين لا تُقارن، حتى لو تساوى عددها. ولا يظهر خطأ: البحث يعمل، ويجد أي شيء.\n2. **ما يريده النموذج قبل النص.** تعلّم هذا النموذج مع `search_document: ` قبل الصفحة و`search_query: ` قبل السؤال. ولغيره كلمات أخرى، أو لا شيء. اقرأ صفحته.\n3. **`"truncate": false`.** يقرأ النموذج قدراً محدوداً في المرة. وما زاد يقطعه Ollama بلا كلمة، فلا يجد أحد آخر الصفحة أبداً. ومع `false` تسمع `400`.\n4. **اعرف من يقرأ نصوصك.** نموذج في حاسوبك لا يرسل شيئاً إلى أحد. والخدمة المدفوعة تصل إليها كل صفحة ترسلها، ومنها العقود والرواتب.\n\nليس عند Claude نموذج تضمين. وثائقه تذكر خدمة Voyage AI، ونموذجها `voyage-4` بـ 0.06 دولار لكل مليون وحدة (يناير 2027). ودليل هدى كله 3,558 وحدة، أي أقل من هللة. فليس السعر ما يقرّر هنا، بل الجودة في لغتك، وأين تذهب النصوص.\n\nفي المثال أرقام حقيقية من هذا النموذج. ثلاثة أسئلة، وكلماتها المهمة ليست في الصفحة الصحيحة. (أخذنا أول 128 رقماً من 768، فيعمل المثال هنا بلا نموذج.)',
        'Nobody writes these numbers by hand. An **embedding model** does it: a text goes in, and hundreds of numbers come out. We use `nomic-embed-text` with Ollama: it runs on your own computer, it is 274 MB large, and it gives 768 numbers for each text. Not one of them has a name, so do not look for “the coffee number”. The meaning is in the whole direction.\n\n```\nollama pull nomic-embed-text\n```\n\nYou send a list of texts to `/api/embed`, and a list of vectors comes back. There are four rules:\n\n1. **One model for the pages and for the question.** The numbers of two models cannot be compared, even if there are as many of them. No error appears: the search works, and finds anything.\n2. **What the model wants in front of the text.** This model has learned with `search_document: ` in front of a page, and `search_query: ` in front of a question. Another one wants other words, or none. Read its page.\n3. **`"truncate": false`.** A model reads only so much at a time. Ollama cuts off the rest without a word, and nobody ever finds the end of that page. With `false` you hear a `400`.\n4. **Know who reads your texts.** A model on your own computer sends nothing to anybody. A paid service receives each page that you send, with the contracts and the salaries.\n\nClaude has no embedding model. Its documentation names the service Voyage AI, whose model `voyage-4` costs $0.06 for a million tokens (January 2027). Huda’s whole handbook has 3,558 tokens, so that is less than a halala. What decides here is not the price, but the quality in your language, and where the texts go.\n\nThe example has real numbers from this model. There are three questions, and their important words do not stand in the right page. (We took the first 128 of the 768 numbers, so the example runs here without a model.)'),
      `# Each line: the first 128 of the 768 numbers that nomic-embed-text gave us, one byte each, and the text
import base64
import numpy as np

PAGES = """
FE2B6w0L5A4a8N8CGvcJ9yLP+y8AyMfvD+4cIdUBCOoi7BLgG/Ab0vsgLus39TQcLuXf6+k0FDLlBvT1GSLgNTjo4yDbCDjcIBn8Id3+AyMv9xfqMOYX/gxV/woPJvMB+vztAvL3FwwdGOkS99PRG/kUAQkJ5isZ9wH6Md4B5fk= A gift card is valid for two years.
8R2BBx0e5wwez/0WHQkI/AzH7hkX/Oi8ARr7EtICE9Qd7On4GAoM+AgbGuAvFAccGvs56M3vFjMuGCT2KRjzSBsR5Cnv7S/vOvPuF/oC/R/7CDjvEgL/7PRDEOVFL8kFDvXZ2OPfEOhR/Aoc+P3QHt0AARQO7C8g3R/xNyYW5PU= Opened coffee and tea cannot come back.
BR+BAjkv8QvX6fcYMB/VAfLUGB4G7Or6FAf4EBkTFPEW0s7INhsi+BP+8e4kAhv7+vAx3sP1KQT6ACEQJhz0Oy3t+SUjEiP2IfX3B9v+GwAoFUkEOwzq9xU+9hkhCt74DwHo4/wBAcU2LgIL6+XdA/b5AwU77gr9/B79Ew8j1BY= The machine has no water. Fill the tank.
JxmBAhkYMfMG99D/FwAF5wjiEyoKDeP6I+X6DPUFAQfy5efQDw4N4wQd2c8FCioOLf0D2O4VFxXg9CoXPRL9HSQFFzEL8h/9LwcGBPYNJgcr+TkVGwwHA+UvEf06HMr7+RvT9O36BOVJDP4f4vzp5wb7GgY1+BYi/foAMOgN7xg= Two people count the money in the till.
+++B9S4c6+oX7+0oGv8Q9/va9BT62+DyJwkJC/XzDgoj4gn1+PsRDRr+ArwJ1wcmD+Ln3NPxDgsPDiH9YhPu7ynz6xT49Q74LQDjHO30KA0sCC/qChjpF/5H/PAIDNQE7gfj2Pjs++f1JAsL9+Hz/g74FwZFzAwS8vAJHRQR7SM= Call the person who leads your team before 08:00 when you are ill.
GRyB8Az1CvkP8+YkEOoNAy7b3DEb8tjG5vv9F/oM/v8Gy+bg7/gc+/P/GvpI6CYBGdv34dklFQLxCAXzORP4Si0G6THz6S3yGvoF9d37BxMo+BjmAfsDA/5B9PQGC+UG6e7a8+PwBf8aFxMl++/e+vEJGh8S2Ako4/D9HBf09Ak= A customer may send goods back within 14 days."""
QUESTIONS = """
CiSB6f7iACoEEdsbAA8VARbn+AkH4tH3FfkbHPcZBA8n8Ofc+e0F1gseMQckAij5H94U+N4qGOTk5wkFSQLvID/yBBUN3TX0EfES/N3zAiIE5g0FIeAm+uw37hMBJvIdEwkBCfrg+w4MIPoJFtLpEvAWBxr+5//09AUPF/8B5xE= How long can a voucher be used?
FOCB6iEX5hEL3u4iDigB6vbE/BbOzfgUPvncDfT6+u7y4PHd7vT+LhYOC9AX/PsZDQD+5QLxJO//7RMFTi3x/yL33zfv4Bf1JBTxHekNAvsX/CQMChkZCu4cDv0cD/L7/xTa8fr36PofGQkPFQX/F+P/D/Mp6voL5/QQIxMN9/w= I have a fever. Whom do I tell?
ERaB/SAd9hr69PkTKPb3+APD7RDt3gwRJw0UCwANEO346NnDFhEr4vYU/vUY4BYf/+M9/NrsEBn26wwNExwNRCDu4R0nABHrGgnwEt77BPUOAyv6JxUX9wA1BBMQEPED/g/r8f3p9+AmJugH6wLkGeLVJfwl5PkO9QUSBhYf6Qo= Nothing comes out, and the reservoir is dry."""

def read(block):
    found = {}
    for line in block.strip().splitlines():
        code, _, text = line.partition(" ")
        vector = np.frombuffer(base64.b64decode(code), dtype="int8").astype("float32")
        found[text] = vector / np.linalg.norm(vector)          # length 1
    return found

pages = read(PAGES)
table = np.array(list(pages.values()))                         # 6 rows, 128 columns
for question, vector in read(QUESTIONS).items():
    near = table @ vector                                      # one number for each page
    print(question)
    for n in np.argsort(-near)[:2]:
        print(f"   {near[n]:.2f}  {list(pages)[n]}")`,
      B('أُرسل دليل من أربعين صفحة نصاً واحداً. قطعه Ollama بعد الصفحات الأولى ولم يقل شيئاً. وظل البحث أشهراً يجيب «غير موجود» عن كل ما بعدها، والناس يظنون أن الدليل ناقص.', 'A handbook of forty pages was sent as one text. Ollama cut it off after the first few, and said nothing. For months the search said “not there” about all the rest, and people believed that the handbook had gaps.'), { run: 1 }),
    L(B('قريب لا يعني صحيحاً', 'Near does not mean true'),
      B('قسنا جملاً إنجليزية من الدليل بالنموذج نفسه، وبأرقامه الـ 768 كلها:\n\n| الجملتان | التشابه |\n|---|---|\n| الإرجاع خلال 14 يوماً / خلال 40 يوماً | 1.00 |\n| سارة تدفع لسامي / سامي يدفع لسارة | 0.99 |\n| يمكن إرجاع القهوة / لا يمكن إرجاع القهوة | 0.98 |\n| الرمز E11 / الرمز E15 | 0.95 |\n| gift card / credit card | 0.85 |\n| خلال 14 يوماً / الفكرة نفسها مع «أسبوعين» | 0.84 |\n| gift card / voucher | 0.71 |\n| جملتان لا علاقة بينهما | 0.53 |\n\nاقرأ الجدول مرة أخرى. **هذه الأرقام تقول عمّ يتحدث النص، ولا تقول ماذا يقول.** «نعم» و«لا» عن الشيء نفسه جارتان. ومن هنا ثلاث قواعد:\n\n1. **الأرقام تجد الصفحة، والجواب يُقرأ من الصفحة.** لا تجب من التشابه وحده أبداً.\n2. **لا تأخذ حداً من مقالة**، مثل «ما فوق 0.8 صحيح». نال «voucher» عندنا 0.71 وهو صحيح. ونالت جملتان عربيتان لا علاقة بينهما 0.76. رتّب النتائج وخذ أوائلها، ولا تحكم بالرقم.\n3. **ما يختلف بحرف واحد تبحث عنه بحروفه:** رمز عطل، ورقم فاتورة، واسم منتج. هذا موضوع اليوم الثالث.\n\nوفي المثال الجمل نفسها بأول 128 رقماً. انظر أين «40 يوماً»، وأين «لا يمكن».',
        'We measured English sentences from the handbook with the same model, and with all of its 768 numbers:\n\n| The two sentences | Similarity |\n|---|---|\n| back within 14 days / within 40 days | 1.00 |\n| Sara pays Sami / Sami pays Sara | 0.99 |\n| coffee can come back / cannot come back | 0.98 |\n| the code E11 / the code E15 | 0.95 |\n| gift card / credit card | 0.85 |\n| within 14 days / the same with “two weeks” | 0.84 |\n| gift card / voucher | 0.71 |\n| two that have nothing to do with each other | 0.53 |\n\nRead the table once more. **These numbers say what a text is about, and not what it says.** A yes and a no about the same thing are neighbours. Three rules come from this:\n\n1. **The numbers find the page, and the answer is read from the page.** Never answer from a similarity alone.\n2. **Do not take a limit from an article**, such as “above 0.8 is right”. With us the “voucher” had 0.71, and it was right. Two Arabic sentences that have nothing to do with each other had 0.76. Sort the results and take the first ones, and do not judge by the number.\n3. **What differs in a single letter, you search for by its letters:** the code of a fault, the number of an invoice, the name of a product. That is the subject of day 3.\n\nThe example has such sentences with the first 128 numbers. Look where “40 days” stands, and where “may not” does.'),
      `# How near are these sentences to the first one? The numbers are from nomic-embed-text (128 of 768)
import base64
import numpy as np

LINES = """
GRyB8Az1CvkP8+YkEOoNAy7b3DEb8tjG5vv9F/oM/v8Gy+bg7/gc+/P/GvpI6CYBGdv34dklFQLxCAXzORP4Si0G6THz6S3yGvoF9d37BxMo+BjmAfsDA/5B9PQGC+UG6e7a8+PwBf8aFxMl++/e+vEJGh8S2Ako4/D9HBf09Ak= A customer may send goods back within 14 days.
FxuB8An6CvcR8+YkD+kMAi3b4TAZ89nK6Pz7Ef0M/QIJzefi8fse9/MDHvpG5SYDFtv33tkmFwPyBgX0PRP5SDEF6jP16iryGv0H+OD9BRgs+RjjAP7/BP1C9fQKDeUH5/HW9OTvCf8XFhQl++/Y+vIKGSQT3Qoo4/P9IRX37ww= A customer may send goods back within 40 days.
GCWB9woF+QEe8OwoDOz94ynY9R0R9tLl/REBEAgQAugV1P7n5+of4fUEGfhJ8yYKE+T//9gfDPHt+R/iQg3rSCHx+TPm4x7fFPjxDfT1BiYlAij0DRccBwg59vQKId31/ADL8uX1A/kbCv8aB/TBFO8Y9vr23wE12+3/LQAJ7vw= Returns are possible for two weeks.
FyyB9zAkCu4K6usmHub+/SXgDDEE/Na/8PwMDNr99woXw9vZBh4WB/YZ/+5W9SUZM+cYwdsTKwYSKf0ALzICRir81i3531sNHP8F7d4E/wIq9x7/FisG/eNF/vlADscC7ePp1d7jHAYuDScu7+/mDOHyIR454BhH5wL1LwII7BM= A customer may not send goods back.
ASKBwf7Z2f4b7PjjHv8l4gHU5jnp+NbRBM8eGAAfBtTJ4gi29vQK9wLOBupS+28WD+H2CuEMMBD34vYLPg/uQDzh+CP09SD4AyD//BPzFEQ08DjiHQL0Axoy/hf+TMwn4i+7zfT+EAQI5QoYFc6tAPQQJPYK4gcC9QLbLRjs5xI= Parcels to Jeddah take two days.
BR+BAjkv8QvX6fcYMB/VAfLUGB4G7Or6FAf4EBkTFPEW0s7INhsi+BP+8e4kAhv7+vAx3sP1KQT6ACEQJhz0Oy3t+SUjEiP2IfX3B9v+GwAoFUkEOwzq9xU+9hkhCt74DwHo4/wBAcU2LgIL6+XdA/b5AwU77gr9/B79Ew8j1BY= The machine has no water. Fill the tank."""

texts, rows = [], []
for line in LINES.strip().splitlines():
    code, _, text = line.partition(" ")
    vector = np.frombuffer(base64.b64decode(code), dtype="int8").astype("float32")
    texts.append(text)
    rows.append(vector / np.linalg.norm(vector))

near = np.array(rows) @ rows[0]
for n in np.argsort(-near):
    print(f"{near[n]:.3f}  {texts[n]}")`,
      B('حفظ برنامج أجوبته ليوفّر المال: إن تشابه سؤالان فوق 0.95، أعاد الجواب القديم. سأل زبون عن إرجاع قهوة فتحها، ثم سأل آخر عن قهوة لم يفتحها. التشابه بين السؤالين 0.975 (قسناه)، فسمع الثاني «لا».', 'A program kept its answers to save money: if two questions were nearer than 0.95, it gave the old answer. One customer asked about sending back coffee that was opened, and the next about coffee that was not. The two questions have a similarity of 0.975 (we measured it), and so the second one heard “no”.'), { run: 1 }),
    L(B('ادفع مرة واحدة', 'Pay once'),
      B('ما دام النص والنموذج كما هما، فالأرقام لا تتغير. احسبها مرة، واحفظها:\n\n- **المفتاح بصمة من اسم النموذج والنص معاً.** تغيّر حرف في الصفحة؟ مفتاح جديد. تغيّر النموذج؟ المفاتيح كلها جديدة. ولا يحتاج أحد إلى أن يتذكر شيئاً.\n- **أرسل مجموعات، واحفظ بعد كل مجموعة.** في `meaning.py` ‏32 نصاً في الطلب. إن انقطع التيار ضاعت 32، لا كلها.\n- **الحجم.** كل رقم 4 بايت، فللنص 3 كيلوبايت، ولمئة ألف نص 307 ميجابايت. ويكفي بايت واحد لكل رقم (`int8`): في قياسنا لم يتغير مكان جواب واحد بين الثلاثة الأوائل.\n\n**هل تحتاج إلى قاعدة بيانات للمتجهات؟** قسنا على حاسوب مكتبي. توثيق بايثون كله 13,597 قطعة. حساب أرقامها أخذ 25 دقيقة، مرة واحدة. ثم أخذ كل سؤال **3 أجزاء من ألف من الثانية**، بضرب بسيط في NumPy. ومع مئة ألف قطعة 23 جزءاً.\n\nفابدأ بجدول في SQLite مع NumPy. وحين تصير القطع ملايين، أو يكتب فيها كثيرون معاً، فهناك إضافة `pgvector` لـ PostgreSQL التي تعرفها، ومعها فهرس سريع (HNSW). وثمن سرعته أنه يقرّب: قد يفوته الأقرب أحياناً.\n\nوالمثال يعدّ: كم نصاً وصل إلى النموذج في كل جولة؟',
        'As long as the text and the model stay the same, the numbers do not change. Work them out once, and keep them:\n\n- **The key is a hash of the name of the model and the text together.** One letter of the page has changed? A new key. The model has changed? All keys are new. Nobody has to remember anything.\n- **Send groups, and save after each group.** In `meaning.py` there are 32 texts in a request. If the power fails you lose 32, and not all of them.\n- **The size.** Each number has 4 bytes, so a text has 3 KB, and a hundred thousand texts have 307 MB. One byte for each number (`int8`) is enough: when we measured it, not one answer left the first three places.\n\n**Do you need a vector database?** We measured it on a desktop computer. The whole documentation of Python is 13,597 pieces. To work out their numbers took 25 minutes, once. After that each question took **3 thousandths of a second**, with a simple product in NumPy. With a hundred thousand pieces it was 23.\n\nSo begin with a table in SQLite, and NumPy. When there are millions of pieces, or many programs write into them at the same time, there is the extension `pgvector` for PostgreSQL, which you know, with a quick index (HNSW). The price for its speed is that it is not exact: now and then it misses the nearest one.\n\nThe example counts: how many texts reach the model in each round?'),
      `# Numbers are worked out once. The model here is a stand-in that counts what it is asked to do.
import hashlib
import sqlite3
import numpy as np

class Model:
    name, texts = "stand-in-1", 0

    def numbers(self, texts):
        self.texts += len(texts)
        return [np.array([len(t), t.count("e"), t.count(" ")], dtype="float32") for t in texts]

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE numbers (key TEXT PRIMARY KEY, vector BLOB NOT NULL)")

def key(model, text):
    return hashlib.sha256(f"{model.name}\\n{text}".encode()).hexdigest()   # another text or another model: another key

def numbers(model, texts):
    known = {row[0] for row in db.execute("SELECT key FROM numbers")}
    new = [text for text in dict.fromkeys(texts) if key(model, text) not in known]
    if new:
        db.executemany("INSERT INTO numbers VALUES (?, ?)", [(key(model, t), v.tobytes()) for t, v in zip(new, model.numbers(new))])
    return [np.frombuffer(db.execute("SELECT vector FROM numbers WHERE key = ?", (key(model, t),)).fetchone()[0], dtype="float32") for t in texts]

model = Model()
pages = [f"page {n} of the handbook" for n in range(300)]
for what in ("first round", "second round, nothing new", "one page has changed", "a new model"):
    if what == "one page has changed":
        pages[7] = "page 7 of the handbook, corrected"
    if what == "a new model":
        model.name = "stand-in-2"
    before = model.texts
    numbers(model, pages)
    print(f"{what:28}{model.texts - before:>4} texts worked out")

row = np.ones(768, dtype="float32")
print(f"\\n100,000 pages: {row.nbytes * 100_000 / 1e6:.0f} MB, and with one byte for each number {row.astype('int8').nbytes * 100_000 / 1e6:.0f} MB")`,
      B('كان المفتاح هو النص وحده. ثم غيّروا النموذج: جاءت الصفحات القديمة من المخزن بأرقامها القديمة، والجديدة بأرقام جديدة. اختفى نصف الدليل من البحث، ولم يظهر خطأ واحد.', 'The key was the text alone. Then they changed the model: the old pages came from the store with their old numbers, and the new pages had new ones. Half of the handbook disappeared from the search, and there was not one error.'), { run: 1 }),
    L(B('أي نموذج؟ اسأل أسئلتك أنت', 'Which model? Ask questions of your own'),
      B('على الإنترنت قوائم ترتّب نماذج التضمين. قيست على نصوص غيرك. والسؤال الذي يهمك: هل يجد النموذج **صفحاتك**، حين يسأل **زملاؤك بكلماتهم**؟\n\nفاكتب أسئلة سألها الناس حقاً، ومع كل سؤال القطعة التي فيها جوابه. عندنا 70 سؤالاً، وفي المثال 64 منها. ثم عُدّ: في كم سؤال كانت القطعة الصحيحة بين الثلاث الأولى؟ اسم هذه النسبة **الاسترجاع** (recall).\n\nولا تنظر إلى المجموع وحده. للأسئلة أنواع:\n\n- **بالكلمات نفسها:** تجدها كل الطرق.\n- **بكلمات أخرى**، مثل voucher: البحث بالحروف وجد 21 من 34، والمعنى 33.\n- **رمز** مثل E11.\n- **بالعربية**، والصفحة عربية.\n- **عبر اللغتين:** السؤال بالعربية والصفحة بالإنجليزية، أو العكس. هنا لم يجد النموذج شيئاً: 0 من 6.\n\n57 من 64 مجموع جميل. وهو يخفي أن من يسأل بالعربية عن سياسة الإرجاع لا يجدها أبداً، لأن صفحتها بالإنجليزية. هذا النموذج صُنع للإنجليزية، وصفحته تقول ذلك. والعلاج نموذج متعدد اللغات، أو أن تترجم السؤال قبل البحث (اليوم الثالث).\n\nوالعمود الأخير هو النموذج نفسه بأول 64 رقماً فقط، أي أصغر 12 مرة. انظر ماذا خسر أولاً: الرموز والعربية.',
        'On the internet there are lists that rank embedding models. They were measured on the texts of other people. What matters to you is this: does the model find **your pages**, when **your colleagues ask in their own words**?\n\nSo write down questions that people have really asked, and for each one the piece that holds its answer. We have 70 questions, and 64 of them are in the example. Then count: for how many was the right piece one of the first three? This share is called the **recall**.\n\nAnd do not look at the sum alone. There are kinds of questions:\n\n- **In the same words:** each way finds them.\n- **In other words**, such as voucher: the search by letters found 21 of 34, and the meaning 33.\n- **A code** such as E11.\n- **In Arabic**, and the page is Arabic.\n- **Across the two languages:** the question is Arabic and the page English, or the other way round. Here the model found nothing: 0 of 6.\n\n57 of 64 is a fine sum. It hides that whoever asks in Arabic about returns will never find them, as that page is in English. This model was made for English, and its page says so. The cure is a model for many languages, or to translate the question before you search (day 3).\n\nThe last column is the same model with its first 64 numbers only, so 12 times smaller. Look what it lost first: the codes, and Arabic.'),
      `# 64 questions about our handbook: on which place was the right piece? 99 means: not at all. Measured on 2027-01-01
PLACES = """
same words | words | 1 1 1 1 2 1 1 1 1 1 2 3
same words | 768 | 1 1 1 1 2 1 1 1 1 1 1 1
same words | 64 | 1 1 1 1 3 1 1 1 1 1 1 1
other words | words | 7 1 3 1 1 1 4 1 4 1 8 5 3 2 2 1 2 1 99 5 10 2 99 1 1 99 2 99 99 1 1 5 1 1
other words | 768 | 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 3 1 1 1 4 1 1 1 1 2 1 1 1 1 1 3 1 1
other words | 64 | 3 1 4 1 1 1 2 1 2 2 7 1 2 1 1 1 4 1 1 1 27 1 1 1 2 10 1 1 1 1 6 3 2 1
a code | words | 1 1 1 1 1 2
a code | 768 | 2 2 1 1 1 1
a code | 64 | 18 6 1 2 1 1
Arabic | words | 1 1 1 99 99 1
Arabic | 768 | 3 2 1 3 2 1
Arabic | 64 | 3 6 8 6 1 2
across | words | 99 1 99 99 99 99
across | 768 | 18 16 55 6 60 62
across | 64 | 29 44 48 7 64 62
"""
found = {}
for line in PLACES.strip().splitlines():
    kind, way, places = (part.strip() for part in line.split("|"))
    found[kind, way] = [int(place) for place in places.split()]

def share(places, most=3):                                     # the right piece is one of the first three
    return f"{sum(place <= most for place in places)}/{len(places)}"

ways = ("words", "768", "64")
print(f"{'kind of question':18}" + "".join(f"{way:>8}" for way in ways))
for kind in dict.fromkeys(kind for kind, _ in found):
    print(f"{kind:18}" + "".join(f"{share(found[kind, way]):>8}" for way in ways))
print(f"{'all':18}" + "".join(f"{share([p for (_, w), places in found.items() if w == way for p in places]):>8}" for way in ways))`,
      B('قال التقرير 89%، فنُشر البرنامج. وفي الأسبوع الأول قال فرع جدة إنه لا يجد شيئاً أبداً: هناك يكتبون كلهم بالعربية، وأكثر الصفحات بالإنجليزية. كان الرقم صحيحاً، لكنه أجاب عن سؤال آخر.', 'The report said 89%, and the program went out. In the first week the branch in Jeddah said that it never finds anything: everybody there writes in Arabic, and most of the pages are in English. The number was right, but it answered another question.'), { run: 1 })
  ],
  practice: [
    P('في المثال الأول اجعل السؤال عن القهوة: `question = [2.0, 0.5]`.', 'In the first example ask about coffee: `question = [2.0, 0.5]`.', 'في العمود الأول 18.5 للقهوة و17.0 للقائمة الطويلة: فرق صغير لا تثق به. وفي الثاني 0.991 و0.447: الجواب واضح.', 'In the first column coffee has 18.5 and the long list 17.0: a small gap that you would not trust. In the second they have 0.991 and 0.447: the answer is clear.'),
    P('في المثال الثاني خذ 64 رقماً فقط: اكتب `dtype="int8")[:64].astype("float32")`.', 'In the second example take only 64 numbers: write `dtype="int8")[:64].astype("float32")`.', 'سؤال `voucher` وجد صفحة الإرجاع أولاً (0.75)، وبعدها بطاقة الهدية (0.74). والسؤالان الآخران كما كانا. نموذج أصغر لا ينكسر كله، بل يخطئ حيث الفرق دقيق.', 'The question about the `voucher` now finds the page on returns first (0.75), and then the gift card (0.74). The other two are as before. Smaller numbers do not break everything: they go wrong where the difference is fine.'),
    P('في المثال الرابع احذف `{model.name}\\n` من المفتاح، فيبقى النص وحده.', 'In the fourth example take `{model.name}\\n` out of the key, so that only the text is left.', 'السطر الأخير يقول `0 texts worked out`. النموذج جديد والأرقام كلها قديمة، ولا خطأ في أي مكان.', 'The last line says `0 texts worked out`. The model is new and all of the numbers are old, and there is no error anywhere.'),
    P('نزّل النموذج، ونفّذ `uv add httpx numpy`، ثم شغّل `python meaning.py`.', 'Get the model, run `uv add httpx numpy`, and then `python meaning.py`.', 'سؤال `voucher` وجد بطاقة الهدية (0.70)، وسؤال الكيس المفتوح وجد «Opened coffee cannot come back.» (0.65). وصار عندك ملف `numbers.db`.', 'The question about the `voucher` has found the gift card (0.70), and the one about the opened bag “Opened coffee cannot come back.” (0.65). And now there is a file `numbers.db`.'),
    P('اكتب في `notes.txt` ستة أسطر من عملك، بالعربية والإنجليزية، واسأل `near.py` بكلمات أخرى. ثم اسأل بالعربية عن سطر إنجليزي.', 'Write six lines from your work into `notes.txt`, in Arabic and in English, and ask `near.py` in other words. Then ask in Arabic about a line that is in English.', 'عندنا سطر إنجليزي عن الإجازة، فسألنا عنها بالعربية. جاء أولاً سطر عربي عن ساعات العمل (0.64). مع هذا النموذج تغلب اللغة المعنى.', 'We have an English line about leave, and we asked about it in Arabic. First came an Arabic line about working hours (0.64). With this model the language is stronger than the meaning.'),
    P('أغلق Ollama. اسأل `near.py` سؤالاً سألته من قبل، ثم سؤالاً جديداً.', 'Quit Ollama. Ask `near.py` a question that you have asked before, and then a new one.', 'القديم يعمل، فأرقامه محفوظة. والجديد يقف عند `NoMeaning: Ollama does not answer (ConnectError). Is it running?`. وفي اليوم الثالث يبقى البحث بالكلمات حين يحدث هذا.', 'The old one works, as its numbers are saved. The new one stops at `NoMeaning: Ollama does not answer (ConnectError). Is it running?`. On day 3 the search by words goes on when this happens.')
  ],
  drills: [
    D(B('اكتب `cosine(a, b)` لقائمتين من الأرقام. وإن كان طول إحداهما صفراً فالنتيجة `0.0`.', 'Write `cosine(a, b)` for two lists of numbers. If one of them has the length zero, the result is `0.0`.'),
      `import math

def cosine(a, b):
    return sum(x * y for x, y in zip(a, b))`,
      { test: `assert math.isclose(cosine([3, 4], [6, 8]), 1), cosine([3, 4], [6, 8])
assert math.isclose(cosine([1, 2], [-1, -2]), -1), "the opposite direction"
assert abs(cosine([1, 0, 0], [0, 5, 0])) < 1e-9
assert math.isclose(cosine([0.4, 1.8], [0.5, 2.0]), cosine([4, 18], [0.5, 2.0])), "the length must not count"
assert cosine([0, 0], [1, 2]) == 0.0 and cosine([1, 2], [0, 0]) == 0.0, "an arrow of length zero"` },
      [B('الطول: `math.hypot(*a)`. والضرب: `math.sumprod(a, b)`.', 'The length is `math.hypot(*a)`, and the product `math.sumprod(a, b)`.'), B('احسب حاصل ضرب الطولين أولاً. إن كان صفراً فأعد `0.0`.', 'First work out the product of the two lengths. If it is zero, return `0.0`.')],
      `import math

def cosine(a, b):
    lengths = math.hypot(*a) * math.hypot(*b)
    return math.sumprod(a, b) / lengths if lengths else 0.0`),
    D(B('اكتب `nearest(question, pages, most=3)`: ‏`pages` قاموس من الاسم إلى متجه طوله 1، و`question` متجه طوله 1. أعد أسماء الأقرب، الأقرب أولاً، و`most` على الأكثر. وإن تساوى اثنان فبالترتيب الأبجدي.', 'Write `nearest(question, pages, most=3)`: `pages` is a dictionary from a name to a vector of length 1, and `question` is a vector of length 1. Return the names of the nearest ones, the nearest first, and at most `most` of them. If two are equal, they come in alphabetical order.'),
      `def nearest(question, pages, most=3):
    return sorted(pages)[:most]`,
      { test: `pages = {"leave": [0.0, 1.0], "gift cards": [1.0, 0.0], "delivery": [0.6, 0.8], "damaged": [0.6, 0.8]}
assert nearest([1.0, 0.0], pages, 1) == ["gift cards"]
assert nearest([1.0, 0.0], pages) == ["gift cards", "damaged", "delivery"], nearest([1.0, 0.0], pages)
assert nearest([0.0, 1.0], pages, 2) == ["leave", "damaged"]
assert nearest([0.0, 1.0], pages, 10)[-1] == "gift cards" and len(nearest([0.0, 1.0], pages, 10)) == 4
assert nearest([1.0, 0.0], {}) == []` },
      [B('الطول 1 عند الجميع، فيكفي حاصل الضرب.', 'They all have the length 1, so the dot product is enough.'), B('المفتاح `(-product, name)` يرتّب بالأكبر أولاً، ثم بالاسم.', 'The key `(-product, name)` puts the largest first, and then goes by the name.')],
      `import math

def nearest(question, pages, most=3):
    return sorted(pages, key=lambda name: (-math.sumprod(question, pages[name]), name))[:most]`),
    D(B('اكتب `pack(vector)`: متجه إلى بايت واحد لكل رقم، فيصير أكبر رقم (بلا إشارته) 127 أو -127. واكتب `unpack(data)`: من البايتات إلى متجه `float32` طوله 1. وللأصفار وحدها تعيد `pack` أصفاراً، و`unpack` أصفاراً بلا `nan`.', 'Write `pack(vector)`: it turns a vector into one byte for each number, so that the largest number (without its sign) becomes 127 or -127. And write `unpack(data)`: from the bytes back to a `float32` vector of length 1. If there are only zeros, `pack` gives zeros, and `unpack` gives zeros and no `nan`.'),
      `import numpy as np

def pack(vector):
    return np.asarray(vector, dtype="int8").tobytes()

def unpack(data):
    return np.frombuffer(data, dtype="int8")`,
      { test: `vector = np.sin(np.arange(1, 769)) / 20
small = pack(vector)
assert isinstance(small, bytes) and len(small) == 768, "one byte for each number"
assert np.abs(np.frombuffer(small, dtype="int8").astype(int)).max() == 127
back = unpack(small)
assert back.dtype == np.float32 and abs(np.linalg.norm(back) - 1) < 1e-5, "length 1"
assert back @ (vector / np.linalg.norm(vector)) > 0.9999, "the direction has changed"
assert np.frombuffer(pack([0.5, -1.0]), dtype="int8").tolist() == [64, -127], "round, and do not cut"
with np.errstate(all="raise"):
    assert unpack(pack([0.0, 0.0])).tolist() == [0.0, 0.0]` },
      [B('اقسم على `np.abs(vector).max()`، واضرب في 127، ثم `np.round`.', 'Divide by `np.abs(vector).max()`, multiply by 127, and then `np.round`.'), B('`… or 1` بعد أكبر رقم وبعد الطول يحميك من القسمة على صفر.', 'An `… or 1` after the largest number and after the length protects you from dividing by zero.')],
      `import numpy as np

def pack(vector):
    vector = np.asarray(vector, dtype="float64")
    largest = np.abs(vector).max() or 1
    return np.round(vector / largest * 127).astype("int8").tobytes()

def unpack(data):
    vector = np.frombuffer(data, dtype="int8").astype("float32")
    return vector / np.float32(np.linalg.norm(vector) or 1)`),
    D(B('اكتب `numbers(texts, known, ask, size=32)`: ‏`known` قاموس من النص إلى أرقامه، و`ask(list)` تعيد أرقام قائمة نصوص. اطلب الجديد فقط، وكل نص مرة واحدة، في مجموعات فيها `size` على الأكثر. احفظ في `known` **بعد كل مجموعة**، وأعد أرقام `texts` بترتيبها. ولا تنادِ `ask` إن لم يكن هناك جديد.', 'Write `numbers(texts, known, ask, size=32)`: `known` is a dictionary from a text to its numbers, and `ask(list)` gives the numbers of a list of texts. Ask only for what is new, each text once, in groups of at most `size`. Save into `known` **after each group**, and return the numbers of `texts` in their order. Do not call `ask` if nothing is new.'),
      `def numbers(texts, known, ask, size=32):
    return ask(texts)`,
      { test: `asked = []
def ask(texts):
    if "power cut" in texts:
        raise ConnectionError("no electricity")
    asked.append(list(texts))
    return [[len(text)] for text in texts]
known = {"old": [99]}
assert numbers(["a", "old", "bb", "a", "ccc"], known, ask, size=2) == [[1], [99], [2], [1], [3]]
assert asked == [["a", "bb"], ["ccc"]], asked
assert numbers(["a", "ccc"], known, ask) == [[1], [3]] and len(asked) == 2, "nothing was new"
assert numbers([], known, ask) == [] and len(asked) == 2
try:
    numbers(["dddd", "eeeee", "power cut"], known, ask, size=2)
except ConnectionError:
    pass
assert known.get("dddd") == [4] and known.get("eeeee") == [5], "the group before the power cut is lost"` },
      [B('`[text for text in dict.fromkeys(texts) if text not in known]`: الجديد، بلا تكرار، وبالترتيب.', '`[text for text in dict.fromkeys(texts) if text not in known]` has what is new, once each, and in order.'), B('`for group in itertools.batched(new, size)`، ثم `known.update(zip(group, ask(list(group))))`.', '`for group in itertools.batched(new, size)`, and then `known.update(zip(group, ask(list(group))))`.')],
      `from itertools import batched

def numbers(texts, known, ask, size=32):
    new = [text for text in dict.fromkeys(texts) if text not in known]
    for group in batched(new, size):
        known.update(zip(group, ask(list(group)), strict=True))
    return [known[text] for text in texts]`),
    D(B('اكتب `weak(rows, most=3, least=0.8)`: ‏`rows` أزواج `(kind, place)`: نوع السؤال، ومكان القطعة الصحيحة (1 هو الأول، و99 غير موجودة). أعد أسماء الأنواع التي كانت القطعة الصحيحة في أقل من `least` من أسئلتها ضمن أول `most`، والأسوأ أولاً، ثم أبجدياً.', 'Write `weak(rows, most=3, least=0.8)`: the `rows` are pairs `(kind, place)`: the kind of a question, and the place of the right piece (1 is the first, and 99 means not found). Return the names of the kinds in which the right piece was one of the first `most` for less than `least` of the questions. The worst comes first, and then the alphabetical order counts.'),
      `def weak(rows, most=3, least=0.8):
    good = sum(place <= most for _, place in rows)
    return [] if good / len(rows) >= least else ["all"]`,
      { test: `rows = [("same", 1)] * 12 + [("other", 1)] * 33 + [("other", 4)] + [("code", 2)] * 6 + [("across", 18), ("across", 6), ("across", 99)]
assert weak(rows) == ["across"], "51 of 55 is a fine sum, and it hides one kind"
assert weak(rows, most=1) == ["across", "code"], weak(rows, most=1)
assert weak(rows, most=6) == ["across"] and weak(rows, most=99) == []
assert weak([("a", 1), ("a", 1), ("a", 1), ("a", 1), ("a", 9)]) == [], "0.8 is enough"
assert weak([("b", 9), ("a", 9), ("c", 1), ("c", 9)]) == ["a", "b", "c"]
assert weak([]) == []` },
      [B('اجمع لكل نوع قائمة أماكنه: `places.setdefault(kind, []).append(place)`.', 'Collect a list of places for each kind: `places.setdefault(kind, []).append(place)`.'), B('احسب النسبة لكل نوع في قاموس، ثم رتّب بالمفتاح `(share[kind], kind)`.', 'Put the share of each kind into a dictionary, and then sort by the key `(share[kind], kind)`.')],
      `def weak(rows, most=3, least=0.8):
    places = {}
    for kind, place in rows:
        places.setdefault(kind, []).append(place)
    share = {kind: sum(place <= most for place in found) / len(found) for kind, found in places.items()}
    return sorted((kind for kind in share if share[kind] < least), key=lambda kind: (share[kind], kind))`)
  ],
  code: [
    C(B('`meaning.py`: من النص إلى الأرقام، وكل نص مرة واحدة', '`meaning.py`: from texts to numbers, and each text once'), `"""meaning.py: sentences become numbers. A model on your own computer does it, and each text is worked out once."""
import hashlib
import sqlite3
from collections.abc import Sequence
from itertools import batched

import httpx
import numpy as np


class NoMeaning(Exception):
    """There are no numbers now. Searching by words still works."""


class Meaning:
    def __init__(self, db: sqlite3.Connection, model: str = "nomic-embed-text", before: tuple[str, str] = ("search_document: ", "search_query: "),
                 url: str = "http://127.0.0.1:11434", wire: httpx.Client | None = None) -> None:
        self.db, self.model, self.before = db, model, before                    # \`before\`: what this model wants in front of a page, and of a question
        self.wire = wire or httpx.Client(base_url=url, timeout=120)
        db.execute("CREATE TABLE IF NOT EXISTS numbers (key TEXT PRIMARY KEY, vector BLOB NOT NULL) WITHOUT ROWID")

    def pages(self, texts: Sequence[str]) -> np.ndarray:
        """One row of numbers for each text, in the same order."""
        return self._get([self.before[0] + text for text in texts])

    def question(self, text: str) -> np.ndarray:
        return self._get([self.before[1] + text])[0]

    def _get(self, texts: list[str]) -> np.ndarray:
        keys = [hashlib.sha256(f"{self.model}\\n{text}".encode()).hexdigest() for text in texts]
        known = {key: row[0] for key in keys if (row := self.db.execute("SELECT vector FROM numbers WHERE key = ?", (key,)).fetchone())}
        new = {key: text for key, text in zip(keys, texts) if key not in known}
        for group in batched(new.items(), 32):
            for (key, _), vector in zip(group, self._ask([text for _, text in group]), strict=True):
                known[key] = vector.tobytes()
                self.db.execute("INSERT OR REPLACE INTO numbers VALUES (?, ?)", (key, known[key]))
            self.db.commit()                                                    # after each group: a stop costs 32 texts, and not all of them
        return np.array([np.frombuffer(known[key], dtype="float32") for key in keys])

    def _ask(self, texts: list[str]) -> np.ndarray:
        try:
            answer = self.wire.post("/api/embed", json={"model": self.model, "input": texts, "truncate": False})
        except httpx.TransportError as error:
            raise NoMeaning(f"Ollama does not answer ({type(error).__name__}). Is it running?") from error
        if answer.status_code == 404:
            raise NoMeaning(f"the model is not here: ollama pull {self.model}")
        if answer.is_error:
            raise NoMeaning(f"{answer.status_code}: {answer.text[:200]}")
        vectors = np.array(answer.json()["embeddings"], dtype="float32")
        return vectors / np.linalg.norm(vectors, axis=1, keepdims=True)         # length 1: from now on a · b is the cosine


if __name__ == "__main__":
    meaning = Meaning(sqlite3.connect("numbers.db"))
    pages = ["A gift card is valid for two years.", "The pump finds no pressure.", "Opened coffee cannot come back."]
    for question in ("How long can a voucher be used?", "May I return a bag that I have opened?"):
        near = meaning.pages(pages) @ meaning.question(question)
        print(f"{question}  ->  {pages[near.argmax()]}  ({near.max():.2f})")`, { show: 1 }),
    C(B('`near.py`: اسأل ملفاً نصياً بكلماتك', '`near.py`: ask a text file in your own words'), `"""near.py: the lines of a text file that are nearest to a question.    python near.py notes.txt "Can I send it back?" """
import sqlite3
import sys
from pathlib import Path

import numpy as np

from meaning import Meaning

file, question = sys.argv[1:3]
lines = [line for line in Path(file).read_text(encoding="utf-8").splitlines() if line.strip()]
meaning = Meaning(sqlite3.connect("numbers.db"))
near = meaning.pages(lines) @ meaning.question(question)
for n in np.argsort(-near)[:3]:
    print(f"{near[n]:.2f}  {lines[n]}")`, { show: 1 })
  ],
  words: [
    W('embedding model', 'نموذج يحوّل النص إلى أرقام تقول عمّ يتحدث', 'a model that turns a text into numbers that say what it is about', 'The embedding model runs on my own computer.'),
    W('vector', 'قائمة أرقام لها ترتيب، مثل سهم له اتجاه وطول', 'an ordered list of numbers, like an arrow with a direction and a length', 'Each page has a vector of 768 numbers.'),
    W('dot product', 'اضرب كل رقمين متقابلين واجمع', 'multiply the numbers that stand opposite each other, and add them up', 'For vectors of length 1, the dot product is the cosine.'),
    W('cosine similarity', 'كم يتقارب اتجاها سهمين: من ‎-1 إلى 1', 'how close the directions of two arrows are, from -1 to 1', 'The cosine similarity of yes and no was 0.98.'),
    W('recall@k', 'في كم سؤال من مئة كانت القطعة الصحيحة بين أول k', 'for how many questions in a hundred the right piece was one of the first k', 'Our recall@3 is fine in English, and zero across languages.'),
    W('approximate index', 'فهرس سريع قد يفوته الأقرب أحياناً', 'a quick index that sometimes misses the nearest one', 'HNSW is an approximate index.')
  ],
  read: [
    R('Ollama: Embeddings', 'https://docs.ollama.com/capabilities/embeddings', 'صفحة قصيرة. اقرأ الطلب والجواب، ثم القائمة في الآخر.', 'A short page. Read the request and the answer, and then the list at the end.'),
    R('Claude docs: Embeddings', 'https://platform.claude.com/docs/en/build-with-claude/embeddings', 'اقرأ الجزء الأول: كيف تختار من يعطيك الأرقام. ثم الأسئلة في آخر الصفحة.', 'Read the first part, on how to choose who gives you the numbers, and then the questions at the end of the page.')
  ],
  challenge: B('اجمع عشرين سؤالاً سألها الناس حقاً في عملك أو بيتك، كما كتبوها وبأخطائها، واحذف منها الأسماء والأرقام الخاصة. اكتب عشرة أسطر أو أكثر فيها الأجوبة. لكل سؤال اكتب أي سطر هو الصحيح، **قبل** أن تشغّل شيئاً. ثم احسب الاسترجاع بين الثلاثة الأوائل مرتين: مرة بـ `near.py`، ومرة بعدد الكلمات المشتركة بين السؤال والسطر. في أي نوع من الأسئلة يخسر كل منهما؟',
    'Collect twenty questions that people have really asked at your work or at home, as they wrote them and with their mistakes, and take out names and private numbers. Write ten lines or more with the answers in them. For each question write down which line is the right one, **before** you run anything. Then work out the recall among the first three twice: once with `near.py`, and once by counting the words that the question and a line have in common. In which kind of question does each of them lose?'),
  quiz: [
    Q(B('عندك سطر واحد عن التوصيل، وصفحة كاملة عنه. ما الذي يتساوى فيهما أمام سؤال عن التوصيل؟', 'You have one line about delivery, and a whole page about it. What is equal in the two, for a question about delivery?'), [
      B('تشابه جيب التمام، لأنه ينظر إلى الاتجاه فقط', 'the cosine similarity, as it only looks at the direction'),
      B('حاصل الضرب النقطي، لأنه يجمع كل الأرقام', 'the dot product, as it adds up all of the numbers'),
      B('طول المتجه، لأن النصين يتحدثان عن موضوع واحد', 'the length of the vector, as both of them speak about the same subject'),
      B('لا شيء، فالصفحة الأطول أقرب دائماً', 'nothing, as the longer page is always nearer')
    ], B('الصفحة الطويلة سهم أطول في الاتجاه نفسه. جيب التمام يقسم على الطولين، فلا يبقى إلا الاتجاه. وحاصل الضرب وحده يكبر مع الطول، فيقدّم الأطول.', 'The long page is a longer arrow in the same direction. The cosine divides by both lengths, and only the direction is left. The dot product alone grows with the length, and puts the longer one first.'),
      `import math
def cosine(a, b): return math.sumprod(a, b) / (math.hypot(*a) * math.hypot(*b))
q, line, page = [0.5, 2.0], [0.4, 1.8], [4.0, 18.0]
print("the cosine similarity, as it only looks at the direction" if math.isclose(cosine(q, line), cosine(q, page)) and not math.isclose(math.sumprod(q, line), math.sumprod(q, page)) else "something else")`),
    Q(B('غيّرت نموذج التضمين، ونسيت أن تحسب أرقام الصفحات من جديد. والنموذجان يعطيان 768 رقماً. ماذا ترى؟', 'You have changed the embedding model, and forgot to work out the numbers of the pages again. Both models give 768 numbers. What do you see?'), [
      B('لا خطأ، بل صفحات لا علاقة لها بالسؤال', 'no error, but pages that have nothing to do with the question'),
      B('خطأ عند أول سؤال، لأن النموذجين لا يتفقان', 'an error with the first question, as the two models do not agree'),
      B('النتائج نفسها، لأن عدد الأرقام واحد', 'the same results, as there are equally many numbers'),
      B('نتائج أبطأ قليلاً حتى يمتلئ المخزن', 'results that are a little slower, until the store is full')
    ], B('حاصل الضرب يعمل مع أي متجهين لهما الطول نفسه. لكن كل نموذج له اتجاهاته، فالمقارنة بلا معنى. لذلك يدخل اسم النموذج في مفتاح كل متجه محفوظ.', 'A dot product works with any two vectors of the same size. But each model has directions of its own, so to compare them means nothing. That is why the name of the model belongs in the key of each saved vector.')),
    Q(B('التشابه بين «يمكن إرجاعها» و«لا يمكن إرجاعها» 0.98. ماذا تستنتج؟', 'The similarity of “can come back” and “cannot come back” is 0.98. What do you conclude?'), [
      B('الجملتان عن شيء واحد، والحكم في الصفحة', 'both are about one thing, and the page says what is true'),
      B('النموذج تالف، فيجب تنزيله من جديد', 'the model is damaged, and you have to download it again'),
      B('معناهما واحد تقريباً، فيكفي أن تحفظ واحدة منهما', 'they mean nearly the same, so it is enough to keep one of them'),
      B('الحد 0.95 صغير، والصحيح 0.99', 'the limit of 0.95 is too low, and 0.99 is right')
    ], B('الأرقام تقول عمّ يتحدث النص، ولا تقول ماذا يقول عنه. ولا حد ينقذك: جملة صحيحة بكلمات أخرى نالت 0.71 فقط.', 'The numbers say what a text is about, and not what it says about it. No limit can save you: a right sentence in other words had only 0.71.')),
    Q(B('يجد البحث الصفحة الصحيحة لـ 57 سؤالاً من 64. ما أول ما تسأل عنه قبل النشر؟', 'The search finds the right page for 57 of 64 questions. What do you ask first, before it goes out?'), [
      B('في أي نوع من الأسئلة وقعت السبعة الباقية؟', 'of which kind are the seven that are left?'),
      B('هل يوجد نموذج آخر يجد الصفحة الصحيحة لها كلها؟', 'is there another model that finds the right page for all of them?'),
      B('كم رقماً يعطي النموذج لكل نص؟', 'how many numbers does the model give for a text?'),
      B('هل يتسع القرص لكل المتجهات؟', 'is there room on the disk for all of the vectors?')
    ], B('عندنا كان ستة من السبعة من نوع واحد: سؤال بلغة وصفحة بلغة أخرى. لمن يسأل هكذا لا يعمل البحث أبداً، والمجموع يخفي ذلك.', 'With us six of the seven were of one kind: the question in one language, and the page in the other. For whoever asks like this the search never works, and the sum hides it.')),
    Q(B('لماذا ترسل `"truncate": False` إلى Ollama؟', 'Why do you send `"truncate": False` to Ollama?'), [
      B('كي تسمع خطأ حين يكون النص أطول مما يقرأ النموذج', 'to hear an error when a text is longer than the model can read'),
      B('كي يقرأ النموذج النص كله، مهما كان طول الصفحة', 'so that the model reads the whole text, however long the page may be'),
      B('كي تبقى الأرقام 768 ولا تصير أقل', 'so that there are always 768 numbers, and not fewer'),
      B('كي يعمل الطلب أسرع مع النصوص القصيرة', 'so that the request is quicker with short texts')
    ], B('النموذج له حد في كل الأحوال. الفرق هو: هل تعرف؟ بلا هذا الإعداد يُقطع آخر النص، وتصل أرقام تبدو سليمة، ولا يجد أحد ما كان هناك.', 'The model has its limit in any case. The difference is whether you know. Without this setting the end of the text is cut off, the numbers look fine, and nobody finds what was there.')),
    Q(B('متى تنتقل من SQLite وNumPy إلى قاعدة بيانات للمتجهات؟', 'When do you move from SQLite and NumPy to a vector database?'), [
      B('حين تقيس فتجد الضرب البسيط بطيئاً عندك', 'when you have measured that the simple product is too slow for you'),
      B('من أول يوم، فالبحث بالمعنى لا يعمل إلا مع قاعدة كهذه', 'from the first day, as a search by meaning does not work without such a database'),
      B('حين يزيد عدد القطع على ألف قطعة', 'when there are more than a thousand pieces'),
      B('حين تكون بعض الصفحات بالعربية', 'when some of the pages are in Arabic')
    ], B('مئة ألف قطعة أخذت 23 جزءاً من ألف من الثانية في قياسنا. الفهرس السريع يقرّب، وقد يفوته الأقرب. فلا تدفع هذا الثمن قبل أن تحتاج إليه.', 'A hundred thousand pieces took 23 thousandths of a second when we measured it. A quick index is not exact, and may miss the nearest one. So do not pay that price before you need to.')),
    T(B('`pages` مصفوفة NumPy فيها صف لكل صفحة، و`question` متجه السؤال، وطول كل متجه 1. اكتب التعبير الذي يعطي تشابه السؤال مع كل الصفحات معاً.', '`pages` is a NumPy array with a row for each page, `question` is the vector of the question, and each vector is 1 long. Write the expression that gives the similarity of the question with all pages at once.'), ['pages @ question', 'pages.dot(question)', 'np.dot(pages, question)', 'pages@question', 'np.matmul(pages, question)', 'question @ pages.T'], B('الرمز `@` يضرب كل صف في السؤال ويجمع، فيخرج رقم لكل صفحة. ولأن الأطوال 1 فهذا هو جيب التمام، بلا حلقة واحدة في بايثون.', 'The sign `@` multiplies each row with the question and adds up, so there is one number for each page. As the lengths are 1, this is the cosine, without a single loop in Python.'), { sp: 0, cs: 1 },
      `import numpy as np
pages, question = np.array([[1.0, 0.0], [0.6, 0.8]]), np.array([0.0, 1.0])
print("pages @ question" if (pages @ question).tolist() == [0.0, 0.8] else "something else")`),
    T(B('ما الكلمة الإنجليزية الواحدة لهذه النسبة: في كم سؤال من مئة كانت القطعة الصحيحة بين ما وجدناه؟', 'What is the one word for this share: for how many questions in a hundred was the right piece among those that we found?'), ['recall', 'Recall', 'the recall', 'recall@3', 'recall@k'], B('يقيس الاسترجاع ما لم يضع منك. وهو أول ما تقيسه في البحث: ما لم يُوجد لا يستطيع أي نموذج أن يجيب منه.', 'The recall measures what you did not lose. It is the first thing to measure in a search: no model can answer from a piece that was not found.')),
    O(B('رتّب طريق السؤال إلى أقرب صفحة.', 'Put the way from a question to the nearest page in order.'), [
      B('احسب بصمة من اسم النموذج والنص', 'make a hash of the name of the model and the text'),
      B('إن لم تكن البصمة محفوظة فاطلب الأرقام من النموذج', 'if this hash is not saved yet, ask the model for the numbers'),
      B('اجعل طول المتجه 1، واحفظه مع بصمته', 'make the vector 1 long, and save it with its hash'),
      B('اضرب مصفوفة الصفحات في متجه السؤال', 'multiply the array of the pages by the vector of the question'),
      B('رتّب الصفحات من الأكبر إلى الأصغر، وخذ أوائلها', 'sort the pages from the largest to the smallest, and take the first ones')
    ], B('البصمة أولاً، فهي التي تقرّر هل ندفع. والطول 1 قبل الحفظ، فلا نقسم بعد ذلك أبداً. ثم ضرب واحد للصفحات كلها، ثم الترتيب.', 'The hash comes first, as it decides whether we pay. The length of 1 comes before saving, so that we never divide again. Then one product for all pages, and then the order.'))
  ]
};
