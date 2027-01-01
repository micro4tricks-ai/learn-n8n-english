// Python week 48, day 5 — what it was worth, with a group that did not change; a story in which each number has a place; what I can do, and who can see it; one decision told in a minute; and a year made of real hours.
// Checked 2027-01-01 with Python 3.14.10 here, and the examples in the page too. story.py ran here with good and bad facts. The cafes, minutes, hours and the advert are made up; 130 words a minute is a usual speed for talking, and only a rough guide.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('هل كان يستحق، وما بعده', 'Was it worth it, and what next'),
  goal: B('تقيس ما وفّره مشروعك بمقارنة صادقة، وتكتب قصته بلا رقم من الذاكرة، وتعرف ما تستطيع أن تثبته، وتحكي قراراً واحداً في دقيقة، وتخطط لسنة من ساعاتك الحقيقية.',
        'You measure what your project has saved by an honest comparison, write its story without a number from memory, know what you can prove, tell one decision in a minute, and plan a year from your real hours.'),
  learn: [
    L(B('هل كان يستحق؟', 'Was it worth it?'),
      B('مرّ شهر. كانت سارة تحتاج في يناير إلى 952 دقيقة للمقاهي العشرين التي انتقلت، وفي فبراير إلى 250. فتكتب لهدى: «وفّرنا 11.7 ساعة في الشهر». والحساب صحيح.\n\n**لكن ماذا كان سيحدث بلا البرنامج؟** فبراير كان رمضان، والمقاهي تطلب أقل. لا تستطيع أن تعيد الشهر، لكن عندك 18 مقهى لم تنتقل بعد، ومرّت بالشهر نفسه:\n\n```\n20 cafes, with the program since February\n   January    140 orders   952 minutes   6.8 for each\n   February    96 orders   250 minutes   2.6 for each\n18 cafes, still by hand\n   January    115 orders   782 minutes   6.8 for each\n   February    80 orders   496 minutes   6.2 for each\n\nJanuary minus February:                    11.7 hours\nfewer orders in Ramadan, and the others:    5.8 hours\nand somebody looks after it:                3.3 hours\n\nall 255 orders of a month like January:     15.3 hours, if it goes on like this. We had said 23\n```\n\nثلاث خطوات، وكل واحدة أنقصت الرقم:\n\n1. **قارن بالطلب الواحد، لا بالمجموع.** المجموع ينزل لأن الطلبات نزلت.\n2. **قارن بمن لم يتغيّر.** هؤلاء أسرع أيضاً في فبراير (6.2 بدل 6.8)، لأن سارة أقل انشغالاً. هذا ليس من عملك.\n3. **اطرح ما يكلّفه البرنامج**: ساعتان ونصف ينظر فيهما إنسان.\n\nهل 3.3 فشل؟ لا: هذه عشرون مقهى في أهدأ شهر. والسطر الأخير يقول ما نتوقعه حين تنتقل كلها: 15 ساعة. **قل الرقمين، وقل أيهما قِيس وأيهما متوقع.** وقل أيضاً إننا وعدنا بثلاث وعشرين.\n\n**ومن يختار من ينتقل أولاً؟** إن اخترت أسهل عشرين فالمجموعتان مختلفتان من البداية. اختر بالقرعة، أو قارنهما في يناير أولاً: هنا 6.8 و6.8.',
        'A month has gone by. For the twenty cafes that changed, Sara needed 952 minutes in January and 250 in February. So you write to Huda: “we have saved 11.7 hours a month”. And the sum is right.\n\n**But what would have happened without the program?** February was Ramadan, and the cafes order less. You cannot repeat the month, but you have 18 cafes that did not change yet, and they went through the same month:\n\n```\n20 cafes, with the program since February\n   January    140 orders   952 minutes   6.8 for each\n   February    96 orders   250 minutes   2.6 for each\n18 cafes, still by hand\n   January    115 orders   782 minutes   6.8 for each\n   February    80 orders   496 minutes   6.2 for each\n\nJanuary minus February:                    11.7 hours\nfewer orders in Ramadan, and the others:    5.8 hours\nand somebody looks after it:                3.3 hours\n\nall 255 orders of a month like January:     15.3 hours, if it goes on like this. We had said 23\n```\n\nThree steps, and each has made the number smaller:\n\n1. **Compare one order, and not the sum.** The sum goes down because there were fewer orders.\n2. **Compare with those who did not change.** They were quicker in February as well (6.2 in place of 6.8), as Sara had less to do. That is not your work.\n3. **Take away what the program costs**: two and a half hours in which a person looks after it.\n\nIs 3.3 a failure? No: this is twenty cafes in the quietest month. And the last line says what we expect when all of them have changed: 15 hours. **Say both numbers, and say which was measured and which is expected.** And say as well that we had promised twenty-three.\n\n**And who chooses who goes first?** If you take the twenty easiest ones, the two groups are different from the start. Choose by a draw, or compare them in January first: here it is 6.8 and 6.8.'),
      `MONTHS = {  # orders, and minutes that Sara needed for them
    "20 cafes, with the program since February": {"January": (140, 952), "February": (96, 250)},
    "18 cafes, still by hand": {"January": (115, 782), "February": (80, 496)}}
CARE = 2.5 * 60                                 # minutes a month: somebody looks after the program

def each(orders, minutes):
    return minutes / orders

for group, months in MONTHS.items():
    print(group)
    for month, (orders, minutes) in months.items():
        print(f"   {month:9} {orders:4} orders {minutes:5} minutes   {each(orders, minutes):.1f} for each")

with_it, by_hand = MONTHS.values()
plain = with_it["January"][1] - with_it["February"][1]
others = each(*by_hand["February"]) / each(*by_hand["January"])        # what changed without any program
orders = with_it["February"][0]
without = orders * each(*with_it["January"]) * others                  # what February would have cost
saved = without - with_it["February"][1]
print(f"\\nJanuary minus February:                    {plain / 60:4.1f} hours")
print(f"fewer orders in Ramadan, and the others:   {saved / 60:4.1f} hours")
print(f"and somebody looks after it:               {(saved - CARE) / 60:4.1f} hours")

month = sum(months["January"][0] for months in MONTHS.values())
better = each(*with_it["January"]) * others - each(*with_it["February"])
print(f"\\nall {month} orders of a month like January:     {month * better / 60:4.1f} hours, if it goes on like this. We had said 23")`,
      B('قلت لهدى 11.7 ساعة في مارس. وفي أبريل عادت الطلبات، وعادت ساعات سارة معها، وسألت هدى: «أين ذهب التوفير؟» لم يذهب. لم يكن كله موجوداً.', 'You told Huda 11.7 hours in March. In April the orders came back, and so did Sara\'s hours, and Huda asked: “where has the saving gone?” It has gone nowhere. A part of it was never there.'), { run: 1 }),
    L(B('قصة لا رقم فيها من الذاكرة', 'A story with no number from memory'),
      B('مشروعك الآن قصة ستحكيها سنوات: في السيرة، وفي مقابلة، ولعميل ثانٍ. صفحة واحدة، بخمسة أجزاء:\n\n1. **من وماذا كان يحدث.** «سارة تكتب كل طلب في Excel.» شخص وعمل، لا «الشركات تعاني من».\n2. **ماذا يحدث الآن.** جملة يفهمها من لا يبرمج.\n3. **كم.** رقمان أو ثلاثة، قبل وبعد.\n4. **قرار واحد صعب**، ولماذا لم تختر الآخر.\n5. **ما لم ينجح.** هذا الجزء يجعل الباقي مصدَّقاً.\n\nوالخطر في الثالث. تكتب «80%» لأنك تذكر أنه كان رقماً جيداً، ثم يُنسخ إلى ثلاث صفحات، ويسألك أحد من أين جاء:\n\n```\nline 3  lost: where does it come from?\nline 4  80%: typed by hand\nline 4  “thousands”: how many?\n```\n\n**فلا تكتب رقماً بيدك.** القالب `story.py` يأخذ النص وفيه `{{before}}`، ويأخذ الأرقام من `facts.toml`، ولكل رقم مكان ينظر فيه القارئ. رقم بلا مكان؟ لا توجد صفحة. وفي آخر الصفحة تظهر الأماكن كلها وحدها.\n\n**وانظر إلى سطر `lost`.** «لم يضع أي طلب» أجمل جملة في القصة، ولا دليل عليها: لم يعدّ أحد. فإما أن تعدّ الرسائل والطلبات الآن، وإما أن تحذف الجملة.\n\n**وقبل أن تنشر:** اسأل هدى. الأرقام أرقامها، والأسماء أسماء عملائها. اكتب «متجر قهوة في جدة» إن لم تسمح بالاسم، ولا تضع لقطة شاشة فيها طلب حقيقي.',
        'Your project is now a story that you will tell for years: in a CV, in an interview, to a second customer. One page, with five parts:\n\n1. **Who, and what was going on.** “Sara types each order into Excel.” A person and some work, and not “businesses struggle with”.\n2. **What happens now.** A sentence that is clear to somebody who does not write programs.\n3. **How much.** Two or three numbers, before and after.\n4. **One hard decision**, and why you did not take the other way.\n5. **What did not go well.** This part is why the rest is believed.\n\nAnd the danger is in the third. You write “80%” because you remember that it was a good number, then it is copied to three pages, and somebody asks where it came from:\n\n```\nline 3  lost: where does it come from?\nline 4  80%: typed by hand\nline 4  “thousands”: how many?\n```\n\n**So do not type a number by hand.** The template `story.py` takes the text with `{{before}}` in it, and the numbers from `facts.toml`, and each number has a place where a reader can look. A number without a place? Then there is no page. And at the end of the page all the places are listed by themselves.\n\n**And look at the line `lost`.** “No order was lost” is the nicest sentence in the story, and there is no proof of it: nobody has counted. So either count the messages and the orders now, or take the sentence out.\n\n**And before you publish it:** ask Huda. The numbers and the names of the customers belong to the shop. Write “a coffee shop in Jeddah” if the name is not allowed, and show no picture of the screen with a real order in it.'),
      `import re

FACTS = {  # the number, and where it comes from
    "before": (6.8, "minutes.csv, January"), "after": (2.6, "minutes.csv, February"),
    "right": (39, "golden/2027-02-10.txt"), "golden": (40, "golden/2027-02-10.txt"), "lost": (0, None)}

STORY = """Sara typed each order of the cafes into Excel: {before} minutes each.
Now a program reads the message, and Sara only looks at it: {after} minutes.
It reads {right} of {golden} difficult messages right. No order was lost ({lost}).
Customers are 80% happier, and it will save thousands of riyals."""

def check(story, facts):
    """Each number in a story comes from a fact, and each fact from a place."""
    for number, line in enumerate(story.splitlines(), 1):
        for name in re.findall(r"{(\\w+)}", line):
            if name not in facts:
                yield number, f"{name}: nobody knows this number"
            elif not facts[name][1]:
                yield number, f"{name}: where does it come from?"
        for typed in re.findall(r"\\d[\\d.,]*%?", re.sub(r"{\\w+}", "", line)):
            yield number, f"{typed}: typed by hand"
        for word in re.findall(r"\\b(thousands|huge|always|never|everybody|best)\\b", line):
            yield number, f"“{word}”: how many?"

for number, problem in check(STORY, FACTS):
    print(f"line {number}  {problem}")
good = "\\n".join(STORY.splitlines()[:3]).replace(" No order was lost ({lost}).", "")
print("\\n" + good.format(**{name: value for name, (value, _) in FACTS.items()}))`,
      B('كتبت في سيرتك «وفّر النظام 40% من الوقت». سألك المقابل: «أربعون في المئة من ماذا؟» لم تتذكر، وكانت بقية المقابلة عن ذلك.', 'Your CV said “the system saved 40% of the time”. You were asked in the interview: “forty percent of what?” You did not remember, and the rest of the talk was about that.'), { run: 1 }),
    L(B('ما أستطيعه، ومن يراه', 'What I can do, and who can see it'),
      B('درست 48 أسبوعاً. ما الذي تستطيعه الآن؟ الجواب السهل قائمة كلمات: Python، Docker، FastAPI. وكل السير فيها هذه الكلمات.\n\nضع بجانب كل كلمة عمودين: **أين يستطيع شخص أن يراه، ومتى فعلته آخر مرة.** ثم خذ إعلاناً حقيقياً واحداً، ومرّ عليه:\n\n```\nPython       proof       github: orders, 1,900 lines with tests\nPostgreSQL   proof       github: orders/migrations\nDocker       proof       the program runs at a shop\nFastAPI      only words  I did it, and nobody can see it: one evening of work\nPlaywright   long ago    github: price-watch. Run it once before you talk about it\nKubernetes   not yet     say so, and say what comes closest\n\n3 of 6 can be seen today\n```\n\nأربع حالات، ولكل واحدة عمل مختلف:\n\n- **دليل:** ضعه في السطر نفسه، رابطاً لا وصفاً.\n- **كلام فقط:** فعلتَه في تمرين أو عند عميل لا تستطيع أن تظهره. مساء واحد يجعله مرئياً: مشروع صغير واحد، يعمل بأمر واحد.\n- **قبل زمن:** شغّله مرة قبل أن تتكلم عنه. ما لم تفعله من عشرة أشهر ستتلعثم فيه.\n- **ليس بعد:** قلها كما هي. «لم أعمل بـKubernetes. شغّلت حاويات في الإنتاج بـcompose، وأعرف ما الذي سيضيفه.» هذه جملة أقوى من «لدي معرفة أساسية».\n\n**ولا تضع مستوى ولا نجوماً.** «Python: 90%» لا تعني شيئاً، ولا «خبير». وهذا الموقع لا يمنح شهادة معتمدة: الشهادة هي المستودع الذي يعمل.\n\n**أين تكون الأدلة؟** ثلاثة مشاريع تعمل أفضل من عشرين نصف منتهية. ثبّت الثلاثة في صفحتك على GitHub، واجعل البقية خاصة أو أرشِفها.',
        'You have studied for 48 weeks. What can you do now? The easy answer is a list of words: Python, Docker, FastAPI. And all CVs have these words.\n\nPut two columns next to each word: **where can somebody see it, and when did I do it last?** Then take one real advert, and go through it:\n\n```\nPython       proof       github: orders, 1,900 lines with tests\nPostgreSQL   proof       github: orders/migrations\nDocker       proof       the program runs at a shop\nFastAPI      only words  I did it, and nobody can see it: one evening of work\nPlaywright   long ago    github: price-watch. Run it once before you talk about it\nKubernetes   not yet     say so, and say what comes closest\n\n3 of 6 can be seen today\n```\n\nThere are four states, and each asks for something else:\n\n- **Proof:** put it into the same line, as a link and not as a description.\n- **Only words:** you did it in an exercise, or for a customer whose work you cannot show. One evening makes it visible: one small project that runs with one command.\n- **Long ago:** run it once before you talk about it. You will get stuck in what you have not done for ten months.\n- **Not yet:** say it as it is. “I have not worked with Kubernetes. I have run containers for real users with compose, and I know what it would add.” This sentence is stronger than “I have basic knowledge”.\n\n**And give no level and no stars.** “Python: 90%” means nothing, and nor does a grand title. And this site does not give an accredited certificate: the proof is the repository that works.\n\n**Where do the proofs live?** Three projects that work are better than twenty that are half finished. Pin the three to your page on GitHub, and make the others private or put them into the archive.'),
      `from datetime import date

TODAY = date(2027, 3, 1)
PROOFS = {  # what, where somebody can see it, and when I last did it
    "python": ("github: orders, 1,900 lines with tests", date(2027, 2, 20)),
    "postgresql": ("github: orders/migrations", date(2027, 2, 11)),
    "docker": ("the program runs at a shop", date(2027, 1, 30)),
    "playwright": ("github: price-watch", date(2026, 5, 2)),
    "fastapi": ("", date(2026, 11, 3))}
ADVERT = ["Python", "PostgreSQL", "Docker", "FastAPI", "Playwright", "Kubernetes"]

def look(wanted, proofs, today):
    for skill in wanted:
        where, last = proofs.get(skill.lower(), (None, None))
        if where is None:
            yield skill, "not yet", "say so, and say what comes closest"
        elif not where:
            yield skill, "only words", "I did it, and nobody can see it: one evening of work"
        elif (today - last).days > 180:
            yield skill, "long ago", f"{where}. Run it once before you talk about it"
        else:
            yield skill, "proof", where

rows = list(look(ADVERT, PROOFS, TODAY))
for skill, state, what in rows:
    print(f"{skill:12} {state:11} {what}")
print(f"\\n{sum(state == 'proof' for _, state, _ in rows)} of {len(rows)} can be seen today")`,
      B('وضعت Kubernetes في السيرة لأن الإعلان يطلبه، وشاهدت فيديو عنه. كان أول سؤال في المقابلة عنه، وكان يمكن أن يكون عن المشروع الذي يعمل عند هدى.', 'You put Kubernetes into your CV because the advert asked for it, and you had watched a video. The first question of the interview was about it, and it could have been about the project that works at Huda\'s shop.'), { run: 1 }),
    L(B('قرار واحد في دقيقة', 'One decision in a minute'),
      B('«حدّثني عن مشروعك.» من يجيب بقائمة أدوات يشبه كل من جاء قبله. ومن يحكي **قراراً واحداً** يظهر أنه كان هناك.\n\nخذ سطراً من «لماذا ولماذا لا» في `PROJECT.md`، واحكِه بأربع جمل:\n\n1. ما المشكلة، عند أي شخص.\n2. ما الطريق الآخر الذي فكرت فيه، ولماذا كان مغرياً.\n3. ما الذي جرّبته أو قِسته، بالرقم، وماذا اخترت. **وما ثمنه.**\n4. ما الذي لم تره، ومتى تغيّر رأيك.\n\nالمثال فيه جوابان عن السؤال نفسه، وبرنامج صغير يسمعهما:\n\n```\nfirst\n   seconds              12\n   numbers              0\n   another way          False\n   the price            False\n   a mistake of my own  False\n   empty words          [\'best\', \'scalable\', \'robust\', \'modern\', \'well\']\nsecond\n   seconds              57\n   numbers              5\n   another way          True\n   the price            True\n   a mistake of my own  True\n   empty words          []\n```\n\nالجواب الأول يستطيع أن يقوله من قرأ صفحة عن PostgreSQL. والثاني لا يقوله إلا من كان هناك في ذلك الأسبوع.\n\n**البرنامج يعدّ الكلمات، ولا يعرف هل الجواب صحيح.** استعمله لتجد ما ينقص، ثم احكِ لإنسان، ودعه يسأل ثلاث مرات «لماذا؟». إن انتهيت عند الثانية فارجع إلى القرار وافهمه.\n\n**وثلاثة أخطاء شائعة:**\n\n- **«نحن» في كل جملة.** قل ما فعلته أنت، وما فعله غيرك. وإن كتب وكيل الكود فقل ذلك، وقل كيف راجعته: هذا عمل أيضاً.\n- **القفز إلى الأدوات.** السامع لا يعرف سارة بعد.\n- **«كل شيء سار جيداً».** لا أحد يصدّقها. الخطأ الذي وجدته وأصلحته هو أفضل ما عندك.',
        '“Tell me about your project.” Whoever answers with a list of tools sounds like everybody who came before. Whoever tells **one decision** shows that they were there.\n\nTake a line from “why, and why not” in `PROJECT.md`, and tell it in four sentences:\n\n1. What the problem was, and for whom.\n2. Which other way you thought about, and what was good about it.\n3. What you tried or measured, with the number, and what you took. **And its price.**\n4. What you did not see, and when you would change your mind.\n\nThe example has two answers to the same question, and a small program that listens to them:\n\n```\nfirst\n   seconds              12\n   numbers              0\n   another way          False\n   the price            False\n   a mistake of my own  False\n   empty words          [\'best\', \'scalable\', \'robust\', \'modern\', \'well\']\nsecond\n   seconds              57\n   numbers              5\n   another way          True\n   the price            True\n   a mistake of my own  True\n   empty words          []\n```\n\nThe first answer can come from anybody who has read a page about PostgreSQL. The second can only come from somebody who was there in that week.\n\n**The program counts words, and does not know whether the answer is right.** Use it to find what is missing, then tell it to a person, and let them ask “why?” three times. If you are at an end after the second, go back to the decision and understand it.\n\n**And three common mistakes:**\n\n- **“We” in each sentence.** Say what you did, and what others did. And if an agent wrote the code, say so, and say how you checked it: that is work, too.\n- **Jumping to the tools.** The listener does not know Sara yet.\n- **“Everything went well.”** Nobody believes it. The mistake that you found and repaired is the best that you have.'),
      `import re

FIRST = """We used PostgreSQL because it is the best database and very scalable. We built a robust
pipeline with a modern architecture and everything worked well."""

SECOND = """Sara's orders were in one Excel file, and two people could not write into it at the same time.
I thought about SQLite first: it has no server and costs nothing. But two programs write here, the one that
reads the messages and the one for invoices, and in my trial 3 of 200 writes had to wait for more than 5 seconds.
So I took PostgreSQL. The price is a server that somebody has to look after, about 30 minutes each month.
What I did not see: I made no backup for the first 2 weeks. I found it out while I was writing the runbook.
I would change my mind if it were one shop with one screen: then SQLite is enough."""

def listen(answer):
    """Is there something in it that only somebody who was there can say?"""
    words = len(answer.split())
    return {"seconds": round(words / 130 * 60), "numbers": len(re.findall(r"\\b\\d[\\d,.]*\\b", answer)),
            "another way": bool(re.search(r"\\b(instead|first|thought about|other way)\\b", answer)),
            "the price": bool(re.search(r"\\b(price|costs?|slower|harder)\\b", answer)),
            "a mistake of my own": bool(re.search(r"\\bI (did not|forgot|was wrong|missed)\\b", answer)),
            "empty words": re.findall(r"\\b(best|robust|scalable|modern|powerful|well)\\b", answer)}

for name, answer in (("first", FIRST), ("second", SECOND)):
    print(name, *(f"   {key:20} {value}" for key, value in listen(answer).items()), sep="\\n")`,
      B('تدربت على جواب طويل وحفظته. سُئلت: «ولماذا ليس ملف Excel على الشبكة؟» لم يكن هذا في الجواب، فتوقفت. كانت هدى قد سألت السؤال نفسه قبل شهرين.', 'You practised a long answer and learned it by heart. Then came: “and why not an Excel file on the network?” It was not in the answer, and you stopped. Huda had asked the same question two months before.'), { run: 1 }),
    L(B('سنة من ساعات حقيقية', 'A year made of real hours'),
      B('انتهت الأسابيع الثمانية والأربعون. والخطة الأولى لكل أحد هي: كل شيء، بعشر ساعات في الأسبوع. انظر إلى ملاحظاتك بدل ذلك:\n\n```\nthe best week 11 hours, the usual one 4.5. In a year 216, and 162 can be planned\n   yes  finish: a second customer for the orders       60 hours\n   yes  keep: one topic again each week                24 hours\n   no   learn: JavaScript, weeks 1 to 12              110 hours\n   no   learn: Kubernetes                              90 hours\n   no   build: an app of my own                       150 hours\n```\n\n**المعتاد هو الوسيط، لا أحسن أسبوع.** واترك ربعاً لما لا يعرفه أحد اليوم: مرض، وعميل، وشيء جديد لم يوجد بعد.\n\nوالنتيجة قاسية: هدفان من خمسة. **لكنها تقول ذلك في أول السنة، لا في آخرها.** إن أردت JavaScript أكثر من العميل الثاني، فبدّلهما الآن. هذا قرار، أما «سأفعل الاثنين» فليس قراراً.\n\n**ثلاثة أنواع من الأهداف، وخذ واحداً من كل نوع على الأكثر:**\n\n- **أنهِ:** شيء له آخر، يستخدمه شخص.\n- **احفظ:** ما تعلمته ينسى إن لم تفعله. موضوع واحد كل أسبوع، نصف ساعة، **بلا نظر**.\n- **تعلّم:** شيء واحد جديد، لأن عملاً حقيقياً يحتاج إليه. والأفضل أن يكون سببه سطراً في «ليس بعد».\n\n**وكيف تختار موضوع هذا الأسبوع؟** ما نجحت فيه ينتظر أطول: 7 أيام، ثم 21، ثم 60، ثم 180. وما فشلت فيه يبدأ من 7:\n\n```\nthis week again, without looking:\n   transactions         now\n   a restore            now\n   async                now\n   regular expressions  on 13 March\n```\n\n«بلا نظر» هي الكلمة المهمة. أن تقرأ الدرس مرة أخرى مريح، ولا يقول لك شيئاً. افتح ملفاً فارغاً، واكتب، ثم قارن.\n\n**وهذا الموقع يبقى.** الاختبارات لا تُغلق، ورحلة JavaScript بجانب هذه. لكن أفضل أسبوع قادم ليس درساً: هو أسبوع يستخدم فيه شخص ما صنعته.',
        'The forty-eight weeks are over. And everybody\'s first plan is: all of it, with ten hours a week. Look at your notes instead:\n\n```\nthe best week 11 hours, the usual one 4.5. In a year 216, and 162 can be planned\n   yes  finish: a second customer for the orders       60 hours\n   yes  keep: one topic again each week                24 hours\n   no   learn: JavaScript, weeks 1 to 12              110 hours\n   no   learn: Kubernetes                              90 hours\n   no   build: an app of my own                       150 hours\n```\n\n**The usual week is the median, and not the best one.** And leave a quarter for what nobody can know today: being ill, a customer, something new that does not exist yet.\n\nThe result is hard: two goals of five. **But it says so at the beginning of the year, and not at the end.** If you want JavaScript more than the second customer, swap them now. That is a decision, and “I will do both” is none.\n\n**There are three kinds of goals, and take at most one of each:**\n\n- **Finish:** something that has an end, and that somebody uses.\n- **Keep:** what you have learned is forgotten if you do not do it. One topic each week, half an hour, **without looking**.\n- **Learn:** one new thing, because some real work needs it. At best it comes from a line that said “not yet”.\n\n**And how do you choose the topic of this week?** What went well waits longer: 7 days, then 21, then 60, then 180. And what went wrong begins at 7 again:\n\n```\nthis week again, without looking:\n   transactions         now\n   a restore            now\n   async                now\n   regular expressions  on 13 March\n```\n\n“Without looking” are the words that matter. To read the lesson again feels good and tells you nothing. Open an empty file, write, and compare after that.\n\n**And this site stays.** The tests do not close, and the JavaScript journey is next to this one. But the best week to come is not a lesson: it is a week in which somebody uses what you have made.'),
      `from datetime import date, timedelta
from statistics import median

HOURS = [9, 2, 0, 6, 4, 11, 5, 0, 7, 4, 3, 5]           # the last twelve weeks, from the notes
GOALS = [("finish: a second customer for the orders", 60), ("keep: one topic again each week", 24),
         ("learn: JavaScript, weeks 1 to 12", 110), ("learn: Kubernetes", 90), ("build: an app of my own", 150)]

week = median(HOURS)
year = week * 48
free = year * 0.75                                       # a quarter is for what nobody can know today
print(f"the best week {max(HOURS)} hours, the usual one {week:.1f}. In a year {year:.0f}, and {free:.0f} can be planned")
for goal, hours in GOALS:
    fits = hours <= free
    free -= hours if fits else 0
    print(f"   {'yes' if fits else 'no ':4} {goal:44} {hours:4} hours")

TOPICS = {  # when I last did it without help, and how often that went well in a row
    "transactions": (date(2026, 11, 20), 2), "regular expressions": (date(2027, 2, 20), 1),
    "async": (date(2026, 9, 1), 3), "a restore": (date(2027, 2, 10), 0)}
WAIT = [7, 21, 60, 180]                                  # days until the next time

today = date(2027, 3, 1)
print("\\nthis week again, without looking:")
for topic, (last, well) in sorted(TOPICS.items(), key=lambda row: row[1][0] + timedelta(WAIT[min(row[1][1], 3)])):
    due = last + timedelta(WAIT[min(well, 3)])
    print(f"   {topic:20} {'now' if due <= today else f'on {due:%d %B}'}")`,
      B('كتبت خطة من ثمانية أهداف ليلة رأس السنة. في مارس كنت متأخراً في كلها، فتركتها كلها. كان هدف واحد سيكتمل.', 'You wrote a plan with eight goals on the last night of the year. In March you were behind with all of them, so you dropped them all. One goal would have been finished.'), { run: 1 })
  ],
  practice: [
    P('في `e1.py` اجعل دقائق فبراير عند المجموعة اليدوية 544 بدل 496. كيف يتغيّر التوفير؟ ولماذا؟', 'In `e1.py` make the February minutes of the group by hand 544 in place of 496. How does the saving change, and why?', 'يرتفع من 5.8 إلى 6.7 ساعات: من لم يتغيّر لم يصبح أسرع، فالتحسن كله من البرنامج.', 'It goes up from 5.8 to 6.7 hours: those who did not change were not quicker, so all of the gain comes from the program.'),
    P('في `e2.py` أعطِ `lost` مصدراً، واحذف السطر الرابع من القصة. هل بقيت مشكلة؟', 'In `e2.py` give `lost` a source, and take the fourth line out of the story. Is there still a problem?', 'لا. لكن المصدر يجب أن يكون موجوداً: البرنامج يرى أن الخانة ليست فارغة، ولا يفتح الملف.', 'No. But the source has to exist: the program sees that the field is not empty, and does not open the file.'),
    P('خذ إعلان عمل حقيقياً تريده، وضعه في `ADVERT` في `e3.py` مع أدلتك. كم ترى اليوم؟', 'Take a real advert for work that you want, and put it into `ADVERT` in `e3.py` with your proofs. How many can be seen today?', 'اختر سطراً واحداً من «كلام فقط» واجعله مرئياً هذا الأسبوع. هذا أسرع من تعلّم شيء جديد.', 'Take one line that is “only words”, and make it visible this week. That is quicker than learning something new.'),
    P('اكتب قراراً واحداً من مشروعك بالإنجليزية، وضعه في `e4.py`. ماذا ينقص؟', 'Write one decision of your project in English and put it into `e4.py`. What is missing?', 'أكثر ما ينقص: الثمن، والخطأ. ثم احكِه بصوت مسموع وقِس الوقت بالساعة، لا بعدد الكلمات.', 'What is mostly missing: the price, and the mistake. Then tell it out loud, and take the time with a clock, not by counting words.'),
    P('ضع ساعاتك الحقيقية لآخر اثني عشر أسبوعاً في `e5.py`. إن لم تكتبها، فخمّن ثم انقص الثلث. كم هدفاً يبقى؟', 'Put your real hours of the last twelve weeks into `e5.py`. If you did not write them down, guess, and take a third away. How many goals are left?', 'إن بقي هدف واحد فهذا جيد. رتّب القائمة من جديد حتى يكون هو ما تريده حقاً.', 'If one goal is left, that is fine. Put the list into another order until it is the one that you really want.'),
    P('في `e5.py` غيّر عدد النجاحات عند «async» من 3 إلى 1. متى موعده؟ هل يجب أن يتغيّر الكود؟', 'In `e5.py` change how often “async” went well from 3 to 1. When is it due? Does the code have to change?', 'ما زال `now`: مرّ نصف عام، وصار أكثر تأخراً. يصعد فقط إلى أول القائمة.', 'It is still `now`: half a year has gone by, and it is even later. It only moves to the top of the list.')
  ],
  drills: [
    D(B('اكتب `honest(changed, same, care)`. كل مجموعة `((orders, minutes), (orders, minutes))` قبل وبعد. خذ الدقائق للطلب الواحد. ما كان سيحدث للمجموعة التي تغيّرت بلا البرنامج: دقائقها للطلب قبل، مضروبة في التغيّر النسبي عند المجموعة الأخرى، وفي عدد طلباتها بعد. أعط ما وُفّر بالساعات بعد طرح `care` (بالدقائق)، مقرّباً إلى منزلة واحدة. وأعط `None` إن كان أحد أعداد الطلبات صفراً أو كانت دقائق المجموعة الأخرى قبل صفراً.', 'Write `honest(changed, same, care)`. Each group is `((orders, minutes), (orders, minutes))`, before and after. Take the minutes for one order. What would have happened to the group that changed without the program: its minutes for one order before, times the relative change of the other group, times its number of orders after. Give what was saved in hours after taking away `care` (in minutes), rounded to one place. Give `None` if one of the numbers of orders is zero, or the minutes of the other group before are zero.'),
      `def honest(changed, same, care):
    before, after = changed
    return round((before[1] - after[1]) / 60, 1)`,
      { test: `changed, same = ((140, 952), (96, 250)), ((115, 782), (80, 496))
assert honest(changed, same, 0) == 5.8, honest(changed, same, 0)
assert honest(changed, same, 150) == 3.3
assert honest(((100, 600), (100, 300)), ((50, 300), (50, 300)), 0) == 5.0
assert honest(((100, 600), (100, 300)), ((50, 300), (50, 150)), 0) == 0.0, "the others halved as well: nothing came from us"
assert honest(((100, 600), (0, 0)), same, 0) is None
assert honest(changed, ((0, 0), (80, 496)), 0) is None
assert honest(changed, ((10, 0), (80, 496)), 0) is None
assert honest(((10, 60), (10, 60)), ((10, 60), (10, 60)), 60) == -1.0` },
      [B('تغيّر الآخرين: `(m2 / o2) / (m1 / o1)`.', 'The change of the others: `(m2 / o2) / (m1 / o1)`.'), B('افحص الأصفار أولاً: `if not all((o1, o2, c1, c2, m1)): return None`.', 'Look for the zeros first: `if not all((o1, o2, c1, c2, m1)): return None`.')],
      `def honest(changed, same, care):
    (c1, before), (c2, after) = changed
    (o1, m1), (o2, m2) = same
    if not all((c1, c2, o1, o2, m1)):
        return None
    others = (m2 / o2) / (m1 / o1)
    without = before / c1 * others * c2
    return round((without - after - care) / 60, 1)`),
    D(B('اكتب `tell(text, facts)`. في `text` أماكن مثل `{{before}}`، و`facts` قاموس من الاسم إلى `(value, place)`. أعط `(page, problems)`. المشكلات بترتيب ظهورها في النص: `"unknown: <اسم>"` إن لم يوجد، و`"no place: <اسم>"` إن كان المكان فارغاً أو `None`، و`"typed: <رقم>"` لكل مجموعة أرقام متتالية خارج الأماكن. إن وُجدت مشكلة فـ`page` هي `None`، وإلا فالنص بعد وضع القيم.', 'Write `tell(text, facts)`. In `text` there are places such as `{{before}}`, and `facts` is a dictionary from a name to `(value, place)`. Give `(page, problems)`. The problems in the order in which they come in the text: `"unknown: <name>"` if it is not there, `"no place: <name>"` if the place is empty or `None`, and `"typed: <number>"` for each run of digits outside of the places. If there is a problem, `page` is `None`, and else it is the text with the values in it.'),
      `def tell(text, facts):
    for name, (value, place) in facts.items():
        text = text.replace("{{" + name + "}}", str(value))
    return text, []`,
      { test: `facts = {"before": (6.8, "minutes.csv"), "after2": (2.6, "minutes.csv"), "lost": (0, ""), "gain": ("15 hours", None)}
assert tell("from {{before}} to {{after2}} minutes", facts) == ("from 6.8 to 2.6 minutes", []), tell("from {{before}} to {{after2}} minutes", facts)
assert tell("80% of {{all}}, {{lost}} lost, in 12 days {{gain}}", facts) == (None, ["typed: 80", "unknown: all", "no place: lost", "typed: 12", "no place: gain"])
assert tell("nothing to say", {}) == ("nothing to say", [])
assert tell("{{a}}", {"a": ("{{b}}", "x"), "b": (1, "x")}) == ("{{b}}", []), "a value is not read again"` },
      [B('نمط واحد للاثنين يحفظ الترتيب: `r"{{(\\\\w+)}}|(\\\\d+)"` مع `re.finditer`.', 'One pattern for both keeps the order: `r"{{(\\\\w+)}}|(\\\\d+)"`, with `re.finditer`.'), B('ضع القيم بـ`re.sub` ودالة، مرة واحدة، لا بـ`replace` في حلقة.', 'Put the values in with `re.sub` and a function, once, and not with `replace` in a loop.')],
      `import re

def tell(text, facts):
    problems = []
    for found in re.finditer(r"{{(\\w+)}}|(\\d+)", text):
        name, typed = found.groups()
        if typed:
            problems.append(f"typed: {typed}")
        elif name not in facts:
            problems.append(f"unknown: {name}")
        elif not facts[name][1]:
            problems.append(f"no place: {name}")
    if problems:
        return None, problems
    return re.sub(r"{{(\\w+)}}", lambda found: str(facts[found[1]][0]), text), []`),
    D(B('اكتب `next_evening(adverts, proofs, today)`. ‏`adverts` قائمة إعلانات، وكل إعلان قائمة مهارات (بأي حالة أحرف، وقد تتكرر في الإعلان نفسه). و`proofs` قاموس من المهارة بأحرف صغيرة إلى `(where, last)`. المهارة ناقصة إن لم تكن في `proofs`، أو كان `where` فارغاً، أو مضى أكثر من 180 يوماً. أعط المهارة الناقصة التي يطلبها أكبر عدد من **الإعلانات**، بأحرف صغيرة. عند التساوي: ما كان في `proofs` أولاً (أقرب إلى النهاية)، ثم بالأبجدية. وإن لم ينقص شيء فأعط `None`.', 'Write `next_evening(adverts, proofs, today)`. `adverts` is a list, and each advert is a list of skills (in any case of letters, perhaps twice in one advert). `proofs` is a dictionary from a skill in small letters to `(where, last)`. A skill is missing if it is not in `proofs`, if `where` is empty, or if more than 180 days have passed. Give the missing skill that the largest number of **adverts** ask for, in small letters. If equal: one that is in `proofs` first (it is closer to the end), and then by the alphabet. If nothing is missing, give `None`.'),
      `def next_evening(adverts, proofs, today):
    wanted = [skill for advert in adverts for skill in advert if skill not in proofs]
    return max(wanted, key=wanted.count)`,
      { test: `from datetime import date
today = date(2027, 3, 1)
proofs = {"python": ("github", date(2027, 2, 1)), "fastapi": ("", date(2027, 2, 1)), "playwright": ("github", date(2026, 5, 2)), "sql": ("github", date(2026, 9, 2))}
adverts = [["Python", "FastAPI", "Kubernetes", "kubernetes"], ["python", "Playwright", "AWS"], ["Python", "fastapi", "SQL", "AWS"]]
assert next_evening(adverts, proofs, today) == "fastapi", next_evening(adverts, proofs, today)
assert next_evening(adverts[1:2], proofs, today) == "playwright", "one each, and this one was nearly there"
assert next_evening([["Rust", "Go"], ["go", "rust"]], proofs, today) == "go"
assert next_evening([["Python", "sql"]], proofs, today) is None, "180 days are not more than 180"
assert next_evening([], proofs, today) is None` },
      [B('لكل إعلان مجموعة: `{skill.lower() for skill in advert}`، ثم `Counter`.', 'One set for each advert: `{skill.lower() for skill in advert}`, and then a `Counter`.'), B('‏`min(missing, key=lambda skill: (-count[skill], skill not in proofs, skill), default=None)`.', '`min(missing, key=lambda skill: (-count[skill], skill not in proofs, skill), default=None)`.')],
      `from collections import Counter

def next_evening(adverts, proofs, today):
    count = Counter(skill for advert in adverts for skill in {word.lower() for word in advert})

    def missing(skill):
        where, last = proofs.get(skill, ("", today))
        return not where or (today - last).days > 180
    return min(filter(missing, count), key=lambda skill: (-count[skill], skill not in proofs, skill), default=None)`),
    D(B('اكتب `plan(hours, goals, weeks)`. ‏`hours` ساعات الأسابيع الماضية، و`goals` قائمة `(name, hours)` بترتيب الأهمية. الساعات التي نخطط لها: الوسيط ضرب `weeks` ضرب ثلاثة أرباع. مرّ على الأهداف بالترتيب، وخذ الهدف إن اتسع له الباقي، وإلا فاتركه وانظر إلى الذي بعده، لكن لا تأخذ أكثر من ثلاثة. أعط `(names, free)`: الأسماء، والباقي مقرّباً إلى أقرب عدد صحيح بـ`round`. إن كان عندك أقل من أربعة أسابيع في `hours` فأعط `([], None)`.', 'Write `plan(hours, goals, weeks)`. `hours` are the hours of the past weeks, and `goals` is a list of `(name, hours)` in the order of what matters most. The hours that we plan: the median times `weeks` times three quarters. Go through the goals in order, and take a goal if it fits into what is left, else leave it and look at the next one, but do not take more than three. Give `(names, free)`: the names, and what is left, with `round`. If there are fewer than four weeks in `hours`, give `([], None)`.'),
      `def plan(hours, goals, weeks):
    free = sum(hours) / len(hours) * weeks
    names = [name for name, need in goals if need < free]
    return names, round(free)`,
      { test: `goals = [("finish", 60), ("learn", 110), ("keep", 24), ("build", 78), ("read", 1)]
assert plan([9, 2, 0, 6, 4, 11, 5, 0, 7, 4, 3, 5], goals, 48) == (["finish", "keep", "build"], 0), plan([9, 2, 0, 6, 4, 11, 5, 0, 7, 4, 3, 5], goals, 48)
assert plan([40, 1, 1, 1, 1], goals, 48) == (["keep", "read"], 11), "one large week is no usual week"
assert plan([5, 5, 5], goals, 48) == ([], None)
assert plan([0, 0, 0, 0], goals, 48) == ([], 0)
assert plan([4, 4, 4, 4], [], 10) == ([], 30)` },
      [B('‏`statistics.median(hours) * weeks * 0.75`.', '`statistics.median(hours) * weeks * 0.75`.'), B('‏`if need <= free and len(names) < 3:`، ثم اطرح.', '`if need <= free and len(names) < 3:`, and then take it away.')],
      `from statistics import median

def plan(hours, goals, weeks):
    if len(hours) < 4:
        return [], None
    free = median(hours) * weeks * 0.75
    names = []
    for name, need in goals:
        if need <= free and len(names) < 3:
            names.append(name)
            free -= need
    return names, round(free)`),
    D(B('اكتب `due(log, today)`. ‏`log` قائمة `(day, topic, well)` بالترتيب: يوم، وموضوع، وهل نجحت بلا نظر. ينتظر الموضوع بعد آخر مرة 7 أيام إن فشلت فيها أو نجحت مرة واحدة متتالية، و21 بعد نجاحين متتاليين، و60 بعد ثلاثة، و180 بعد أربعة أو أكثر. أعط المواضيع التي حان موعدها حتى `today`، الأكثر تأخراً أولاً، وعند التساوي بالاسم.', 'Write `due(log, today)`. `log` is a list of `(day, topic, well)` in order: a day, a topic, and whether it went well without looking. After the last time a topic waits for 7 days if it went wrong or went well once in a row, 21 after two in a row, 60 after three, and 180 after four or more. Give the topics that are due by `today`, the latest first, and by name if they are equal.'),
      `def due(log, today):
    last = {topic: day for day, topic, well in log}
    return [topic for topic, day in last.items() if (today - day).days > 7]`,
      { test: `from datetime import date
d = lambda month, day: date(2027, month, day)
log = [(d(1, 1), "sql", True), (d(1, 1), "async", True), (d(1, 8), "sql", True), (d(1, 9), "async", False), (d(1, 29), "sql", True), (d(1, 30), "regex", True)]
assert due(log, d(2, 6)) == ["async", "regex"], due(log, d(2, 6))
assert due(log, d(2, 5)) == ["async"]
assert due(log, d(3, 30)) == ["async", "regex", "sql"]
assert due(log, d(3, 29)) == ["async", "regex"]
many = [(d(1, n), "git", True) for n in range(1, 8)]
assert due(many, d(7, 5)) == [] and due(many, d(7, 6)) == ["git"]
assert due([(d(1, 1), "b", True), (d(1, 1), "a", False)], d(1, 8)) == ["a", "b"]
assert due([], d(1, 1)) == []` },
      [B('احفظ لكل موضوع `(day, row)`، و`row = row + 1 if well else 0`.', 'Keep `(day, row)` for each topic, with `row = row + 1 if well else 0`.'), B('‏`WAIT = [7, 7, 21, 60, 180]`، والموضع `min(row, 4)`.', '`WAIT = [7, 7, 21, 60, 180]`, and the place is `min(row, 4)`.')],
      `from datetime import timedelta

WAIT = [7, 7, 21, 60, 180]

def due(log, today):
    state = {}
    for day, topic, well in log:
        row = state[topic][1] if topic in state else 0
        state[topic] = day, row + 1 if well else 0
    dates = {topic: day + timedelta(days=WAIT[min(row, 4)]) for topic, (day, row) in state.items()}
    return sorted((topic for topic in dates if dates[topic] <= today), key=lambda topic: (dates[topic], topic))`)
  ],
  code: [
    C(B('`story.py`: قصة لا رقم فيها بلا مكان', '`story.py`: a story with no number that has no place'), `"""story.py: the story of your project, in which no number is typed by hand.

    uv run python story.py            STORY.md.in and facts.toml become STORY.md

In STORY.md.in you write {{saved}} where the number belongs. In facts.toml it has a value and a place:

    [saved]
    value = "15 hours a month"
    from = "side_by_side.csv and minutes.csv, 1 March"

A digit in the text, a fact without a place, or a fact that nobody has written down: then there is no page.
For a number that is no claim (week 24, Python 3.14) write a fact as well. It takes a minute, and you look at it once.
"""
import re
import sys
import tomllib
from pathlib import Path

EMPTY = r"\\b(huge|massive|best|robust|scalable|seamless|cutting-edge|revolutionary|always|never|everybody)\\b"

def problems(text, facts):
    for number, line in enumerate(text.splitlines(), 1):
        for name in re.findall(r"{{(\\w+)}}", line):
            if name not in facts:
                yield number, f"{name} is not in facts.toml"
            elif not str(facts[name].get("from", "")).strip():
                yield number, f"{name} has no “from”: where can somebody look?"
        bare = re.sub(r"{{\\w+}}|\\]\\([^)]*\\)|^\\s*\\d+\\.\\s", "", line)        # facts, links, and the numbers of a list
        for typed in re.findall(r"\\d[\\d.,:/-]*", bare):
            yield number, f"{typed} was typed by hand"
        for word in re.findall(EMPTY, bare, re.IGNORECASE):
            yield number, f"“{word}”: say what you have measured"

def main():
    text = Path("STORY.md.in").read_text(encoding="utf-8")
    facts = tomllib.loads(Path("facts.toml").read_text(encoding="utf-8"))
    found = list(problems(text, facts))
    for number, problem in found:
        print(f"line {number}: {problem}")
    if found:
        return 1
    used = list(dict.fromkeys(re.findall(r"{{(\\w+)}}", text)))
    page = re.sub(r"{{(\\w+)}}", lambda match: str(facts[match[1]]["value"]), text)
    places = "\\n".join(f"- {facts[name]['value']}: {facts[name]['from']}" for name in used)
    Path("STORY.md").write_text(f"{page.rstrip()}\\n\\n## Where the numbers come from\\n\\n{places}\\n", encoding="utf-8")
    print(f"STORY.md: {len(used)} numbers, each with a place")
    if left := sorted(facts.keys() - set(used)):
        print("not used:", ", ".join(left))
    return 0

if __name__ == "__main__":
    sys.exit(main())`, { show: 1 }),
    C(B('`YEAR.md`: سنة من ساعات حقيقية', '`YEAR.md`: a year made of real hours'), `# YEAR: what I do with my hours

From ____________ to ____________. I look at this page again on the first day of each month.

## My hours

The last twelve weeks, from my notes: ___ ___ ___ ___ ___ ___ ___ ___ ___ ___ ___ ___
The usual week (the median): ___ hours. In 48 weeks: ___. I plan three quarters of it: ___ hours.

## At most three goals

| Goal | How will somebody else see that it is done? | Hours | First small piece, and the day |
|---|---|---|---|
| finish: |  |  |  |
| keep: one topic again each week, without looking | the notes below | 24 |  |
| learn: |  |  |  |

What I do **not** do this year: ______________________________________________

## What I can do, and who can see it

| What | Where can somebody look? | When did I last do it? |
|---|---|---|
|  |  |  |

## Again, without looking

After it went well: 7 days, 21 days, 60 days, 180 days. If it did not go well: begin at 7 again.

| Topic | Small task, no more than 30 minutes | Last time | Well in a row | Next time |
|---|---|---|---|---|
|  |  |  |  |  |

## Each first of the month

- What did I finish? (not: what did I begin)
- How many hours were it really?
- What do I take off this page?`, { show: 1 })
  ],
  words: [
    W('control group', 'مجموعة لم يتغيّر عندها شيء، نقارن بها', 'a group for which nothing has changed, to compare with', 'The 18 other cafes are our control group.'),
    W('case study', 'قصة مشروع واحد: قبل، وبعد، وكم', 'the story of one project: before, after, and how much', 'The case study is one page with three numbers.'),
    W('track record', 'ما أنجزته من قبل ويستطيع غيرك أن يراه', 'what you have done before, and others can see', 'Three working projects are a good track record.'),
    W('retrospective', 'نظرة إلى الوراء: ما نجح، وما نغيّره', 'a look back: what went well, and what we change', 'Our retrospective took half an hour.'),
    W('opportunity cost', 'ما تتركه حين تختار شيئاً آخر', 'what you give up when you choose something else', 'The opportunity cost of Kubernetes is a second customer.'),
    W('spaced repetition', 'أن تعيد الشيء بعد فترات تطول', 'to do something again after waits that grow longer', 'Spaced repetition keeps SQL in my head.')
  ],
  read: [
    R('GOV.UK: before-and-after study', 'https://www.gov.uk/guidance/before-and-after-study-comparative-studies', 'متى تكفي المقارنة بين قبل وبعد، ومتى تخدعك، مع مثال كامل.', 'When comparing before and after is enough, and when it misleads you, with a full example.'),
    R('Julia Evans: write down what you did', 'https://jvns.ca/blog/brag-documents/', 'لماذا تنسى ما أنجزته، وكيف تحفظه في ملف واحد يكبر مع الأسابيع.', 'Why you forget what you have done, and how to keep it in one file that grows with the weeks.')
  ],
  challenge: B('اكتب قصة مشروعك في صفحة واحدة بـ`story.py`، مع رقم قبل ورقم بعد ومكان لكل واحد، ومع شيء لم ينجح. أرِها لشخص لا يبرمج، واسأله: «ماذا يفعل البرنامج؟» إن لم يعرف فأعد كتابة السطر الثاني. ثم احكِ قراراً واحداً في دقيقة لشخص يسأل «لماذا؟» ثلاث مرات. وأخيراً املأ `YEAR.md` من ساعاتك الحقيقية، بثلاثة أهداف على الأكثر.',
        'Write the story of your project on one page with `story.py`, with a number before, a number after and a place for each, and with something that did not go well. Show it to somebody who does not write programs, and ask: “what does the program do?” If they do not know, write the second line again. Then tell one decision in a minute to somebody who asks “why?” three times. And at last fill in `YEAR.md` from your real hours, with three goals at most.'),
  quiz: [
    T(B('كم دقيقة وفّر البرنامج في الطلب الواحد حقاً؟ اكتب ما يطبعه الكود.\n\n```python\nbefore, after = 8.0, 3.0                  # minutes for one order, with the program\nothers_before, others_after = 8.0, 6.0    # and by hand\nprint(before * others_after / others_before - after)\n```', 'How many minutes did the program really save for one order? Write what the code prints.\n\n```python\nbefore, after = 8.0, 3.0                  # minutes for one order, with the program\nothers_before, others_after = 8.0, 6.0    # and by hand\nprint(before * others_after / others_before - after)\n```'), ['3.0'], B('لا خمس. دقيقتان منها حصل عليهما من لم يستخدم البرنامج أيضاً.', 'Not five. Two of them went to those without the program as well.'), {}, `before, after = 8.0, 3.0                  # minutes for one order, with the program
others_before, others_after = 8.0, 6.0    # and by hand
print(before * others_after / others_before - after)`),
    Q(B('انتقلت أسهل عشرين مقهى أولاً، وقورنت بالباقي. ما المشكلة؟', 'The twenty easiest cafes changed first, and were compared with the rest. What is the problem?'), [
      B('المجموعتان مختلفتان من البداية', 'the two groups differ from the start'),
      B('عشرون مقهى عدد قليل للمقارنة', 'twenty cafes are too few to compare'),
      B('الشهر الواحد أقصر من أن يكفي', 'one month is too short to be enough'),
      B('الباقي يعرف أنه يُقارن به الآن', 'the rest know that they are compared')
    ], B('السهل أسرع قبل البرنامج أيضاً. اختر بالقرعة، أو قارن المجموعتين قبل التغيير.', 'What is easy was quicker before the program, too. Choose by a draw, or compare the two groups before the change.')),
    Q(B('«لم يضع أي طلب منذ شهر.» ماذا تحتاج هذه الجملة؟', '“No order was lost for a month.” What does this sentence need?'), [
      B('عدّاً للرسائل وللطلبات', 'a count of messages and orders'),
      B('كلمة أقوى من «لم يضع»', 'a stronger word than “no order”'),
      B('موافقة سارة على الجملة', 'Sara\'s yes to the sentence'),
      B('رسماً ملوناً بجانبها', 'a colourful chart next to it')
    ], B('لم يشتكِ أحد ليست مثل لم يضع شيء. من ضاع طلبه قد يشتري من مكان آخر بصمت.', 'That nobody complained is not the same as nothing was lost. Whoever lost an order may buy somewhere else in silence.')),
    T(B('أي الأرقام كُتبت بيد؟ اكتب ما يطبعه الكود.\n\n```python\nimport re\nline = "{{before}} minutes, and 40% less in week 3"\nprint(re.findall(r"\\d+", re.sub(r"{{\\w+}}", "", line)))\n```', 'Which numbers were typed by hand? Write what the code prints.\n\n```python\nimport re\nline = "{{before}} minutes, and 40% less in week 3"\nprint(re.findall(r"\\d+", re.sub(r"{{\\w+}}", "", line)))\n```'), ['[\'40\', \'3\']', '["40", "3"]'], B('الرقم في `{{before}}` له مكان. والأربعون لا يعرف أحد من أين جاءت.', 'The number in `{{before}}` has a place. And nobody knows where the forty came from.'), { sp: 0 }, `import re
line = "{{before}} minutes, and 40% less in week 3"
print(re.findall(r"\\d+", re.sub(r"{{\\w+}}", "", line)))`),
    Q(B('الإعلان يطلب Kubernetes ولم تعمل به قط. ماذا تكتب؟', 'The advert asks for Kubernetes, and you have never worked with it. What do you write?'), [
      B('لم أعمل به، وهذا أقرب ما فعلته', 'I have not, and this is the closest I did'),
      B('معرفة أساسية جيدة بـKubernetes', 'a good basic knowledge of Kubernetes'),
      B('لا شيء، وأنتظر أن يسألوني عنه', 'nothing, and wait until they ask me'),
      B('Kubernetes، فسأتعلمه قبل المقابلة', 'Kubernetes, as I will learn it before we meet')
    ], B('الجملة الصادقة تنقل السؤال التالي إلى ما تعرفه. والأخرى تنقله إلى ما لا تعرفه.', 'The honest sentence takes the next question to what you know. The others take it to what you do not.')),
    Q(B('أي جملة لا يقولها إلا من كان هناك؟', 'Which sentence can only come from somebody who was there?'), [
      B('انتظر 3 من 200 أكثر من 5 ثوانٍ', '3 of 200 had to wait for more than 5 seconds'),
      B('‏PostgreSQL قاعدة قوية وتتحمل الضغط', 'PostgreSQL is strong, and can take a lot of load'),
      B('بنينا النظام بأحدث الأدوات الموجودة', 'we built the system with the newest tools'),
      B('سار كل شيء جيداً، وكان الفريق رائعاً', 'everything went well, and the team was great')
    ], B('رقم من تجربتك لا يوجد في أي صفحة أخرى. والثلاث الباقية تصلح لأي مشروع.', 'A number from your own trial is on no other page. The other three fit any project.')),
    T(B('ما الفرق بين المتوسط والأسبوع المعتاد؟ اكتب ما يطبعه الكود.\n\n```python\nfrom statistics import mean, median\nhours = [2, 3, 3, 4, 28]\nprint(mean(hours) - median(hours))\n```', 'How far is the mean from the usual week? Write what the code prints.\n\n```python\nfrom statistics import mean, median\nhours = [2, 3, 3, 4, 28]\nprint(mean(hours) - median(hours))\n```'), ['5', '5.0'], B('أسبوع واحد فيه 28 ساعة جعل المتوسط 8. من يخطط بثماني ساعات يتأخر في كل أسبوع تقريباً.', 'One week of 28 hours made the mean 8. Whoever plans with eight hours is behind in nearly each week.'), {}, `from statistics import mean, median
hours = [2, 3, 3, 4, 28]
print(mean(hours) - median(hours))`),
    Q(B('تريد أن تعرف هل ما زلت تعرف المعاملات (transactions). ماذا تفعل؟', 'You want to know whether you still know transactions. What do you do?'), [
      B('تكتب واحدة في ملف فارغ، ثم تقارن', 'write one in an empty file, and then compare'),
      B('تقرأ الدرس مرة أخرى ببطء شديد', 'read the lesson once more, very slowly'),
      B('تشاهد شرحاً جديداً من شخص آخر', 'watch a new explanation by somebody else'),
      B('تفتح الكود القديم وتتصفحه سريعاً', 'open your old code and go through it')
    ], B('القراءة تبدو معرفة لأن كل سطر مألوف. والملف الفارغ لا يجامل.', 'Reading feels like knowing, because each line looks familiar. An empty file does not flatter.')),
    O(B('قرار واحد في دقيقة. رتّب:', 'One decision in a minute. Put it in order.'), [
      B('من كانت عنده المشكلة', 'who had the problem'),
      B('الطريق الآخر، وما الجيد فيه', 'the other way, and what was good about it'),
      B('ما قِسته، وما اخترته', 'what you measured, and what you took'),
      B('الثمن', 'the price'),
      B('ما لم تره، ومتى تغيّر رأيك', 'what you did not see, and when you would change your mind')
    ], B('يبدأ بشخص، وينتهي بما تعلمته. والأدوات في الوسط، حيث يفهم السامع لماذا جاءت.', 'It begins with a person, and ends with what you have learned. The tools are in the middle, where it is clear why they came.'))
  ]
};
