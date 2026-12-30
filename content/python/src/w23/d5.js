// Python week 23, day 5 — AI in automation, responsibly: what leaves your computer, measuring with examples, the bill, a person in the right place, and the day when it fails.
// Checked 2026-12-30: the answers in lesson 2 are the real ones of qwen2.5:3b on Ollama 0.40.19; prices and batches from platform.claude.com on the same day; eval.py ran against Ollama.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ذكاء اصطناعي تثق به في العمل', 'AI that you can trust at work'),
  goal: B('تحول التجربة التي نجحت أمامك إلى جزء من العمل: لا يخرج إلا ما يلزم، والجودة رقم تقيسه، والفاتورة معروفة قبل أن تصل، والقرار المهم عند إنسان.',
    'You turn the trial that worked in front of you into a part of the work: only what is needed leaves, the quality is a number that you measure, the bill is known before it arrives, and the decision that matters is with a person.'),
  learn: [
    L(B('ماذا يخرج من جهازك؟', 'What leaves your computer?'),
      B('كل ما في الطلب يصل إلى شركة أخرى، ويبقى عندها مدة. فقبل كل حقل سؤال: **هل يحتاجه الجواب؟** تصنيف رسالة لا يحتاج إلى جوال، ولا إلى الاسم، ولا إلى رقم الحساب. احذفها أولاً، وهذا أفضل من إخفائها.\n\nوما بقي داخل النص تبدله بعلامة قبل الإرسال، ثم تعيده بعد الجواب:\n\n`كلموني على 0551234567` ← `كلموني على [PHONE_1]`\n\nوالقاموس الذي يعيده يبقى عندك وحدك.\n\n**وافحص عند الإعادة.** جربنا نموذجاً صغيراً وطلبنا أن يبقي العلامات كما هي. أبقاها في أغلب المرات، وفي بعضها اخترع علامة لم نرسلها، مثل `[PHONE_NUMBER]`. فالعلامة التي لا تعرفها توقف الرسالة، ولا تصل إلى العميل.\n\nوحدود هذه الطريقة: النمط يجد الجوال والبريد والآيبان، لأن لها شكلاً. ولا يجد الاسم، ولا «أنا جار المسجد في حي كذا». فإن كانت البيانات حساسة حقاً (صحة، أو رواتب، أو قضايا) فالخيار نموذج على جهازك، أو لا نموذج.\n\nواقرأ في صفحة الشركة سطرين: كم تحتفظ بالبيانات، وهل تدرب عليها. ولبلدك نظام لحماية البيانات الشخصية، وهو يسأل عنك أنت، لا عن النموذج.',
        'All that is in the request arrives at another company, and stays there for a time. So there is one question for each field: **does the answer need it?** Sorting a message needs no phone, no name and no account number. Leave them out first; that is better than hiding them.\n\nWhat is left inside the text, you replace with a mark before you send it, and put back after the answer:\n\n`Call me at 0551234567` → `Call me at [PHONE_1]`\n\nThe dictionary that puts it back stays with you alone.\n\n**Check when you put it back.** We tried a small model, and asked it to keep the marks as they are. Most of the time it did, and sometimes it made up a mark that we never sent, such as `[PHONE_NUMBER]`. So a mark that you do not know stops the message, and it does not reach the customer.\n\nThis way has limits: a pattern finds a phone, a mail address and an IBAN, because they have a shape. It does not find a name, or “I live next to the mosque in that street”. If the data is really sensitive (health, salaries, court cases), the choice is a model on your own computer, or no model.\n\nRead two lines on the page of the company: how long it keeps the data, and whether it trains on it. Your country has a law about personal data, and it asks you, and not the model.'),
      `import re

SHAPES = {"IBAN": r"\\bSA\\d{22}\\b", "EMAIL": r"[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+", "PHONE": r"(?<!\\d)(?:\\+966|0)5\\d{8}(?!\\d)"}

def hide(text):
    found = {}                                        # mark -> what was there; this never leaves
    for name, shape in SHAPES.items():
        for value in dict.fromkeys(re.findall(shape, text)):
            mark = f"[{name}_{sum(m.startswith('[' + name) for m in found) + 1}]"
            found[mark] = value
            text = text.replace(value, mark)
    return text, found

def restore(text, found):
    unknown = [m for m in re.findall(r"\\[[A-Z]+(?:_[A-Z0-9]+)*\\]", text) if m not in found]
    if unknown:
        raise ValueError(f"the model made up {unknown}")
    for mark, value in found.items():
        text = text.replace(mark, value)
    return text

sent, found = hide("Order A-1042 is late. Call 0551234567 or write to sara@example.com")
print(sent)
print(restore("We will call [PHONE_1] today.", found))
try:
    restore("We will call [PHONE_NUMBER] today.", found)
except ValueError as error:
    print(error)`,
      B('أخفيت الجوال في الطلب، ثم كتبت النص الأصلي في سجل البرنامج «للمراجعة». خرج من الباب الآخر.', 'You hid the phone in the request, and then wrote the original text into the log “to check it later”. It left by the other door.'), { run: 1 }),
    L(B('الجودة رقم', 'Quality is a number'),
      B('جربت خمس رسائل وأعجبك الجواب. وهذا لا يقول شيئاً بعد. تحتاج إلى **مجموعة قياس**: رسائل حقيقية، وأمام كل واحدة الجواب الصحيح الذي كتبه إنسان. ثلاثون تكفي بداية.\n\nوهذا ما وجدناه حين قسنا نموذجاً صغيراً مجانياً على تصنيف الرسائل إلى أربعة أنواع:\n\n- 16 رسالة **سهلة**، مثل «وين طلبي؟»: أصاب 16.\n- 16 رسالة **صعبة**، مثل «إن لم يصل اليوم أريد نقودي»: أصاب **8**.\n- أضفنا تعريفاً لكل نوع وأربعة أمثلة: أصاب **9**. أصلح اثنتين، وأفسد واحدة كانت صحيحة.\n\nفماذا تعلمنا؟\n\n**1. ضع الصعب في المجموعة.** السهل يعطيك 100% ويطمئنك كذباً. والصعب تجده في الرسائل التي أخطأ فيها من قبل.\n\n**2. انظر في الأخطاء، لا في الرقم وحده.** «هل ترجعون المبلغ إن لم يعجبني؟» سؤال، وصنفها طلب رد. كلمة واحدة جذبته.\n\n**3. لا تصدق أن التعليمات الأطول أفضل.** قس قبل وبعد، على المجموعة نفسها.\n\n**4. إن اختلف إنسانان في الجواب فالعيب في السؤال.** اكتب القاعدة أولاً: طلب قائم مع تهديد هو `order`.\n\nوأعد القياس عند كل تغيير: في التعليمات، أو في النموذج، أو في إصداره. وفي الكود هذا هو الاختبار، وفي النماذج هذا هو القياس.',
        'You tried five messages, and liked the answers. That says nothing yet. You need an **eval set**: real messages, and next to each one the right answer, written by a person. Thirty are enough to start.\n\nThis is what we found when we measured a small free model that sorts messages into four kinds:\n\n- 16 **easy** messages, such as “where is my order?”: 16 were right.\n- 16 **hard** ones, such as “if it does not arrive today, I want my money back”: **8** were right.\n- We added a definition for each kind, and four examples: **9** were right. It repaired two, and spoiled one that was right before.\n\nWhat did we learn?\n\n**1. Put the hard ones into the set.** Easy ones give you 100%, and a false calm. You find hard ones among the messages that went wrong before.\n\n**2. Look at the mistakes, and not only at the number.** “Do you give the money back if I do not like it?” is a question, and it said refund. One word pulled it.\n\n**3. Do not believe that longer instructions are better.** Measure before and after, on the same set.\n\n**4. If two people disagree about an answer, the fault is in the question.** Write the rule first: an order that is on its way, with a threat, is `order`.\n\nMeasure again at each change: of the instructions, of the model, or of its version. For code this is called a test, and for models it is called an eval.'),
      `# the right answers for the 16 hard messages, and what the small model said (our run of 2026-12-30)
right  = "order order refund refund question question complaint complaint order order refund refund complaint complaint question question".split()
short  = "refund refund refund question refund refund complaint refund order question refund refund complaint complaint order question".split()
longer = "refund refund complaint question question refund complaint question order question refund refund complaint complaint question question".split()

def score(answers):
    return sum(a == r for a, r in zip(answers, right))

print("short instructions: ", score(short), "of", len(right))
print("longer instructions:", score(longer), "of", len(right))

fixed  = [n for n, r in enumerate(right) if short[n] != r and longer[n] == r]
broken = [n for n, r in enumerate(right) if short[n] == r and longer[n] != r]
print("repaired:", fixed, " spoiled:", broken)

for kind in ("order", "refund", "question", "complaint"):
    mine = [n for n, r in enumerate(right) if r == kind]
    print(f"{kind:10}", sum(longer[n] == kind for n in mine), "of", len(mine))`,
      B('كتبت الأجوبة الصحيحة بالنموذج نفسه. فصار يقيس نفسه بنفسه، ويأخذ دائماً علامة عالية.', 'You let the same model write the right answers. Now it measures itself, and always gets a high mark.'), { run: 1 }),
    L(B('الفاتورة قبل أن تصل', 'The bill, before it arrives'),
      B('تحسبها قبل البناء بأربعة أرقام: كم رسالة، وكم رمزاً في كل طلب، وكم في الجواب، والسعر. وأول ثلاثة تأخذها من `usage` في عشر تجارب، لا من التخمين. والتفكير في النماذج الكبيرة يُحسب من الجواب.\n\nوأربع طرق للتوفير، بترتيبها:\n\n**1. لا تنادِ أصلاً.** رسالة فيها رقم طلب وكلمة «وين» يجيب عنها `if`. والرد نفسه لا يُطلب مرتين: احفظه.\n\n**2. نموذج أصغر، بعد القياس.** الفرق في السعر أربعون ضعفاً بين Opus 5.6 وHaiku 5.5. فإن أخذ الصغير النتيجة نفسها على مجموعتك، فلماذا تدفع؟ وإن لم يأخذها فعندك الرقم.\n\n**3. دفعة واحدة بنصف السعر.** ما لا يستعجل (عشرة آلاف رسالة قديمة) ترسله كله في **batch**: النتيجة خلال ساعات، وأقصاها يوم، والسعر النصف.\n\n**4. التخزين المؤقت** للتعليمات الطويلة التي تتكرر في كل طلب: قراءتها من المخزن بجزء صغير من السعر. والقصيرة لا تُخزن.\n\nثم ضع حداً: في صفحة الشركة حد شهري، وفي كودك حد يومي. خطأ في حلقة يستطيع أن ينادي ألف مرة في الدقيقة.\n\nوالنموذج على جهازك بلا سعر لكل طلب. ثمنه جهاز، وكهرباء، وجودة أقل في كثير من المهام. والقياس يخبرك هل تكفي.',
        'You work it out before you build, with four numbers: how many messages, how many tokens in each request, how many in the answer, and the price. Take the first three from the `usage` of ten trials, and not from a guess. With the large models, the thinking counts as a part of the answer.\n\nFour ways to save, in their order:\n\n**1. Do not call at all.** A message with an order number and the word “where” is answered by an `if`. And the same answer is not asked for twice: keep it.\n\n**2. A smaller model, after measuring.** Between Opus 5.6 and Haiku 5.5 the price differs forty times. If the small one gets the same result on your set, why pay? If it does not, you have the number.\n\n**3. All at once, for half the price.** What is not urgent (ten thousand old messages) goes in one **batch**: the results come within hours, a day at most, and the price is half.\n\n**4. Caching** for long instructions that come back in each request: reading them from the store costs a small part of the price. Short ones are not stored.\n\nThen set a limit: a monthly one on the page of the company, and a daily one in your code. A mistake in a loop can call a thousand times in a minute.\n\nA model on your own computer has no price per request. It costs a computer, electricity, and in many tasks some quality. The eval tells you whether it is enough.'),
      `from decimal import Decimal as D

PRICES = {                                 # dollars per million tokens: in, out (2026-12-30; look them up again)
    "claude-opus-5-6": (D("4"), D("20")),
    "claude-sonnet-5-6": (D("2"), D("10")),
    "claude-haiku-5-5": (D("0.10"), D("0.50")),
}

def riyals(model, messages, tokens_in, tokens_out, batch=False):
    price_in, price_out = PRICES[model]
    dollars = messages * (tokens_in * price_in + tokens_out * price_out) / 1_000_000
    return dollars * D("3.75") / (2 if batch else 1)

for model in PRICES:                       # 10,000 messages, 600 tokens in and 300 out for each one
    now, later = (riyals(model, 10_000, 600, 300, batch) for batch in (False, True))
    print(f"{model:18} {now:8.2f} SAR   in a batch {later:8.2f} SAR")`,
      B('حسبت سعر الرسالة ونسيت المحادثة: كل دور يرسل ما قبله مرة أخرى. فالرسالة العاشرة أغلى من الأولى بكثير.', 'You worked out the price of a message, and forgot the conversation: each turn sends all that came before it again. The tenth message costs much more than the first.'), { run: 1 }),
    L(B('الإنسان في المكان الصحيح', 'A person in the right place'),
      B('إنسان يراجع كل شيء: لم توفر شيئاً، وبعد مئة موافقة يضغط دون قراءة. ولا إنسان: يصل الخطأ إلى العميل. والحل أن **كودك يقرر أي حالة تذهب إلى إنسان**.\n\nوأسباب التحويل تفحصها بكود، لا بسؤال النموذج:\n\n- **الأثر**: مال يخرج، أو شيء يُحذف، أو وعد لعميل. دائماً إلى إنسان.\n- **الحقائق**: رقم الطلب الذي استخرجه ليس في قاعدتك، أو المبلغ أكبر من ثمن الطلب.\n- **الشكل**: حقل ناقص، أو نوع لا تعرفه، أو رد مقطوع، أو `refusal`.\n- **الموضوع**: صحة، أو تهديد، أو محامٍ، أو طفل.\n\n**وماذا عن «كم أنت واثق؟»** تسأل النموذج فيقول 95%. وهذا رقم كتبه كما كتب الجواب، لا قياس. فلا تبن عليه وحده.\n\nوما يمر وحده **تأخذ منه عينة**: عشرون كل أسبوع يقرؤها إنسان. ومنها تعرف هل تغير شيء، ومنها تكبر مجموعة القياس.\n\nوأعطه ما يلزمه ليقرر في عشر ثوان: الرسالة الأصلية، وما فهمه النموذج، وسبب التحويل، وزران. وحين يصحح، احفظ التصحيح: هو مثال جديد بجواب صحيح، مجاناً.\n\nوقل للعميل إنه يكلم برنامجاً، وأعطه طريقاً إلى إنسان.',
        'A person who checks everything: you saved nothing, and after a hundred approvals they press without reading. No person at all: the mistake reaches the customer. The way out is that **your code decides which case goes to a person**.\n\nThe reasons are checked with code, and not by asking the model:\n\n- **The effect**: money leaves, something is deleted, or a customer gets a promise. Always to a person.\n- **The facts**: the order number that it took out is not in your database, or the amount is larger than the price of the order.\n- **The shape**: a field is missing, the kind is unknown, the reply was cut off, or it was a `refusal`.\n- **The subject**: health, a threat, a lawyer, a child.\n\n**And “how sure are you?”** You ask the model, and it says 95%. It wrote this number in the way it wrote the answer; it is not a measurement. Do not build on it alone.\n\nOf what passes by itself, **take a sample**: a person reads twenty each week. That tells you whether something changed, and it makes the eval set grow.\n\nGive the person what they need to decide in ten seconds: the original message, what the model understood, the reason why it came to them, and two buttons. When they correct it, keep the correction: it is a new example with a right answer, for free.\n\nTell the customer that they are talking to a program, and give them a way to a person.'),
      `ORDERS = {"A-1042": 230, "A-1043": 115}
KINDS = {"order", "refund", "question", "complaint"}

def reasons(ticket):
    """Why a person must look at it; an empty list means that it may go on alone."""
    found = []
    if ticket.get("kind") not in KINDS:
        found.append("unknown kind")
    if ticket.get("kind") == "refund":
        found.append("money leaves")
    number = ticket.get("order")
    if number and number not in ORDERS:
        found.append("no such order")
    elif number and ticket.get("amount", 0) > ORDERS[number]:
        found.append("more than the order cost")
    if any(word in ticket["text"].lower() for word in ("lawyer", "allergy", "hospital")):
        found.append("sensitive subject")
    return found

for ticket in (
    {"text": "Where is A-1042?", "kind": "order", "order": "A-1042"},
    {"text": "Give me 900 back for A-1043", "kind": "refund", "order": "A-1043", "amount": 900},
    {"text": "Has the tea nuts in it? I have an allergy", "kind": "question"},
    {"text": "Where is A-9999?", "kind": "order", "order": "A-9999"},
):
    print(ticket["text"], "->", ", ".join(reasons(ticket)) or "goes on alone")`,
      B('كتبت في التعليمات: «إن لم تكن متأكداً فحوّل إلى موظف». النموذج الذي أخطأ كان متأكداً.', 'You wrote into the instructions: “if you are not sure, pass it to a person”. The model that made the mistake was sure.'), { run: 1 }),
    L(B('حين يتعطل', 'When it fails'),
      B('سيتعطل: الخدمة مشغولة، أو الإنترنت مقطوع، أو الرصيد انتهى، أو تغير النموذج. فاكتب الجواب قبل أن يحدث:\n\n**1. طريق بديل بلا نموذج.** رسالة لم تُصنف تذهب إلى قائمة الموظف كما هي، ومعها السبب. العمل أبطأ، ولم يضع شيء.\n\n**2. مفتاح إيقاف.** متغير `AI_ENABLED` في البيئة. حين يرد بكلام غريب مساء الجمعة، يوقفه من ليس مبرمجاً في دقيقة، ويبقى المتجر يعمل.\n\n**3. الإصدار ثابت ومكتوب.** اسم النموذج، ورقم التعليمات (`PROMPT_VERSION = "2026-12-30"`) في كل صف تحفظه. وإلا فلن تعرف لماذا تغيرت النتائج يوم الثلاثاء.\n\n**4. سجل بلا بيانات شخصية**: الوقت، ورقم الرسالة عندك، والإصدار، والرموز، والنتيجة، والمدة. لا نص الرسالة.\n\n**5. تنبيه من رقمين.** كم ذهب إلى إنسان اليوم؟ وكم كلف اليوم؟ قفزة في أحدهما هي أول علامة.\n\nوحين يشتكي عميل من رد، يجب أن تجيب في خمس دقائق: ماذا أرسلنا، وبأي إصدار، ومن وافق. وإن لم تستطع فالمشروع لم يجهز بعد.\n\nوفي المثال دالة واحدة تجمع هذا: مهما حدث يخرج منها صف واضح، ولا تتوقف رسالة في الطريق.',
        'It will fail: the service is busy, the internet is down, the credit is used up, or the model changed. So write the answer before it happens:\n\n**1. Another way, without a model.** A message that was not sorted goes to the list of the staff as it is, with the reason. The work is slower, and nothing is lost.\n\n**2. A switch.** A variable `AI_ENABLED` in the environment. When it answers strangely on a Friday evening, somebody who is no programmer can turn it off within a minute, and the shop goes on.\n\n**3. A version that is fixed and written down.** The name of the model and the number of the instructions (`PROMPT_VERSION = "2026-12-30"`), in each row that you store. Otherwise you never know why the results changed on Tuesday.\n\n**4. A log without personal data**: the time, your number of the message, the version, the tokens, the result, and how long it took. Not the text of the message.\n\n**5. A warning from two numbers.** How many went to a person today? What did today cost? A jump in one of them is the first sign.\n\nWhen a customer complains about a reply, you must be able to answer within five minutes: what we sent, with which version, and who approved it. If you cannot, the project is not ready yet.\n\nThe example puts this into one function: whatever happens, a clear row comes out of it, and no message is stuck on the way.'),
      `MODEL, PROMPT_VERSION = "claude-haiku-5-5", "2026-12-30"

def handle(number, text, ask, enabled=True):
    """Always returns a row; ask(text) returns a kind, and may fail in any way."""
    row = {"message": number, "model": MODEL, "prompt": PROMPT_VERSION, "kind": None, "to": "person", "why": ""}
    if not enabled:
        return {**row, "why": "switched off"}
    try:
        kind = ask(text)
    except Exception as error:                        # here it is right: nothing may stop the queue
        return {**row, "why": type(error).__name__}
    if kind not in {"order", "refund", "question", "complaint"}:
        return {**row, "why": "answer not usable"}
    return {**row, "kind": kind, "to": "person" if kind == "refund" else "queue"}

def busy(text):
    raise TimeoutError("no answer within 20 seconds")

for ask, enabled in ((lambda t: "order", True), (lambda t: "I think it is an order!", True), (busy, True), (busy, False)):
    row = handle(17, "Where is my order?", ask, enabled)
    print(row["kind"], "|", row["to"], "|", row["why"])`,
      B('عند الفشل أعدت `"question"` قيمةً افتراضية. فظهرت كل شكاوى ذلك اليوم أسئلة، ولم يلحظ أحد أن الخدمة متوقفة.', 'When it failed, you returned `"question"` as a default. All complaints of that day looked like questions, and nobody noticed that the service was down.'), { run: 1 })
  ],
  practice: [
    P('شغّل مثال الإخفاء على رسالة من رسائلك، واقرأ ما سيُرسل بصوت عال.', 'Run the example that hides, on one of your own messages, and read aloud what would be sent.', 'هل بقي فيه ما يدل على شخص؟ اسم، أو حي، أو وظيفة؟', 'Is there anything left that points to a person? A name, a street, a job?'),
    P('اجمع ثلاثين رسالة حقيقية، واكتب الجواب الصحيح بيدك، ثلثها صعب.', 'Collect thirty real messages, and write the right answers by hand. A third of them are hard.', 'ملف `cases.jsonl` بلا أسماء ولا أرقام.', 'A file `cases.jsonl`, without names and numbers.'),
    P('أعط عشراً منها لشخص آخر، وقارن أجوبتكما.', 'Give ten of them to another person, and compare your answers.', 'حيث اختلفتما، اكتب قاعدة في التعليمات.', 'Where you disagree, write a rule into the instructions.'),
    P('شغّل `eval.py` بنموذجين، أو بنموذج واحد وتعليمات مختلفة.', 'Run `eval.py` with two models, or with one model and two versions of the instructions.', 'رقمان، وقائمة بما أصلحه التغيير وما أفسده.', 'Two numbers, and a list of what the change repaired and spoiled.'),
    P('احسب فاتورة شهر لمشروعك من `usage` في عشرة نداءات.', 'Work out the bill of one month for your project, from the `usage` of ten calls.', 'رقم بالريال تستطيع أن تقوله لصاحب العمل.', 'A number in riyals that you can tell the owner.'),
    P('أوقف الإنترنت، وأرسل رسالة إلى برنامجك.', 'Turn the internet off, and send a message to your program.', 'صف عند الموظف ومعه السبب، لا خطأ أحمر، ولا رسالة ضائعة.', 'A row for the staff with the reason, and no red error and no lost message.')
  ],
  drills: [
    D(B('اكتب `hide(text)` تعيد النص وقاموس العلامات، و`restore(text, found)`. تخفي الجوال السعودي (`05` وثمانية أرقام، أو `+9665` وثمانية) بـ `[PHONE_1]` والبريد بـ `[EMAIL_1]`. القيمة نفسها مرتين تأخذ العلامة نفسها، ورقم أطول ليس جوالاً. و`restore` ترفع `ValueError` إن وجدت علامة `[PHONE_…]` أو `[EMAIL_…]` ليست في القاموس.', 'Write `hide(text)`, which returns the text and a dictionary of the marks, and `restore(text, found)`. It hides a Saudi mobile number (`05` and eight digits, or `+9665` and eight) with `[PHONE_1]`, and a mail address with `[EMAIL_1]`. The same value twice gets the same mark, and a longer number is no phone. `restore` raises a `ValueError` if it finds a mark `[PHONE_…]` or `[EMAIL_…]` that is not in the dictionary.'),
      'import re\n\n\ndef hide(text):\n    return re.sub(r"05\\d{8}", "[PHONE_1]", text), {}\n\n\ndef restore(text, found):\n    return text\n',
      { test: 't, f = hide("Call 0551234567 or +966559876543, or 0551234567. Mail: sara.a@shop.com.sa, bill 100551234567.")\nassert t == "Call [PHONE_1] or [PHONE_2], or [PHONE_1]. Mail: [EMAIL_1], bill 100551234567.", t\nassert f == {"[PHONE_1]": "0551234567", "[PHONE_2]": "+966559876543", "[EMAIL_1]": "sara.a@shop.com.sa"}, f\nassert restore("We call [PHONE_2] and write to [EMAIL_1].", f) == "We call +966559876543 and write to sara.a@shop.com.sa."\nassert restore("Nothing [here] to do", f) == "Nothing [here] to do"\nassert hide("no data") == ("no data", {})\nfor bad in ("[PHONE_3]", "[PHONE_NUMBER]", "[EMAIL_ADDRESS]"):\n    try:\n        restore("Call " + bad, f)\n    except ValueError:\n        continue\n    raise AssertionError(bad + " must be refused")' },
      [B('`(?<!\\d)` قبل الرقم و`(?!\\d)` بعده يمنعان جزءاً من رقم أطول.', '`(?<!\\d)` before the number and `(?!\\d)` after it keep out a part of a longer number.'), B('`re.sub` تقبل دالة. وفيها: إن كانت القيمة معروفة فأعد علامتها، وإلا فاصنع واحدة.', '`re.sub` takes a function. In it: if the value is known, return its mark; if not, make one.')],
      'import re\n\nSHAPES = {\n    "PHONE": r"(?<!\\d)(?:\\+966|0)5\\d{8}(?!\\d)",\n    "EMAIL": r"[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+",\n}\n\n\ndef hide(text):\n    marks = {}\n    for name, shape in SHAPES.items():\n        count = 0\n\n        def mark(match):\n            nonlocal count\n            if match[0] not in marks:\n                count += 1\n                marks[match[0]] = f"[{name}_{count}]"\n            return marks[match[0]]\n\n        text = re.sub(shape, mark, text)\n    return text, {m: value for value, m in marks.items()}\n\n\ndef restore(text, found):\n    def back(match):\n        if match[0] not in found:\n            raise ValueError(f"the model made up {match[0]}")\n        return found[match[0]]\n\n    return re.sub(r"\\[(?:PHONE|EMAIL)_\\w+\\]", back, text)\n'),
    D(B('اكتب `report(cases, ask)`: `cases` قائمة `{"text", "right"}`، و`ask(text)` تعيد جواب النموذج. تعيد قاموساً فيه `right` (كم أصاب)، و`of`، و`by_kind` (لكل نوع صحيح: `[كم أصاب, كم حالة]`)، و`wrong` قائمة `(text, right, got)`. الجواب يُقبل بأحرف كبيرة ومسافات ونقطة في آخره. ونداء يرفع خطأ يُحسب خاطئاً، و`got` هو اسم نوع الخطأ.', 'Write `report(cases, ask)`: `cases` is a list of `{"text", "right"}`, and `ask(text)` returns the answer of the model. It returns a dictionary with `right` (how many were right), `of`, `by_kind` (for each right kind: `[right ones, all of them]`) and `wrong`, a list of `(text, right, got)`. An answer may have capital letters, spaces and a full stop at the end. A call that raises an error counts as wrong, and `got` is the name of the type of the error.'),
      'def report(cases, ask):\n    right = 0\n    for case in cases:\n        if ask(case["text"]) == case["right"]:\n            right += 1\n    return {"right": right, "of": len(cases)}\n',
      { test: 'cases = [{"text": "a", "right": "order"}, {"text": "b", "right": "refund"}, {"text": "c", "right": "order"}, {"text": "d", "right": "question"}]\nsaid = {"a": " Order.\\n", "b": "question", "c": "order"}\nasked = []\ndef ask(text):\n    asked.append(text)\n    if text == "d":\n        raise TimeoutError("slow")\n    return said[text]\nr = report(cases, ask)\nassert (r["right"], r["of"]) == (2, 4), r\nassert r["by_kind"] == {"order": [2, 2], "refund": [0, 1], "question": [0, 1]}, r["by_kind"]\nassert r["wrong"] == [("b", "refund", "question"), ("d", "question", "TimeoutError")], r["wrong"]\nassert asked == ["a", "b", "c", "d"], "one call for each case"\nassert report([], ask) == {"right": 0, "of": 0, "by_kind": {}, "wrong": []}' },
      [B('`answer.strip().lower().rstrip(".")`', '`answer.strip().lower().rstrip(".")`'), B('`by_kind.setdefault(case["right"], [0, 0])` ثم زد الثاني دائماً والأول عند الصواب.', '`by_kind.setdefault(case["right"], [0, 0])`, then add to the second one always, and to the first one when it is right.')],
      'def report(cases, ask):\n    by_kind, wrong = {}, []\n    for case in cases:\n        try:\n            got = ask(case["text"]).strip().lower().rstrip(".")\n        except Exception as error:\n            got = type(error).__name__\n        counts = by_kind.setdefault(case["right"], [0, 0])\n        counts[1] += 1\n        if got == case["right"]:\n            counts[0] += 1\n        else:\n            wrong.append((case["text"], case["right"], got))\n    return {"right": len(cases) - len(wrong), "of": len(cases), "by_kind": by_kind, "wrong": wrong}\n'),
    D(B('غيّرت التعليمات. هل تنشرها؟ اكتب `decide(right, old, new, must=())`: ثلاث قوائم بالطول نفسه، و`must` أرقام حالات لا يجوز أن تخطئ أبداً. تعيد `(ok, fixed, broken)`: `fixed` و`broken` قوائم أرقام. و`ok` صحيحة إن زاد عدد الصواب، ولم تخطئ الجديدة في أي حالة من `must`. وطول مختلف: `ValueError`.', 'You changed the instructions. Do you publish them? Write `decide(right, old, new, must=())`: three lists of the same length, and `must` holds the numbers of cases that may never be wrong. It returns `(ok, fixed, broken)`: `fixed` and `broken` are lists of numbers. `ok` is true if more answers are right than before, and the new one is right in each case of `must`. A different length is a `ValueError`.'),
      'def decide(right, old, new, must=()):\n    better = sum(r == n for r, n in zip(right, new)) >= sum(r == o for r, o in zip(right, old))\n    return better, [], []\n',
      { test: 'r = ["a", "b", "a", "b", "a"]\nassert decide(r, ["a", "a", "b", "b", "a"], ["a", "b", "a", "a", "a"]) == (True, [1, 2], [3])\nassert decide(r, ["a", "a", "b", "b", "a"], ["a", "b", "a", "a", "a"], must=[3]) == (False, [1, 2], [3])\nassert decide(r, ["a", "a", "a", "b", "a"], ["a", "b", "a", "a", "a"]) == (False, [1], [3]), "the same number is not better"\nassert decide(r, r, r) == (False, [], [])\nassert decide(r, ["x"] * 5, ["a", "x", "x", "x", "x"], must=[1]) == (False, [0], []), "wrong before and wrong now is still wrong"\ntry:\n    decide(r, ["a"], r)\n    ok = False\nexcept ValueError:\n    ok = True\nassert ok' },
      [B('`zip(right, old, new, strict=True)` ترفع `ValueError` عند اختلاف الطول.', '`zip(right, old, new, strict=True)` raises a `ValueError` when the lengths differ.'), B('الفرق في العدد هو `len(fixed) - len(broken)`.', 'The difference in the count is `len(fixed) - len(broken)`.')],
      'def decide(right, old, new, must=()):\n    fixed, broken = [], []\n    for n, (r, before, after) in enumerate(zip(right, old, new, strict=True)):\n        if before != r and after == r:\n            fixed.append(n)\n        elif before == r and after != r:\n            broken.append(n)\n    safe = all(new[n] == right[n] for n in must)\n    return len(fixed) > len(broken) and safe, fixed, broken\n'),
    D(B('حد يومي للمصروف. اكتب الصنف `Budget(limit, prices)`: `limit` بالدولار، و`prices` من اسم النموذج إلى `(سعر الداخل, سعر الخارج)` لكل مليون رمز، وكلها `Decimal`. فيه `spend(day, model, tokens_in, tokens_out)` تسجل وتعيد كلفة النداء، و`left(day)` ما بقي (لا يقل عن صفر)، و`allows(day)` صحيحة ما دام قد بقي شيء. ولكل يوم حسابه. ونموذج بلا سعر: `KeyError`، ولا يُسجل شيء.', 'A daily limit for the spending. Write the class `Budget(limit, prices)`: `limit` is in dollars, and `prices` goes from the name of a model to `(price in, price out)` for a million tokens, all of them `Decimal`. It has `spend(day, model, tokens_in, tokens_out)`, which writes down and returns the cost of the call; `left(day)`, what is left (never below zero); and `allows(day)`, true as long as something is left. Each day has its own count. A model without a price is a `KeyError`, and nothing is written down.'),
      'class Budget:\n    def __init__(self, limit, prices):\n        self.limit, self.prices, self.spent = limit, prices, 0\n\n    def spend(self, day, model, tokens_in, tokens_out):\n        self.spent += tokens_in + tokens_out\n        return self.spent\n\n    def left(self, day):\n        return self.limit - self.spent\n\n    def allows(self, day):\n        return True\n',
      { test: 'from decimal import Decimal as D\nb = Budget(D("0.05"), {"big": (D("4"), D("20")), "small": (D("0.10"), D("0.50"))})\nassert b.left("mon") == D("0.05") and b.allows("mon")\nc = b.spend("mon", "big", 1000, 500)\nassert c == D("0.014") and isinstance(c, D), c\nassert b.left("mon") == D("0.036"), b.left("mon")\nassert b.spend("mon", "small", 1000, 0) == D("0.0001")\nb.spend("mon", "big", 0, 5000)\nassert b.left("mon") == 0 and not b.allows("mon")\nassert b.allows("tue") and b.left("tue") == D("0.05")\ntry:\n    b.spend("tue", "other", 1, 1)\n    ok = False\nexcept KeyError:\n    ok = True\nassert ok and b.left("tue") == D("0.05")' },
      [B('`self.spent = {}` من اليوم إلى المبلغ، و`self.spent.get(day, 0)`.', '`self.spent = {}`, from the day to the amount, and `self.spent.get(day, 0)`.'), B('احسب الكلفة قبل أن تغير أي شيء، فلا يُسجل نداء بلا سعر.', 'Work out the cost before you change anything, so that a call without a price is not written down.')],
      'from decimal import Decimal\n\n\nclass Budget:\n    def __init__(self, limit, prices):\n        self.limit, self.prices, self.spent = limit, prices, {}\n\n    def spend(self, day, model, tokens_in, tokens_out):\n        price_in, price_out = self.prices[model]\n        cost = (tokens_in * price_in + tokens_out * price_out) / Decimal(1_000_000)\n        self.spent[day] = self.spent.get(day, Decimal(0)) + cost\n        return cost\n\n    def left(self, day):\n        return max(self.limit - self.spent.get(day, Decimal(0)), Decimal(0))\n\n    def allows(self, day):\n        return self.left(day) > 0\n'),
    D(B('اكتب `process(messages, ask, enabled=True)`: لكل رسالة `{"id", "text"}` صف `{"id", "kind", "to", "why"}`، ولا تضيع رسالة مهما حدث. الأنواع: `order` و`refund` و`question` و`complaint`. الصالح يذهب إلى `queue`، و`refund` إلى `person` والسبب `money`. والفشل: `kind` هو `None`، و`to` هو `person`، والسبب اسم نوع الخطأ، أو `bad answer`. وبعد **ثلاثة أخطاء متتالية** لا تنادِ مرة أخرى، والسبب للبقية `stopped`. وإن كان `enabled` كاذباً فالسبب `off`.', 'Write `process(messages, ask, enabled=True)`: for each message `{"id", "text"}` a row `{"id", "kind", "to", "why"}`, and no message is lost, whatever happens. The kinds are `order`, `refund`, `question` and `complaint`. A good one goes to `queue`; a `refund` goes to `person`, with the reason `money`. When it fails, `kind` is `None`, `to` is `person`, and the reason is the name of the type of the error, or `bad answer`. After **three errors in a row**, do not call again, and the reason for the rest is `stopped`. If `enabled` is false, the reason is `off`.'),
      'def process(messages, ask, enabled=True):\n    rows = []\n    for message in messages:\n        kind = ask(message["text"])\n        rows.append({"id": message["id"], "kind": kind, "to": "queue", "why": ""})\n    return rows\n',
      { test: 'calls = []\ndef maker(*answers):\n    answers = list(answers)\n    calls.clear()\n    def ask(text):\n        calls.append(text)\n        a = answers.pop(0)\n        if isinstance(a, Exception):\n            raise a\n        return a\n    return ask\nms = [{"id": n, "text": f"m{n}"} for n in range(1, 7)]\nrows = process(ms, maker("order", "refund", "sure!", TimeoutError(), "question", "complaint"))\nassert [(r["id"], r["kind"], r["to"], r["why"]) for r in rows] == [(1, "order", "queue", ""), (2, "refund", "person", "money"), (3, None, "person", "bad answer"), (4, None, "person", "TimeoutError"), (5, "question", "queue", ""), (6, "complaint", "queue", "")], rows\nrows = process(ms, maker("order", OSError(), OSError(), OSError(), "order", "order"))\nassert [r["why"] for r in rows] == ["", "OSError", "OSError", "OSError", "stopped", "stopped"] and len(calls) == 4, rows\nrows = process(ms, maker(OSError(), OSError(), "order", OSError(), OSError(), "order"))\nassert len(calls) == 6 and rows[-1]["kind"] == "order", "in a row means one after the other"\nrows = process(ms, maker(), enabled=False)\nassert [r["why"] for r in rows] == ["off"] * 6 and calls == [] and all(r["to"] == "person" for r in rows)' },
      [B('عداد للأخطاء المتتالية يعود إلى صفر بعد كل نداء عاد بلا خطأ.', 'A counter for errors in a row, which goes back to zero after each call that came back without an error.'), B('دالة داخلية `person(message, why, kind=None)` تصنع صف الموظف.', 'An inner function `person(message, why, kind=None)` makes the row for the staff.')],
      'KINDS = {"order", "refund", "question", "complaint"}\n\n\ndef process(messages, ask, enabled=True):\n    rows, failed = [], 0\n    for message in messages:\n        kind, why = None, ""\n        if not enabled:\n            why = "off"\n        elif failed >= 3:\n            why = "stopped"\n        else:\n            try:\n                kind = ask(message["text"])\n                failed = 0\n            except Exception as error:\n                failed += 1\n                why = type(error).__name__\n        if kind == "refund":\n            why = "money"\n        elif not why and kind not in KINDS:\n            kind, why = None, "bad answer"\n        rows.append({"id": message["id"], "kind": kind, "to": "person" if why else "queue", "why": why})\n    return rows\n')
  ],
  code: [
    C(B('قياس لأي نموذج: النتيجة، والأخطاء، والرموز', 'An eval for any model: the result, the mistakes and the tokens'), `# eval.py: python eval.py cases.jsonl claude-haiku-5-5 90      (the last number: the lowest result in %)
# cases.jsonl, one line for each case:  {"text": "Where is my order?", "right": "order"}
# with a free model:  ANTHROPIC_BASE_URL=http://localhost:11434  ANTHROPIC_API_KEY=ollama  and  qwen2.5:3b
import json
import sys
from pathlib import Path

import anthropic

INSTRUCTIONS = Path("classify.txt").read_text(encoding="utf-8")     # the same file that the program uses
path, model, lowest = sys.argv[1], sys.argv[2], float(sys.argv[3])
cases = [json.loads(line) for line in Path(path).read_text(encoding="utf-8").splitlines() if line.strip()]
client = anthropic.Anthropic()
wrong, tokens_in, tokens_out = [], 0, 0

for case in cases:
    reply = client.messages.create(model=model, max_tokens=1000, system=INSTRUCTIONS,
                                   messages=[{"role": "user", "content": f"<message>{case['text']}</message>"}])
    got = "".join(block.text for block in reply.content if block.type == "text").strip().lower().rstrip(".")
    tokens_in += reply.usage.input_tokens
    tokens_out += reply.usage.output_tokens
    if got != case["right"]:
        wrong.append((case["right"], got, case["text"]))

result = 100 * (len(cases) - len(wrong)) / len(cases)
for right, got, text in wrong:
    print(f"right: {right:10} got: {got[:20]:20} {text}")
print(f"{model}: {result:.0f}% of {len(cases)}, tokens in {tokens_in}, out {tokens_out}")
sys.exit(0 if result >= lowest else 1)                              # so check.py and GitHub Actions can use it`, {}),
    C(B('عشرة آلاف رسالة بنصف السعر', 'Ten thousand messages for half the price'), `# batch.py: send everything now, and fetch the results later (needs a key of the Claude API)
import sys

import anthropic

client = anthropic.Anthropic()

if len(sys.argv) == 1:                                   # python batch.py            -> prints the id
    messages = {"m-1": "Where is my order?", "m-2": "Do you sell mint tea?"}
    batch = client.messages.batches.create(requests=[
        {"custom_id": number, "params": {
            "model": "claude-haiku-5-5", "max_tokens": 1000,
            "system": "Classify the message: order, refund, complaint or question. Answer with one word.",
            "messages": [{"role": "user", "content": text}]}}
        for number, text in messages.items()])
    print(batch.id)
else:                                                    # python batch.py THE_ID     -> later
    batch = client.messages.batches.retrieve(sys.argv[1])
    if batch.processing_status != "ended":
        sys.exit(f"not ready yet: {batch.processing_status}")
    for item in client.messages.batches.results(batch.id):          # in any order: go by custom_id
        if item.result.type == "succeeded":
            print(item.custom_id, "".join(b.text for b in item.result.message.content if b.type == "text"))
        else:
            print(item.custom_id, "FAILED:", item.result.type)       # send this one again`, {})
  ],
  words: [
    W('to measure', 'يقيس', 'to find out how much or how good', 'We measure the quality with thirty messages.'),
    W('to disagree', 'يختلف في الرأي', 'to think differently from somebody', 'Two people disagree about this message.'),
    W('bill', 'فاتورة تُدفع', 'a paper that says what you must pay', 'The bill for December was small.'),
    W('urgent', 'عاجل', 'that cannot wait', 'Old messages are not urgent.'),
    W('to spoil', 'يفسد', 'to make something good bad', 'The change spoiled one answer.'),
    W('switch', 'مفتاح تشغيل وإيقاف', 'a thing that turns something on or off', 'Use the switch when it answers strangely.')
  ],
  read: [
    R('Claude: Define success criteria and build evaluations', 'https://platform.claude.com/docs/en/test-and-evaluate/develop-tests', 'اقرأ كيف تكتب هدفاً يُقاس، وأنواع التصحيح الثلاثة.', 'Read how to write a goal that can be measured, and the three kinds of grading.'),
    R('Claude: Batch processing', 'https://platform.claude.com/docs/en/build-with-claude/batch-processing', 'للأعمال الكبيرة غير العاجلة: السعر، والحدود، وقراءة النتائج.', 'For big work that is not urgent: the price, the limits, and reading the results.')
  ],
  challenge: B('خذ مهمة واحدة من مشروعك، واكتب صفحة واحدة لصاحب العمل: ماذا يخرج من الجهاز، ونتيجة القياس على ثلاثين حالة، وكلفة الشهر، ومتى يتدخل إنسان، وماذا يحدث حين يتعطل. إن بقي سؤال بلا جواب فهو عملك القادم.',
    'Take one task of your project, and write one page for the owner of the business: what leaves the computer, the result on thirty cases, the cost of a month, when a person steps in, and what happens when it fails. A question without an answer is your next piece of work.'),
  quiz: [
    Q(B('تريد أن يصنف النموذج رسالة فيها جوال واسم وعنوان. ما أول خطوة؟', 'A model shall sort a message with a phone, a name and an address in it. What is the first step?'), [B('تحذف ما لا يحتاجه التصنيف', 'Leave out what sorting does not need'), B('تشفر الرسالة كلها ثم ترسلها', 'Encrypt the whole message, and send it'), B('تطلب من النموذج ألا يحفظها', 'Ask the model not to keep it'), B('ترسلها ثم تحذف السجل عندك', 'Send it, and delete your own log')], B('ما لم يخرج لا يتسرب. والنموذج لا يفهم نصاً مشفراً، وطلبك منه ليس اتفاقاً مع الشركة.', 'What did not leave cannot leak. A model does not understand encrypted text, and asking it is no agreement with the company.')),
    Q(B('عاد في الرد `[PHONE_NUMBER]`، وأنت أرسلت `[PHONE_1]`. ماذا يفعل كودك؟', 'The reply has `[PHONE_NUMBER]` in it, and you sent `[PHONE_1]`. What does your code do?'), [B('يوقف الرسالة ويحولها إلى إنسان', 'It stops the message, and passes it to a person'), B('يبدلها بأول جوال في القاموس', 'It puts in the first phone of the dictionary'), B('يحذف العلامة ويرسل الباقي كما هو', 'It takes the mark out, and sends the rest as it is'), B('يرسلها، فالعميل سيفهم المقصود', 'It sends it; the customer will understand')], B('علامة لا تعرفها تعني أن النص ليس كما طلبت. والتخمين هنا قد يضع رقم شخص آخر.', 'A mark that you do not know means that the text is not what you asked for. A guess here can put in the number of somebody else.')),
    Q(B('النتيجة 100% على ثلاثين رسالة سهلة. ماذا تفعل قبل النشر؟', 'The result is 100% on thirty easy messages. What do you do before you publish?'), [B('تضيف حالات صعبة وتقيس', 'Add hard cases, and measure again'), B('تنشر، فلا نتيجة أعلى من هذه', 'Publish it; no result can be higher'), B('تطيل التعليمات لتثبت النتيجة', 'Make the instructions longer, to keep the result'), B('تقيس الثلاثين نفسها عشر مرات', 'Measure the same thirty ten times')], B('في تجربتنا أصاب النموذج نفسه 16 من 16 في السهل، و8 من 16 في الصعب.', 'In our trial, the same model got 16 of 16 easy ones right, and 8 of 16 hard ones.')),
    Q(B('عشرة آلاف رسالة قديمة تريد تصنيفها قبل نهاية الأسبوع. ما الأرخص بالنموذج نفسه؟', 'You want to sort ten thousand old messages by the end of the week. What is the cheapest way with the same model?'), [B('batch واحد', 'One batch'), B('عشرة خيوط معاً', 'Ten threads at once'), B('رسالة كل دقيقة', 'One message a minute'), B('محادثة واحدة طويلة', 'One long conversation')], B('نصف السعر، والنتيجة خلال يوم على الأكثر. والمحادثة الطويلة أغلى، لأن كل دور يرسل ما قبله.', 'Half the price, and the results within a day at most. The long conversation costs more, because each turn sends all that came before.')),
    Q(B('أي سبب يصلح لتحويل حالة إلى إنسان؟', 'Which reason is a good one for passing a case to a person?'), [B('رقم الطلب ليس في القاعدة', 'The order number is not in the database'), B('النموذج كتب أنه واثق 70%', 'The model wrote that it is 70% sure'), B('الرسالة أطول من المعتاد', 'The message is longer than usual'), B('مرت مئة رسالة منذ آخر مراجعة', 'A hundred messages passed since the last one')], B('حقيقة يفحصها كودك. أما ثقة النموذج فنص كتبه، لا قياس.', 'It is a fact that your code checks. How sure the model is, is a text that it wrote, and not a measurement.')),
    Q(B('الخدمة متوقفة. ماذا تكتب في صف الرسالة؟', 'The service is down. What do you write into the row of the message?'), [B('لا نوع، والسبب، وإلى إنسان', 'No kind, the reason, and to a person'), B('`question`، فهو النوع الأكثر', '`question`, because it is the most common kind'), B('لا شيء، وتُحذف من القائمة', 'Nothing, and it leaves the list'), B('آخر نوع أعاده النموذج', 'The last kind that the model returned')], B('قيمة افتراضية تخفي العطل، فتبدو البيانات سليمة وهي ليست كذلك.', 'A default hides the failure: the data looks fine, and it is not.')),
    T(B('16 رسالة، أصاب النموذج في 12. كم النسبة المئوية؟', '16 messages, and the model got 12 right. What is the percentage?'), ['75', '75%', '75 %'], B('12 ÷ 16 = 0.75. واكتب معها عدد الحالات دائماً: 75% من أربع حالات لا تعني الكثير.', '12 ÷ 16 = 0.75. Always write the number of cases with it: 75% of four cases does not mean much.')),
    T(B('نداء فيه 1,000,000 رمز داخل، بسعر 2 دولار للمليون. كم دولاراً في batch؟', 'A call with 1,000,000 tokens in, at 2 dollars for a million. How many dollars in a batch?'), ['1', '1 dollar', '$1', '1$', '1.00', '1.0'], B('النصف. والجواب يُحسب بسعره، وهو أعلى من سعر الداخل خمس مرات في هذه النماذج.', 'Half of it. The answer has its own price, which for these models is five times the price of what goes in.')),
    O(B('رتّب طريق تعديل في التعليمات حتى يصل إلى العمل.', 'Put in order the way of a change in the instructions, until it is at work.'), [B('تقيس التعليمات القديمة', 'Measure the old instructions'), B('تقرأ الأخطاء وتجد السبب', 'Read the mistakes, and find the reason'), B('تعدل شيئاً واحداً', 'Change one thing'), B('تقيس على المجموعة نفسها', 'Measure on the same set'), B('تقارن ما أصلح وما أفسد', 'Compare what it repaired and spoiled'), B('تنشر برقم إصدار جديد', 'Publish it with a new version number')], B('تعديل واحد في كل مرة، وإلا فلن تعرف أيها نفع. والرقم الجديد يظهر في كل صف.', 'One change at a time; otherwise you do not know which one helped. The new number appears in each row.'))
  ]
};
