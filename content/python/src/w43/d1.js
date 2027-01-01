// Python week 43, day 1 — would this test notice a mistake? Wrong versions on purpose, a program that makes them, what to do with those that nobody noticed, one gap in the coverage, and tests that are red for the wrong reason.
// Checked 2027-01-01 with Python 3.14.10 here and in the page; the template mutate.py with pytest 9.0.2 on a small project (31 changes, one not noticed).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('هل سيلاحظ هذا الاختبار الخطأ؟', 'Would this test notice?'),
  goal: B('تسأل عن كل اختبار: أي خطأ يجعله أحمر؟ وتترك برنامجاً يصنع الأخطاء ويخبرك بما لم يلاحظه أحد، وتصنّف من نجا، وتغلق فجوة في التغطية وترى ماذا كشفت، وتميّز اختباراً يحمي الوعد من اختبار ينكسر بلا سبب.',
        'You ask about each test: which mistake turns it red? You let a program make the mistakes and tell you which ones nobody noticed, sort the survivors, close a gap in the coverage and see what it shows, and tell a test that protects a promise from one that breaks for no reason.'),
  learn: [
    L(B('أي خطأ يجعل هذا الاختبار أحمر؟', 'Which mistake turns this test red?'),
      B('عند المتجر 300 اختبار، كلها خضراء منذ شهور. ثم صار التوصيل مجانياً **فوق** 200 ريال، لا **من** 200. اتصل عميل، ولم يقل أي اختبار شيئاً.\n\nالاختبار الأخضر لا يقول «الكود صحيح». يقول: «لم أجد شيئاً». وهذان ليسا سواء. في الأسبوع 22 كسرت الكود بيدك مرة لترى. اليوم تفعلها بنظام.\n\nفي المثال دالة واحدة، وستة أخطاء قد يقع فيها أي شخص، وثلاث مجموعات اختبارات:\n\n| المجموعة | كم خطأ لاحظت من ستة |\n|---|---|\n| `it_runs`: تستدعي الدالة فقط | 0 |\n| `looks_good`: ليست `None`، وأكبر من صفر | 0 |\n| `at_the_edges`: خمسة أرقام بالضبط | 6 |\n\nوالأولى والثانية تمران على **كل سطر** في الدالة. التغطية 100%، ولا خطأ واحد يُرى.\n\n**فاسأل عن كل اختبار سؤالاً واحداً: أي خطأ يجعله أحمر؟** اكتب الجواب بجملة: «إذا كتب أحدهم `>` بدل `>=`». إذا لم تجد جملة، فالاختبار لا يحمي شيئاً، مهما بدا جميلاً. وإذا كان لاختبارين الجملة نفسها، فواحد يكفي.\n\nهذا السؤال هو أسرع طريق لمراجعة اختبارات كتبها وكيل برمجي. يكتب عشرين اختباراً في دقيقة، وكلها خضراء. اطلب منه السطر الثاني في الجدول: «أي خطأ؟» القالب `TESTS.md` فيه هذا الطلب.\n\n**ومن أين يأتي الجواب الصحيح؟** من القاعدة المكتوبة، أو من هدى، أو من حساب باليد. لا من تشغيل الكود ونسخ ما يقوله. هذا يسمى صورة للسلوك (الأسبوع الماضي)، وهي مفيدة قبل إعادة الترتيب، لكنها لا تقول شيئاً عن الصواب.',
        'The shop has 300 tests, and all of them have been green for months. Then the delivery became free **above** 200 riyals, and not **from** 200. A customer called. No test had said a word.\n\nA green test does not say “the code is right”. It says: “I have found nothing.” These are two different things. In week 22 you broke the code by hand once, to see what happens. Today you do it with a system.\n\nIn the example there is one function, six mistakes that anybody could make, and three groups of tests:\n\n| The group | How many of the six it noticed |\n|---|---|\n| `it_runs`: only calls the function | 0 |\n| `looks_good`: not `None`, and more than zero | 0 |\n| `at_the_edges`: exactly five numbers | 6 |\n\nAnd the first two walk over **each line** of the function. The coverage is 100%, and not one mistake is seen.\n\n**So ask one question about each test: which mistake turns it red?** Write the answer as a sentence: “if somebody writes `>` in place of `>=`”. If you find no sentence, the test protects nothing, however nice it looks. And if two tests have the same sentence, one of them is enough.\n\nThis question is the fastest way to look through tests that a coding agent wrote. It writes twenty of them in a minute, and all are green. Ask it for the second column of the table: “which mistake?” The template `TESTS.md` has this request in it.\n\n**And where does the right answer come from?** From the written rule, from Huda, or from working it out by hand. Not from running the code and copying what it says. That is a photo of the behaviour (last week), which is useful before you tidy up, but says nothing about what is right.'),
      `SOURCE = '''
def fee(halalas, grams):
    """Free from 200 riyals. Otherwise 25, and 3 more for each started kilogram above 5."""
    if halalas >= 20_000:
        return 0
    extra = max(0, -(-grams // 1000) - 5)
    return 2500 + 300 * extra
'''
MISTAKES = {
    "above 200, and not from 200": ("halalas >= 20_000", "halalas > 20_000"),
    "free from 250": ("20_000", "25_000"),
    "only full kilograms count": ("-(-grams // 1000)", "grams // 1000"),
    "the weight does not count": ("300 * extra", "0 * extra"),
    "light parcels get money back": ("max(0, -(-grams // 1000) - 5)", "-(-grams // 1000) - 5"),
    "the answer is in riyals": ("2500 + 300 * extra", "25 + 3 * extra"),
}


def it_runs(fee):
    fee(5000, 1000)
    fee(30_000, 9000)


def looks_good(fee):
    assert fee(5000, 1000) is not None
    assert fee(5000, 1000) > 0
    assert fee(30_000, 9000) == 0


def at_the_edges(fee):
    assert [fee(19_999, 1000), fee(20_000, 1000)] == [2500, 0]
    assert [fee(5000, 5000), fee(5000, 5001), fee(5000, 7000)] == [2500, 2800, 3100]


def load(text):
    names = {}
    exec(text, names)
    return names["fee"]


def notices(test, text):
    try:
        test(load(text))
    except AssertionError:
        return True
    return False


tests = (it_runs, looks_good, at_the_edges)
print(f"{'the mistake':30}", *(f"{test.__name__:13}" for test in tests))
for name, (old, new) in MISTAKES.items():
    print(f"{name:30}", *(f"{'RED' if notices(test, SOURCE.replace(old, new)) else '-':13}" for test in tests))
print(f"{'(no mistake)':30}", *(f"{'RED' if notices(test, SOURCE) else 'green':13}" for test in tests))`,
      B('طلب سامي من وكيل «اختبارات كاملة»، فحصل على 64 اختباراً وتغطية 98%. كان الكود يحسب الضريبة على السعر قبل الخصم. والاختبارات أيضاً: فقد قرأ الوكيل الكود، وكتب ما يفعله. 64 شاهداً على الخطأ نفسه.', 'Sami asked an agent for “complete tests”, and got 64 of them, with a coverage of 98%. The code worked out the VAT on the price before the discount. And so did the tests: the agent had read the code, and had written down what it does. 64 witnesses for the same mistake.'), { run: 1 }),
    L(B('برنامج يصنع الأخطاء', 'A program that makes the mistakes'),
      B('ستة أخطاء كتبناها بأيدينا، فلم نكتب إلا ما فكرنا فيه. دع برنامجاً يصنعها: يقرأ الكود كشجرة بـ `ast`، ويغيّر **شيئاً واحداً صغيراً** في كل مرة، ويشغّل الاختبارات.\n\n- `>=` تصير `>`، و`and` تصير `or`، و`+` تصير `-`.\n- كل عدد يزيد واحداً، ثم ينقص واحداً.\n\nكل نسخة اسمها **mutant**. إذا صار اختبار أحمر، فقد لاحظته اختباراتك. وإذا بقيت كلها خضراء، فقد نجا. والذين نجوا هم قائمة عملك.\n\nفي المثال أربعة اختبارات تبدو معقولة: طلب عادي، وطلب كبير، وعضو، وطرد ثقيل. ومن 24 تغييراً **لم تلاحظ 8**. اقرأها: كلها عند الحدود إلا واحداً، وهو أسوؤها: `member and` صارت `member or`. أي أن كل عضو يحصل على توصيل مجاني، بأي مبلغ! لم يكن هناك اختبار لعضو يشتري بالقليل.\n\nثم ثمانية أرقام أخرى، ولم ينجُ أحد.\n\n**متى تشغّله؟** هو بطيء: كل تغيير يعني تشغيل الاختبارات مرة. 31 تغييراً في القالب أخذت نحو نصف دقيقة. فلا تضعه عند كل حفظ، بل:\n\n1. على ملف واحد **مهم**: المال، والصلاحيات، والمواعيد. لا على المشروع كله.\n2. بعد أن يكتب وكيل اختبارات.\n3. قبل أن تعيد ترتيب ملف: هل الشبكة التي تحتك حقيقية؟\n\n**وتحذير واحد:** هو يشغّل كوداً فيه أخطاء. إذا كان الملف يحذف ملفات أو يرسل رسائل، فقد تنقلب الشروط التي تمنعه. استعمله على ملفات تحسب فقط. وعندها تعرف سبباً آخر لفصل القرار عن الفعل.\n\nوهناك أدوات جاهزة، مثل `mutmut` و`cosmic-ray`. والقالب `mutate.py` أقل من مئة سطر، وتستطيع أن تقرأه كله.',
        'We wrote six mistakes by hand, so we only wrote those that we had thought of. Let a program make them: it reads the code as a tree with `ast`, changes **one small thing** at a time, and runs the tests.\n\n- `>=` becomes `>`, `and` becomes `or`, and `+` becomes `-`.\n- each number goes up by one, and then down by one.\n\nEach version is named a **mutant**. If a test turns red, your tests have noticed it. If all of them stay green, it has survived. And those that survived are your list of work.\n\nIn the example there are four tests that look sensible: a normal order, a large one, a member, and a heavy parcel. And of 24 changes they **did not notice 8**. Read them: all are at the limits but one, and this is the worst: `member and` became `member or`. So each member gets a free delivery, for any sum! There was no test for a member who buys little.\n\nThen eight more numbers, and nobody survived.\n\n**When do you run it?** It is slow: each change means one run of the tests. 31 changes with the template took about half a minute. So do not put it at each save, but use it:\n\n1. on one file that **matters**: money, permissions, dates. Not on the whole project.\n2. after an agent has written tests.\n3. before you tidy up a file: is the net under you a real one?\n\n**And one warning:** it runs code with mistakes in it. If the file deletes files or sends messages, the conditions that hold it back may be turned round. Only use it on files that calculate. And here is one more reason to keep the decision away from the action.\n\nThere are ready-made tools, such as `mutmut` and `cosmic-ray`. The template `mutate.py` has fewer than a hundred lines, and you can read all of it.'),
      `import ast
import copy

SOURCE = '''
def fee(halalas, grams, member):
    if halalas >= 20_000 or member and halalas >= 10_000:
        return 0
    extra = max(0, -(-grams // 1000) - 5)
    return 2500 + 300 * extra
'''
OTHER = {ast.GtE: ast.Gt, ast.Gt: ast.GtE, ast.LtE: ast.Lt, ast.Lt: ast.LtE, ast.Eq: ast.NotEq, ast.NotEq: ast.Eq,
         ast.And: ast.Or, ast.Or: ast.And, ast.Add: ast.Sub, ast.Sub: ast.Add, ast.Mult: ast.FloorDiv, ast.FloorDiv: ast.Mult}


def mutants(text):
    """One small change at a time: (what was changed, the whole program with this change)"""
    tree = ast.parse(text)
    for at, node in enumerate(ast.walk(tree)):
        changes = []
        if isinstance(node, ast.Compare):
            changes = [("ops", [OTHER[type(node.ops[0])]()])]
        elif isinstance(node, (ast.BoolOp, ast.BinOp)):
            changes = [("op", OTHER[type(node.op)]())]
        elif isinstance(node, ast.Constant) and type(node.value) is int:
            changes = [("value", node.value + 1), ("value", node.value - 1)]
        for field, value in changes:
            new = copy.deepcopy(tree)
            there = list(ast.walk(new))[at]                    # the same place in the copy
            before = ast.unparse(there)
            setattr(there, field, value)
            yield f"line {node.lineno}: {before}  ->  {ast.unparse(there)}", ast.unparse(new)


def first(fee):
    assert fee(5000, 1000, False) == 2500
    assert fee(25_000, 1000, False) == 0
    assert fee(15_000, 1000, True) == 0
    assert fee(5000, 8000, False) == 3400


def better(fee):
    first(fee)
    assert [fee(19_999, 1, False), fee(20_000, 1, False)] == [2500, 0]
    assert [fee(9999, 1, True), fee(10_000, 1, True)] == [2500, 0]
    assert [fee(1, 5000, False), fee(1, 5001, False), fee(1, 6000, False), fee(1, 6001, False)] == [2500, 2800, 2800, 3100]


for suite in (first, better):
    alive, count = [], 0
    for what, text in mutants(SOURCE):
        names, count = {}, count + 1
        exec(text, names)
        try:
            suite(names["fee"])
        except Exception:                                      # the test is red, or the program fell: it was noticed
            continue
        alive.append(what)
    print(f"{suite.__name__}: {count} changes, {len(alive)} were not noticed")
    for what in alive:
        print("  ", what)`,
      B('كان فحص «هل يحق له أن يرى الطلب؟» مختبراً بشخص يحق له. صار الشرط `or` في إعادة ترتيب، فصار كل زائر يرى كل الطلبات، وبقي الاختبار أخضر. الاختبار الناقص هو دائماً نفسه: من **لا** يحق له.', 'The check “may this person see the order?” was tested with a person who may. While tidying up, the condition became an `or`, each visitor saw all orders, and the test stayed green. The test that is missing is always the same: somebody who may **not**.'), { run: 1 }),
    L(B('ثلاثة أنواع ممن نجوا', 'Three kinds of survivors'),
      B('نجا ثلاثة. هل تكتب ثلاثة اختبارات؟ لا. اسأل أولاً: **هل توجد حالة تعطي فيها النسختان جوابين مختلفين؟**\n\nالمثال يبحث عنها في 2,412 حالة:\n\n| من نجا | ماذا وجدنا | ماذا تفعل |\n|---|---|---|\n| `found = 501` | عضو بـ 2,510 ريال: 501 بدل 500 | حالة تنقص. اكتب الاختبار |\n| `max(found, -1)` | لا فرق أبداً | السطر زائد: لا يمكن أن يكون `found` سالباً هنا. احذف `max` |\n| `found >= 500` | لا فرق أبداً | المعنى نفسه: 500 تصير 500. اتركه |\n\nالنوع الأول هو ما نبحث عنه. والثاني **هدية**: أرشدك إلى كود لا يفعل شيئاً، ومن يقرؤه يظن أنه يحمي من خطر. والثالث لا حل له، لأن النسخة ليست خطأ. لا أحد يستطيع أن يكتب اختباراً يراه.\n\n**فلا تجعل 100% هدفاً.** من يُطلب منه 100% يكتب اختبارات غريبة ليقتل النوع الثالث. الرقم لا يهم. المهم أنك قرأت القائمة، وقلت عن كل سطر كلمة.\n\n**وانتبه إلى البحث نفسه.** «لم أجد فرقاً في 2,412 حالة» ليس برهاناً. الخطأ `>= 20` في الأسبوع الماضي لم تجده 300 حالة عشوائية. ابحث حول الأرقام المكتوبة في الكود، ثم انظر إلى السطر وفكّر.',
        'Three survived. Do you write three tests? No. Ask first: **is there a case in which the two versions give different answers?**\n\nThe example looks for one in 2,412 cases:\n\n| Who survived | What we found | What you do |\n|---|---|---|\n| `found = 501` | a member with 2,510 riyals: 501 in place of 500 | a case is missing. Write the test |\n| `max(found, -1)` | never a difference | too much was written: `found` cannot be below zero here. Take the `max` out |\n| `found >= 500` | never a difference | it means the same: 500 becomes 500. Leave it |\n\nThe first kind is what we are looking for. The second is a **present**: it has led you to code that does nothing, while everybody who reads it believes that it protects from a danger. And there is no remedy for the third, as this version is not a mistake. Nobody can write a test that sees it.\n\n**So do not make 100% your goal.** Whoever has to reach 100% writes strange tests to kill the third kind. The number does not matter. What matters is that you have read the list, and said a word about each line.\n\n**And be careful about the search itself.** “I found no difference in 2,412 cases” is no proof. Last week 300 random cases did not find the mistake `>= 20`. Look around the numbers that are written in the code, and then look at the line, and think.'),
      `SOURCE = '''
def points(halalas, member):
    if halalas <= 0:
        return 0
    found = halalas // 1000
    if member:
        found = found * 2
    if found > 500:
        found = 500
    return max(found, 0)
'''
SURVIVED = {                                                   # three changes that our test did not notice
    "found >= 500": ("found > 500", "found >= 500"),
    "max(found, -1)": ("max(found, 0)", "max(found, -1)"),
    "found = 501": ("found = 500", "found = 501"),
}


def our_test(points):
    assert points(0, True) == 0 and points(-5000, False) == 0
    assert points(12_500, False) == 12 and points(12_500, True) == 24
    assert points(900_000, True) > 400


def load(text):
    names = {}
    exec(text, names)
    return names["points"]


right = load(SOURCE)
for name, (old, new) in SURVIVED.items():
    other = load(SOURCE.replace(old, new))
    our_test(other)                                            # green, and that is the problem
    different = next(((h, m) for h in range(-3000, 600_000, 500) for m in (True, False) if right(h, m) != other(h, m)), None)
    if different:
        print(f"{name:15} points{different} gives {other(*different)}, and {right(*different)} is right: a case is missing")
    else:
        print(f"{name:15} 2,412 cases, and never another answer: no test can see this")`,
      B('طلب مدير من الفريق 95% من «mutation score». بعد شهر وصلوا. كان نصف الاختبارات الجديدة يفحص نص رسائل الخطأ حرفاً بحرف، لأنه أسهل ما يُقتل. وكل تحسين في جملة صار يكسر اثني عشر اختباراً.', 'A manager wanted a “mutation score” of 95% from the team. A month later they had it. Half of the new tests checked the text of error messages letter by letter, as these are the easiest ones to kill. And now each better sentence broke twelve tests.'), { run: 1 }),
    L(B('فجوة واحدة، وانظر ماذا تكشف', 'One gap, and look what it shows'),
      B('التغطية (الأسبوع 22) لا تقول إن السطر صحيح. لكنها تقول شيئاً أكيداً بالعكس: **سطر لم يعمل قط لم يفحصه أحد**. ولهذا تستحق أن تنظر إلى القائمة، لا إلى الرقم.\n\nفي المثال دالة الاسترجاع، و71% من أسطرها عملت. السطران الباقيان: من أعاد بعد 14 يوماً. يكتب المثال اختباراً واحداً لهما، فيظهر فوراً:\n\n```\nNameError: name \'days\' is not defined\n```\n\nلم يكن حساباً خاطئاً. كان سطراً **لم يعمل مرة واحدة منذ كُتب**. وكان سيعمل أول مرة أمام عميل غاضب متأخر.\n\nالأسطر التي لا تغطيها الاختبارات ليست عشوائية. هي غالباً: كتلة `except`، والحالة النادرة، ومعالجة الخطأ، والمسار الذي «لن يحدث». أي أنها الكود الذي يعمل **حين يكون كل شيء سيئاً**.\n\n**كيف تقرأ القائمة؟** خذ فجوة واحدة في كل مرة:\n\n1. هل تستطيع أن تصل إليها أصلاً؟ إذا لم تجد كيف، فقد تكون كوداً ميتاً. احذفها.\n2. ما أسوأ ما يحدث إذا كانت خاطئة؟ ابدأ بالأسوأ، لا بالأقرب إلى أعلى الملف.\n3. اكتب الاختبار، وانظر إلى الجواب، لا إلى اللون فقط.\n\n**واطلب الفروع، لا الأسطر:** `--cov-branch`. في `if late: fee = 0` كل الأسطر تعمل حين يكون `late` صحيحاً، ولا يقول أحد إن الطريق الآخر لم يُجرَّب.\n\n```\nuv add --dev pytest-cov\nuv run pytest --cov=shop --cov-branch --cov-report=term-missing\n```\n\nوللكود الذي لا معنى لاختباره، مثل `if __name__ == "__main__"`، هناك `# pragma: no cover`. اكتب السبب بجانبه. فهو يخفي السطر عن الجميع، وعنك أيضاً.',
        'Coverage (week 22) does not say that a line is right. But it does say something certain the other way round: **nobody has checked a line that has never run**. This is why it is worth looking at the list, and not at the number.\n\nIn the example there is the function for returns, and 71% of its lines ran. Two are left: somebody who sends it back after 14 days. The example writes one single test for them, and at once it shows:\n\n```\nNameError: name \'days\' is not defined\n```\n\nThis was no wrong calculation. It was a line that **has not run once since it was written**. It would have run for the first time in front of a customer who is late, and angry.\n\nThe lines that the tests do not reach are not there by chance. Mostly they are an `except` block, the rare case, the handling of an error, and the way that “will never happen”. So they are the code that runs **when everything is bad**.\n\n**How do you read the list?** Take one gap at a time:\n\n1. Can you reach it at all? If you find no way, it may be dead code. Take it out.\n2. What is the worst that happens if it is wrong? Begin with the worst, and not with the one at the top of the file.\n3. Write the test, and look at the answer, and not only at the colour.\n\n**And ask for branches, and not for lines:** `--cov-branch`. In `if late: fee = 0` all lines run if `late` is true, and nobody says that the other way was never tried.\n\n```\nuv add --dev pytest-cov\nuv run pytest --cov=shop --cov-branch --cov-report=term-missing\n```\n\nAnd for code that makes no sense to test, such as `if __name__ == "__main__"`, there is `# pragma: no cover`. Write the reason next to it. It hides the line from everybody, and from you as well.'),
      `import sys

SOURCE = '''def refund(order, pieces):
    if order["state"] != "delivered":
        raise ValueError("only what has arrived can come back")
    money = order["each"] * pieces
    if order["days"] > 14:
        money = money * 9 // 10
        order["note"] = f"late, {days} days"
    return money
'''
names = {}
exec(compile(SOURCE, "refund.py", "exec"), names)
refund, ran = names["refund"], set()


def watch(frame, event, what):
    if frame.f_code.co_filename == "refund.py":
        if event == "line":
            ran.add(frame.f_lineno)
        return watch


def missing(title, *calls):
    sys.settrace(watch)
    for call in calls:
        try:
            call()
        except ValueError:
            pass
        except Exception as error:
            sys.settrace(None)
            print("   found:", type(error).__name__, error)
            sys.settrace(watch)
    sys.settrace(None)
    lines = SOURCE.splitlines()
    left = [n for n in range(2, len(lines) + 1) if n not in ran]
    print(f"{title}: {1 - len(left) / (len(lines) - 1):.0%} of the lines ran")
    for n in left:
        print(f"   never ran {n}: {lines[n - 1].strip()}")


fresh = {"state": "delivered", "each": 4500, "days": 3}
missing("the tests until today", lambda: refund(fresh, 2), lambda: refund({"state": "sent"}, 1))
missing("and one more", lambda: refund(fresh | {"days": 15}, 2))`,
      B('كانت كتلة `except` في الدفع خارج التغطية، وعرف الجميع ذلك: «سنختبرها لاحقاً». حين توقف البنك أول مرة، عملت الكتلة، وفيها `logger.eror`. الخطأ في معالجة الخطأ أخفى الخطأ الأول، وبحثوا ليلة كاملة في المكان الخطأ.', 'The `except` block for payments was not covered, and everybody knew: “we will test it later”. When the bank was down for the first time, the block ran, with a `logger.eror` in it. The error in the handling of the error hid the first one, and they searched at the wrong place for a whole night.'), { run: 1 }),
    L(B('أحمر بلا سبب', 'Red for no reason'),
      B('هناك خطأ معاكس. اختبار يصير أحمر **والكود صحيح**. كل مرة يكلف ربع ساعة، وبعد عشر مرات لا يصدّق أحد الأحمر.\n\nفي المثال نسختان صحيحتان من الدالة نفسها، وثالثة خاطئة. وثلاثة اختبارات:\n\n| الاختبار | الصحيحة | صحيحة بكتابة أخرى | الخاطئة |\n|---|---|---|---|\n| يقارن النص `str(...)` | أخضر | **أحمر** | أحمر |\n| يحسب الجواب كما يحسبه الكود | **أحمر** | **أحمر** | **أخضر** |\n| يفحص ما طُلب | أخضر | أخضر | أحمر |\n\nالأول **هش**: يطلب ترتيباً لم يعد به أحد. والثاني أسوأ مما يبدو. نسخ حلقة الكود إلى الاختبار، ونسي الملغاة في المكانين، فصار الصحيح عنده خطأ، والخطأ صحيحاً.\n\n**القاعدة الأولى: الجواب المتوقع قيمة، لا حساب.** اكتب `{"Reem": 5000, "Fahad": 900}`، كما حسبتها بيدك. إذا كان في الاختبار حلقة أو `if`، فمن يختبر الاختبار؟\n\n**القاعدة الثانية: افحص ما وعدت به فقط.** اسأل: لو كتب زميل هذه الدالة من جديد بطريقة أخرى صحيحة، هل يبقى الاختبار أخضر؟ ما يكسره غالباً:\n\n- ترتيب لا يهم: قارن بـ `set` أو `dict` أو `sorted`.\n- نص رسالة كاملة: افحص الكلمة المهمة، كرقم الطلب.\n- دالة داخلية اسمها يبدأ بـ `_`: افحص من الباب الأمامي.\n- «استُدعيت `save` مرتين»: افحص ما حُفظ (اليوم الثالث).\n\n**وإذا كان الترتيب وعداً؟** إذن افحصه، وسمّ الاختبار باسمه: `test_the_largest_debt_comes_first`. الفرق ليس في الكود، بل في ما وعدت به.',
        'There is the opposite mistake as well. A test turns red, **and the code is right**. Each time costs a quarter of an hour, and after ten times nobody believes the red any more.\n\nIn the example there are two right versions of the same function, and a wrong one. And three tests:\n\n| The test | The right one | Right, in another way | The wrong one |\n|---|---|---|---|\n| compares the text `str(...)` | green | **red** | red |\n| works its answer out like the code | **red** | **red** | **green** |\n| checks what was asked for | green | green | red |\n\nThe first is **brittle**: it asks for an order that nobody has promised. And the second is worse than it looks. It copied the loop of the code into the test, and forgot the cancelled ones at both places, so for this test what is right is wrong, and what is wrong is right.\n\n**The first rule: the expected answer is a value, and not a calculation.** Write `{"Reem": 5000, "Fahad": 900}`, as you worked it out by hand. If there is a loop or an `if` in the test, who tests the test?\n\n**The second rule: only check what you have promised.** Ask: if a colleague wrote this function anew in another right way, would the test stay green? What breaks it is mostly:\n\n- an order that does not matter: compare with a `set`, a `dict` or `sorted`.\n- the whole text of a message: check the word that matters, like the number of the order.\n- an inner function with a name that begins with `_`: check through the front door.\n- “`save` was called twice”: check what was kept (day three).\n\n**And if the order is a promise?** Then check it, and give the test its name: `test_the_largest_debt_comes_first`. The difference is not in the code, but in what you have promised.'),
      `def one(orders):
    """{customer: halalas}, without those who have cancelled"""
    sums = {}
    for order in orders:
        if order["state"] != "cancelled":
            sums[order["customer"]] = sums.get(order["customer"], 0) + order["halalas"]
    return sums


def two(orders):                                               # right as well, and written by somebody else
    good = [o for o in orders if o["state"] != "cancelled"]
    return {c: sum(o["halalas"] for o in good if o["customer"] == c) for c in sorted({o["customer"] for o in good})}


def wrong(orders):                                             # the cancelled ones are in it
    sums = {}
    for order in orders:
        sums[order["customer"]] = sums.get(order["customer"], 0) + order["halalas"]
    return sums


ORDERS = [{"customer": "Reem", "halalas": 5000, "state": "paid"}, {"customer": "Fahad", "halalas": 900, "state": "paid"}, {"customer": "Reem", "halalas": 100, "state": "cancelled"}]


def as_it_is_written(total):
    assert str(total(ORDERS)) == "{'Reem': 5000, 'Fahad': 900}"


def from_the_code(total):                                      # a test that works out its answer in the same way as the code
    expected = {}
    for order in ORDERS:
        expected[order["customer"]] = expected.get(order["customer"], 0) + order["halalas"]
    assert total(ORDERS) == expected


def what_was_asked(total):
    assert total(ORDERS) == {"Fahad": 900, "Reem": 5000}


for test in (as_it_is_written, from_the_code, what_was_asked):
    said = []
    for total in (one, two, wrong):
        try:
            test(total)
            said.append("green")
        except AssertionError:
            said.append("RED")
    print(f"{test.__name__:17} right: {said[0]:6} right, written in another way: {said[1]:6} wrong: {said[2]}")`,
      B('أراد عمر أن يرتّب ملفاً، فصار 41 اختباراً أحمر. نظر إلى عشرة منها: كلها تفحص أي دالة داخلية استدعت أي دالة. أصلحها كلها، في يوم كامل. وبينها كان واحد أحمر لسبب حقيقي، ولم يره.', 'Omar wanted to tidy up a file, and 41 tests turned red. Ten of them were looked at: all checked which inner function had called which. So all were repaired, which took a whole day. And among them one was red for a real reason, and nobody saw it.'), { run: 1 })
  ],
  practice: [
    P('افتح ملف اختبارات في مشروعك. اكتب فوق كل اختبار تعليقاً: أي خطأ يجعله أحمر؟', 'Open a file with tests in your project. Above each test write a comment: which mistake turns it red?', 'احذف ما لا تجد له جملة. وإذا خفت من الحذف، فاكسر الكود بالطريقة التي تظنها، وانظر.', 'Delete those for which you find no sentence. If you are afraid to, break the code in the way that you have in mind, and look.'),
    P('في `a1.py` أضف خطأ سابعاً: الكيلوغرام السادس مجاني أيضاً. هل تلاحظه `at_the_edges`؟', 'In `a1.py` add a seventh mistake: the sixth kilogram is free as well. Does `at_the_edges` notice it?', '`- 5)` تصير `- 6)`. نعم، عند 5,001 غرام: 2,500 بدل 2,800.', '`- 5)` becomes `- 6)`. Yes, at 5,001 grams: 2,500 in place of 2,800.'),
    P('شغّل `mutate.py` من القالب على أهم ملف حسابات عندك.', 'Run `mutate.py` of the template on your most important file with calculations.', 'اقرأ أول خمسة أسطر «not noticed» فقط، وصنّف كلاً منها في أحد الأنواع الثلاثة.', 'Only read the first five lines that say “not noticed”, and put each of them into one of the three kinds.'),
    P('في `a3.py` احذف `max` من الكود، وشغّل البحث من جديد.', 'In `a3.py` take the `max` out of the code, and run the search again.', 'غيّر `SOURCE` والسطر في `SURVIVED`. يبقى واحد بلا فرق، وهو الذي لا يراه أحد.', 'Change `SOURCE` and the line in `SURVIVED`. One without a difference is left, and it is the one that nobody can see.'),
    P('شغّل التغطية مع `--cov-branch`. ما أسوأ فجوة في القائمة؟', 'Run the coverage with `--cov-branch`. Which is the worst gap on the list?', 'ابحث عن `except` أولاً. اكتب اختباراً واحداً لها، وانظر هل تعمل أصلاً.', 'Look for an `except` first. Write one test for it, and see whether it works at all.'),
    P('خذ دالة قصيرة عندك، واكتبها من جديد بطريقة مختلفة وصحيحة. كم اختباراً صار أحمر؟', 'Take a short function of yours, and write it anew in another right way. How many tests turned red?', 'كل واحد منها يطلب شيئاً لم تعد به. صحّح الاختبار، لا الدالة.', 'Each of them asks for something that you have not promised. Put the test right, and not the function.')
  ],
  drills: [
    D(B('اكتب `unnoticed(test, versions)`. ‏`versions` قاموس `{الاسم: الدالة}` من نسخ خاطئة. و`test(function)` ترمي `AssertionError` إذا لاحظت شيئاً. تعطي قائمة مرتبة بأسماء النسخ التي **لم** يلاحظها أحد. ونسخة تسقط بأي خطأ آخر لوحظت أيضاً. و`KeyboardInterrupt` تمر.', 'Write `unnoticed(test, versions)`. `versions` is a dictionary `{name: function}` of wrong versions. `test(function)` raises an `AssertionError` if it notices something. Give a sorted list with the names of the versions that were **not** noticed. A version that falls with any other error was noticed as well. A `KeyboardInterrupt` passes.'),
      `def unnoticed(test, versions):
    ...`,
      { test: `def test(double):
    assert double(2) == 4
    assert double(0) == 0
versions = {"square": lambda n: n * n, "plus two": lambda n: n + 2, "falls": lambda n: 4 / n * (n // 2) * n / 2, "abs": lambda n: abs(n) * 2, "text": lambda n: str(n) * 2}
assert unnoticed(test, versions) == ["abs", "square"], unnoticed(test, versions)
assert unnoticed(lambda f: None, versions) == sorted(versions) and unnoticed(test, {}) == []
def stop(n): raise KeyboardInterrupt
try: unnoticed(test, {"stop": stop}); raise SystemExit("KeyboardInterrupt has to pass")
except KeyboardInterrupt: pass` },
      [B('`try: test(function)`، و`except Exception: continue`. ما وصل بعدها لم يُلاحظ.', '`try: test(function)`, and `except Exception: continue`. What comes after that was not noticed.'), B('`KeyboardInterrupt` ليست `Exception`، فتمر وحدها.', 'A `KeyboardInterrupt` is no `Exception`, so it passes by itself.')],
      `def unnoticed(test, versions):
    alive = []
    for name, function in versions.items():
        try:
            test(function)
        except Exception:
            continue
        alive.append(name)
    return sorted(alive)`),
    D(B('اكتب الاختبار `check(discount)`. القاعدة: أقل من 100 ريال: 0. من 100 وأقل من 500: 10. من 500: 15. والعضو يحصل على 5 إضافية، إذا كان عنده خصم أصلاً. `discount(riyals, member)` تعطي النسبة، و`riyals` عدد صحيح. يجب أن تكون `check` خضراء مع كل نسخة صحيحة، وحمراء مع كل خطأ.', 'Write the test `check(discount)`. The rule: below 100 riyals: 0. From 100 and below 500: 10. From 500: 15. A member gets 5 more, if there is a discount at all. `discount(riyals, member)` gives the percent, and `riyals` is a whole number. `check` has to be green with each right version, and red with each mistake.'),
      `def check(discount):
    assert discount(50, False) == 0
    ...`,
      { test: `def right(r, m):
    base = 0 if r < 100 else 10 if r < 500 else 15
    return base + 5 * bool(m and base)
def other(r, m): return next(p + (5 if m else 0) for least, p in ((500, 15), (100, 10)) if r >= least) if r >= 100 else 0
check(right); check(other)
wrong = {"100 is too little": lambda r, m: right(r - (r == 100), m), "99 is enough": lambda r, m: right(r + (r == 99), m), "500 is too little": lambda r, m: right(r - (r == 500), m), "499 is enough": lambda r, m: right(r + (r == 499), m),
         "members always get 5": lambda r, m: right(r, False) + 5 * bool(m), "members get nothing": lambda r, m: right(r, False), "everybody is a member": lambda r, m: right(r, True),
         "members get 5 only from 500": lambda r, m: right(r, m and r >= 500), "members get 5 only below 500": lambda r, m: right(r, m and r < 500), "never 15": lambda r, m: min(right(r, False), 10) + 5 * bool(m and r >= 100), "None below 100": lambda r, m: right(r, m) or None}
for name, version in wrong.items():
    try: check(version)
    except AssertionError: continue
    raise SystemExit("not noticed: " + name)` },
      [B('الحدود: 99 و100 و499 و500، وكل منها لعضو ولغير عضو. ثمانية أرقام.', 'The limits: 99, 100, 499 and 500, each of them for a member and for somebody else. Eight numbers.'), B('اكتب الأجوبة كأعداد، ولا تحسبها في الاختبار.', 'Write the answers as numbers, and do not work them out in the test.')],
      `def check(discount):
    assert [discount(r, False) for r in (99, 100, 499, 500)] == [0, 10, 10, 15]
    assert [discount(r, True) for r in (99, 100, 499, 500)] == [0, 15, 15, 20]`),
    D(B('اكتب `swaps(text)`: كل نسخة من الكود تغيّرت فيها مقارنة **واحدة**. ‏`<` تصير `<=` والعكس، و`>` تصير `>=` والعكس، و`==` تصير `!=` والعكس. تعطي قائمة `(line, code)` بترتيب السطور، و`code` نص يعمل. المقارنات الأخرى (`in`، `is`) تبقى. وفي `0 < x < 10` مقارنتان، فنسختان. والنص داخل `"…"` والتعليقات لا تُلمس.', 'Write `swaps(text)`: each version of the code in which **one** comparison has changed. `<` becomes `<=` and back, `>` becomes `>=` and back, `==` becomes `!=` and back. It gives a list of `(line, code)` in the order of the lines, and `code` is a text that runs. Other comparisons (`in`, `is`) stay. In `0 < x < 10` there are two, so two versions. Text inside of `"…"` and comments are not touched.'),
      `import ast

def swaps(text):
    ...`,
      { test: `text = '''def f(x, names):
    # x < 3
    if 0 < x < 10 and "a == b" in names:
        return 1
    return 2 if x == 50 else 3
'''
found = swaps(text)
assert [line for line, _ in found] == [3, 3, 5], found
def run(code, *args):
    names = {}; exec(code, names); return names["f"](*args)
good = ["a == b"]
assert [run(text, *a) for a in ((0, good), (10, good), (50, good))] == [3, 3, 2]
assert sorted([run(code, *a) for a in ((0, good), (10, good), (50, good))] for _, code in found) == [[1, 3, 2], [2, 2, 3], [3, 1, 2]]
assert swaps("x = 1\\ny = x in [1]\\nz = x is None") == [] and len(swaps("a = 1 >= 2\\nb = 1 > 2\\nc = 1 <= 2\\nd = 1 != 2")) == 4` },
      [B('`ast.Compare` عنده قائمة `ops`. مر على كل مكان فيها، لا على الأول فقط.', 'An `ast.Compare` has a list `ops`. Walk over each place in it, and not only over the first one.'), B('غيّر الشجرة، واحفظ `ast.unparse(tree)`، ثم أعد القديم. لا تحتاج إلى نسخة.', 'Change the tree, keep the `ast.unparse(tree)`, and then put the old one back. You need no copy.')],
      `import ast

OTHER = {ast.Lt: ast.LtE, ast.LtE: ast.Lt, ast.Gt: ast.GtE, ast.GtE: ast.Gt, ast.Eq: ast.NotEq, ast.NotEq: ast.Eq}

def swaps(text):
    tree, found = ast.parse(text), []
    for node in ast.walk(tree):
        if isinstance(node, ast.Compare):
            for at, old in enumerate(node.ops):
                if type(old) in OTHER:
                    node.ops[at] = OTHER[type(old)]()
                    found.append((node.lineno, ast.unparse(tree)))
                    node.ops[at] = old
    return sorted(found, key=lambda one: one[0])`),
    D(B('اكتب `gaps(text, name, calls)`: أرقام أسطر الدالة `name` التي لم تعمل مع أي من `calls`، مرتبة. ‏`text` كود فيه دالة، و`calls` قائمة من `tuple` للمعاملات. استدعاء يسقط بـ `Exception` يُحسب ما عمل منه. احسب أسطر **الجمل** داخل الدالة فقط: لا سطر `def`، ولا أسطر فارغة أو تعليقات أو docstring. استعمل `sys.settrace`، وأعد القديم في النهاية دائماً.', 'Write `gaps(text, name, calls)`: the numbers of the lines of the function `name` that did not run with any of `calls`, sorted. `text` is code with a function in it, and `calls` is a list of `tuple` with arguments. If a call falls with an `Exception`, what ran before it counts. Only count lines on which a **statement** inside of the function begins: not the `def` line, and no empty lines, comments or docstring. Use `sys.settrace`, and always put the old one back at the end.'),
      `import ast
import sys

def gaps(text, name, calls):
    ...`,
      { test: `text = '''def fee(grams, far):
    \\"\\"\\"A text that is no statement.\\"\\"\\"
    # a comment
    if grams < 0:
        raise ValueError("grams")
    price = 20

    if far:
        price += 10
    return (price
            * 2)
'''
assert gaps(text, "fee", []) == [4, 5, 6, 8, 9, 10]
assert gaps(text, "fee", [(1, False)]) == [5, 9] and gaps(text, "fee", [(1, False), (-1, True)]) == [9] and gaps(text, "fee", [(1, True), (-1, True)]) == []
assert gaps(text, "fee", [("x", True)]) == [5, 6, 8, 9, 10]
old = lambda *a: None
sys.settrace(old); gaps(text, "fee", [(1, True)]); now = sys.gettrace(); sys.settrace(None)
assert now is old, "somebody was watching already, and still has to"` },
      [B('الجمل: `ast.walk` على الدالة، وكل `ast.stmt` غير الدالة نفسها. والـ docstring هي `ast.Expr` فيها `ast.Constant`.', 'The statements: an `ast.walk` over the function, and each `ast.stmt` other than the function itself. A docstring is an `ast.Expr` with an `ast.Constant` in it.'), B('`compile(text, "<gaps>", "exec")`، ثم في المراقب: إذا كان `frame.f_code.co_filename` هو `<gaps>` فسجّل `frame.f_lineno`، وأعد المراقب نفسه.', '`compile(text, "<gaps>", "exec")`, and then in the watcher: if `frame.f_code.co_filename` is `<gaps>`, write down `frame.f_lineno`, and give back the watcher itself.')],
      `import ast
import sys

def gaps(text, name, calls):
    tree = ast.parse(text)
    function = next(node for node in ast.walk(tree) if isinstance(node, ast.FunctionDef) and node.name == name)
    lines = {node.lineno for node in ast.walk(function) if isinstance(node, ast.stmt) and node is not function
             and not (isinstance(node, ast.Expr) and isinstance(node.value, ast.Constant))}
    names, ran, old = {}, set(), sys.gettrace()
    exec(compile(text, "<gaps>", "exec"), names)

    def watch(frame, event, what):
        if frame.f_code.co_filename == "<gaps>":
            if event == "line":
                ran.add(frame.f_lineno)
            return watch

    for call in calls:
        sys.settrace(watch)
        try:
            names[name](*call)
        except Exception:
            pass
        finally:
            sys.settrace(old)
    return sorted(lines - ran)`),
    D(B('اكتب الاختبار `check(debts)` لدالة `debts(orders)`: قائمة `(customer, halalas)` لمن عليه دين، **الأكبر أولاً**. الطلب قاموس فيه `customer` و`halalas` و`paid`. من دفع كل شيء لا يظهر. وإذا تساوى اثنان، فترتيبهما **ليس موعوداً**. يجب أن تكون `check` خضراء مع كل نسخة صحيحة، وحمراء مع كل خطأ.', 'Write the test `check(debts)` for a function `debts(orders)`: a list of `(customer, halalas)` of those who owe something, **the largest first**. An order is a dictionary with `customer`, `halalas` and `paid`. Whoever has paid everything does not show. If two are equal, their order is **not promised**. `check` has to be green with each right version, and red with each mistake.'),
      `def check(debts):
    orders = [{"customer": "Reem", "halalas": 500, "paid": False}]
    assert debts(orders) == [("Reem", 500)]
    ...`,
      { test: `def sums(orders, keep=lambda o: not o["paid"]):
    found = {}
    for o in orders:
        if keep(o): found[o["customer"]] = found.get(o["customer"], 0) + o["halalas"]
    return list(found.items())
big = lambda pair: -pair[1]
check(lambda o: sorted(sums(o), key=big)); check(lambda o: sorted(sums(o)[::-1], key=big)); check(lambda o: sorted(sums(o), key=lambda p: (-p[1], p[0]))); check(lambda o: sorted(sorted(sums(o), reverse=True), key=big))
def last(orders): return sorted({o["customer"]: o["halalas"] for o in orders if not o["paid"]}.items(), key=big)
def emptied(orders):
    found = sorted(sums(orders), key=big); orders.clear(); return found
wrong = {"paid ones count": lambda o: sorted(sums(o, lambda _: True), key=big), "only paid ones": lambda o: sorted(sums(o, lambda x: x["paid"]), key=big), "only the last order": last, "smallest first": lambda o: sorted(sums(o), key=lambda p: p[1]),
         "by name": lambda o: sorted(sums(o)), "by name, backwards": lambda o: sorted(sums(o), reverse=True), "as they came": lambda o: sums(o), "as they came, backwards": lambda o: sums(o)[::-1], "zero shows": lambda o: sorted(sums(o) + [(c, 0) for c in {x["customer"] for x in o} - dict(sums(o)).keys()], key=big), "only the largest": lambda o: sorted(sums(o), key=big)[:1], "not for an empty list": lambda o: sorted(sums(o), key=big) or None, "the orders are gone": emptied}
for name, version in wrong.items():
    try: check(version)
    except AssertionError: continue
    raise SystemExit("not noticed: " + name)` },
      [B('ثلاثة مدينين بمبالغ مختلفة، بترتيب ليس بالاسم ولا بالوصول، وواحد دفع كل شيء، وواحد له طلبان.', 'Three who owe different sums, in an order that is neither by name nor as they came, one who has paid everything, and one with two orders.'), B('لمتساويين: قارن بـ `sorted(...)` أو `set(...)`. والقائمة الفارغة تعطي `[]`. وهل بقيت الطلبات كما كانت؟', 'For two that are equal, compare with `sorted(...)` or `set(...)`. An empty list gives `[]`. And are the orders still as they were?')],
      `def check(debts):
    def order(customer, halalas, paid=False):
        return {"customer": customer, "halalas": halalas, "paid": paid}
    orders = [order("Maha", 300), order("Reem", 500), order("Sara", 9000, True), order("Fahad", 900), order("Reem", 600), order("Reem", 50, True)]
    assert debts(orders) == [("Reem", 1100), ("Fahad", 900), ("Maha", 300)]
    assert len(orders) == 6
    assert sorted(debts([order("Maha", 100), order("Fahad", 100)])) == [("Fahad", 100), ("Maha", 100)]
    assert debts([]) == []`)
  ],
  code: [
    C(B('`mutate.py`: أي أخطاء لا تلاحظها اختباراتك؟ (`uv add --dev pytest`)', '`mutate.py`: which mistakes would your tests not notice? (`uv add --dev pytest`)'), `# mutate.py: which mistakes would your tests not notice?   python mutate.py src/shop/fees.py [tests/test_fees.py …]
import argparse
import ast
import copy
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

OTHER = {ast.GtE: ast.Gt, ast.Gt: ast.GtE, ast.LtE: ast.Lt, ast.Lt: ast.LtE, ast.Eq: ast.NotEq, ast.NotEq: ast.Eq, ast.In: ast.NotIn, ast.NotIn: ast.In, ast.Is: ast.IsNot, ast.IsNot: ast.Is,
         ast.And: ast.Or, ast.Or: ast.And, ast.Add: ast.Sub, ast.Sub: ast.Add, ast.Mult: ast.FloorDiv, ast.FloorDiv: ast.Mult, ast.Div: ast.Mult, ast.Mod: ast.Mult}
LEAVE = shutil.ignore_patterns(".git", ".venv", "venv", "node_modules", "__pycache__", ".pytest_cache", ".env*", "*.db")


def changes(node):
    """[(the field, its new value)]: small mistakes that a person could make as well"""
    match node:
        case ast.Compare(ops=[first, *rest]) if type(first) in OTHER:
            return [("ops", [OTHER[type(first)](), *rest])]
        case ast.BoolOp(op=op) | ast.BinOp(op=op) if type(op) in OTHER:
            return [("op", OTHER[type(op)]())]
        case ast.Constant(value=bool() as value):
            return [("value", not value)]
        case ast.Constant(value=int() as value):
            return [("value", value + 1), ("value", value - 1)]
        case ast.Return(value=ast.expr() as value) if not (isinstance(value, ast.Constant) and value.value is None):
            return [("value", ast.Constant(None))]
        case ast.If():
            return [("test", ast.Constant(True)), ("test", ast.Constant(False))]
    return []


def mutants(text):
    tree = ast.parse(text)
    for at, node in enumerate(ast.walk(tree)):
        for field, value in changes(node):
            new = copy.deepcopy(tree)
            there = list(ast.walk(new))[at]
            before = ast.unparse(there).splitlines()[0]
            setattr(there, field, value)
            yield node.lineno, before, ast.unparse(there).splitlines()[0], ast.unparse(new)


def red(folder, tests, seconds):
    """True if the tests notice something. A program that hangs is noticed as well."""
    try:
        done = subprocess.run([sys.executable, "-m", "pytest", "-x", "-q", "-p", "no:cacheprovider", *tests], cwd=folder, capture_output=True, timeout=seconds)
    except subprocess.TimeoutExpired:
        return True
    if done.returncode not in (0, 1, 2):                                       # 2: the file cannot even be imported any more. 4, 5: no tests at all
        raise SystemExit(done.stdout.decode(errors="replace")[-800:] or f"pytest ended with {done.returncode}")
    return done.returncode != 0


def main():
    parser = argparse.ArgumentParser(description="Changes one thing at a time in a copy of the project, and runs the tests.")
    parser.add_argument("file", type=Path)
    parser.add_argument("tests", nargs="*")
    parser.add_argument("--seconds", type=float, default=30)
    options = parser.parse_args()
    here, text = Path.cwd(), options.file.read_text("utf-8")
    with tempfile.TemporaryDirectory() as space:
        folder = Path(space) / "project"
        shutil.copytree(here, folder, ignore=LEAVE)
        target = folder / options.file.resolve().relative_to(here)
        if red(folder, options.tests, options.seconds):
            raise SystemExit("the tests are red already, without any change")
        count, alive = 0, 0
        for line, before, after, new in mutants(text):
            target.write_text(new, "utf-8")
            count += 1
            if not red(folder, options.tests, options.seconds):
                alive += 1
                print(f"{options.file}:{line}: not noticed: {before}  ->  {after}", flush=True)
    print(f"{count} changes, {count - alive} noticed, {alive} not")
    return 1 if alive else 0


if __name__ == "__main__":
    raise SystemExit(main())`, { show: 1 }),
    C(B('`TESTS.md`: اختبارات من وكيل برمجي، وكيف تنظر إليها', '`TESTS.md`: tests from a coding agent, and how you look at them'), `# Tests from an agent: what we ask for, and how we look at them

## What goes into the task
- Where the rule is written: \`docs/fees.md\`. **Take the right answers from there, and not from the code.**
- Write the cases as a table first, with the answer and one sentence why. I read the table before you write a test.
- For each number in the rule: the one before, the number, and the one after.
- If the code and the rule do not agree, stop, and write it down. Do not change either of them.
- Do not touch a test that is there already.

## For each test there is one line in the answer
| Test | Which mistake turns it red? |
|---|---|
| \`test_free_from_200\` | \`>\` in place of \`>=\` |
| \`test_five_kilograms\` | only full kilograms are counted |

No line, no test. Two tests with the same line: one of them is enough.

## And then I look myself
- [ ] \`python mutate.py src/shop/fees.py tests/test_fees.py\`: I have read each line that says "not noticed".
- [ ] I have opened three right answers, and worked them out by hand.
- [ ] No test works its answer out in the same way as the code.
- [ ] No test asks for what nobody has promised: an order, a wording, the number of calls.
- [ ] The tests are green on the old code, and red when I break it.`, { show: 1 })
  ],
  words: [
    W('mutant', 'نسخة من الكود فيها خطأ صغير واحد، صُنع عن قصد', 'a version of the code with one small mistake in it, made on purpose', 'Our tests noticed each mutant but one.'),
    W('to survive', 'يبقى بعد الخطر. هنا: خطأ لم يلاحظه أي اختبار', 'to be left after a danger. Here: a mistake that no test has noticed', 'Three mutants survived, so I read them.'),
    W('brittle', 'هش: ينكسر بأقل لمسة، والكود صحيح', 'it breaks at the slightest touch, while the code is right', 'A test of the whole text is brittle.'),
    W('dead code', 'كود لا يعمل أبداً، أو لا يغيّر شيئاً', 'code that never runs, or that changes nothing', 'We found dead code, and took it out.'),
    W('branch coverage', 'هل جُرّب كل طريق من كل شرط؟', 'was each way out of each condition tried?', 'Branch coverage sees the way that was not taken.'),
    W('expected value', 'الجواب الصحيح، مكتوباً في الاختبار كما حُسب باليد', 'the right answer, written into the test as it was worked out by hand', 'The expected value comes from the rule, not from the code.')
  ],
  read: [
    R('mutmut: documentation', 'https://mutmut.readthedocs.io/en/latest/', 'أداة جاهزة للفكرة نفسها. ماذا تقول الصفحة عن العمل على جزء من المشروع فقط؟', 'A ready-made tool for the same idea. What does the page say about working on a part of the project only?'),
    R('coverage.py: Branch coverage measurement', 'https://coverage.readthedocs.io/en/latest/branch.html', 'اقرأ المثال الأول: كيف تعمل كل الأسطر، ويبقى طريق لم يُجرَّب؟', 'Read the first example: how can all lines run, and a way is still not tried?')
  ],
  challenge: B('اختر أهم دالة حسابات في مشروعك. اكتب القاعدة أولاً بكلماتك، في خمسة أسطر، مع كل حد فيها. ثم شغّل `mutate.py` على ملفها، واكتب عدد من نجوا. صنّف كل واحد: حالة تنقص، أو كود زائد، أو المعنى نفسه. اكتب الاختبارات التي تنقص، واحذف الكود الزائد، وشغّله مرة ثانية. في النهاية اكتب الدالة من جديد بطريقة مختلفة وصحيحة: هل بقي كل شيء أخضر؟',
        'Choose the most important function with a calculation in your project. First write the rule down in your own words, in five lines, with each limit in it. Then run `mutate.py` on its file, and write down how many survived. Put each of them into one of the kinds: a case is missing, code is too much, or it means the same. Write the tests that are missing, take out the code that is too much, and run it again. At the end write the function anew in another right way: is everything still green?'),
  quiz: [
    T(B('القاعدة: مجاني **من** 200. اكتب لون الاختبار.\n\n```python\nfee = lambda riyals: 0 if riyals > 200 else 25\ntry:\n    assert fee(50) == 25\n    assert fee(300) == 0\n    print("green")\nexcept AssertionError:\n    print("red")\n```', 'The rule: free **from** 200. Write the colour of the test.\n\n```python\nfee = lambda riyals: 0 if riyals > 200 else 25\ntry:\n    assert fee(50) == 25\n    assert fee(300) == 0\n    print("green")\nexcept AssertionError:\n    print("red")\n```'), ['green'], B('الخطأ يعيش عند 200 وحدها، ولا أحد سأل عنها. الأخضر يقول: لم أجد شيئاً.', 'The mistake only lives at 200, and nobody has asked about that. Green says: I have found nothing.'), {}, `fee = lambda riyals: 0 if riyals > 200 else 25
try:
    assert fee(50) == 25
    assert fee(300) == 0
    print("green")
except AssertionError:
    print("red")`),
    Q(B('اختبار يمر على كل الأسطر، ويفحص `result is not None`. ماذا يحمي؟', 'A test walks over all lines, and checks `result is not None`. What does it protect?'), [
      B('لا شيء تقريباً', 'almost nothing'),
      B('كل سطر مرّ عليه', 'each line that it has run'),
      B('الحدود في القاعدة', 'the limits in the rule'),
      B('نوع الجواب وقيمته', 'the type and the value of the answer')
    ], B('التغطية تقول إن السطر عمل. ولا تقول إن أحداً نظر إلى ما أعطاه.', 'Coverage says that the line ran. It does not say that anybody looked at what it gave.')),
    T(B('النسخة الأولى صحيحة، والأخريان خاطئتان. كم نسخة تقبلها `test`؟ اكتب ما يطبعه الكود.\n\n```python\nversions = [lambda n: n >= 5, lambda n: n > 5, lambda n: n >= 6]\ntest = lambda f: f(5) is True and f(4) is False\nprint(sum(test(f) for f in versions))\n```', 'The first version is right, and the other two are wrong. How many does `test` accept? Write what the code prints.\n\n```python\nversions = [lambda n: n >= 5, lambda n: n > 5, lambda n: n >= 6]\ntest = lambda f: f(5) is True and f(4) is False\nprint(sum(test(f) for f in versions))\n```'), ['1'], B('5 و4 تكفيان هنا: الرقم المكتوب في القاعدة نفسه، والذي قبله مباشرة.', '5 and 4 are enough: the number itself, and the one before it.'), {}, `versions = [lambda n: n >= 5, lambda n: n > 5, lambda n: n >= 6]
test = lambda f: f(5) is True and f(4) is False
print(sum(test(f) for f in versions))`),
    Q(B('نجا mutant، ولا توجد حالة تعطي فيها النسختان جوابين مختلفين. ماذا تفعل؟', 'A mutant survived, and there is no case in which the two versions give different answers. What do you do?'), [
      B('أنظر هل السطر زائد', 'I see whether the line is too much'),
      B('أكتب له اختباراً خاصاً', 'I write a special test for it'),
      B('أرفع عدد الحالات العشوائية', 'I take more random cases'),
      B('أوقف الأداة عن هذا الملف', 'I switch the tool off for this file')
    ], B('إذا كان الكود لا يغيّر شيئاً فاحذفه. وإذا كان المعنى نفسه فاتركه. ولا اختبار يراه.', 'If the code changes nothing, take it out. If it means the same, leave it. No test can see it.')),
    T(B('كم طريقاً من الشرط جرّبته الحالات الثلاث؟ اكتب ما يطبعه الكود.\n\n```python\ndef late(days):\n    fee = 25\n    if days > 3:\n        fee = 0\n    return fee\nways = {days > 3 for days in (4, 9, 30)}\nprint(len(ways))\n```', 'How many ways out of the condition did the three cases try? Write what the code prints.\n\n```python\ndef late(days):\n    fee = 25\n    if days > 3:\n        fee = 0\n    return fee\nways = {days > 3 for days in (4, 9, 30)}\nprint(len(ways))\n```'), ['1'], B('كل الأسطر عملت، والتغطية 100%. ولم يجرب أحد طلباً غير متأخر. هذا ما تراه `--cov-branch`.', 'All lines ran, and the coverage is 100%. Nobody tried an order that is not late. This is what `--cov-branch` sees.'), {}, `def late(days):
    fee = 25
    if days > 3:
        fee = 0
    return fee
ways = {days > 3 for days in (4, 9, 30)}
print(len(ways))`),
    Q(B('أي فجوة في التغطية تبدأ بها؟', 'With which gap in the coverage do you begin?'), [
      B('`except` في الدفع', 'the `except` in the payment'),
      B('أول سطر في القائمة', 'the first line on the list'),
      B('أكبر ملف في المشروع', 'the largest file in the project'),
      B('دالة تطبع المساعدة', 'a function that prints the help')
    ], B('اسأل: ما أسوأ ما يحدث إذا كان خاطئاً؟ كود الأخطاء يعمل حين يكون كل شيء سيئاً.', 'Ask: what is the worst that happens if it is wrong? The code for errors runs when everything is bad.')),
    Q(B('في الاختبار حلقة تحسب الجواب المتوقع كما يحسبه الكود. ما الخطر؟', 'In the test a loop works out the expected answer, just like the code. What is the danger?'), [
      B('الخطأ نفسه في المكانين', 'the same mistake at both places'),
      B('الاختبار أبطأ بمرتين', 'the test takes twice as long'),
      B('لا يعمل مع `parametrize`', 'it does not work with `parametrize`'),
      B('التغطية تُحسب مرتين', 'the coverage is counted twice')
    ], B('كلاهما نسي الملغاة، فاتفقا. اكتب القيمة كما حسبتها بيدك.', 'Both forgot the cancelled ones, and so they agree. Write the value as you worked it out by hand.')),
    Q(B('أعاد زميل كتابة الدالة بطريقة صحيحة، فصارت خمسة اختبارات حمراء. ماذا تقول؟', 'A colleague wrote the function anew in a right way, and five tests turned red. What do you say?'), [
      B('الاختبارات تطلب ما لم نعد به', 'the tests ask for what we did not promise'),
      B('الكتابة الجديدة خاطئة بالتأكيد', 'the new way has to be wrong, for certain'),
      B('لا يجوز أن يُكتب كود مختبر من جديد', 'code with tests may not be written anew'),
      B('نحذف الاختبارات الخمسة كلها', 'we delete all five of these tests')
    ], B('ترتيب، أو نص كامل، أو دالة داخلية. صحّحها لتفحص الوعد. لكن انظر إليها واحداً واحداً، فقد يكون أحدها محقاً.', 'An order, a whole text, or an inner function. Put them right, so that they check the promise. But look at them one by one, as one of them may be right.')),
    O(B('رتّب عملك مع `mutate.py`.', 'Put your work with `mutate.py` in order.'), [
      B('اختر ملفاً واحداً يحسب المال', 'Choose one file that works with money'),
      B('تأكد أن الاختبارات خضراء الآن', 'Make sure that the tests are green now'),
      B('شغّله، واقرأ من نجا', 'Run it, and read who survived'),
      B('صنّف كل واحد منهم', 'Put each of them into a kind'),
      B('اكتب الحالة التي تنقص', 'Write the case that is missing')
    ], B('وبعدها شغّله مرة أخرى. لا تبدأ بالمشروع كله، فلن تقرأ القائمة أبداً.', 'And then run it again. Do not begin with the whole project, as you will never read that list.'))
  ]
};
