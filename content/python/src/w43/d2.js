// Python week 43, day 2 — a rule for all cases in place of three examples: kinds of rules, where the cases come from, making a case small, the library Hypothesis, and stories next to a simple model.
// Checked 2027-01-01 with Python 3.14.10 here and in the page; the Hypothesis files with hypothesis 6.179.0 and pytest 9.0.2 (red with the mistake, green after the repair).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('قاعدة بدل ثلاثة أمثلة', 'A rule in place of three examples'),
  goal: B('أن تكتب قاعدة تصح في كل حالة، وتصنع حالات من الأطراف، وتصغّر ما يكسرها، وتقارن برنامجك بنموذج بسيط.',
        'You can write a rule that is true in every case, make cases from the edges, shrink what breaks it, and compare your program with a simple model.'),
  learn: [
    L(B('قاعدة بدل ثلاثة أمثلة', 'A rule in place of three examples'),
      B('تسعة أصدقاء يشترون هدية معاً. الدالة `share` تقسم المبلغ بالهللات. عندها ثلاثة أمثلة في الاختبار، وكلها صحيحة: 100 على 4، و1,000 على 3، و0 على 2.\n\nالمثال يقول: «في هذه الحالة الجواب كذا». والقاعدة تقول: «**في كل حالة** يصح كذا». للقسمة أربع قواعد، ولا تحتاج أي منها إلى معرفة الجواب:\n\n1. لا يضيع شيء: مجموع الأجزاء هو المبلغ.\n2. جزء لكل شخص.\n3. لا أحد يدفع أقل من صفر.\n4. لا يختلف جزءان بأكثر من هللة.\n\nثم يصنع الحاسوب ألف حالة ويفحصها. في المثال تنكسر القاعدة الرابعة بعد أربع حالات: 699 على 9 تعطي ثمانية أجزاء من 78، وجزءاً من 75.\n\n**كيف تجد قاعدة؟** أربعة أنواع تكفي في أغلب الأحيان:\n\n| النوع | السؤال | في المتجر |\n|---|---|---|\n| ذهاب وعودة | هل يرجع كما كان؟ | أكتب سطر الفاتورة ثم أقرؤه |\n| ما لا يتغير أبداً | ماذا يبقى صحيحاً دائماً؟ | مجموع الأجزاء هو المبلغ |\n| طريقان إلى جواب واحد | هل يقول البطيء البسيط الشيء نفسه؟ | التقرير الجديد بجانب القديم |\n| السؤال نفسه بشكل آخر | ماذا لا يجب أن يغيّر الجواب؟ | ترتيب الأسطر في السلة |\n\nوالسر أن **فحص الجواب أسهل من إيجاده**. لا تعرف أفضل توزيع للطلبات على الصناديق، لكنك ترى فوراً أن صندوقاً أثقل من الحد.\n\n**قاعدة واحدة لا تكفي.** ‏«المجموع هو المبلغ» تقبل `[699, 0, 0, 0, 0, 0, 0, 0, 0]`. فاسأل بعد كل قاعدة: ما أسوأ دالة تقبلها قواعدي كلها؟',
        'Nine friends buy a present together. The function `share` divides the money in halalas. It has three examples in its test, and all are right: 100 for 4, 1,000 for 3, and 0 for 2.\n\nAn example says: “in this case the answer is so”. A rule says: “**in every case** this is true”. For sharing there are four of them, and for none do you have to know the answer:\n\n1. Nothing gets lost: the sum of the parts is the amount.\n2. One part for each person.\n3. Nobody pays less than nothing.\n4. No two parts differ by more than one halala.\n\nThen the computer makes a thousand cases, and checks them. In the example the fourth rule breaks after four cases: 699 for 9 gives eight parts of 78, and one of 75.\n\n**How do you find a rule?** Four kinds are mostly enough:\n\n| The kind | The question | In the shop |\n|---|---|---|\n| there and back | does it come back as it was? | I write the line of a receipt, and read it |\n| what never changes | what is always true? | the sum of the parts is the amount |\n| two ways to one answer | does the slow and simple one say the same? | the new report next to the old one |\n| the same question in another form | what must not change the answer? | the order of the lines in a cart |\n\nAnd the secret is that **to check an answer is easier than to find it**. You do not know the best way to put the orders into boxes, but you see at once that a box is heavier than the limit.\n\n**One rule is not enough.** “The sum is the amount” accepts `[699, 0, 0, 0, 0, 0, 0, 0, 0]`. So ask after each rule: which is the worst function that all my rules accept?'),
      `import random


def share(halalas, people):
    """Shares the money out. Each part is a whole number, and nothing gets lost."""
    each = round(halalas / people)
    return [each] * (people - 1) + [halalas - each * (people - 1)]


def better(halalas, people):
    each, left = divmod(halalas, people)
    return [each + 1] * left + [each] * (people - left)


assert share(100, 4) == [25, 25, 25, 25]                       # three examples, and all are fine
assert share(1000, 3) == [333, 333, 334]
assert share(0, 2) == [0, 0]

RULES = {
    "nothing gets lost": lambda halalas, people, parts: sum(parts) == halalas,
    "one part for each": lambda halalas, people, parts: len(parts) == people,
    "nobody gets less than nothing": lambda halalas, people, parts: min(parts) >= 0,
    "no two differ by more than 1": lambda halalas, people, parts: max(parts) - min(parts) <= 1,
}
for function in (share, better):
    chance = random.Random(1)
    print(function.__name__)
    for name, rule in RULES.items():
        for tried in range(1, 1001):
            halalas, people = chance.randrange(1000), chance.randrange(1, 10)
            parts = function(halalas, people)
            if not rule(halalas, people, parts):
                print(f"   {name:31} BROKEN after {tried} cases: {halalas} for {people} gives {parts}")
                break
        else:
            print(f"   {name:31} holds in 1,000 cases")
print("and yet: share(5, 9) is", share(5, 9))                  # the third rule is broken as well, and our thousand cases never came here`,
      B('اقرأ آخر سطر في الناتج. القاعدة الثالثة «صحّت في 1,000 حالة»، ومع ذلك يدفع أحدهم **ناقص** ثلاث هللات عند قسمة 5 على 9. ألف حالة خضراء ليست برهاناً. هي ألف حالة.', 'Read the last line of the output. The third rule “holds in 1,000 cases”, and still somebody pays **minus** three halalas when 5 are shared by 9. A thousand green cases are no proof. They are a thousand cases.'), { run: 1 }),
    L(B('من أين تأتي الحالات؟', 'Where do the cases come from?'),
      B('القاعدة الثالثة في الدرس السابق تنكسر في 16 حالة من 9,000 ممكنة. ألف محاولة عشوائية تخطئها كلها مرة من كل ست تقريباً. ليس الحل مليون محاولة. الحل أن تبحث **حيث تسكن الأخطاء**.\n\nفي المثال سطر فاتورة يُكتب ثم يُقرأ. فيه خطأ مشهور: 12 ريالاً و5 هللات تُكتب `12.5`، وتُقرأ 12 ريالاً و50.\n\n| المولّد | كم حالة لم ترجع كما كانت |\n|---|---|\n| `simple`: خمسة حروف، وسعر بين 1 و100 ريال | 0 من 300 |\n| `with_edges`: نصفها من الأطراف | 127 من 300 |\n\nلماذا لا شيء في الأول؟ كل أسعاره من مضاعفات 10 هللات. لم يكتب أحد ذلك عن قصد. كتب `* 10` ليبدو السعر «طبيعياً»، فأخفى الخطأ الوحيد.\n\n**أطراف تستحق مكاناً في كل مولّد:**\n\n- الأعداد: 0، 1، الحد نفسه، وواحد قبله وواحد بعده، وعدد كبير جداً.\n- النصوص: فارغ، مسافة، العربية، نص طويل، **والرموز التي يستعملها الكود نفسه** مثل `@` و`x2`.\n- القوائم: فارغة، عنصر واحد، عنصران متساويان، مرتبة أصلاً.\n- التواريخ: آخر يوم في الشهر، 29 فبراير، منتصف الليل.\n\n**واحسب ما جرّبت.** المثال يطبع كم مرة كانت الهللات أقل من 10، وكم مرة كان في الاسم مسافة. في المولّد البسيط: لا مسافة واحدة في 300 حالة. بلا هذا العدد كنت ستقول: «جرّبنا 300 حالة وكلها سليمة».\n\n**ولا تولّد ما لا يمكن أن يصل.** إذا كان النموذج يرفض الاسم الفارغ قبل هذه الدالة، فالاسم الفارغ إنذار كاذب. ضيّق المولّد، واكتب بجانبه أين يُرفض. وإذا لم تجد أين يُرفض، فقد وجدت الخطأ الحقيقي.',
        'The third rule of the last lesson breaks in 16 of 9,000 possible cases. A thousand tries by chance miss all of them about one time in six. A million tries are not the answer. The answer is to search **where mistakes live**.\n\nIn the example the line of a receipt is written and then read. There is a famous mistake in it: 12 riyals and 5 halalas are written as `12.5`, and read as 12 riyals and 50.\n\n| The generator | How many cases did not come back as they were |\n|---|---|\n| `simple`: five letters, and a price between 1 and 100 riyals | 0 of 300 |\n| `with_edges`: half of them from the edges | 127 of 300 |\n\nWhy nothing in the first one? All its prices are multiples of 10 halalas. Nobody did that on purpose. The `* 10` was written so that a price looks “natural”, and it hid the only mistake.\n\n**Edges that deserve a place in each generator:**\n\n- Numbers: 0, 1, the limit itself, one before and one after it, and a very large one.\n- Texts: an empty one, a space, Arabic, a long one, **and the signs that the code uses itself**, such as `@` and `x2`.\n- Lists: an empty one, one item, two that are equal, one that is sorted already.\n- Dates: the last day of a month, 29 February, midnight.\n\n**And count what you have tried.** The example prints how often the halalas were below 10, and how often there was a space in the name. In the simple generator: not one space in 300 cases. Without this number you would have said: “we have tried 300 cases, and all are fine”.\n\n**And do not make what can never arrive.** If the form refuses an empty name before this function, an empty name is a false alarm. Make the generator narrower, and write next to it where such a name is refused. And if you do not find where, you have found the real mistake.'),
      `import random
from collections import Counter


def parse(line):
    """'coffee x2 @12.50' -> ('coffee', 2, 1250)"""
    name, pieces, price = line.rsplit(" ", 2)
    return name, int(pieces[1:]), round(float(price[1:]) * 100)


def show(name, pieces, halalas):
    return f"{name} x{pieces} @{halalas // 100}.{halalas % 100}"


def simple(chance):                                            # what everybody writes first
    return "".join(chance.choices("abcdefgh", k=5)), chance.randrange(1, 100), chance.randrange(10, 1000) * 10


def with_edges(chance):                                        # half of them from the places where mistakes live
    name = chance.choice(["", " ", "x2", "قهوة", "coffee @home", "a" * 300, "two words", "".join(chance.choices("ab c", k=4))])
    pieces = chance.choice([0, 1, 9, 10, chance.randrange(1000)])
    halalas = chance.choice([0, 1, 5, 9, 10, 99, 100, 101, 1005, chance.randrange(10 ** 6)])
    return name, pieces, halalas


for make in (simple, with_edges):
    chance, wrong, kinds = random.Random(3), [], Counter()
    for _ in range(300):
        order = make(chance)
        kinds["halalas below 10"] += order[2] % 100 < 10
        kinds["a space in the name"] += " " in order[0]
        try:
            back = parse(show(*order))
        except ValueError as error:
            back = error
        if back != order:
            wrong.append((order, show(*order), back))
    print(f"{make.__name__}: {len(wrong)} of 300 did not come back. We tried {dict(kinds)}")
    for order, text, back in wrong[:2]:
        print(f"   {order} -> {text!r} -> {back}")`,
      B('كان المولّد في متجر آخر يصنع تواريخ بين 1 و28 من الشهر، «حتى لا نحتاج إلى التفكير في فبراير». عمل سنتين بلا خطأ واحد. والتقرير الشهري كان يضيّع يوم 31 في كل مرة.', 'In another shop the generator made dates between the 1st and the 28th, “so that we need not think about February”. It ran for two years without one mistake. And the monthly report lost the 31st each time.'), { run: 1 }),
    L(B('صغّر الحالة قبل أن تقرأها', 'Make the case small before you read it'),
      B('وجد الحاسوب سلة تكسر القاعدة:\n\n```\n[(6068, 3), (2069, 1), (717, 0), (2242, 1)]\n```\n\nأربعة أسطر، وخمس قطع. أين الخطأ؟ في السعر؟ في السطر الذي كميته صفر؟ في الترتيب؟ تبدأ بالحساب باليد، وتضيع نصف ساعة.\n\n**التصغير** يفعل هذا عنك: يجرّب سلة أبسط قليلاً. ما زالت تكسر القاعدة؟ يأخذها ويكمل منها. لا تكسرها؟ يجرّب غيرها. ويتوقف حين لا توجد سلة أبسط تكسرها. في المثال أربع خطوات:\n\n```\n[(1, 1)]\n```\n\nقطعة واحدة بهللة، والمجموع صفر. الآن تقرأ الخطأ ولا تبحث عنه: «قطعة واحدة صارت مجانية». العرض يقول: واحدة مجانية من كل **ثلاث**. والكود يبدأ العد من أول قطعة.\n\n**ماذا يعني «أبسط»؟** أنت تقرر في `smaller`:\n\n- احذف سطراً كاملاً. هذا أولاً، لأنه يختصر أكثر.\n- اجعل العدد صفراً، ثم نصفه، ثم أقل بواحد.\n- اجعل النص أقصر، ثم حروفه `a`.\n\nالصفر والنصف يصلان بسرعة، والواحد يصل إلى الحد بالضبط. بلا النصف تحتاج إلى مليون خطوة من مليون.\n\n**والحالة الصغيرة تقول أين الحد.** إذا توقف التصغير عند 101، فابحث عن 100 في الكود.\n\nالفكرة ليست للاختبارات فقط. ملف من 40,000 سطر يوقف برنامج الاستيراد؟ احذف نصفه وجرّب. بعد نحو 16 محاولة يبقى سطر واحد، إذا كان السبب في سطر واحد.',
        'The computer has found a cart that breaks the rule:\n\n```\n[(6068, 3), (2069, 1), (717, 0), (2242, 1)]\n```\n\nFour lines, and five pieces. Where is the mistake? In the price? In the line with a quantity of zero? In the order? You begin to work it out by hand, and half an hour is gone.\n\nTo **shrink** does this for you: try a cart that is a little simpler. Does it still break the rule? Take it, and go on from there. Does it not? Try another one. And stop when no simpler cart breaks it. In the example it takes four steps:\n\n```\n[(1, 1)]\n```\n\nOne piece for one halala, and the total is zero. Now you read the mistake, and do not search for it: “a single piece was free”. The offer says: one of each **three** is free. And the code begins to count with the first piece.\n\n**What does “simpler” mean?** You decide that in `smaller`:\n\n- Take out a whole line. This comes first, as it saves the most.\n- Make a number zero, then half of it, then less by one.\n- Make a text shorter, and then its letters an `a`.\n\nThe zero and the half get there fast, and the one reaches the exact limit. Without the half you need a million steps from a million.\n\n**And a small case says where the limit is.** If the shrinking stops at 101, look for a 100 in the code.\n\nThe idea is not only for tests. A file of 40,000 lines stops your import? Take out half of it, and try. After about 16 tries one line is left, if the cause is in a single line.'),
      `import random


def total(cart):
    """The dearest piece of each three is free."""
    prices = sorted((price for price, pieces in cart for _ in range(pieces)), reverse=True)
    return sum(price for at, price in enumerate(prices) if at % 3)          # wrong: with one or two pieces nothing is free


def rule(cart):
    pieces = sum(n for _, n in cart)
    free = max((price for price, n in cart if n), default=0) if pieces >= 3 else 0
    return total(cart) >= sum(price * n for price, n in cart) - free * (pieces // 3)


def smaller(cart):
    """Each cart that is a little simpler than this one"""
    for at in range(len(cart)):
        yield cart[:at] + cart[at + 1:]                        # without this line
    for at, (price, pieces) in enumerate(cart):
        for less in {0, pieces // 2, pieces - 1} - {pieces}:
            if less >= 0:
                yield cart[:at] + [(price, less)] + cart[at + 1:]
        for less in {0, 1, price // 2, price // 100 * 100, price - 1} - {price}:
            if 0 <= less < price:
                yield cart[:at] + [(less, pieces)] + cart[at + 1:]


def shrink(cart):
    """Goes to a simpler one that is still wrong, until there is none."""
    steps = 0
    while simpler := next((other for other in smaller(cart) if not rule(other)), None):
        cart, steps = simpler, steps + 1
    return cart, steps


chance = random.Random(8)
while rule(cart := [(chance.randrange(10_000), chance.randrange(6)) for _ in range(chance.randrange(1, 9))]):
    pass
print("found: ", cart)
small, steps = shrink(cart)
print("shrunk:", small, f"after {steps} steps")
print(f"total({small}) is {total(small)}, and nothing is free when there are fewer than three")`,
      B('التصغير قد ينزلق إلى خطأ **آخر**. بدأت بسلة حسابها خاطئ، وانتهيت بسلة فارغة توقف البرنامج. كلاهما أحمر. فافحص في القاعدة النوع نفسه من الخطأ، أو اقرأ الحالة الأولى مرة أخرى بعد الإصلاح.', 'While you shrink you can slide into **another** mistake. You began with a cart that was added up wrong, and ended with an empty one that stops the program. Both are red. So check for the same kind of error in the rule, or read the first case once more after the repair.'), { run: 1 }),
    L(B('Hypothesis: الثلاثة جاهزة', 'Hypothesis: all three, ready-made'),
      B('مولّد فيه أطراف، وألف حالة، وتصغير. كتبتها بيدك لتفهمها. في مشروعك تأتي من مكتبة واحدة:\n\n```\nuv add --dev pytest hypothesis\nuv run pytest\n```\n\n`@given` تقول من أين يأتي كل معامل. ‏`st.integers(0, 1_000_000)` و`st.text(...)` و`st.lists(...)` تسمى strategies، وفيها الأطراف والتصغير. جرّبت هذا الملف قبل إصلاح الخطأ، بلا سطر `@example`:\n\n```\nAssertionError: assert (\'0\', 1, 10) == (\'0\', 1, 1)\nFailing test case: test_what_is_written_can_be_read_again(\n    name=\'0\',  # or any other generated value\n    pieces=1,  # or any other generated value\n    halalas=1,\n)\n```\n\nاقرأ التعليقات: الاسم والعدد لا يهمان، والهللة الواحدة هي السبب. هذا تشخيص، لا مجرد فشل.\n\n**أربعة أشياء تحتاج إليها في أول يوم:**\n\n- **100 حالة** لكل اختبار، إن لم تقل غير ذلك. ‏`@settings(max_examples=1000)` لدالة مهمة.\n- المجلد `.hypothesis` يحفظ الحالات الفاشلة، فتُجرَّب أولاً في المرة التالية. ضعه في `.gitignore`.\n- لذلك لا يراها زميلك. الحالة التي وجدتها تكتبها في `@example(...)`، فتبقى في الملف وتعمل كل مرة.\n- `--hypothesis-show-statistics` تقول كم حالة جُرّبت، وكم رُفضت.\n\n**وعلى GitHub؟** حالات جديدة في كل مرة تعني أن طلباً لم يلمس هذا الكود قد يصير أحمر. لذلك تختار المكتبة هناك حالات ثابتة وحدها، إذا رأت أنها في CI. والحالات الجديدة تبحث عنها على جهازك، أو في عمل ليلي.\n\nلا تعمل Hypothesis في صفحة هذا الموقع، فشغّل الملف على جهازك.',
        'A generator with edges, a thousand cases, and shrinking. You have written them by hand in order to understand them. In your project they come from one library:\n\n```\nuv add --dev pytest hypothesis\nuv run pytest\n```\n\n`@given` says where each argument comes from. `st.integers(0, 1_000_000)`, `st.text(...)` and `st.lists(...)` are called strategies, and the edges and the shrinking are inside. I ran this file before the repair, without the line `@example`:\n\n```\nAssertionError: assert (\'0\', 1, 10) == (\'0\', 1, 1)\nFailing test case: test_what_is_written_can_be_read_again(\n    name=\'0\',  # or any other generated value\n    pieces=1,  # or any other generated value\n    halalas=1,\n)\n```\n\nRead the comments: the name and the quantity do not matter, and the single halala is the cause. This is a diagnosis, and not only a failure.\n\n**Four things that you need on the first day:**\n\n- **100 cases** for each test, if you do not say otherwise. `@settings(max_examples=1000)` for a function that matters.\n- The folder `.hypothesis` keeps the cases that failed, so they are tried first the next time. Put it into `.gitignore`.\n- So your colleague does not see them. Write a case that you have found into `@example(...)`. Then it stays in the file, and runs each time.\n- `--hypothesis-show-statistics` says how many cases were tried, and how many were thrown away.\n\n**And on GitHub?** New cases each time would mean that a request which never touched this code can turn red. So the library takes fixed cases there by itself, if it sees that it runs in CI. You search for new ones on your own computer, or in a job at night.\n\nHypothesis does not run in the page of this site, so run the file on your computer.'),
      `# test_receipt.py        uv add --dev pytest hypothesis        uv run pytest test_receipt.py
from hypothesis import example, given, strategies as st


def parse(line):
    name, pieces, price = line.rsplit(" ", 2)
    return name, int(pieces[1:]), round(float(price[1:]) * 100)


def show(name, pieces, halalas):
    return f"{name} x{pieces} @{halalas // 100}.{halalas % 100}"        # the mistake: :02 is missing


names = st.text(min_size=1, max_size=20)


@given(name=names, pieces=st.integers(1, 999), halalas=st.integers(0, 1_000_000))
@example(name="coffee", pieces=2, halalas=1205)                         # a case that a customer has found stays for ever
def test_what_is_written_can_be_read_again(name, pieces, halalas):
    assert parse(show(name, pieces, halalas)) == (name, pieces, halalas)`,
      B('كتب وكيل برمجي اختباراً بـ `@given`، وفي أول سطر منه `assume(total > 0 and pieces < 5 and name.isalpha())`. بدا محترفاً. لكن كل ما كان سيكسر الدالة رُمي قبل الفحص. اقرأ المولّد والشروط قبل أن تقرأ القاعدة.', 'A coding agent wrote a test with `@given`, and its first line was `assume(total > 0 and pieces < 5 and name.isalpha())`. It looked professional. But everything that would have broken the function was thrown away before the check. Read the generator and the conditions before you read the rule.'), { show: 1 }),
    L(B('قصص كاملة بجانب نموذج بسيط', 'Whole stories next to a simple model'),
      B('نقاط العملاء فيها ثلاث دوال: تكسب، وتصرف، وتُعاد إذا أُلغي الطلب. كل دالة وحدها صحيحة، ولها اختبار أخضر. والخطأ بينها: **زر «إلغاء» ضُغط مرتين**.\n\nمن كان سيكتب هذا الاختبار؟ لا أحد، لأن من يتذكر هذه القصة لا يقع في الخطأ. فدع الحاسوب يكتب القصص:\n\n1. اكتب **نموذجاً**: الشيء نفسه بأبسط طريقة ممكنة. هنا قائمة بكل ما حدث، ومجموع. بطيء، ولا قاعدة بيانات فيه، ويُقرأ في دقيقة.\n2. اصنع قصة: خطوات عشوائية من الأفعال الثلاثة.\n3. افعل كل خطوة في الاثنين، وقارن بعد كل خطوة: الجواب، أو الخطأ، والرصيد.\n4. اختلفا؟ صغّر القصة.\n\nفي المثال قصة من 13 خطوة صارت خمساً، وتقول كل شيء:\n\n```\nearn 18\nearn 40\nspend A-5 46\ngive_back A-5\ngive_back A-5\nafter step 5 there are 104 points, and the model says 58\n```\n\n**من على حق، البرنامج أم النموذج؟** غالباً النموذج، لأنه أبسط. لكن ليس دائماً. اسأل هدى: إذا أُلغي الطلب مرتين، ماذا يجب أن يحدث؟ أحياناً يكون الجواب: «لم نفكر في ذلك». وهذا أثمن ما يجده هذا الاختبار.\n\n**لا تنسخ الكود إلى النموذج.** نموذج كُتب بالحلقات نفسها يخطئ الخطأ نفسه. غيّر الطريقة: الكود يحفظ رصيداً، والنموذج يجمع من البداية.\n\n**متى يستحق هذا؟** لشيء له حالة ونقود: نقاط، ومخزون، وحجوزات، ورصيد. لا لدالة تحسب رقماً. القالب الثاني يفعله بـ Hypothesis: تكتب كل فعل دالةً فوقها `@rule`، وتصنع هي القصص وتصغّرها.',
        'The points of the customers have three functions: they are earned, spent, and given back if an order is cancelled. Each of them is right by itself, and has a green test. And the mistake is between them: **the button “cancel” was pressed twice**.\n\nWho would have written this test? Nobody, as those who think of this story do not make the mistake. So let the computer write the stories:\n\n1. Write a **model**: the same thing in the simplest way that there is. Here it is a list of all that happened, and a sum. It is slow, has no database, and is read in a minute.\n2. Make a story: steps by chance, out of the three actions.\n3. Do each step in both, and compare after each of them: the answer, or the error, and the balance.\n4. They differ? Shrink the story.\n\nIn the example a story of 13 steps became five, and it says everything:\n\n```\nearn 18\nearn 40\nspend A-5 46\ngive_back A-5\ngive_back A-5\nafter step 5 there are 104 points, and the model says 58\n```\n\n**Who is right, the program or the model?** Mostly the model, as it is simpler. But not always. Ask Huda: if an order is cancelled twice, what has to happen? Sometimes the answer is: “we have never thought about it”. And that is the most valuable thing that this test finds.\n\n**Do not copy the code into the model.** A model with the same loops makes the same mistake. Go another way: the code keeps a balance, and the model adds it up from the beginning.\n\n**When is it worth it?** For something with a state and with money: points, stock, bookings, a balance. Not for a function that works out a number. The second template does it with Hypothesis: you write each action as a function with `@rule` above it, and it makes the stories and shrinks them.'),
      `import random


class Points:
    """The points of one customer. Written in a hurry."""
    def __init__(self): self.points, self.spent = 0, {}
    def earn(self, points): self.points += points
    def spend(self, number, points):
        if points > self.points:
            raise ValueError("not enough")
        self.points -= points
        self.spent[number] = points
    def give_back(self, number):
        self.points += self.spent.get(number, 0)               # wrong: the second time it gives them back again
    def balance(self): return self.points


class Model:
    """The same in the simplest way that we can think of: a list of everything, and a sum."""
    def __init__(self): self.lines = []
    def earn(self, points): self.lines.append(("earn", None, points))
    def spend(self, number, points):
        if points > self.balance():
            raise ValueError("not enough")
        self.lines.append(("spend", number, -points))
    def give_back(self, number):
        self.lines = [line for line in self.lines if line[:2] != ("spend", number)]
    def balance(self): return sum(points for _, _, points in self.lines)


def steps(chance):
    for number in range(chance.randrange(1, 15)):
        yield chance.choice([("earn", chance.randrange(1, 50)), ("spend", f"A-{number}", chance.randrange(1, 50)), ("give_back", f"A-{chance.randrange(number + 1)}")])


def differ(story):
    """The number of the step at which the two do not agree any more, or None"""
    real, model = Points(), Model()
    for at, (name, *words) in enumerate(story, 1):
        said = []
        for one in (real, model):
            try:
                said.append(getattr(one, name)(*words))
            except ValueError as error:
                said.append(str(error))
        if said[0] != said[1] or real.balance() != model.balance():
            return at, real.balance(), model.balance()


for seed in range(10_000):
    story = list(steps(random.Random(seed)))
    if differ(story):
        break
print(f"story {seed} has {len(story)} steps, and goes wrong")
while shorter := next((story[:at] + story[at + 1:] for at in range(len(story)) if differ(story[:at] + story[at + 1:])), None):
    story = shorter
at, real, model = differ(story)
for step in story:
    print("  ", *step)
print(f"after step {at} there are {real} points, and the model says {model}")`,
      B('ينسى كثيرون الخطوات المرفوضة، فلا تجرّب القصص إلا ما ينجح. وفي متجر الهدايا كان الخطأ هناك بالضبط: طلب رُفض لأن النقاط لا تكفي، وخُصمت النقاط قبل الرفض.', 'Many forget the steps that are refused, so their stories only try what works. And in a gift shop the mistake was exactly there: an order was refused as there were not enough points, and the points had been taken before that.'), { run: 1 })
  ],
  practice: [
    P('في `b1.py` احذف القاعدة «جزء لكل شخص». اكتب دالة لا معنى لها تقبلها القواعد الثلاث الباقية.', 'In `b1.py` take out the rule “one part for each”. Write a function that makes no sense, and that the other three rules accept.', '`return [halalas]`: شخص واحد يدفع كل شيء. لهذا كانت القاعدة هناك.', '`return [halalas]`: one person pays for everything. This is what the rule was for.'),
    P('ابحث في مشروعك عن زوج: كتابة وقراءة، أو حفظ وتحميل. اكتب له قاعدة الذهاب والعودة.', 'Look for a pair in your project: to write and to read, or to save and to load. Write the rule “there and back” for it.', 'جرّب اسماً بالعربية، واسماً فيه الفاصل الذي يستعمله ملفك، ورقماً ينتهي بصفر.', 'Try a name in Arabic, a name with the separator of your file in it, and a number that ends with a zero.'),
    P('في `b2.py` أصلح `show` بـ `:02`، وشغّله. كم حالة بقيت؟', 'In `b2.py` repair `show` with `:02`, and run it. How many cases are left?', 'لا شيء في الاثنين. والآن تعرف أن الصفر الثاني يعني شيئاً، والأول كان لا يعني شيئاً.', 'None in both. And now you know that the second zero means something, and that the first one meant nothing.'),
    P('في `b3.py` احذف السطر الذي يحذف من السلة، أي `yield cart[:at] + cart[at + 1:]` والحلقة التي فوقه. ماذا بقي في النهاية؟', 'In `b3.py` take out the line that removes something from the cart, `yield cart[:at] + cart[at + 1:]`, with the loop above it. What is left at the end?', '`[(0, 0), (0, 0), (0, 0), (1, 1)]` بعد 6 خطوات: صحيح، لكن فيه ثلاثة أسطر لا معنى لها. لذلك يأتي الحذف أولاً.', '`[(0, 0), (0, 0), (0, 0), (1, 1)]` after 6 steps: true, but with three lines that mean nothing. So taking out comes first.'),
    P('ثبّت Hypothesis، وشغّل مثال الدرس الرابع. أصلح الخطأ، ثم شغّله مع `--hypothesis-show-statistics`.', 'Install Hypothesis, and run the example of lesson four. Repair the mistake, and then run it with `--hypothesis-show-statistics`.', 'قبل الإصلاح: حالة واحدة مصغّرة. بعده: 100 حالة ناجحة في أقل من ثانية.', 'Before the repair: one small case. After it: 100 cases that pass, in less than a second.'),
    P('في `b4.py` أصلح `give_back` بـ `pop`، ثم ضع خطأ جديداً: `points >= self.points`. ما أقصر قصة؟', 'In `b4.py` repair `give_back` with `pop`, and then put in a new mistake: `points >= self.points`. Which is the shortest story?', 'خطوتان: يكسب عدداً، ويصرفه كله. الحد مرة أخرى.', 'Two steps: a number is earned, and all of it is spent. It is the limit again.')
  ],
  drills: [
    D(B('اكتب `first_broken(rule, cases)`: أول حالة لا تصح معها القاعدة، بشكل `(رقمها, الحالة)`، والعد من 1. القاعدة تصح إذا أعطت `rule(case)` شيئاً يُحسب صحيحاً. و`Exception` يعني أنها انكسرت. إذا صحت كلها فـ `None`. و`cases` قد تكون بلا نهاية.', 'Write `first_broken(rule, cases)`: the first case for which the rule does not hold, as `(its number, the case)`, counted from 1. The rule holds if `rule(case)` gives something that counts as true. An `Exception` means that it is broken. If it holds for all of them, give `None`. `cases` may have no end.'),
      `def first_broken(rule, cases):
    ...`,
      { test: `import itertools
assert first_broken(lambda n: n < 3, itertools.count()) == (4, 3)
assert first_broken(lambda n: 10 / n, [5, 0, 1]) == (2, 0), "a rule that falls is broken"
assert first_broken(lambda n: True, range(9)) is None and first_broken(lambda n: n, []) is None
assert first_broken(lambda n: [], iter(["a"])) == (1, "a")
def stop(n): raise KeyboardInterrupt
try: first_broken(stop, [1]); raise SystemExit("KeyboardInterrupt has to pass")
except KeyboardInterrupt: pass` },
      [B('`enumerate(cases, 1)`، ولا تحوّل `cases` إلى قائمة.', '`enumerate(cases, 1)`, and do not turn `cases` into a list.'), B('`try: holds = rule(case)`، و`except Exception: holds = False`.', '`try: holds = rule(case)`, and `except Exception: holds = False`.')],
      `def first_broken(rule, cases):
    for number, case in enumerate(cases, 1):
        try:
            holds = rule(case)
        except Exception:
            holds = False
        if not holds:
            return number, case`),
    D(B('اكتب القاعدة `fits(orders, boxes, limit)`: هل هذا توزيع صحيح؟ ‏`orders` قائمة أوزان بالغرام، و`boxes` قائمة قوائم. كل طلب في صندوق واحد بالضبط، ولا صندوق فوق `limit`، ولا صندوق فارغ. طلبان بوزن واحد هما طلبان. لا يُطلب أقل عدد من الصناديق. تعطي `True` أو `False`.', 'Write the rule `fits(orders, boxes, limit)`: is this a right way to pack? `orders` is a list of weights in grams, and `boxes` is a list of lists. Each order is in exactly one box, no box is above the `limit`, and no box is empty. Two orders of the same weight are two orders. The smallest number of boxes is not asked for. Give `True` or `False`.'),
      `def fits(orders, boxes, limit):
    return sum(map(sum, boxes)) == sum(orders)`,
      { test: `orders = [300, 700, 300, 500]
assert fits(orders, [[300, 700], [300, 500]], 1000) is True and fits(orders, [[500], [300, 300], [700]], 1000) is True
assert fits([], [], 1000) is True
wrong = {"one is missing": [[300, 700], [500]], "one is there twice": [[300, 700], [300, 500], [500]], "too heavy": [[300, 700, 300], [500]], "an empty box": [[300, 700], [300, 500], []], "the sum is right, the orders are not": [[200, 800], [300, 500]], "two of 300 became one": [[300, 700], [500, 500]]}
for name, boxes in wrong.items():
    assert fits(orders, boxes, 1000) is False, name
mine = [[300, 700], [500, 300]]; fits(orders, mine, 1000)
assert orders == [300, 700, 300, 500] and mine == [[300, 700], [500, 300]], "a rule changes nothing"` },
      [B('اجمع كل الصناديق في قائمة واحدة، وقارن `sorted` منها بـ `sorted(orders)`.', 'Put all the boxes into one list, and compare its `sorted` with `sorted(orders)`.'), B('`all(box and sum(box) <= limit for box in boxes)`.', '`all(box and sum(box) <= limit for box in boxes)`.')],
      `def fits(orders, boxes, limit):
    packed = [grams for box in boxes for grams in box]
    return sorted(packed) == sorted(orders) and all(box and sum(box) <= limit for box in boxes)`),
    D(B('اكتب المولّد `cases(seed, count)`: قائمة من `(name, halalas)`. البذرة نفسها تعطي القائمة نفسها، وبلا لمس `random` العام. الاسم لا يكون فارغاً أبداً. و**عُشر الحالات على الأقل** من كل نوع: مبلغ 0، ومبلغ آخر رقمين فيه بين 01 و09، ومبلغ فوق مليون، واسم فيه مسافة، واسم فيه حرف عربي. ومن 300 حالة 50 مبلغاً مختلفاً على الأقل.', 'Write the generator `cases(seed, count)`: a list of `(name, halalas)`. The same seed gives the same list, and the global `random` is not touched. A name is never empty. And **at least a tenth of the cases** are of each kind: an amount of 0, an amount whose last two digits are between 01 and 09, an amount above a million, a name with a space in it, and a name with an Arabic letter. Of 300 cases at least 50 amounts are different.'),
      `import random

def cases(seed, count):
    chance = random.Random(seed)
    return [("coffee", chance.randrange(1000) * 10) for _ in range(count)]`,
      { test: `import random
before = random.getstate()
assert cases(7, 300) == cases(7, 300) != cases(8, 300) and len(cases(7, 41)) == 41
assert random.getstate() == before, "do not touch the global chance"
kinds = {"zero": lambda n, h: h == 0, "01 to 09": lambda n, h: 1 <= h % 100 <= 9, "above a million": lambda n, h: h > 1_000_000, "a space": lambda n, h: " " in n, "Arabic": lambda n, h: any("\\u0621" <= c <= "\\u064a" for c in n)}
for seed in range(20):
    found = cases(seed, 300)
    assert all(type(h) is int and h >= 0 and isinstance(n, str) and n for n, h in found)
    assert len({h for _, h in found}) >= 50, "too few different amounts"
    for name, kind in kinds.items():
        assert sum(kind(*one) for one in found) >= 30, f"seed {seed}: too few of the kind: {name}"` },
      [B('`random.Random(seed)`، ولكل حالة `chance.choice` من أربعة أنواع من المبالغ.', '`random.Random(seed)`, and for each case a `chance.choice` out of four kinds of amounts.'), B('مثل `chance.randrange(1000) * 100 + chance.randrange(1, 10)` للنوع الثاني. والحرف العربي يمكن أن تكتبه `"\\u0642"`.', 'Such as `chance.randrange(1000) * 100 + chance.randrange(1, 10)` for the second kind. You can write an Arabic letter as `"\\u0642"`.')],
      `import random

NAMES = ["coffee", "x2", "two words", "coffee @home", "\\u0642\\u0647\\u0648\\u0629", "\\u0628\\u0646 \\u064a\\u0645\\u0646\\u064a"]

def cases(seed, count):
    chance = random.Random(seed)
    def halalas():
        return chance.choice([0, chance.randrange(1000) * 100 + chance.randrange(1, 10), chance.randrange(1_000_001, 10 ** 9), chance.randrange(100_000)])
    return [(chance.choice(NAMES), halalas()) for _ in range(count)]`),
    D(B('اكتب `shrink(numbers, wrong)`. ‏`numbers` قائمة أعداد صحيحة ليست سالبة، و`wrong(numbers)` صحيحة معها. أعط قائمة أبسط ما زالت `wrong`، بحيث لا يبقى شيء يُبسَّط: إذا حُذف أي عدد منها، أو نقص أي عدد بواحد، فليست `wrong`. القائمة الأصلية لا تتغير. وقد يكون في القائمة مليار، فلا تنزل واحداً واحداً.', 'Write `shrink(numbers, wrong)`. `numbers` is a list of whole numbers that are not negative, and `wrong(numbers)` is true for it. Give a simpler list that is still `wrong`, so that nothing is left to simplify: if any number is taken out, or any number is made less by one, it is not `wrong` any more. The list itself does not change. There can be a billion in the list, so do not go down one by one.'),
      `def shrink(numbers, wrong):
    ...`,
      { test: `calls = 0
def check(numbers, wrong, most=20_000):
    global calls
    calls, start = 0, list(numbers)
    def counted(ns):
        global calls
        calls += 1
        assert calls <= most, "too many tries"
        return bool(wrong(ns))
    small = shrink(numbers, counted)
    assert numbers == start, "the list itself has changed"
    assert wrong(small), f"{small} is not wrong"
    for at, n in enumerate(small):
        assert not wrong(small[:at] + small[at + 1:]), f"{small}: {n} is not needed"
        assert n == 0 or not wrong(small[:at] + [n - 1] + small[at + 1:]), f"{small}: {n} can be less"
    return small
assert check([60, 3, 70, 500], lambda ns: max(ns, default=0) > 100) == [101]
assert check([10 ** 9], lambda ns: sum(ns) >= 1000) == [1000]
assert sum(check([40, 50, 60], lambda ns: sum(ns) > 100)) == 101
assert check([3, 1, 2], lambda ns: True) == [] and check([8, 0, 7], lambda ns: 0 in ns) == [0]
check([5, 9, 9, 2, 7], lambda ns: len(ns) != len(set(ns)))
check([900, 0, 41, 7], lambda ns: any(n % 7 == 6 for n in ns))` },
      [B('حلقة: ابحث عن أول قائمة أبسط ما زالت `wrong`، وخذها، وابدأ من جديد. لا توجد؟ انتهيت.', 'A loop: look for the first simpler list that is still `wrong`, take it, and begin again. There is none? Then you are done.'), B('الأبسط بالترتيب: بلا عدد منها، ثم عدد صار 0، ثم نصفه، ثم أقل بواحد.', 'Simpler, in this order: without one of the numbers, then a number made 0, then half of it, then less by one.')],
      `def simpler(numbers):
    for at in range(len(numbers)):
        yield numbers[:at] + numbers[at + 1:]
    for at, n in enumerate(numbers):
        if n:
            for less in (0, n // 2, n - 1):
                yield numbers[:at] + [less] + numbers[at + 1:]

def shrink(numbers, wrong):
    while (found := next((other for other in simpler(numbers) if wrong(other)), None)) is not None:
        numbers = found
    return numbers`),
    D(B('اكتب `first_difference(make_real, make_model, story)`. اصنع الاثنين، ونفّذ كل خطوة `(name, *args)` عليهما. أعط رقم أول خطوة (من 1) يختلف فيها الجواب، أو **نوع** الخطأ، أو `balance()` بعدها. وإذا لم يختلفا فـ `None`. نص الخطأ لا يهم. وجواب مثل `ValueError` كقيمة ليس خطأً رُمي.', 'Write `first_difference(make_real, make_model, story)`. Make both, and do each step `(name, *args)` with both of them. Give the number of the first step (from 1) at which the answer, or the **type** of the error, or the `balance()` after it is different. If they never differ, give `None`. The text of an error does not matter. An answer that is the value `ValueError` is not an error that was raised.'),
      `def first_difference(make_real, make_model, story):
    ...`,
      { test: `class Good:
    def __init__(self): self.have = 0
    def earn(self, n): self.have += n
    def spend(self, n):
        if n > self.have: raise ValueError("not enough: " + str(self.have))
        self.have -= n; return self.have
    def strange(self): raise ValueError
    def balance(self): return self.have
class Slow(Good):
    def spend(self, n):
        if n > self.have: raise ValueError("too little")
        self.have -= n; return self.have
class Limit(Good):
    def spend(self, n):
        if n >= self.have: raise ValueError("no")
        return super().spend(n)
class Takes(Good):
    def spend(self, n):
        self.have -= n
        if self.have < 0: raise ValueError("no")
        return self.have
class Other(Good):
    def spend(self, n):
        if n > self.have: raise KeyError(n)
        return super().spend(n)
class Says(Good):
    def spend(self, n): super().spend(n); return True
class Value(Good):
    def strange(self): return ValueError
story = [("earn", 5), ("spend", 9), ("spend", 2), ("spend", 3), ("strange",)]
assert [first_difference(one, Good, story) for one in (Good, Slow, Limit, Takes, Other, Says, Value)] == [None, None, 4, 2, 2, 3, 5]
assert first_difference(Good, Good, []) is None and first_difference(Limit, Good, iter(story)) == 4` },
      [B('دالة صغيرة `do(thing, name, args)` تعطي `("gives", value)` أو `("raises", type(error))`.', 'A small function `do(thing, name, args)` that gives `("gives", value)` or `("raises", type(error))`.'), B('قارن `(do(...), thing.balance())` للاثنين بعد كل خطوة.', 'Compare `(do(...), thing.balance())` of both after each step.')],
      `def do(thing, name, args):
    try:
        return "gives", getattr(thing, name)(*args)
    except Exception as error:
        return "raises", type(error)

def first_difference(make_real, make_model, story):
    both = make_real(), make_model()
    for number, (name, *args) in enumerate(story, 1):
        real, model = [(do(thing, name, args), thing.balance()) for thing in both]
        if real != model:
            return number`)
  ],
  code: [
    C(B('`test_receipt.py`: ثلاث قواعد بـ Hypothesis (`uv add --dev pytest hypothesis`)', '`test_receipt.py`: three rules with Hypothesis (`uv add --dev pytest hypothesis`)'), `# tests/test_receipt.py: what holds for all cases, and not only for three   uv add --dev pytest hypothesis
from hypothesis import example, given, strategies as st

from receipt import parse, share, show                                          # TODO: your own functions

names = st.text(st.characters(codec="utf-8", exclude_categories=["Cc", "Zl", "Zp"]), min_size=1, max_size=40).map(str.strip).filter(bool)
halalas = st.integers(0, 10_000_000)


@given(name=names, pieces=st.integers(1, 999), price=halalas)
@example(name="coffee", pieces=2, price=1205)                                    # it came from a customer on 2026-11-03, and stays here for ever
def test_what_is_written_can_be_read_again(name, pieces, price):
    assert parse(show(name, pieces, price)) == (name, pieces, price)


@given(money=halalas, people=st.integers(1, 50))
def test_nothing_gets_lost_when_money_is_shared(money, people):
    parts = share(money, people)
    assert len(parts) == people and sum(parts) == money
    assert min(parts) >= 0 and max(parts) - min(parts) <= 1


@given(text=st.text(max_size=100))
def test_a_strange_line_is_refused_and_nothing_else(text):
    try:
        name, pieces, price = parse(text)
    except ValueError:
        return                                                                   # the only error that we promise
    assert pieces >= 1 and price >= 0`, { show: 1 }),
    C(B('`test_points.py`: مئات القصص بجانب نموذج بسيط (`uv add --dev pytest hypothesis`)', '`test_points.py`: hundreds of stories next to a simple model (`uv add --dev pytest hypothesis`)'), `# tests/test_points.py: hundreds of stories, side by side with a simple model   uv add --dev pytest hypothesis
import pytest
from hypothesis import settings, strategies as st
from hypothesis.stateful import Bundle, RuleBasedStateMachine, consumes, invariant, multiple, rule

from points import Points                                                        # TODO: your own class


class Stories(RuleBasedStateMachine):
    """Hypothesis calls the rules in any order, and looks at the invariants after each of them."""

    orders = Bundle("orders")                                                    # the orders that were paid with points, for the rules that come later

    def __init__(self):
        super().__init__()
        self.real, self.model, self.count = Points(), 0, 0                       # the model is a single number

    @rule(points=st.integers(1, 500))
    def earn(self, points):
        self.real.earn(points)
        self.model += points

    @rule(target=orders, points=st.integers(1, 500))
    def spend(self, points):
        self.count += 1
        number = f"A-{self.count}"
        if points > self.model:
            with pytest.raises(ValueError):
                self.real.spend(number, points)
            return multiple()                                                    # no order came out of it
        self.real.spend(number, points)
        self.model -= points
        return number, points

    @rule(order=consumes(orders))
    def give_back(self, order):
        number, points = order
        self.real.give_back(number)
        self.real.give_back(number)                                              # twice, as a button is pressed twice
        self.model += points

    @invariant()
    def the_same_number(self):
        assert self.real.balance() == self.model


TestStories = Stories.TestCase
TestStories.settings = settings(max_examples=200, stateful_step_count=30)`, { show: 1 })
  ],
  words: [
    W('property-based testing', 'اختبار بقاعدة تصح في كل حالة، والحاسوب يصنع الحالات', 'a test with a rule that is true in every case, while the computer makes the cases', 'Property-based testing found a case that we had never thought of.'),
    W('to hold', 'هنا: تبقى القاعدة صحيحة', 'here: a rule stays true', 'The rule holds for each amount that we tried.'),
    W('counterexample', 'حالة واحدة تكسر القاعدة، وتكفي', 'one single case that breaks a rule, and one is enough', 'Five halalas for nine people is a counterexample.'),
    W('to shrink', 'يصغّر الحالة وهي ما زالت تكسر القاعدة', 'to make a case smaller while it still breaks the rule', 'It shrank a cart of four lines to a single piece.'),
    W('arbitrary', 'أي شيء، بلا اختيار منك', 'any one at all, not chosen by you', 'The name is arbitrary, only the price matters.'),
    W('reference model', 'نسخة بسيطة وبطيئة تقول ما هو الصحيح', 'a simple and slow version that says what is right', 'The reference model is a list and a sum.')
  ],
  read: [
    R('Hypothesis: Introduction', 'https://hypothesis.readthedocs.io/en/latest/tutorial/introduction.html', 'اقرأ مثال الترتيب. لماذا انكسر الاختبار مع الأعداد العشرية؟', 'Read the example with sorting. Why did the test break when floats were added?'),
    R('Hypothesis: Stateful tests', 'https://hypothesis.readthedocs.io/en/latest/stateful.html', 'ابحث عن `rule` و`invariant` و`Bundle`، وقارنها بالقالب الثاني.', 'Look for `rule`, `invariant` and `Bundle`, and compare them with the second template.')
  ],
  challenge: B('اختر من مشروعك شيئاً له حالة: مخزون، أو رصيد، أو حجز. اكتب في خمسة أسطر ما يصح دائماً، مهما كان ترتيب الأفعال. ثم اكتب نموذجاً في أقل من 15 سطراً، بلا قاعدة بيانات، وبطريقة غير طريقة الكود. شغّل ألف قصة بجانبه، وفيها خطوات تُرفض، وخطوات تتكرر مرتين. إذا وجدت فرقاً فصغّر القصة، واسأل من يعرف العمل من على حق، وأضف القصة الصغيرة اختباراً ثابتاً. وإذا لم تجد، فضع خطأ عن قصد وانظر كم قصة تحتاج لتراه.',
        'Choose something with a state in your project: a stock, a balance, or a booking. Write in five lines what is always true, in whatever order things happen. Then write a model in fewer than 15 lines, without a database, and in another way than the code. Run a thousand stories next to it, with steps that are refused, and steps that come twice. If you find a difference, shrink the story, ask somebody who knows the business who is right, and add the small story as a fixed test. And if you find none, put in a mistake on purpose, and see how many stories it takes to notice it.'),
  quiz: [
    T(B('شخص واحد يدفع كل شيء. ماذا تقول القواعد الثلاث؟ اكتب ما يطبعه الكود.\n\n```python\nshare = lambda halalas, people: [halalas] + [0] * (people - 1)\nparts = share(900, 3)\nprint(sum(parts) == 900 and len(parts) == 3 and min(parts) >= 0)\n```', 'One person pays for everything. What do the three rules say? Write what the code prints.\n\n```python\nshare = lambda halalas, people: [halalas] + [0] * (people - 1)\nparts = share(900, 3)\nprint(sum(parts) == 900 and len(parts) == 3 and min(parts) >= 0)\n```'), ['True'], B('القواعد الثلاث كلها صحيحة، والقسمة ظالمة. تنقص الرابعة: لا يختلف جزءان بأكثر من هللة.', 'All three rules hold, and the sharing is unfair. The fourth is missing: no two parts differ by more than one halala.'), { cs: 1 }, `share = lambda halalas, people: [halalas] + [0] * (people - 1)
parts = share(900, 3)
print(sum(parts) == 900 and len(parts) == 3 and min(parts) >= 0)`),
    Q(B('أي جملة **قاعدة** يمكن فحصها في كل سلة، بلا أن تعرف الجواب؟', 'Which sentence is a **rule** that you can check for each cart without knowing the answer?'), [
      B('ترتيب الأسطر لا يغيّر المجموع', 'the order of the lines does not change the total'),
      B('سلة فيها قهوتان وكوب مجموعها 90', 'a cart with two coffees has a total of 90'),
      B('الدالة تعطي المجموع الصحيح', 'the function gives the right total'),
      B('المجموع يُحسب بسرعة كافية', 'the total is worked out fast enough, for large carts as well')
    ], B('الأولى تصح لكل سلة، وتفحصها بتبديل الأسطر. الثانية مثال، والثالثة أمنية: لا تقول كيف تفحصها.', 'The first is true for each cart, and you check it by changing the order. The second is an example, and the third is a wish: it does not say how to check it.')),
    T(B('المبلغ 12 ريالاً و5 هللات. اكتب ما يطبعه الكود.\n\n```python\nhalalas = 1205\nprint(f"{halalas // 100}.{halalas % 100}")\n```', 'The amount is 12 riyals and 5 halalas. Write what the code prints.\n\n```python\nhalalas = 1205\nprint(f"{halalas // 100}.{halalas % 100}")\n```'), ['12.5'], B('ومن يقرؤه يرى 12 ريالاً و50 هللة. ‏`:02` تكتب `12.05`. ولا يظهر الخطأ إلا تحت 10 هللات.', 'And who reads it sees 12 riyals and 50 halalas. `:02` writes `12.05`. The mistake only shows below 10 halalas.'), {}, `halalas = 1205
print(f"{halalas // 100}.{halalas % 100}")`),
    Q(B('ألف حالة عشوائية خضراء، ثم وجد عميل خطأ في مبلغ 5 هللات. ما أفضل تغيير؟', 'A thousand cases by chance are green, and then a customer finds a mistake with an amount of 5 halalas. What is the best change?'), [
      B('أضع الأطراف في المولّد', 'I put the edges into the generator'),
      B('أجرّب مليون حالة بدل ألف', 'I try a million cases in place of a thousand'),
      B('أغيّر البذرة في كل مرة', 'I change the seed each time'),
      B('أعود إلى الأمثلة وحدها', 'I go back to examples alone')
    ], B('المزيد من الحالات من المكان الخطأ يبقى في المكان الخطأ. ضع 0 و1 و5 و99 و100، وأضف حالة العميل اختباراً ثابتاً.', 'More cases from the wrong place are still from the wrong place. Put in 0, 1, 5, 99 and 100, and add the case of the customer as a fixed test.')),
    T(B('التصغير بالنصف وحده. اكتب ما يطبعه الكود.\n\n```python\nwrong = lambda n: n > 40\nn = 700\nwhile wrong(n // 2):\n    n = n // 2\nprint(n)\n```', 'Shrinking with the half alone. Write what the code prints.\n\n```python\nwrong = lambda n: n > 40\nn = 700\nwhile wrong(n // 2):\n    n = n // 2\nprint(n)\n```'), ['43'], B('700 ثم 350 ثم 175 ثم 87 ثم 43. والنصف 21 ليس خطأ. والحد هو 41، فتحتاج بعد النصف إلى النزول واحداً واحداً.', '700, then 350, 175, 87 and 43. Half of it is 21, and that is not wrong. But the limit is 41, so after the half you need to go down one by one.'), {}, `wrong = lambda n: n > 40
n = 700
while wrong(n // 2):
    n = n // 2
print(n)`),
    Q(B('في الاختبار: `name=\'0\'  # or any other generated value` و`halalas=1`. ماذا يقول لك هذا؟', 'The test says `name=\'0\'  # or any other generated value` and `halalas=1`. What does it tell you?'), [
      B('السبب في المبلغ، لا في الاسم', 'the cause is the amount, and not the name'),
      B('الخطأ لا يحدث إلا مع الاسم `0`', 'it only happens with the name `0`'),
      B('الاسم `0` ممنوع في الفاتورة', 'the name `0` must not be written on a receipt'),
      B('جُرّبت حالة واحدة فقط', 'only one case was tried')
    ], B('جرّبت المكتبة أسماء أخرى مع المبلغ نفسه، وانكسرت كلها. فالاسم هنا أي اسم، وابحث عن الهللة الواحدة.', 'The library tried other names with the same amount, and all of them broke. So the name is any name, and you look for the single halala.')),
    Q(B('تنكسر القاعدة مع اسم فيه سطر جديد. والنموذج يرفض هذا الاسم قبل أن يصل. ماذا تفعل؟', 'The rule breaks for a name with a line break in it. And the form refuses such a name before it arrives. What do you do?'), [
      B('أضيّق المولّد، وأكتب أين يُرفض', 'I make the generator narrower, and note where it is refused'),
      B('أحذف القاعدة، فهي أشد مما يلزم هنا', 'I delete the rule, as it is too strict for real names'),
      B('أقبل الأخطاء في هذا الاختبار', 'I let this test fail from time to time, and go on'),
      B('أعيد التشغيل حتى يصير أخضر', 'I run it again and again until it is green')
    ], B('لا فائدة من حالة لا تصل أبداً. لكن تأكد أولاً أن الرفض موجود فعلاً، وفي كل طريق يصل منه الاسم.', 'A case that never arrives is of no use. But first make sure that the refusal is really there, and on each way by which a name comes in.')),
    Q(B('بعد الخطوة الخامسة عند البرنامج 104 نقاط، والنموذج يقول 58. ما أول سؤال؟', 'After step five the program has 104 points, and the model says 58. What is the first question?'), [
      B('ماذا يجب أن يحدث في هذه القصة؟', 'What has to happen in this story?'),
      B('كيف أجعل النموذج يعطي 104 أيضاً؟', 'How do I make the model give 104 as well?'),
      B('أي الاثنين أسرع في الحساب؟', 'Which of the two is faster at it?'),
      B('كم قصة أخرى أجرّب الآن؟', 'How many more stories do I try now?')
    ], B('النموذج أبسط، لذلك هو على حق غالباً. لكن الجواب عند من يعرف العمل: طلب أُلغي مرتين يُعيد النقاط مرة واحدة.', 'The model is simpler, so it is mostly right. But the answer is with those who know the business: an order that is cancelled twice gives its points back once.')),
    O(B('رتّب العمل بقاعدة، من البداية.', 'Put the work with a rule in order, from the beginning.'), [
      B('أكتب القاعدة بجملة', 'I write the rule as a sentence'),
      B('أصنع حالات فيها الأطراف', 'I make cases with the edges in them'),
      B('تنكسر القاعدة، فأصغّر الحالة', 'The rule breaks, so I shrink the case'),
      B('أثبّت الحالة الصغيرة كاختبار', 'I keep the small case as a fixed test'),
      B('أصلح الكود، وأشغّل الكل', 'I repair the code, and run everything')
    ], B('الحالة تُثبَّت قبل الإصلاح، فتراها حمراء مرة. اختبار لم يكن أحمر قط لا تعرف ما الذي يلاحظه.', 'The case is kept before the repair, so you see it red once. If a test was never red, you do not know what it notices.'))
  ]
};
