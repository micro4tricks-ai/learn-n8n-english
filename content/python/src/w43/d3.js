// Python week 43, day 3 — stand-ins that do not say yes to everything: autospec, what is left and not what was called, a recorded real answer, faults on purpose, and the power that goes at each place.
// Checked 2027-01-01 with Python 3.14.10 here and in the page; tape.py with httpx 0.29.0 against a small local server, test_power.py with pytest 9.0.2 on a right and on a wrong program.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('بديل لا يوافق على كل شيء', 'A stand-in that does not agree to everything'),
  goal: B('أن تختار بديلاً يعرف الأسماء الحقيقية، وتفحص ما بقي لا ما استُدعي، وتسجّل جواباً حقيقياً بلا أسرار، وتكسر كل سهم بثلاث طرق، وتقطع الكهرباء في كل مكان.',
        'You can choose a stand-in that knows the real names, check what is left and not what was called, record a real answer without secrets, break each arrow in three ways, and cut the power at each place.'),
  learn: [
    L(B('بديل يقول «نعم» لكل شيء', 'A stand-in that says yes to everything'),
      B('في الأسبوع 22 وضعت `Mock` مكان شركة التوصيل، فصارت الاختبارات سريعة وبلا إنترنت. اليوم وجهه الآخر: `Mock` يوافق على كل شيء. اطلب منه `mock.anything.that().you.like` فيعطيك جواباً.\n\nغيّرت الشركة مكتبتها: ‏`book_pickup(city, grams)` صارت `book(city=..., grams=...)`. وبرنامجنا ما زال يستعمل الاسم القديم:\n\n| البديل | ماذا يقول الاختبار؟ |\n|---|---|\n| `Mock()` | أخضر |\n| `create_autospec(Courier, instance=True)` | `AttributeError: Mock object has no attribute \'book_pickup\'` |\n\n`create_autospec` ينظر إلى الصنف الحقيقي، ويقبل أسماءه ومعاملاته فقط. سطر واحد، ولا سبب لاستعمال `Mock()` العاري مكان شيء له صنف.\n\n**لكنه يعرف الأسماء، لا الأجوبة.** انظر إلى السطر الخامس في الناتج: `is_open` لم يقل لها أحد ماذا تجيب، فأعطت كائناً، والكائن في `if` يُحسب «نعم». اختبارك الآن يجرّب طريقاً لم تختره.\n\n**القاعدة: قل الجواب لكل سؤال يسأله الكود.** ‏`silent.is_open.return_value = False`. وإذا كثرت هذه الأسطر، فاكتب صنفاً صغيراً بيدك، كما في الأسبوع الماضي. عشرة أسطر تُقرأ أسهل من عشرة `return_value`.\n\n**وما الذي لا يراه أي بديل؟** أن الشركة غيّرت الخدمة نفسها، والمكتبة على جهازك قديمة. لهذا الدرس الثالث.',
        'In week 22 you put a `Mock` in the place of the courier company, and the tests became fast and needed no internet. Today you see its other face: a `Mock` agrees with everything. Ask it for `mock.anything.that().you.like`, and it gives you an answer.\n\nThe company has changed its library: `book_pickup(city, grams)` became `book(city=..., grams=...)`. And our program still uses the old name:\n\n| The stand-in | What does the test say? |\n|---|---|\n| `Mock()` | green |\n| `create_autospec(Courier, instance=True)` | `AttributeError: Mock object has no attribute \'book_pickup\'` |\n\n`create_autospec` looks at the real class, and accepts only its names and its arguments. It is one line, and there is no reason to put a bare `Mock()` in the place of something that has a class.\n\n**But it knows the names, and not the answers.** Look at the fifth line of the output: nobody told `is_open` what to answer, so it gave an object, and an object counts as “yes” in an `if`. Now your test tries a way that you have not chosen.\n\n**The rule: say the answer to each question that the code asks.** `silent.is_open.return_value = False`. And if there are many such lines, write a small class by hand, as you did last week. Ten lines are easier to read than ten times `return_value`.\n\n**And what does no stand-in see?** That the company has changed the service itself, while the library on your computer is old. This is what lesson three is for.'),
      `from unittest.mock import Mock, create_autospec


class Courier:                                                   # the real one, after the update of last week
    """Needs the internet, so our tests never touch it."""
    def is_open(self, city): ...
    def book(self, *, city, grams): ...                          # it was called book_pickup(city, grams) before


def send(order, courier):                                        # our program still uses the old name
    if not courier.is_open(order["city"]):
        return "tomorrow"
    return courier.book_pickup(order["city"], order["grams"])


def send_new(order, courier):
    if not courier.is_open(order["city"]):
        return "tomorrow"
    return courier.book(city=order["city"], grams=order["grams"])


def try_it(function, courier):
    try:
        return repr(function({"city": "Jeddah", "grams": 900}, courier))[:34]
    except Exception as error:
        return f"{type(error).__name__}: {error}"


print("does Mock say yes?   ", bool(Mock().anything.that().you().like))
print("Mock, old name       ", try_it(send, Mock()))
print("autospec, old name   ", try_it(send, create_autospec(Courier, instance=True)))
print("autospec, new name   ", try_it(send_new, create_autospec(Courier, instance=True)))

silent = create_autospec(Courier, instance=True)                 # nobody said what is_open answers
print("is it open?          ", bool(silent.is_open("Jeddah")), "- and nobody has decided that")
silent.is_open.return_value = False
print("closed, decided      ", try_it(send_new, silent))`,
      B('كان في الاختبار `courier.is_open()` بلا جواب، فجرّب دائماً الطريق «مفتوح». الطريق «مغلق» لم يعمل قط، وفيه متغير باسم خاطئ. ظهر ذلك في أول أيام العيد.', 'In the test nobody said what `courier.is_open()` answers, so it always tried the way “open”. The way “closed” had never run, and there was a variable with a wrong name in it. It showed on the first day of Eid.'), { run: 1 }),
    L(B('انظر إلى ما بقي، لا إلى ما استُدعي', 'Look at what is left, and not at what was called'),
      B('طلبان دُفعا، ويجب أن يُحفظ ذلك. ثلاث نسخ من الدالة، واختباران:\n\n| النسخة | يفحص الاستدعاءات | يفحص ما بقي |\n|---|---|---|\n| تحفظ واحداً واحداً | أخضر | أخضر |\n| تحفظ الكل مرة واحدة (صحيحة وأسرع) | **أحمر** | أخضر |\n| تحفظ الحالة القديمة بعد الجديدة (خاطئة) | **أخضر** | أحمر |\n\nالاختبار الأول سأل: «هل قلت `save(7, "paid")`؟» نعم، قالها. ثم كتب فوقها. والثاني سأل: «ماذا في المخزن الآن؟»\n\n**ما يهم هو الحال في النهاية:** صف في جدول، وملف، ورصيد. الطريق إليه ملك لمن يكتب الكود، ويحق له أن يغيّره.\n\nالبديل هنا سبعة أسطر: صنف فيه قاموس. يحفظ ما يُعطى، كما تفعل قاعدة البيانات. وإذا كانت قاعدتك SQLite، فقاعدة حقيقية في `tmp_path` أفضل من أي بديل.\n\n**متى تفحص الاستدعاء نفسه؟** حين يكون الاستدعاء هو **النتيجة**، لأنه يخرج من برنامجك إلى العالم:\n\n- رسالة إلى عميل. رسالتان شيء آخر غير رسالة.\n- طلب دفع، أو حجز عند شركة التوصيل.\n- حذف لا رجوع فيه.\n\nوهنا أيضاً لا تحتاج إلى `assert_called_once_with`. اجعل البديل يجمع ما وصله في قائمة، وافحص القائمة كلها: `assert phone.sent == [("0500000001", "...")]`. الاستدعاء الزائد يظهر وحده.',
        'Two orders were paid, and this has to be kept. Three versions of the function, and two tests:\n\n| The version | It checks the calls | It checks what is left |\n|---|---|---|\n| saves one by one | green | green |\n| saves all at once (right, and faster) | **red** | green |\n| saves the old state after the new one (wrong) | **green** | red |\n\nThe first test asked: “did you say `save(7, "paid")`?” Yes, it did. And then it wrote over it. The second asked: “what is in the store now?”\n\n**What counts is how things are at the end:** a row in a table, a file, a balance. The way there belongs to those who write the code, and they may change it.\n\nThe stand-in takes few lines here: a class with a dictionary. It keeps what it is given, as the database does. And if yours is SQLite, a real one in `tmp_path` is better than any stand-in.\n\n**When do you check the call itself?** When the call **is** the result, as it leaves your program and goes out into the world:\n\n- a message to a customer. Two messages are something else than one.\n- a request to pay, or a booking at the courier.\n- a deletion that cannot be undone.\n\nAnd here as well you need no `assert_called_once_with`. Let the stand-in collect what it gets in a list, and check the whole list: `assert phone.sent == [("0500000001", "...")]`. A call too many shows by itself.'),
      `from unittest.mock import Mock, call


class Shelf:
    """A stand-in that keeps what it is given, as the database does."""
    def __init__(self): self.rows = {}
    def save(self, number, state): self.rows[number] = state
    def save_all(self, rows): self.rows.update(rows)


def one_by_one(paid, store):
    for number in paid:
        store.save(number, "paid")


def all_at_once(paid, store):                                    # right as well, and faster
    store.save_all({number: "paid" for number in paid})


def too_late(paid, store):                                       # wrong: the old state is written last
    for number in paid:
        store.save(number, "paid")
        store.save(number, "new")


def looks_at_calls(function):
    store = Mock()
    function([7, 8], store)
    store.save.assert_has_calls([call(7, "paid"), call(8, "paid")], any_order=True)


def looks_at_what_is_left(function):
    store = Shelf()
    function([7, 8], store)
    assert store.rows == {7: "paid", 8: "paid"}, store.rows


for test in (looks_at_calls, looks_at_what_is_left):
    for function in (one_by_one, all_at_once, too_late):
        try:
            test(function)
            colour = "green"
        except AssertionError:
            colour = "RED"
        print(f"{test.__name__:23}{function.__name__:13}{colour}")`,
      B('اختبار آخر فحص أن `delete_old` استُدعيت مرة واحدة. استُدعيت مرة واحدة فعلاً، بتاريخ خاطئ، وحذفت طلبات الأسبوع. الاختبار كان أخضر في ذلك الصباح أيضاً.', 'Another test checked that `delete_old` was called once. And it was called once, with a wrong date, and deleted the orders of this week. The test was green on that morning as well.'), { run: 1 }),
    L(B('جواب حقيقي على شريط', 'A real answer on a tape'),
      B('أنت كتبت البديل، فهو يجيب كما **تتخيل** الشركة. والأفضل جواب حقيقي واحد، مسجّل في ملف:\n\n1. اسأل الخدمة الحقيقية مرة، واحفظ جوابها في ملف JSON.\n2. في الاختبارات يأتي الجواب من الملف: سريع، وبلا إنترنت، وبكل الحقول الغريبة التي لم تكن ستتخيلها.\n3. سؤال ليس على الشريط؟ خطأ واضح، لا جواب فارغ.\n\n**نظّف قبل أن تحفظ.** الملف يذهب إلى Git، ويبقى فيه دائماً. في الجواب رمز الدخول، وجوال السائق. المثال يضع مكانهما `***` و`0500000000`. ونظّف العنوان أيضاً، فبعض الخدمات تضع المفتاح فيه.\n\n**الشريط صورة ليوم واحد.** في المثال سُجّل في 3 نوفمبر، والسعر فيه عدد. واليوم صار السعر نصاً: `"1900"`. الاختبار مع الشريط أخضر، والبرنامج الحقيقي يقف:\n\n```\nTypeError: can only concatenate str (not "int") to str\n```\n\nلذلك يحتاج الشريط إلى شيئين:\n\n- **تاريخ** على كل جواب، وتحذير حين يمر عليه 90 يوماً.\n- **تجربة حقيقية واحدة** في الليل، لا مع كل تعديل: تسأل الخدمة، وتقارن **شكل** الجواب بشكل الشريط. لا القيم، فالأسعار تتغير كل يوم.\n\n```\n[\'.offers[].halalas: int\'] -> [\'.offers[].halalas: str\']\n```\n\nهذا السطر يصلك في الصباح، قبل أن يصل إلى العملاء.\n\nالقالب `tape.py` يفعل الثلاثة مع `httpx`: تسجيل بـ `RECORD=1`، وتنظيف، وتاريخ. وهناك مكتبة جاهزة للفكرة نفسها اسمها VCR.py، ويسمى الملف فيها cassette.',
        'You have written the stand-in, so it answers as you **imagine** the company. One real answer is better, recorded in a file:\n\n1. Ask the real service once, and keep its answer in a JSON file.\n2. In the tests the answer comes from the file: fast, without the internet, and with all the strange fields that you would never have imagined.\n3. A question that is not on the tape? A clear error, and not an empty answer.\n\n**Clean it before you keep it.** The file goes into Git, and stays there for ever. In the answer there are the token, and the mobile number of a driver. The example puts `***` and `0500000000` in their place. And clean the address as well, as some services have the key in it.\n\n**A tape is a picture of a single day.** In the example it was recorded on 3 November, and the price is a number. Today the price has become a text: `"1900"`. The test with the tape is green, and the real program stops:\n\n```\nTypeError: can only concatenate str (not "int") to str\n```\n\nSo a tape needs two things:\n\n- **a date** on each answer, and a warning when it is 90 days old.\n- **one real trial** at night, and not with each change: it asks the service, and compares the **shape** of the answer with the shape on the tape. Not the values, as prices change each day.\n\n```\n[\'.offers[].halalas: int\'] -> [\'.offers[].halalas: str\']\n```\n\nThis line reaches you in the morning, before it reaches the customers.\n\nThe template `tape.py` does all three with `httpx`: it records with `RECORD=1`, it cleans, and it keeps the date. There is a ready-made library for the same idea with the name VCR.py, where the file is called a cassette.'),
      `import copy
import json


def real(path):                                                  # the service of the courier, as it was on 3 November
    return {"token": "s3cr3t-77", "offers": [{"name": "Swift", "halalas": 1900, "driver": "0551234567"}, {"name": "Camel", "halalas": 1500, "driver": "0559876543"}]}


def real_today(path):                                            # and as it is today: the price is a text
    answer = real(path)
    for offer in answer["offers"]:
        offer["halalas"] = str(offer["halalas"])
    return answer


def clean(value, key=""):
    """Nothing secret goes into a file that the whole team reads."""
    if key in ("token", "driver"):
        return {"token": "***", "driver": "0500000000"}[key]
    if isinstance(value, dict):
        return {name: clean(inner, name) for name, inner in value.items()}
    if isinstance(value, list):
        return [clean(inner) for inner in value]
    return value


class Tape:
    def __init__(self, text="{}"): self.lines = json.loads(text)
    def record(self, path, answer): self.lines[path] = {"on": "2026-11-03", "answer": clean(answer)}
    def get(self, path):
        if path not in self.lines:
            raise LookupError(f"{path} is not on the tape: record it, and look at what is new")
        return copy.deepcopy(self.lines[path]["answer"])


def cheapest(get):                                               # our program
    return min(get("/offers?city=Jeddah")["offers"], key=lambda offer: offer["halalas"] + 0)["name"]


def shape(value, path=""):
    if isinstance(value, dict):
        return {line for name, inner in value.items() for line in shape(inner, f"{path}.{name}")}
    if isinstance(value, list):
        return {line for inner in value for line in shape(inner, path + "[]")}
    return {f"{path}: {type(value).__name__}"}


tape = Tape()
tape.record("/offers?city=Jeddah", real("/offers?city=Jeddah"))
print(json.dumps(tape.lines, indent=1)[:236], "...")
print("with the tape:", cheapest(tape.get))
try:
    print("with the real one of today:", cheapest(real_today))
except TypeError as error:
    print("with the real one of today: TypeError:", error)
old, new = shape(tape.get("/offers?city=Jeddah")), shape(real_today(""))
print("what has changed:", sorted(old - new), "->", sorted(new - old))`,
      B('سُجّل شريط على عجل في أول أسبوع من المشروع، وفيه المفتاح الحقيقي. حذفوه في اليوم التالي، لكن Git لا ينسى. المفتاح الذي دخل Git يُلغى ويُستبدل، ولا يكفي حذف الملف.', 'A tape was recorded in a hurry in the first week of a project, with the real key in it. It was deleted on the next day, but Git does not forget. A key that was in Git is cancelled and replaced. To delete the file is not enough.'), { run: 1 }),
    L(B('اكسره عن قصد: ثلاثة أعطال', 'Break it on purpose: three faults'),
      B('البديل المطيع يجيب دائماً، وبسرعة. الشركة الحقيقية لا تفعل. والكود الذي يعالج الأعطال هو بالضبط الكود الذي لم يعمل قط (اليوم الأول).\n\nفضع أمام البديل غلافاً يكسر **استدعاءً واحداً**، وبالطريقة التي تختارها:\n\n| العطل | ماذا حدث فعلاً؟ | ماذا يرى برنامجك؟ |\n|---|---|---|\n| لم يصل الطلب | لا شيء حُجز | `TimeoutError` |\n| ضاع الجواب | **حُجز** | `TimeoutError`، الكلمات نفسها |\n| قيمة مستحيلة | حُجز | رقم شحنة فارغ |\n\nالأول والثاني يبدوان متشابهين من مكانك. هذا ما يجعل الثاني خطيراً. الدالة `hopeful` تجرّب ثلاث مرات، وهذا يبدو حذراً:\n\n```\nhopeful  never arrived     parcels 1   it says \'SW-1\'\nhopeful  answer lost       parcels 2   it says \'SW-2\'  <- WRONG\nhopeful  impossible value  parcels 1   it says \'\'      <- WRONG\n```\n\nطردان لطلب واحد، ورقم فارغ يُرسل إلى العميل. و`careful` تسأل قبل كل محاولة: «هل عندكم شيء برقمي `A-7`؟»، ولا تقبل رقماً لا يبدأ بـ `SW-`. لا خطأ في الأربعة.\n\n**كيف تختار الأعطال؟** مر على كل سهم يخرج من برنامجك، واسأل الأسئلة الثلاثة. القيمة المستحيلة يختلف شكلها: سعر سالب، وتاريخ في الماضي، وقائمة فارغة، وصفحة HTML مكان JSON.\n\n**وافحص الجهتين.** ما يقوله برنامجك، **وما عند الشركة**. ‏`hopeful` قالت `SW-2` بثقة. من ينظر إلى الجواب وحده لا يرى الطرد الثاني.',
        'An obedient stand-in always answers, and fast. The real company does not. And the code that deals with faults is exactly the code that has never run (day one).\n\nSo put a cover in front of the stand-in that breaks **one call**, in the way that you choose:\n\n| The fault | What really happened? | What does your program see? |\n|---|---|---|\n| the request never arrived | nothing was booked | `TimeoutError` |\n| the answer got lost | **it was booked** | `TimeoutError`, the same words |\n| an impossible value | it was booked | an empty parcel number |\n\nThe first and the second look the same from where you are. This is what makes the second one dangerous. The function `hopeful` tries three times, and that looks careful:\n\n```\nhopeful  never arrived     parcels 1   it says \'SW-1\'\nhopeful  answer lost       parcels 2   it says \'SW-2\'  <- WRONG\nhopeful  impossible value  parcels 1   it says \'\'      <- WRONG\n```\n\nTwo parcels for one order, and an empty number that is sent to the customer. And `careful` asks before each try: “do you have anything with my number `A-7`?”, and accepts no number that does not begin with `SW-`. No mistake in all four.\n\n**How do you choose the faults?** Walk along each arrow that leaves your program, and ask the three questions. The impossible value looks different each time: a price below zero, a date in the past, an empty list, a page of HTML in place of JSON.\n\n**And check both sides.** What your program says, **and what is there at the company**. `hopeful` said `SW-2` with confidence. If you only look at the answer, you do not see the second parcel.'),
      `class Courier:
    """The courier, as simple as it can be: a list of what was booked there."""
    def __init__(self): self.booked = []
    def book(self, ours):
        self.booked.append(ours)
        return f"SW-{len(self.booked)}"
    def find(self, ours):
        return f"SW-{self.booked.index(ours) + 1}" if ours in self.booked else None


class Faulty:
    """Stands in front of it, and breaks one call in a way that we choose."""
    def __init__(self, real, fault): self.real, self.fault = real, fault
    def book(self, ours):
        fault, self.fault = self.fault, None                     # only once, then all is well again
        if fault == "never arrived":
            raise TimeoutError("nobody answers")
        number = self.real.book(ours)
        if fault == "answer lost":
            raise TimeoutError("nobody answers")                 # the same words, and the parcel is booked
        return "" if fault == "impossible value" else number
    def find(self, ours): return self.real.find(ours)


def hopeful(order, courier):
    for _ in range(3):
        try:
            return courier.book(order)
        except TimeoutError:
            continue
    return "a person has to look"


def careful(order, courier):
    for _ in range(3):
        try:
            number = courier.find(order) or courier.book(order)
        except TimeoutError:
            continue
        if number.startswith("SW-"):
            return number
    return "a person has to look"


for program in (hopeful, careful):
    for fault in ("nothing", "never arrived", "answer lost", "impossible value"):
        courier = Courier()
        said = program("A-7", Faulty(courier, fault))
        parcels = len(courier.booked)
        fine = parcels == 1 and said == "SW-1"
        print(f"{program.__name__:9}{fault:18}parcels {parcels}   it says {said!r:7}", "" if fine else "<- WRONG")`,
      B('أضاف أحدهم `except Exception: pass` حتى «لا يقف البرنامج بسبب شركة التوصيل». لم يقف. وصل 31 طلباً إلى حالة «أُرسل» بلا طرد واحد، ولا سطر في السجل. اختبار «لم يصل الطلب» كان سيقولها في أول يوم.', 'Somebody added an `except Exception: pass`, so that “the program does not stop because of the courier”. It did not stop. 31 orders came to the state “sent” without a single parcel, and without a line in the log. The trial “never arrived” would have said so on the first day.'), { run: 1 }),
    L(B('الكهرباء تنقطع في كل مكان', 'The power goes at each place'),
      B('العمل الليلي يحجز الطرد، ويكتب «أُرسل»، ويرسل رسالة. ماذا لو انطفأ الحاسوب بين اثنتين منها؟ لا تفكر في الجواب. **جرّب كل الأماكن**، فعددها قليل.\n\nالحيلة: كل تغيير في العالم يمر عبر باب واحد، `do()`. الباب يعدّ، ويرمي `Killed` بعد العدد الذي تختاره. ثم تبدأ البرنامج من جديد، كما يبدأ بعد انقطاع حقيقي، وتفحص النهاية:\n\n```\nfirst_try\n   killed after 0 changes: parcels 1, messages 1, sent\n   killed after 1 changes: parcels 2, messages 1, sent  <- WRONG\n   killed after 2 changes: parcels 1, messages 0, sent  <- WRONG\n```\n\nمكانان خاطئان من ثلاثة. بعد الحجز وقبل الكتابة: طردان. بعد الكتابة وقبل الرسالة: لا رسالة أبداً.\n\n`second_try` تكتب أين وصلت قبل كل خطوة، وتسأل الشركة ولا تسأل ذاكرتها. خمسة أماكن، وكلها تنتهي بطرد واحد.\n\n**انظر إلى السطر الأخير:** ‏`messages 2`. انقطعت الكهرباء بعد الرسالة وقبل أن نكتب أننا أرسلناها، فأُرسلت مرتين. ليس هذا إهمالاً. بين «فعلت» و«كتبت أنني فعلت» فجوة لا يغلقها أي كود، إلا إذا ساعد الطرف الآخر برقم يعرفه. فعليك أن تختار: مرتين أحياناً، أو ولا مرة أحياناً. للرسالة نختار مرتين. وللمال لا نختار، بل نطلب رقماً يمنع التكرار.\n\n**لماذا `BaseException`؟** لأن الكهرباء لا تسأل عن إذن. لو كانت `Exception`، لأمسكها `except Exception` في البرنامج وأكمل.\n\nالقالب `test_power.py` يقتل أيضاً **بعد** التغيير مباشرة، قبل أن يسمع البرنامج به. إنه «ضاع الجواب» من الدرس السابق.',
        'The job at night books the parcel, writes “sent”, and sends a message. What if the computer goes off between two of them? Do not think about the answer. **Try all the places**, as there are only a few.\n\nThe trick: each change in the world goes through one door, `do()`. The door counts, and raises `Killed` after the number that you choose. Then you start the program again, as it starts after a real power cut, and look at the end:\n\n```\nfirst_try\n   killed after 0 changes: parcels 1, messages 1, sent\n   killed after 1 changes: parcels 2, messages 1, sent  <- WRONG\n   killed after 2 changes: parcels 1, messages 0, sent  <- WRONG\n```\n\nTwo of three places are wrong. After the booking and before the writing: two parcels. After the writing and before the message: no message, ever.\n\n`second_try` writes down how far it is before each step, and asks the company, and not its own memory. Five places, and all end with one parcel.\n\n**Look at the last line:** `messages 2`. The power went after the message, and before we wrote that we had sent it, so it was sent twice. This is no carelessness. Between “I did it” and “I wrote that I did it” there is a gap that no code can close, if the other side does not help with a number that it knows. So you have to choose: sometimes twice, or sometimes not at all. For a message we choose twice. For money we do not choose, but ask for a number that stops the second one.\n\n**Why `BaseException`?** As the power does not ask for permission. If it were an `Exception`, an `except Exception` in the program would catch it and go on.\n\nThe template `test_power.py` also kills right **after** the change, before the program has heard of it. It is the “answer lost” of the last lesson.'),
      `class Killed(BaseException):                                     # no Exception, as the program must not be able to catch it
    """The power is gone."""


class World:
    """All that stays when the program is gone. Each change goes through do()."""
    def __init__(self, kill_after=None):
        self.state, self.parcels, self.messages, self.left = "paid", [], [], kill_after
    def do(self, change):
        if self.left == 0:
            raise Killed
        if self.left is not None:
            self.left -= 1
        change()
    def write(self, state): self.do(lambda: setattr(self, "state", state))
    def book(self, ours): self.do(lambda: self.parcels.append(ours))
    def tell(self, text): self.do(lambda: self.messages.append(text))


def first_try(world):
    if world.state == "paid":
        world.book("A-7")
        world.write("sent")
        world.tell("it is on the way")


def second_try(world):
    if world.state == "paid":
        world.write("booking")
    if world.state == "booking":
        if "A-7" not in world.parcels:                           # ask the courier, and not our own memory
            world.book("A-7")
        world.write("booked")
    if world.state == "booked":
        world.tell("it is on the way")
        world.write("sent")


for program in (first_try, second_try):
    print(program.__name__)
    for kill_after in range(10):
        world = World(kill_after)
        try:
            program(world)
            break                                                # it came to its end, so there is no later place to kill it
        except Killed:
            world.left = None
            program(world)                                       # the computer starts again, and so does the program
        fine = world.parcels == ["A-7"] and world.state == "sent" and len(world.messages) >= 1
        print(f"   killed after {kill_after} changes: parcels {len(world.parcels)}, messages {len(world.messages)}, {world.state:5}{'' if fine else ' <- WRONG'}")`,
      B('جرّب فريق «الانقطاع» بإيقاف البرنامج بيده ثلاث مرات، وكتب «يتحمل الانقطاع». المكان الخطير كان جزءاً من ألف من الثانية. اليد لا تصل إليه، والعداد يصل إليه في كل تشغيل.', 'A team tried the “power cut” by stopping the program by hand three times, and wrote “it survives a power cut”. The dangerous place was a thousandth of a second long. A hand does not get there, and a counter gets there each time.'), { run: 1 })
  ],
  practice: [
    P('ابحث في اختباراتك عن `Mock()` مكان شيء له صنف. ضع مكانها `create_autospec(..., instance=True)` وشغّل.', 'Look in your tests for a `Mock()` in the place of something that has a class. Put in `create_autospec(..., instance=True)`, and run them.', 'كل اختبار صار أحمر كان يجرّب شيئاً غير موجود.', 'Each test that turned red was trying something that does not exist.'),
    P('في `c1.py` استدعِ `send_new` مع autospec، وفيها `gramms=` بدل `grams=`. ماذا يقول؟', 'In `c1.py` call `send_new` with the autospec, but with `gramms=` in place of `grams=`. What does it say?', '`TypeError: missing a required argument: \'grams\'`. ومع `Mock()` لا شيء.', '`TypeError: missing a required argument: \'grams\'`. And with a `Mock()` nothing at all.'),
    P('في `c2.py` اكتب نسخة رابعة صحيحة تحفظ كل صف مرتين. أي الاختبارين أحمر؟', 'In `c2.py` write a fourth, right version that saves each row twice. Which of the two tests is red?', 'لا واحد. للحفظ لا يضر التكرار. لو كانت رسالة لاحتجت إلى فحص القائمة كلها.', 'None. To save twice does no harm. If it were a message, you would need to check the whole list.'),
    P('سجّل جواباً حقيقياً واحداً في مشروعك بـ `tape.py`، وافتح الملف قبل أن تضيفه إلى Git. ماذا بقي فيه مما لا يراه غيرك؟', 'Record one real answer in your project with `tape.py`, and open the file before you add it to Git. What is left in it that others must not see?', 'أسماء، وعناوين، وأرقام حسابات. أضف أسماء الحقول إلى `SECRET`.', 'Names, addresses, numbers of accounts. Add the names of these fields to `SECRET`.'),
    P('في `c4.py` أضف عطلاً رابعاً: `book` تعطي رقم طرد **آخر** يبدأ بـ `SW-`. هل تلاحظه `careful`؟', 'In `c4.py` add a fourth fault: `book` gives the number of **another** parcel that begins with `SW-`. Does `careful` notice?', 'لا. تحتاج إلى سؤال `find(order)` بعد الحجز، ومقارنة الرقمين.', 'No. It would have to ask `find(order)` after the booking, and compare the two numbers.'),
    P('في `second_try` اكتب `sent` قبل الرسالة. أي سطر يصير خاطئاً؟', 'In `second_try` write `sent` before the message. Which line turns wrong?', 'بعد 4 تغييرات: لا رسالة أبداً. اخترت «ولا مرة أحياناً» بدل «مرتين أحياناً».', 'After 4 changes: no message, ever. You have chosen “sometimes not at all” in place of “sometimes twice”.')
  ],
  drills: [
    D(B('اكتب `stand_in(cls, **answers)`: بديل يعرف أسماء `cls` ومعاملاتها، مثل `create_autospec(cls, instance=True)`، وأكثر صرامة. ‏`answers` هي `{method: answer}`. دالة لها جواب تعطيه. ودالة **بلا جواب** ترمي `AssertionError` فيها اسمها. واسم في `answers` ليس دالة في الصنف يرمي `AttributeError` فوراً.', 'Write `stand_in(cls, **answers)`: a stand-in that knows the names and arguments of `cls`, like `create_autospec(cls, instance=True)`, and is stricter. `answers` is `{method: answer}`. A method with an answer gives it. A method **without an answer** raises an `AssertionError` with its name in it. And a name in `answers` that is no method of the class raises an `AttributeError` at once.'),
      `from unittest.mock import create_autospec

def stand_in(cls, **answers):
    return create_autospec(cls, instance=True)`,
      { test: `class Courier:
    limit = 30
    def is_open(self, city): ...
    def book(self, *, city, grams=0): ...
    def _secret(self): ...
def falls(kind, call, word=""):
    try: call()
    except kind as error: assert word in str(error), f"{word!r} is missing: {error}"; return
    raise SystemExit(f"{kind.__name__} was expected")
c = stand_in(Courier, is_open=False)
assert c.is_open("Jeddah") is False
falls(AssertionError, lambda: c.book(city="Jeddah"), "book")
falls(TypeError, lambda: c.is_open()); falls(AttributeError, lambda: c.book_pickup())
assert stand_in(Courier, book="SW-1").book(city="X", grams=5) == "SW-1"
falls(TypeError, lambda: stand_in(Courier, book="SW-1").book("X"))
falls(AttributeError, lambda: stand_in(Courier, close=1)); falls(AttributeError, lambda: stand_in(Courier, limit=1))
assert stand_in(Courier, is_open=None).is_open("X") is None, "None is an answer as well"` },
      [B('الأسماء: `[name for name in dir(cls) if not name.startswith("_") and callable(getattr(cls, name))]`.', 'The names: `[name for name in dir(cls) if not name.startswith("_") and callable(getattr(cls, name))]`.'), B('لكل اسم: `getattr(fake, name).return_value = ...` أو `.side_effect = AssertionError(...)`.', 'For each name: `getattr(fake, name).return_value = ...` or `.side_effect = AssertionError(...)`.')],
      `from unittest.mock import create_autospec

def stand_in(cls, **answers):
    names = [name for name in dir(cls) if not name.startswith("_") and callable(getattr(cls, name))]
    if unknown := answers.keys() - set(names):
        raise AttributeError(f"{cls.__name__} has no method {sorted(unknown)}")
    fake = create_autospec(cls, instance=True)
    for name in names:
        if name in answers:
            getattr(fake, name).return_value = answers[name]
        else:
            getattr(fake, name).side_effect = AssertionError(f"nobody said what {name} answers")
    return fake`),
    D(B('اكتب `clean(answer)` لجواب من `dict` و`list` ونصوص وأعداد. قيمة كل مفتاح في اسمه `token` أو `secret` أو `password` (بأي حالة أحرف) تصير `"***"`، مهما كان نوعها، إلا `None`. وكل جوال سعودي داخل أي نص (`05` وثمانية أرقام، ليس جزءاً من رقم أطول) يصير `0500000001` للأول، و`0500000002` للثاني، بترتيب الظهور. والجوال نفسه يأخذ البديل نفسه دائماً. والأصل لا يتغير.', 'Write `clean(answer)` for an answer made of `dict`, `list`, texts and numbers. The value of each key with `token`, `secret` or `password` in its name (in any case) becomes `"***"`, of whatever type it is, except `None`. Each Saudi mobile number inside of any text (`05` and eight digits, not a part of a longer number) becomes `0500000001` for the first, `0500000002` for the second, in the order in which they appear. The same number always gets the same one. The original does not change.'),
      `import re

def clean(answer):
    ...`,
      { test: `import copy
answer = {"Access_Token": "abc", "orders": [{"to": "call 0551234567, or 0559876543", "n": 5, "ok": True}, {"to": "0559876543", "iban": "SA0551234567890"}], "userPassword": ["a", 1], "secret": None, "note": "0551234567!"}
before = copy.deepcopy(answer)
done = clean(answer)
assert answer == before, "the original has changed"
assert done["Access_Token"] == "***" and done["userPassword"] == "***" and done["secret"] is None, done
assert done["orders"][0] == {"to": "call 0500000001, or 0500000002", "n": 5, "ok": True}, done["orders"][0]
assert done["orders"][1] == {"to": "0500000002", "iban": "SA0551234567890"}, "a longer number is no mobile number"
assert done["note"] == "0500000001!" and clean([]) == [] and clean("x") == "x" and clean(7) == 7
assert clean({"a": "0531111111"}) == {"a": "0500000001"}, "each answer begins anew"` },
      [B('دالة داخلية `walk(value)` تنادي نفسها، وقاموس `phones` في الدالة الخارجية.', 'An inner function `walk(value)` that calls itself, and a dictionary `phones` in the outer one.'), B('`re.sub` تقبل دالة: `lambda m: phones.setdefault(m[0], f"05{len(phones) + 1:08}")`. والنمط `(?<!\\d)05\\d{8}(?!\\d)`.', '`re.sub` takes a function: `lambda m: phones.setdefault(m[0], f"05{len(phones) + 1:08}")`. And the pattern is `(?<!\\d)05\\d{8}(?!\\d)`.')],
      `import re

def clean(answer):
    phones = {}

    def other(found):
        return phones.setdefault(found[0], f"05{len(phones) + 1:08}")

    def walk(value):
        if isinstance(value, dict):
            return {key: "***" if inner is not None and re.search("token|secret|password", key, re.I) else walk(inner) for key, inner in value.items()}
        if isinstance(value, list):
            return [walk(inner) for inner in value]
        return re.sub(r"(?<!\\d)05\\d{8}(?!\\d)", other, value) if isinstance(value, str) else value

    return walk(answer)`),
    D(B('اكتب `drift(old, new)`: ماذا تغيّر في **شكل** الجواب؟ المسار مثل `offers[].price`: المفاتيح بينها نقطة، و`[]` لكل عنصر في قائمة. لكل مسار اسم نوع القيمة (`int`، `str`، `NoneType`)، والقائمة الفارغة والقاموس الفارغ نوعهما `list` و`dict`. أعط قائمة مرتبة من `(path, old_types, new_types)` لكل مسار تختلف أنواعه، والأنواع `tuple` مرتبة. المسار الغائب `()`. والقيم لا تهم.', 'Write `drift(old, new)`: what has changed in the **shape** of the answer? A path looks like `offers[].price`: a dot between keys, and `[]` for each item of a list. Each path has the name of the type of its value (`int`, `str`, `NoneType`). An empty list and an empty dictionary have the types `list` and `dict`. Give a sorted list of `(path, old_types, new_types)` for each path whose types differ, with the types as a sorted `tuple`. A path that is not there has `()`. The values do not matter.'),
      `def drift(old, new):
    ...`,
      { test: `old = {"offers": [{"name": "Swift", "price": 19}, {"name": "Camel", "price": 15}], "page": 1}
assert drift(old, {"offers": [{"name": "Falcon", "price": 99}], "page": 7}) == [], "only the values are different"
assert drift(old, {"offers": [{"name": "Swift", "price": "19"}], "page": 1}) == [("offers[].price", ("int",), ("str",))]
assert drift(old, {"offers": [{"name": "Swift", "price": 19}, {"name": "Camel", "price": None}]}) == [("offers[].price", ("int",), ("NoneType", "int")), ("page", ("int",), ())]
assert drift(old, {"offers": [], "page": 1}) == [("offers", (), ("list",)), ("offers[].name", ("str",), ()), ("offers[].price", ("int",), ())]
assert drift([1, [2]], [1, ["x"]]) == [("[][]", ("int",), ("str",))] and drift(1, 2) == [] and drift({"a": True}, {"a": 1}) == [("a", ("bool",), ("int",))]
assert drift({"a": {"b": 1}}, {"a": {"b": 1, "c": {}}}) == [("a.c", (), ("dict",))]` },
      [B('دالة `walk(value, path)` تضيف `type(value).__name__` إلى `set` لكل مسار، عند قيمة ليست حاوية أو حاوية فارغة.', 'A function `walk(value, path)` that adds `type(value).__name__` to a `set` for each path, at a value that is no container, or an empty one.'), B('المسار مع مفتاح: `f"{path}.{key}" if path else key`. ثم مر على اتحاد المسارات.', 'The path with a key: `f"{path}.{key}" if path else key`. Then walk over the union of the paths.')],
      `def shape(value):
    found = {}

    def walk(value, path):
        if isinstance(value, dict) and value:
            for key, inner in value.items():
                walk(inner, f"{path}.{key}" if path else key)
        elif isinstance(value, list) and value:
            for inner in value:
                walk(inner, path + "[]")
        else:
            found.setdefault(path, set()).add(type(value).__name__)

    walk(value, "")
    return {path: tuple(sorted(types)) for path, types in found.items()}

def drift(old, new):
    old, new = shape(old), shape(new)
    return [(path, old.get(path, ()), new.get(path, ())) for path in sorted(old.keys() | new.keys()) if old.get(path) != new.get(path)]`),
    D(B('اكتب الصنف `Faulty(real, plan, strange=None)`. يقف أمام أي كائن ويمرر دواله. ‏`plan` قائمة، ولكل استدعاء منها عنصر بالترتيب، مهما كانت الدالة: `"ok"`، أو `"never arrived"` (‏`TimeoutError` بلا تنفيذ)، أو `"answer lost"` (ينفّذ ثم `TimeoutError`)، أو `"impossible"` (ينفّذ ويعطي `strange`). بعد نهاية القائمة كل شيء `ok`. والقيم التي ليست دوال تمر كما هي ولا تستهلك شيئاً. وقراءة الاسم بلا استدعاء لا تستهلك شيئاً. والقائمة التي أُعطيت لا تتغير.', 'Write the class `Faulty(real, plan, strange=None)`. It stands in front of any object, and passes its methods on. `plan` is a list, with one item for each call in order, whatever the method is: `"ok"`, `"never arrived"` (a `TimeoutError`, without doing it), `"answer lost"` (does it, and then a `TimeoutError`), or `"impossible"` (does it, and gives `strange`). After the end of the list everything is `ok`. Values that are no methods pass as they are, and use nothing up. To read a name without calling it uses nothing up. The list that was given does not change.'),
      `class Faulty:
    def __init__(self, real, plan, strange=None):
        ...`,
      { test: `class Box:
    size = 3
    def __init__(self): self.items = []
    def put(self, item, twice=False): self.items += [item] * (1 + twice); return len(self.items)
    def count(self): return len(self.items)
    def wrong(self): raise KeyError("mine")
def late(call):
    try: call()
    except TimeoutError: return True
    return False
box, plan = Box(), ["never arrived", "answer lost", "ok", "impossible", "ok"]
f = Faulty(box, plan, strange=-1)
put = f.put; assert f.size == 3 and f.items == []
assert late(lambda: put("a")) and box.items == [], "it never arrived"
assert late(lambda: f.put("b")) and box.items == ["b"], "it arrived, and the answer got lost"
assert f.put("c", twice=True) == 3 and f.count() == -1 and f.count() == 3
assert [f.count() for _ in range(3)] == [3, 3, 3], "after the plan all is well"
try: f.wrong(); raise SystemExit("its own errors pass")
except KeyError: pass
assert plan == ["never arrived", "answer lost", "ok", "impossible", "ok"]
assert Faulty(Box(), ["impossible"]).count() is None
try: f.nothing_like_this; raise SystemExit("AttributeError was expected")
except AttributeError: pass` },
      [B('`__getattr__(self, name)` تُستدعى فقط لما ليس في الكائن. خذ `value = getattr(self.real, name)`، وإذا لم تكن `callable` فأعطها.', '`__getattr__(self, name)` is only called for what the object does not have. Take `value = getattr(self.real, name)`, and if it is not `callable`, give it back.'), B('أعط دالة داخلية `call(*args, **kwargs)`، وفيها أول سطر: `fault = next(self.plan, "ok")`، و`self.plan = iter(list(plan))`.', 'Give an inner function `call(*args, **kwargs)` whose first line is `fault = next(self.plan, "ok")`, with `self.plan = iter(list(plan))`.')],
      `class Faulty:
    def __init__(self, real, plan, strange=None):
        self.real, self.plan, self.strange = real, iter(list(plan)), strange

    def __getattr__(self, name):
        value = getattr(self.real, name)
        if not callable(value):
            return value

        def call(*args, **kwargs):
            fault = next(self.plan, "ok")
            if fault == "never arrived":
                raise TimeoutError("nobody answers")
            answer = value(*args, **kwargs)
            if fault == "answer lost":
                raise TimeoutError("nobody answers")
            return self.strange if fault == "impossible" else answer

        return call`),
    D(B('اكتب `bad_places(program, make_world, rule)`. ‏`program(world, do)` تغيّر العالم فقط عبر `do(function, *args)`. جرّب `k` من 0: عالم جديد، وبعد `k` تغييرات ترمي `do` خطأً **لا يمسكه** `except Exception`، قبل التغيير التالي. ثم شغّل البرنامج مرة ثانية على العالم نفسه بلا انقطاع. إذا لم تصح `rule(world)`، أو سقط البرنامج في المرة الثانية، فـ `k` مكان سيئ. توقف حين يصل البرنامج إلى نهايته بلا انقطاع. أعط قائمة الأماكن السيئة. و`do` تعطي ما تعطيه الدالة.', 'Write `bad_places(program, make_world, rule)`. `program(world, do)` only changes the world through `do(function, *args)`. Try each `k` from 0: a new world, and after `k` changes `do` raises an error that an `except Exception` **does not catch**, before the next change. Then run the program a second time on the same world, without a power cut. If `rule(world)` does not hold, or the program falls the second time, `k` is a bad place. Stop when the program comes to its end without a cut. Give the list of bad places. `do` gives back what the function gives.'),
      `class Killed(BaseException):
    pass

def bad_places(program, make_world, rule):
    ...`,
      { test: `def naive(world, do):
    if world["state"] == "paid":
        do(world["parcels"].append, 1); do(world.update, {"state": "sent"}); do(world["messages"].append, 1)
def careful(world, do):
    try:
        if world["state"] == "paid": do(world.update, {"state": "booking"})
        if world["state"] == "booking":
            if not world["parcels"]: do(world["parcels"].append, 1)
            do(world.update, {"state": "booked"})
        if world["state"] == "booked":
            do(world["messages"].append, 1); do(world.update, {"state": "sent"})
    except Exception: raise SystemExit("the power cut was caught")
make = lambda: {"state": "paid", "parcels": [], "messages": []}
rule = lambda w: len(w["parcels"]) == 1 and w["state"] == "sent" and len(w["messages"]) >= 1
assert bad_places(naive, make, rule) == [1, 2], bad_places(naive, make, rule)
assert bad_places(careful, make, rule) == []
assert bad_places(careful, make, lambda w: rule(w) and len(w["messages"]) == 1) == [4]
def falls(world, do):
    if world["parcels"]: raise ValueError("there is one already")
    assert do(lambda: world["parcels"].append(1) or "gives") == "gives"
    do(world.update, {"state": "sent"})
assert bad_places(falls, make, lambda w: w["state"] == "sent") == [1]
assert bad_places(lambda w, do: None, make, lambda w: False) == [], "no change, no place"` },
      [B('`itertools.count()` لـ `k`. و`do` تعدّ في قائمة أو بـ `nonlocal`.', 'An `itertools.count()` for `k`. And `do` counts in a list, or with `nonlocal`.'), B('`try: program(world, do)`، ثم `except Killed: pass`، ثم `else: return bad`. والتشغيل الثاني مع `do = lambda f, *a: f(*a)`.', '`try: program(world, do)`, then `except Killed: pass`, then `else: return bad`. And the second run with `do = lambda f, *a: f(*a)`.')],
      `import itertools

class Killed(BaseException):
    pass

def bad_places(program, make_world, rule):
    bad = []
    for k in itertools.count():
        world, left = make_world(), k

        def do(function, *args):
            nonlocal left
            if left == 0:
                raise Killed
            left -= 1
            return function(*args)

        try:
            program(world, do)
        except Killed:
            pass
        else:
            return bad
        try:
            program(world, lambda function, *args: function(*args))
            fine = rule(world)
        except Exception:
            fine = False
        if not fine:
            bad.append(k)`)
  ],
  code: [
    C(B('`tape.py`: أجوبة حقيقية، مسجّلة مرة ومنظّفة (`uv add httpx`)', '`tape.py`: real answers, recorded once and cleaned (`uv add httpx`)'), `"""tests/tape.py: real answers, recorded once and cleaned, for tests without the internet.        uv add httpx        uv add --dev pytest

    client = httpx.Client(transport=Tape("tests/tapes/courier.json"), base_url="https://api.example.com")

RECORD=1 uv run pytest     asks the real service once more, and writes the file anew. Read the difference before you commit it.
PowerShell:  $env:RECORD = "1"; uv run pytest; Remove-Item Env:RECORD
"""
import hashlib
import json
import os
import re
import warnings
from datetime import date, timedelta
from pathlib import Path

import httpx

SECRET = re.compile("token|secret|password|key|authorization|session|email", re.IGNORECASE)      # TODO: the names in your answers
IN_ADDRESS = re.compile(r"([?&][^=&\\s]*(?:token|secret|password|key)[^=&\\s]*=)[^&\\s\\"]+", re.IGNORECASE)       # an address inside of an answer
PHONE = re.compile(r"(?<!\\d)(?:\\+?966|0)5\\d{8}(?!\\d)")
OLDEST = timedelta(days=90)


def clean(value, name=""):
    if SECRET.search(name) and value is not None:
        return "***"                                 # first: also all that lies inside of it
    if isinstance(value, dict):
        return {key: clean(inner, key) for key, inner in value.items()}
    if isinstance(value, list):
        return [clean(inner) for inner in value]
    return IN_ADDRESS.sub(r"\\1***", PHONE.sub("0500000000", value)) if isinstance(value, str) else value


def name_of(request):
    """Method, address and body. Without the headers, and without secret parts of the address."""
    url = request.url.copy_with(params={name: clean(value, name) for name, value in request.url.params.multi_items()} or None)
    body = request.read()
    return f"{request.method} {url}" + (f" {hashlib.sha256(body).hexdigest()[:12]}" if body else "")


class Tape(httpx.BaseTransport):
    def __init__(self, path, record=None, real=None, today=date.today):
        self.path, self.today = Path(path), today
        self.record = os.environ.get("RECORD") == "1" if record is None else record
        self.real = real or (httpx.HTTPTransport() if self.record else None)
        self.lines = json.loads(self.path.read_text("utf-8")) if self.path.exists() else {}

    def handle_request(self, request):
        name = name_of(request)
        if self.record:
            answer = self.real.handle_request(request)
            answer.read()
            self.lines[name] = {"on": self.today().isoformat(), "status": answer.status_code, "json": clean(answer.json())}        # only JSON: other kinds cannot be cleaned
            self.path.parent.mkdir(parents=True, exist_ok=True)
            self.path.write_text(json.dumps(dict(sorted(self.lines.items())), ensure_ascii=False, indent=1) + "\\n", "utf-8")
        if name not in self.lines:
            raise LookupError(f"not on the tape {self.path}: {name}. Is the request new, or wrong? If it is new: RECORD=1")
        line = self.lines[name]
        if self.today() - date.fromisoformat(line["on"]) > OLDEST:
            warnings.warn(f"{self.path}: the answer to {name} is from {line['on']}. Record it again.", stacklevel=2)
        return httpx.Response(line["status"], json=line["json"], request=request)`, { show: 1 }),
    C(B('`test_power.py`: الكهرباء تنقطع في كل مكان (`uv add --dev pytest`)', '`test_power.py`: the power goes at each place (`uv add --dev pytest`)'), `"""tests/test_power.py: the power goes at each place, one after the other, and then the program starts again.        uv add --dev pytest"""
import pytest

from night import run                                            # TODO: your program. It only changes things through the world


class Killed(BaseException):
    """No Exception, as the program must not be able to catch it."""


class World:
    """TODO: all that stays when the program is gone: the database, and what others have received from us."""

    def __init__(self, kill_after=None, answer_lost=False):
        self.state, self.parcels, self.messages = {"A-7": "paid"}, [], []
        self.left, self.answer_lost, self.stopped = kill_after, answer_lost, False

    def _change(self, change):
        if self.left == 0 and not self.answer_lost:
            self.stopped = True
            raise Killed                                         # before the change
        change()
        if self.left == 0:
            self.stopped = True
            raise Killed                                         # after it, and the program never heard of it
        if self.left is not None:
            self.left -= 1

    def write(self, number, state):
        self._change(lambda: self.state.__setitem__(number, state))

    def book(self, number):
        self._change(lambda: self.parcels.append(number))

    def booked(self, number):
        return number in self.parcels                            # only a question, so it is no place to be killed at

    def tell(self, number):
        self._change(lambda: self.messages.append(number))


def check(world):
    """TODO: what has to be true in the end, whatever happened on the way."""
    assert world.parcels == ["A-7"], "one parcel: not none, and not two"
    assert world.state == {"A-7": "sent"}
    assert 1 <= len(world.messages) <= 2, "rather twice than never"


def test_without_any_trouble():
    world = World()
    run(world)
    check(world)
    assert len(world.messages) == 1


@pytest.mark.parametrize("answer_lost", [False, True], ids=["before the change", "after the change"])
def test_the_power_goes_at_each_place(answer_lost):
    for kill_after in range(100):
        world = World(kill_after, answer_lost)
        try:
            run(world)
        except Killed:
            pass
        if not world.stopped:
            assert kill_after >= 3, "the program hardly changed anything: is it the right one?"
            return                                               # it came to its end, so there is no later place
        world.left = None
        run(world)
        check(world)
    raise AssertionError("more than 100 changes: take a smaller case")`, { show: 1 })
  ],
  words: [
    W('cassette', 'ملف فيه أجوبة حقيقية مسجّلة من خدمة، للاختبارات', 'a file with real answers of a service, recorded for the tests', 'The cassette is from November, so we recorded it again.'),
    W('fault injection', 'تكسر شيئاً عن قصد لترى ماذا يفعل البرنامج', 'you break something on purpose, to see what the program does', 'Fault injection showed that we book twice.'),
    W('outcome', 'ما يبقى حين ينتهي العمل: النتيجة، لا الطريق إليها', 'what is left when the work is done: the result, and not the way to it', 'The test checks the outcome, and not each call.'),
    W('at least once', 'مرة أو أكثر، ولا يضيع شيء', 'one time or more, and nothing gets lost', 'The message is sent at least once, so sometimes twice.'),
    W('lifelike', 'يشبه الحقيقي في ما يهم', 'like the real thing in what matters', 'A lifelike stand-in also refuses sometimes.'),
    W('to mask', 'يضع شيئاً مكان السر حتى لا يُقرأ', 'to put something in the place of a secret, so that nobody reads it', 'We mask tokens before the file is saved.')
  ],
  read: [
    R('Python: unittest.mock, Autospeccing', 'https://docs.python.org/3/library/unittest.mock.html#autospeccing', 'اقرأ أول القسم: ما المشكلتان اللتان يذكرهما في `Mock` العادي؟', 'Read the beginning of this part: which problems of a plain `Mock` does it name?'),
    R('Martin Fowler: Mocks Aren\'t Stubs', 'https://martinfowler.com/articles/mocksArentStubs.html', 'مقال قديم ومشهور. اقرأ جزء «The Difference Between Mocks and Stubs» فقط.', 'An old and famous article. Only read the part “The Difference Between Mocks and Stubs”.')
  ],
  challenge: B('اختر من مشروعك عملاً يكلّم خدمة واحدة خارجه، ويغيّر شيئاً عندك. ارسم كل سهم يخرج منه. اكتب بديلاً يحفظ ما يصله في قائمة، وأجوبته مأخوذة من جواب حقيقي مسجّل ومنظّف. ثم جرّب الأعطال الثلاثة على كل سهم، واقطع الكهرباء في كل مكان، واكتب جدولاً: المكان، وما حدث عندك، وما حدث عند الخدمة. أصلح كل سطر لا تقبله، واكتب بجملة واحدة أين اخترت «مرتين أحياناً» وأين اخترت «ولا مرة أحياناً»، ولماذا.',
        'Choose a job in your project that talks to one service outside, and changes something on your side. Draw each arrow that leaves it. Write a stand-in that keeps what it gets in a list, with answers taken from a real one that was recorded and cleaned. Then try the three faults on each arrow, and cut the power at each place, and write a table: the place, what happened on your side, and what happened at the service. Repair each line that you do not accept, and write in one sentence where you have chosen “sometimes twice” and where “sometimes not at all”, and why.'),
  quiz: [
    T(B('في الاسم خطأ كتابة. اكتب ما يطبعه الكود.\n\n```python\nfrom unittest.mock import Mock\n\ncourier = Mock()\nprint("open" if courier.is_opne("Jeddah") else "closed")\n```', 'There is a typing mistake in the name. Write what the code prints.\n\n```python\nfrom unittest.mock import Mock\n\ncourier = Mock()\nprint("open" if courier.is_opne("Jeddah") else "closed")\n```'), ['open'], B('`Mock` يقبل أي اسم، ويعطي كائناً، والكائن يُحسب «نعم». ‏`create_autospec` كان سيرفض `is_opne`.', 'A `Mock` accepts any name and gives an object, and an object counts as yes. `create_autospec` would have refused `is_opne`.'), {}, `from unittest.mock import Mock

courier = Mock()
print("open" if courier.is_opne("Jeddah") else "closed")`),
    Q(B('ماذا لا يلاحظه `create_autospec(Courier, instance=True)`؟', 'What does `create_autospec(Courier, instance=True)` not notice?'), [
      B('جواباً لم يقرره أحد', 'an answer that nobody has decided'),
      B('دالة غير موجودة في الصنف', 'a method that the class does not have'),
      B('معاملاً ناقصاً في الاستدعاء', 'an argument that is missing in the call'),
      B('اسم معامل مكتوباً خطأ', 'the name of an argument, written wrong')
    ], B('يعرف الأسماء والمعاملات من الصنف. أما الجواب فيعطي له كائناً يُحسب «نعم» في أي `if`.', 'It knows the names and the arguments from the class. But as an answer it gives an object that counts as yes in any `if`.')),
    Q(B('أي فحص يبقى صحيحاً إذا كتب زميلك الحفظ من جديد، دفعة واحدة؟', 'Which check stays right if a colleague writes the saving anew, all at once?'), [
      B('`assert store.rows == {7: "paid"}`', '`assert store.rows == {7: "paid"}`'),
      B('`store.save.assert_called_once()`', '`store.save.assert_called_once()`'),
      B('`assert store.save.call_count == 1`', '`assert store.save.call_count == 1`'),
      B('`store.save.assert_any_call(7, "paid")`', '`store.save.assert_any_call(7, "paid")`')
    ], B('ما بقي في المخزن هو الوعد. عدد الاستدعاءات وأسماؤها طريق إليه، وللطريق أن يتغير.', 'What is left in the store is the promise. The number and the names of the calls are a way to it, and a way may change.')),
    T(B('كل حجز يصل، وكل جواب يضيع. كم طرداً عند الشركة؟ اكتب ما يطبعه الكود.\n\n```python\nbooked = []\n\ndef book(order):\n    booked.append(order)\n    raise TimeoutError\n\nfor _ in range(3):\n    try:\n        book("A-7")\n        break\n    except TimeoutError:\n        pass\nprint(len(booked))\n```', 'Each booking arrives, and each answer gets lost. How many parcels does the company have? Write what the code prints.\n\n```python\nbooked = []\n\ndef book(order):\n    booked.append(order)\n    raise TimeoutError\n\nfor _ in range(3):\n    try:\n        book("A-7")\n        break\n    except TimeoutError:\n        pass\nprint(len(booked))\n```'), ['3'], B('المحاولة بعد `TimeoutError` تفترض أن شيئاً لم يحدث. اسأل أولاً: «هل عندكم شيء برقمي؟»', 'To try again after a `TimeoutError` takes for granted that nothing happened. Ask first: “do you have anything with my number?”'), {}, `booked = []

def book(order):
    booked.append(order)
    raise TimeoutError

for _ in range(3):
    try:
        book("A-7")
        break
    except TimeoutError:
        pass
print(len(booked))`),
    Q(B('شريط فيه جواب من قبل ثمانية أشهر، والاختبارات خضراء. ماذا تعرف الآن؟', 'A tape has an answer that is eight months old, and the tests are green. What do you know now?'), [
      B('برنامجي يفهم جواب ذلك اليوم', 'my program understands the answer of that day'),
      B('الخدمة ما زالت تعمل كما كانت', 'the service still works as it did'),
      B('الأسعار على الشريط صحيحة', 'the prices on the tape are right'),
      B('لا شيء، فالشريط بلا فائدة', 'nothing, as the tape is of no use')
    ], B('الشريط مفيد ليوم تسجيله. أما اليوم، فتجربة حقيقية واحدة في الليل تقارن الشكل وتخبرك.', 'The tape is good for the day on which it was recorded. For today, one real trial at night compares the shape and tells you.')),
    Q(B('أي شيء يقارنه العمل الليلي بين الشريط والخدمة الحقيقية؟', 'What does the job at night compare between the tape and the real service?'), [
      B('أسماء الحقول وأنواعها', 'the fields and their types'),
      B('كل قيمة في الجواب، حرفاً بحرف', 'each value, letter by letter'),
      B('حجم الجواب بالبايت', 'the size of the answer in bytes'),
      B('الوقت الذي احتاجه الجواب', 'the time that the answer took')
    ], B('القيم تتغير كل يوم، فتصير المقارنة حمراء دائماً، ولا ينظر إليها أحد. الشكل لا يتغير إلا لسبب.', 'Values change each day, so the comparison would always be red, and nobody would look at it. The shape only changes for a reason.')),
    T(B('الكهرباء تنقطع داخل `try`. اكتب ما يطبعه الكود.\n\n```python\nclass Killed(BaseException):\n    pass\n\ntry:\n    try:\n        raise Killed\n    except Exception:\n        print("caught")\nexcept BaseException:\n    print("gone")\n```', 'The power goes inside of the `try`. Write what the code prints.\n\n```python\nclass Killed(BaseException):\n    pass\n\ntry:\n    try:\n        raise Killed\n    except Exception:\n        print("caught")\nexcept BaseException:\n    print("gone")\n```'), ['gone'], B('`except Exception` لا يمسك `BaseException`. لو ورثت `Killed` من `Exception`، لأمسكها البرنامج وأكمل، ولم تجرّب شيئاً.', '`except Exception` does not catch a `BaseException`. If `Killed` came from `Exception`, the program would catch it and go on, and you would have tried nothing.'), {}, `class Killed(BaseException):
    pass

try:
    try:
        raise Killed
    except Exception:
        print("caught")
except BaseException:
    print("gone")`),
    Q(B('انقطعت الكهرباء بعد إرسال الرسالة وقبل كتابة «أُرسلت». ما الذي يضمن رسالة واحدة بالضبط؟', 'The power went after the message was sent, and before “sent” was written. What makes sure that there is exactly one message?'), [
      B('رقم يعرفه المرسَل إليه ويرفض تكراره', 'a number that the other side knows and refuses twice'),
      B('كتابة «أُرسلت» قبل إرسال الرسالة دائماً', 'to always write “sent” before the message is sent'),
      B('محاولة الإرسال ثلاث مرات', 'to try the sending three times'),
      B('`try` و`finally` حول الاثنين معاً', 'a `try` and `finally` around both of them')
    ], B('الكتابة قبل الإرسال تعني أحياناً ولا رسالة. و`finally` لا تعمل بلا كهرباء. من يملك الطرف الآخر وحده يستطيع منع التكرار.', 'To write it before means sometimes no message at all. And a `finally` does not run without power. Only the other side can stop the second one.')),
    O(B('رتّب عمل الشريط، من البداية.', 'Put the work with a tape in order, from the beginning.'), [
      B('أسأل الخدمة الحقيقية مرة واحدة', 'I ask the real service once'),
      B('أنظّف الجواب من الأسرار والأرقام', 'I clean the answer of secrets and numbers'),
      B('أحفظه في ملف مع تاريخه', 'I keep it in a file, with its date'),
      B('تقرأ الاختبارات من الملف', 'The tests read from the file'),
      B('يقارن عمل ليلي شكله بالحقيقي', 'A job at night compares its shape with the real one')
    ], B('التنظيف قبل الحفظ، لا بعده. ما دخل Git مرة يبقى في تاريخه، حتى لو حذفت الملف.', 'Cleaning comes before keeping, and not after it. What was in Git once stays in its history, even if you delete the file.'))
  ]
};
