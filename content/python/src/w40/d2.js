// Python week 40, day 2 — tools for a model: one for each question and not for each table, words that tell when and with what, answers that fit and say what is missing, hints about what a tool does, and the list as a promise.
// Checked 2027-01-01 with Python 3.14.10, mcp 2.4.1 and Ollama 0.40 with qwen2.5:3b (the 180 questions of measure.py). The hints and their defaults were read in the specification of 2026-07-28 on that day.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أدوات لنموذج، لا لمبرمج', 'Tools for a model, not for a programmer'),
  goal: B('تصمم أدوات يجد بها النموذج الجواب من أول مرة، وتقيس ذلك. تكتب الكلمات التي يحتاج إليها، وأجوبة قصيرة تقول ما ينقصها، وأخطاء تدل على الطريق. ثم تحفظ القائمة وعداً: ما يكسره تغيير يظهر قبل أن يشعر به أحد.',
        'You design tools with which a model finds the answer at once, and you measure it. You write the words that it needs, short answers that say what is missing in them, and errors that show the way. Then you keep the list as a promise: what a change breaks is seen before anybody feels it.'),
  learn: [
    L(B('أداة لكل سؤال، لا لكل جدول', 'A tool for each question, not for each table'),
      B('عندك قاعدة بيانات فيها خمسة جداول. أسرع خادم MCP تكتبه: أداة لكل جدول، `list_orders` و`get_order(id)` و`get_parcel(order_id)`. يعمل في الاختبار. ثم يسأل سامي: «أين طرد الطلبية A-1042؟».\n\nماذا يرى النموذج؟ يعرف `A-1042`. والأداة تريد `order_id`، وهو `501`، رقم لا يعرفه أحد خارج قاعدة البيانات. يجب أن يقرأ قائمة الطلبيات كلها ليجده، وفي المثال 22,000 حرف. أو يخمّن.\n\nقسنا ذلك: 12 سؤالاً من أسئلة المحل، ثلاث مرات لكل سؤال، مع نموذج صغير على حاسوبنا (`qwen2.5:3b`). البيانات نفسها، والنموذج نفسه، وتتغير قائمة الأدوات فقط:\n\n| القائمة | الأدوات | صحيح من 36 | كلمات جزئية (tokens) لكل سؤال |\n|---|---|---|---|\n| أداة لكل جدول | 8 | 7 | 853 |\n| أداة لكل سؤال، وصفها كلمتان | 3 | 26 | 531 |\n| الثلاث نفسها، بوصف واضح (الدرس 2) | 3 | 33 | 851 |\n\nوكيف كانت الأخطاء؟ عن سعر المطحنة استدعى النموذج `get_product(id=123)`. من أين جاء 123؟ من لا مكان. وعن `A-1042` أرسل `order_id=1042`، فلم يجد شيئاً، وقال للعميل: «ربما لم يُرسل الطرد بعد». والطرد في الرياض.\n\n**كيف تجد الأدوات الصحيحة؟** لا تنظر إلى الجداول. اكتب عشرين سؤالاً سمعتها هذا الشهر، واجمع المتشابه. لكل مجموعة أداة واحدة:\n\n- **تأخذ ما عند السائل**: رقم الطلبية المطبوع على الفاتورة، أو اسم العميلة.\n- **تعطي كل ما يلزم للجواب**: الحالة، والطرد، والمجموع، في مرة واحدة.\n- **تعمل الحساب عندك.** الجمع في SQL لا يخطئ.\n\nالنموذج الكبير كان سيجد الطريق مع القائمة الأولى أيضاً، بثلاث خطوات وآلاف الكلمات الجزئية. أنت تدفع ثمن ذلك في كل سؤال.',
        'You have a database with five tables. The MCP server that is written fastest has a tool for each table: `list_orders`, `get_order(id)`, `get_parcel(order_id)`. It works in the test. Then Sami asks: “Where is the parcel of order A-1042?”\n\nWhat does the model see? It knows `A-1042`. The tool wants an `order_id`, and this is `501`, a number that nobody knows outside of the database. To find it, the model has to read the list of all orders, in the example 22,000 characters. Or it guesses.\n\nWe measured this: 12 questions of the shop, three times each, with a small model on our own computer (`qwen2.5:3b`). The data is the same, the model is the same, and only the list of tools changes:\n\n| The list | Tools | Right, of 36 | Tokens for each question |\n|---|---|---|---|\n| a tool for each table | 8 | 7 | 853 |\n| a tool for each question, described in two words | 3 | 26 | 531 |\n| the same three, with clear words (lesson 2) | 3 | 33 | 851 |\n\nAnd what were the mistakes like? About the price of the grinder the model called `get_product(id=123)`. Where does 123 come from? From nowhere. About `A-1042` it sent `order_id=1042`, found nothing, and told the customer: “Maybe it has not been sent yet.” The parcel is in Riyadh.\n\n**How do you find the right tools?** Do not look at the tables. Write down twenty questions that you heard this month, and put those together that are alike. Each group gets one tool, and this tool\n\n- **takes what the one who asks has**: the order number that is printed on the invoice, or the name of the customer.\n- **gives all that the answer needs**: the status, the parcel and the total, at once.\n- **does the sums on your side.** An addition in SQL makes no mistakes.\n\nA large model would have found its way with the first list, too, in three steps and with thousands of tokens. You pay for this with each question.'),
      `import json

NAMES = ["Reem", "Fahad", "Maha", "Salman", "Noura", "Yousef", "Laila", "Hassan"]
customers = [{"id": 11 + n, "name": f"{NAMES[n % 8]} {n}", "phone": f"05500{n:05}"} for n in range(200)]
orders = [{"id": 501 + n, "number": f"A-{1042 + n}", "customer_id": 11 + n * 7 % 200, "status": "shipped"} for n in range(300)]
parcels = {order["id"]: {"carrier": "SMSA", "place": "Riyadh", "due": "2027-01-03"} for order in orders}


def call(name, result):
    """What goes back to the model. It has to read all of this."""
    text = json.dumps(result)
    print(f"  {name:26}{len(text):7,} characters   {text[:46]}…")
    return len(text)


print("tools that mirror the tables: where is the parcel of A-1050?")
read = call("list_orders()", orders)                                    # the model knows A-1050, and the table wants 509
inner = next(order["id"] for order in orders if order["number"] == "A-1050")
read += call(f"get_parcel(order_id={inner})", parcels[inner])
print(f"  2 calls, {read:,} characters")


def find_order(number):
    order = next(order for order in orders if order["number"] == number)
    customer = next(one for one in customers if one["id"] == order["customer_id"])
    return {"number": number, "customer": customer["name"], "status": order["status"], "parcel": parcels[order["id"]]}


print("a tool for the question:")
print(f"  1 call, {call('find_order(A-1050)', find_order('A-1050')):,} characters")`,
      B('ولّدت سارة الأدوات من واجهة الـ API آلياً: 64 أداة في دقيقة. لم تعد هناك أداة ناقصة، ولم يعد النموذج يجد الصحيحة. وقبل أن تُكتب أول كلمة من السؤال، كان كل طلب يحمل 64 وصفاً.', 'Sara made the tools out of the API by a program: 64 tools in one minute. No tool was missing any more, and the model no longer found the right one. And before the first word of the question, each request carried 64 descriptions.'), { run: 1 }),
    L(B('الكلمات التي يقرؤها النموذج', 'The words that the model reads'),
      B('زميل جديد يستطيع أن يسأل: «ماذا تقصد بالحالة؟». النموذج لا يرى إلا ما كتبته، ثم يبدأ. فاكتب له ما كنت ستقوله لذلك الزميل:\n\n1. **ماذا تعطي الأداة؟** «كل شيء عن طلبية واحدة، وأين طردها»، لا `Get order`.\n2. **متى أستعملها، ومتى الأخرى؟** «استعملها إذا كان معك رقم طلبية». هذه الجملة تفرّق بين `find_order` و`find_orders`.\n3. **كيف يبدو المعطى؟** `such as A-1042`. مثال واحد أفضل من تعريف.\n4. **وماذا يعني ألا أكتبه؟** `leave it out for every status`.\n\n**والقائمة المغلقة (closed list) أفضل من كل وصف.** إذا كانت الحالات أربعاً، فاكتبها في `enum`. بعدها لا يحتاج أحد إلى تخمين: `sent` أم `shipped` أم «في الطريق»؟ وفي بايثون هي `Literal["new", "shipped"]`، والمكتبة تكتب الباقي.\n\nماذا أعطت الكلمات في قياسنا؟ الأدوات الثلاث بوصف من كلمتين: 26 من 36. والأدوات نفسها بوصف واضح: 33. لم يتغير في الكود سطر. في السابق كان السؤال «ماذا اشترت مها؟» يذهب إلى `find_product(name="Maha")`، لأن كلمة `Find product` لا تقول أكثر.\n\nوللوضوح ثمن: 851 كلمة جزئية لكل سؤال بدل 531. مع Claude Opus 5.6 (4 دولارات للمليون) هذا نحو 1.3 دولار لكل ألف سؤال، وأقل من ذلك مع الذاكرة المؤقتة. اكتب ما يلزم، واحذف القصص.\n\nالمثال يفحص القائمة بلا نموذج: يجد ما لا يمكن للنموذج أن يعرفه. ضعه في اختباراتك. وهو لا يقول إن الوصف **جيد**، فهذا يقوله القياس وحده، و`measure.py` تحت الدروس يقيس قائمتك أنت.',
        'A new colleague can ask: “What do you mean by status?” A model sees only what you have written, and then it begins. So write down what you would have told that colleague:\n\n1. **What does the tool give?** “All about one order, and where its parcel is”, and not `Get order`.\n2. **When do I use it, and when the other one?** “Use it when you have an order number.” This sentence tells `find_order` from `find_orders`.\n3. **What does an argument look like?** `such as A-1042`. One example is better than a definition.\n4. **And what does it mean if I leave it out?** `leave it out for every status`.\n\n**And a closed list is better than any description.** If there are four kinds of status, write them into `enum`. Then nobody has to guess any more: is it `sent`, `shipped`, or “on its way”? In Python this is `Literal["new", "shipped"]`, and the library writes the rest.\n\nWhat did the words do in our measurement? The three tools described in two words: 26 of 36. The same tools with clear words: 33. Not one line of the code had changed. Before, “What did Maha buy?” went to `find_product(name="Maha")`, as the words `Find product` do not say any more than that.\n\nClear words have a price: 851 tokens for each question in place of 531. With Claude Opus 5.6 (4 dollars for a million) this is about 1.3 dollars for a thousand questions, and less with the cache. Write what is needed, and leave out the stories.\n\nThe example checks a list without a model: it finds what a model cannot know. Put it into your tests. It does not say that the words are **good**. Only a measurement says that, and `measure.py` below the lessons can measure your own list.'),
      `import re


def complaints(tool):
    """What a model cannot know from this entry, and we can."""
    found, fields = [], tool["inputSchema"].get("properties", {})
    if len(tool["description"].split()) < 6:
        found.append("the description is only the name once more")
    for name, rule in fields.items():
        if name == "id" or (name.endswith("_id") and rule["type"] == "integer"):
            found.append(f"{name}: a number from our database. Where should the model have it from?")
        elif rule["type"] == "string" and "enum" not in rule and not re.search(r"such as|YYYY", rule.get("description", "")):
            found.append(f"{name}: any text at all? Give an example, or a closed list")
    return found


tools = [
    {"name": "get_parcel", "description": "Get parcel", "inputSchema": {"properties": {"order_id": {"type": "integer"}}}},
    {"name": "find_orders", "description": "The orders of a customer or with one status, the newest first.",
     "inputSchema": {"properties": {"customer": {"type": "string", "description": "such as Reem"}, "status": {"type": "string"}}}},
    {"name": "find_order", "description": "All about one order, and where its parcel is. Use it when you have an order number.",
     "inputSchema": {"properties": {"number": {"type": "string", "description": "such as A-1042"}}}},
]
for tool in tools:
    print(tool["name"])
    for line in complaints(tool) or ["fine"]:
        print("   ", line)`,
      B('كتب عمر في الوصف: «لا تستعمل هذه الأداة للطلبيات الملغاة أبداً!!! مهم جداً!!!». لم يعد النموذج يستعملها لأي طلبية. قل ما تفعله الأداة ومتى، بهدوء. أما المنع الحقيقي فمكانه الكود.', 'Omar wrote into the description: “NEVER use this for cancelled orders!!! VERY IMPORTANT!!!” The model then used it for no order at all. Say calmly what the tool does, and when. What is really forbidden has its place in the code.'), { run: 1 }),
    L(B('أجوبة تكفي وتقول ما ينقص', 'Answers that fit, and say what is missing'),
      B('يقرأ النموذج كل ما ترسله، ولا يقرأ غيره. من هنا ثلاث قواعد:\n\n**1. لا ترسل كل شيء، ولا تقطع في صمت.** «كم طلبية جديدة؟» في المثال: القائمة كلها 23,000 حرف. وأول عشرين فقط: يقول النموذج «20 طلبية جديدة»، وهي 400. لم يكذب، فهذا ما رآه. الجواب الأمين: العشرون، ومعها `found: 400` والمجموع من SQL، وجملة تقول كيف يحصل على أقل.\n\n**2. الخطأ يقول ماذا أفعل الآن.** في القياس سأل السؤال «متى يصل طرد ريم؟» عن اسم، فاستدعى النموذج `find_order(customer="Reem")`. جرّبنا ثلاثة أجوبة على هذا السؤال وحده، ثلاث مرات لكل منها:\n\n| الجواب | كم مرة وصل إلى الجواب |\n|---|---|\n| `error: bad request` | 0 من 3 |\n| «لم تُنفّذ. خطأ أو ناقص: customer, number» | 0 من 3 |\n| «`find_order` تأخذ `number`. و`find_orders` تأخذ `customer`. استدعِ الصحيحة الآن» | 2 من 3 |\n\nأن تقول ما الخطأ لم يكفِ. تسعة أسئلة عدد قليل، فلا تبنِ عليه رقماً. لكن انظر إلى الجملتين: الثانية تصف، والثالثة تدل على الطريق.\n\n**3. احذر ما يُبتلع في صمت.** كتب النموذج `state="shipped"`، واسم المعطى `status`. جرّبنا مكتبة `mcp` 2.4.1: المعطى الذي لا تعرفه تتجاهله. وبما أن `status` اختياري، رجعت **كل** الطلبيات، بلا خطأ. هذا أخطر خطأ في اليوم: جواب صحيح عن سؤال آخر. الدواء في `shop.py` سطران: إذا لم يصل شيء مما نعرفه، فقل ذلك.\n\n**وللبرامج جواب آخر.** تحمل النتيجة `content`، وهو نص للنموذج، و`structuredContent`، وهو بيانات للبرنامج، وشكلها في `outputSchema`. إذا أعطت دالتك نموذج pydantic، كتبت المكتبة الاثنين. وضع الوحدة في الاسم: `total_sar`، لا `total`.',
        'A model reads all that you send, and nothing else. Three rules come from this:\n\n**1. Do not send everything, and do not cut in silence.** “How many orders are new?” In the example the whole list has 23,000 characters. With only the first twenty the model says “20 orders are new”, and there are 400. It did not lie: this is what it saw. The honest answer is the twenty, with `found: 400` and the sum out of SQL, and a sentence that says how to get fewer.\n\n**2. An error says what to do now.** In our measurement the question “When will the parcel of Reem arrive?” has a name in it, and the model called `find_order(customer="Reem")`. For this one question we tried three answers, three times each:\n\n| The answer | How often it got there |\n|---|---|\n| `error: bad request` | 0 of 3 |\n| “was not done. Wrong or missing: customer, number” | 0 of 3 |\n| “`find_order` takes `number`. `find_orders` takes `customer`. Call the right one now” | 2 of 3 |\n\nTo say what is wrong was not enough. Nine questions are few, so do not build a number on them. But look at the two sentences: the second one describes, and the third one shows the way.\n\n**3. Look out for what is swallowed in silence.** The model wrote `state="shipped"`, and the argument is called `status`. We tried it with the library `mcp` 2.4.1: an argument that it does not know is passed over. As `status` can be left out, **all** orders came back, without an error. This is the most dangerous mistake of the day: a right answer to another question. The remedy in `shop.py` takes two lines: if nothing has arrived that we know, say so.\n\n**And there is another answer for programs.** A result has `content`, a text for the model, and `structuredContent`, data for the program, and their shape stands in `outputSchema`. If your function gives back a pydantic model, the library writes both. And put the unit into the name: `total_sar`, and not `total`.'),
      `import json

orders = [{"number": f"A-{1000 + n}", "status": "new" if n % 3 else "shipped", "total_sar": 90.0 + n} for n in range(600)]


def first_twenty(status):
    return [order for order in orders if order["status"] == status][:20]


def honest(status, most=20):
    """The same twenty, and what the model has to know about them."""
    found = [order for order in orders if order["status"] == status]
    return {"orders": found[:most], "shown": len(found[:most]), "found": len(found), "total_sar": sum(order["total_sar"] for order in found)} | (
        {"note": f"These are {most} of {len(found)}. The sums are for all of them. For fewer, give a day or a customer"} if len(found) > most else {})


def model(result):
    """Played: it says what stands there."""
    if isinstance(result, list):
        return f"{len(result)} orders are new, for {sum(order['total_sar'] for order in result):,.2f} SAR."
    return f"{result['found']} orders are new, for {result['total_sar']:,.2f} SAR."


print("How many orders are new, and for how much?\\n")
everything = [order for order in orders if order["status"] == "new"]
for name, result in {"everything": everything, "first_twenty": first_twenty("new"), "honest": honest("new")}.items():
    print(f"{name:13}{len(json.dumps(result)):7,} characters   {model(result)}")
print("\\nThe note:", honest("new")["note"])


def find_orders(**given):
    """As a library does it: what it knows is checked, and a word that it does not know is passed over in silence."""
    status = given.get("status", "")
    return len([order for order in orders if status in order["status"]])


print("\\nHow many orders are shipped?")
print("  find_orders(status='shipped')", find_orders(status="shipped"))
print("  find_orders(state='shipped') ", find_orders(state="shipped"), "<- all orders, and no error")`,
      B('سألت هدى كلود: «كم بعنا في ديسمبر؟». قال رقماً، وكتبته في تقريرها. كانت الأداة تعطي أول مئة فاتورة، ولا تقول ذلك. الرقم كان صحيحاً لمئة فاتورة، وفي ديسمبر كانت هناك 740.', 'Huda asked Claude: “How much did we sell in December?” It named a number, and Huda put it into the report. The tool gave the first hundred invoices, and did not say so. The number was right for a hundred invoices, and in December there were 740.'), { run: 1 }),
    L(B('قبل أن تعمل الأداة', 'Before a tool acts'),
      B('قراءة طلبية لا تضر أحداً. ورد المال يضر إذا كان خطأ، أو إذا حدث مرتين. كيف يعرف العميل الفرق؟ تقول له الأداة في `annotations`:\n\n| الإشارة | معناها | وإذا لم تُكتب |\n|---|---|---|\n| `readOnlyHint` | لا تغيّر شيئاً | `false` |\n| `destructiveHint` | قد تمحو شيئاً أو تغيّره | `true` |\n| `idempotentHint` | مرتان مثل مرة واحدة | `false` |\n| `openWorldHint` | تتكلم مع عالم خارج محلنا | `true` |\n\nانظر إلى العمود الأخير: من لا يقول شيئاً يُعامل كأنه أخطر ما يكون. فإذا لم تكتب `readOnlyHint` لأدوات القراءة، فقد يسأل العميل هدى قبل كل بحث، وبعد يومين تضغط «نعم» بلا قراءة.\n\n**والإشارة الثالثة تجيب عن سؤال صعب.** أُرسل الطلب، ثم انقطع الاتصال. هل عملت الأداة؟ لا أحد يعرف. فهل يعيد العميل الطلب؟ نعم للقراءة. ونعم لـ `set_status("A-1042", "shipped")`، فالحالة بعد مرتين هي نفسها. ولا لـ `refund`: مرتان مالان. غداً تجعل `refund` نفسها آمنة.\n\n**وهي إشارات، لا أقفال.** ثلاث نتائج:\n\n- **من خادم لا تعرفه، لا تصدّق شيئاً منها.** المواصفة تقول ذلك للعملاء صراحة. من يريد أن يخدعك يكتب `readOnlyHint: true` أول شيء.\n- **في خادمك أنت لا تحمي شيئاً.** الإذن يُفحص في الكود، في كل استدعاء (اليوم 5).\n- **وهي وعد.** أداة تقول «للقراءة فقط» ثم تكتب «آخر من سأل» في الجدول: هذا كذب صغير. فهل يضر؟ اسأل نفسك: لو استُدعيت مئة مرة بلا أن يُسأل أحد، هل أغضب؟',
        'To read an order does no harm to anybody. To give money back does harm if it is wrong, or if it happens twice. How does a client know the difference? The tool tells it, in `annotations`:\n\n| The hint | What it means | And if it is not there |\n|---|---|---|\n| `readOnlyHint` | changes nothing | `false` |\n| `destructiveHint` | may delete or change something | `true` |\n| `idempotentHint` | twice is the same as once | `false` |\n| `openWorldHint` | talks to a world outside of our shop | `true` |\n\nLook at the last column: who says nothing is treated as if it were the most dangerous kind. If you do not write `readOnlyHint` for the tools that read, the client may ask Huda before each search, and two days later Huda presses “yes” without reading.\n\n**The third hint answers a difficult question.** The request was sent, and then the line broke. Did the tool run? Nobody knows. So does the client send it again? Yes for reading. Yes for `set_status("A-1042", "shipped")`, as the status is the same after two times. And no for `refund`: two times are two sums of money. Tomorrow you will make `refund` itself safe.\n\n**They are hints, and no locks.** Three things follow:\n\n- **From a server that you do not know, believe none of them.** The specification tells this to clients in so many words. Whoever wants to trick you will write `readOnlyHint: true` first of all.\n- **In your own server they protect nothing.** Whether somebody may do this is checked in the code, on each call (day 5).\n- **And they are a promise.** A tool that says “only for reading”, and then writes “who asked last” into a table, tells a small lie. Does it matter? Ask yourself: if it were called a hundred times and no person was asked, would I be angry?'),
      `DEFAULT = {"readOnlyHint": False, "destructiveHint": True, "idempotentHint": False}


def decide(tool, trusted):
    """What a careful client does with a tool. Of a server that we do not trust, we believe nothing."""
    says = DEFAULT | (tool.get("annotations", {}) if trusted else {})
    ask = "runs" if says["readOnlyHint"] else "asks a person, and warns" if says["destructiveHint"] else "asks a person"
    again = "yes" if says["readOnlyHint"] or says["idempotentHint"] else "no"
    return ask, again


tools = [
    {"name": "find_order", "annotations": {"readOnlyHint": True}},
    {"name": "add_note", "annotations": {"readOnlyHint": False, "destructiveHint": False}},
    {"name": "set_status", "annotations": {"readOnlyHint": False, "destructiveHint": True, "idempotentHint": True}},
    {"name": "refund"},                                                    # says nothing about itself
]
for trusted in (True, False):
    print("our own server" if trusted else "\\nthe same list, from a server that we do not know")
    print(f"  {'tool':12}{'before the call':27}the reply was lost: call it again?")
    for tool in tools:
        ask, again = decide(tool, trusted)
        print(f"  {tool['name']:12}{ask:27}{again}")`,
      B('كانت الأداة `check_address` للقراءة فقط. ثم أضاف أحدهم سطراً: إذا كان العنوان ناقصاً، فأرسل رسالة للعميل. بقيت الإشارة كما هي. في ليلة واحدة سأل وكيل عن 300 عنوان، ولم يسأل أحداً، وأُرسلت 90 رسالة.', 'The tool `check_address` was for reading only. Then somebody added a line: if the address is not complete, send a message to the customer. The hint stayed as it was. In one night an agent checked 300 addresses, asked nobody, and 90 messages were sent.'), { run: 1 }),
    L(B('القائمة وعد', 'The list is a promise'),
      B('غيّرت اسم معطى من `status` إلى `state`. عندك كل الاختبارات خضراء. لكن سير العمل في n8n فيه `status` مكتوبة باليد، وعند سامي ملف تعليمات يذكر الأداة باسمها القديم. كسرت شيئاً لا تراه.\n\n**ما يراه الآخرون من خادمك اسمه السطح العام (public surface).** هو أسماء الأدوات، ومعطياتها، وما في القوائم المغلقة، وشكل الجواب. ولكل تغيير فيه وزن:\n\n| التغيير | الوزن |\n|---|---|\n| أداة جديدة، معطى اختياري جديد، قيمة جديدة مسموحة، حقل جديد في الجواب | لا يشعر به أحد |\n| حذف أداة أو معطى أو قيمة، معطى مطلوب جديد، نوع آخر، حقل ناقص في الجواب | **يكسر** |\n| كلمات أخرى في الوصف | لا خطأ في أي مكان، لكن النموذج يختار بطريقة أخرى: **قس من جديد** |\n\nالسطر الثالث خاص بعالم النماذج. في كل مكان آخر يستطيع المرء أن يحسّن التوثيق بلا خوف. أما هنا فالوصف جزء من البرنامج.\n\n`surface.py` تحت الدروس يحفظ القائمة في `tools.json`، وهذا الملف في git. يشغّل خادمك، ويسأله عن قائمته، ويقارن. ما يكسر يجعل الاختبارات حمراء. ومن يريد التغيير حقاً يكتب `--write`، فيظهر في المراجعة سطر واضح: هذا الوعد تغير.\n\n**وكيف تزيل شيئاً؟** في ثلاث خطوات، ولا تحذف واحدة منها:\n\n1. **أضف** الجديد بجانب القديم: `find_product` و`stock` معاً.\n2. **أعلن** (to announce) في وصف القديم، لأن النموذج يقرؤه: `Going away on 2027-03-01. Use find_product instead.` واكتب في السجل من ما زال يستدعيه.\n3. **احذف** حين يصمت السجل، لا حين يأتي التاريخ وحده.\n\n**وانتبه إلى الترتيب في الذاكرة:** قد يحتفظ العميل بالقائمة طوال `ttlMs`. فبعد كل نشر يبقى هناك من يعمل بالقائمة القديمة. لهذا أيضاً لا يُحذف شيء في اليوم نفسه.',
        'You changed the name of an argument from `status` to `state`. All your tests are green. But the workflow in n8n has `status` written into it by hand, and Sami has a file with instructions that calls the tool by its old name. You have broken something that you cannot see.\n\n**What others can see of your server is its public surface.** These are the names of the tools, their arguments, what stands in the closed lists, and the shape of the answer. Each change of it has a weight:\n\n| The change | Its weight |\n|---|---|\n| a new tool, a new argument that can be left out, one more value that is allowed, one more field in the answer | nobody feels it |\n| a tool, an argument or a value is gone, a new argument is required, another type, a field is missing in the answer | it **breaks** |\n| other words in a description | no error anywhere, but the model chooses in another way: **measure again** |\n\nThe third line belongs to the world of models. Everywhere else you can make the documentation better without fear. Here the description is a part of the program.\n\n`surface.py` below the lessons keeps the list in `tools.json`, and this file is in git. It starts your server, asks for its list, and compares. What breaks turns the tests red. Whoever really wants the change writes `--write`, and then the review has a clear line in it: this promise has changed.\n\n**And how do you take something away?** In three steps, and you leave none of them out:\n\n1. **Add** the new one next to the old one: `find_product` and `stock` together.\n2. **Announce** it in the description of the old one, as the model reads that: `Going away on 2027-03-01. Use find_product instead.` And write into the log who still calls it.\n3. **Remove** it when the log has gone silent, and not only because the date has come.\n\n**And mind the cache:** a client may keep the list for as long as `ttlMs` says. So after each new version there are some who still work with the old list. This is one more reason why nothing goes away on the same day.'),
      `def changes(old, new):
    """Each difference between two lists of tools, and who will feel it."""
    found = [("BREAKS", f"{name} is gone") for name in old if name not in new] + [("fine", f"{name} is new") for name in new if name not in old]
    for name in old.keys() & new.keys():
        was, now = old[name]["inputSchema"], new[name]["inputSchema"]
        before, after = was["properties"], now["properties"]
        found += [("BREAKS", f"{name}: {field} is gone") for field in before if field not in after]
        for field, rule in after.items():
            needed = field in now.get("required", []) and field not in was.get("required", [])
            if field not in before:
                found.append(("BREAKS", f"{name}: {field} is new, and required") if needed else ("fine", f"{name}: {field} is new, and can be left out"))
                continue
            if needed:
                found.append(("BREAKS", f"{name}: {field} is required now"))
            if rule["type"] != before[field]["type"]:
                found.append(("BREAKS", f"{name}: {field} was {before[field]['type']}, and is {rule['type']}"))
            if "enum" in rule and "enum" not in before[field]:
                found.append(("BREAKS", f"{name}: {field} is a closed list now"))
            if gone := set(before[field].get("enum", [])) - set(rule.get("enum", before[field].get("enum", []))):
                found.append(("BREAKS", f"{name}: {field} can no longer be {', '.join(sorted(gone))}"))
        if old[name]["description"] != new[name]["description"]:
            found.append(("MEASURE", f"{name}: other words. Models will choose in another way"))
    return sorted(found)


def tool(about, required=(), **fields):
    return {"description": about, "inputSchema": {"properties": fields, "required": list(required)}}


text = {"type": "string"}
old = {"find_order": tool("All about one order.", ["number"], number=text),
       "find_orders": tool("Orders with one status.", ["status"], status=text | {"enum": ["new", "shipped", "returned"]}),
       "stock": tool("Pieces in stock.", ["product"], product=text)}
new = {"find_order": tool("All about one order, and where its parcel is.", ["number"], number=text),
       "find_orders": tool("Orders with one status.", ["status", "since"], status=text | {"enum": ["new", "shipped"]}, since=text, most={"type": "integer"}),
       "find_product": tool("Price and stock of a product.", ["name"], name=text)}
for weight, what in changes(old, new):
    print(f"{weight:8} {what}")`,
      B('حسّنت سارة وصف أداة واحدة: «ابحث عن أي شيء في المحل». صار أجمل، ومرت الاختبارات كلها. من ذلك اليوم ذهبت إليها نصف الأسئلة التي كانت للأدوات الأخرى. وصف أداة واحدة يغيّر ما يحدث لجيرانها.', 'Sara made the description of one tool better: “Search for anything in the shop”. It was nicer, and all tests passed. From that day on half of the questions that belonged to the other tools went to this one. The words of one tool change what happens to its neighbours.'), { run: 1 })
  ],
  practice: [
    P('اكتب عشرين سؤالاً سُئلت عنها في عملك هذا الشهر. اجمع المتشابه، وأعطِ كل مجموعة اسم أداة واحدة.', 'Write down twenty questions that you were asked at work this month. Put those together that are alike, and give each group the name of one tool.', 'من ثلاث إلى سبع مجموعات. وبجانب كل اسم: ماذا يكون عند السائل، وماذا يجب أن يكون في الجواب.', 'Three to seven groups. And next to each name: what the one who asks has in hand, and what has to be in the answer.'),
    P('شغّل `measure.py qwen2.5:3b 1 -v` إذا كان عندك Ollama. ثم غيّر وصفاً واحداً في `CLEAR` إلى الأسوأ، وشغّله من جديد.', 'Run `measure.py qwen2.5:3b 1 -v` if you have Ollama. Then make one description in `CLEAR` worse, and run it again.', 'خمسة أسطر في النهاية، والأول أسوأها بفارق كبير. واقرأ الأسئلة التي انقلبت، لا الرقم وحده: سؤال واحد في كل مرة قد يكون صدفة.', 'Five lines at the end, and the first one is the worst by far. And read the questions that have turned over, and not only the number: one question more or less can be chance.'),
    P('أضف فحص المثال الثاني إلى اختبارات خادمك من الأسبوع 23.', 'Put the check of the second example into the tests of your server of week 23.', 'اكتب كل شكوى وجدها، وأصلحها، أو اكتب لماذا هي مقصودة.', 'Write down each complaint that it found. Repair it, or write down why it is meant to be so.'),
    P('شغّل `shop.py` مع عميل، واستدعِ `find_orders(name="Reem")`. ثم احذف السطرين اللذين يفحصان ذلك، وأعد المحاولة.', 'Run `shop.py` with a client, and call `find_orders(name="Reem")`. Then take out the two lines that look for this, and try again.', 'أولاً جملة تقول إن شيئاً معروفاً لم يصل. ثم ثلاث طلبيات، وواحدة منها لفهد.', 'First a sentence that nothing arrived that it knows. Then three orders, and one of them belongs to Fahad.'),
    P('اكتب الإشارات الأربع لكل أداة في خادمك، ومعها السؤال: لو استُدعيت مئة مرة في ليلة بلا إذن، ماذا يحدث؟', 'Write down the four hints for each tool of your server, and next to it: if it were called a hundred times in one night and nobody was asked, what would happen?', 'أداة واحدة على الأقل تغيّر فيها رأيك. وإذا كانت كلها للقراءة، فاكتب ماذا تسجل كل واحدة منها.', 'At least one tool about which you changed your mind. If all of them only read, write down what each of them puts into a log.'),
    P('احفظ قائمة خادمك بـ `surface.py`، ثم غيّر اسم معطى، واحذف قيمة، وأضف أداة.', 'Keep the list of your server with `surface.py`. Then rename an argument, take away a value, and add a tool.', '`BREAKS` مرتين على الأقل، و`fine` للأداة الجديدة، وينتهي البرنامج بـ 1. والاسم الجديد نفسه يظهر في سطر ثان.', '`BREAKS` at least twice, `fine` for the new tool, and the program ends with 1. The new name itself is in a line of its own.')
  ],
  drills: [
    D(B('اكتب `answer(rows, most)`: تعطي قاموساً فيه `rows` (أول `most` فقط)، و`found` (كم وُجد حقاً)، و`total_sar` (مجموع `total_sar` لكل ما وُجد). وإذا قُطع شيء فقط، ففيه `note` أيضاً: `20 of 400 are shown`.', 'Write `answer(rows, most)`: it gives a dictionary with `rows` (only the first `most`), `found` (how many there really are), and `total_sar` (the sum of `total_sar` of all that were found). Only if something was cut off, there is also a `note`: `20 of 400 are shown`.'),
      `def answer(rows, most=20):
    ...`,
      { test: `rows = [{"number": n, "total_sar": 10.5} for n in range(400)]
a = answer(rows)
assert len(a["rows"]) == 20 and a["rows"][0]["number"] == 0
assert a["found"] == 400 and a["total_sar"] == 4200.0 and a["note"] == "20 of 400 are shown"
b = answer(rows[:20])
assert b["found"] == 20 and b["total_sar"] == 210.0 and "note" not in b
assert answer(rows[:3], 2)["note"] == "2 of 3 are shown"
assert answer([]) == {"rows": [], "found": 0, "total_sar": 0} and len(rows) == 400` },
      [B('احسب المجموع والعدد من `rows` كلها، قبل القطع.', 'Work out the sum and the number from all `rows`, before you cut.'), B('`if len(rows) > most:` هو السؤال، لا `>=`.', '`if len(rows) > most:` is the question, and not `>=`.')],
      `def answer(rows, most=20):
    result = {"rows": rows[:most], "found": len(rows), "total_sar": sum(row["total_sar"] for row in rows)}
    if len(rows) > most:
        result["note"] = f"{most} of {len(rows)} are shown"
    return result`),
    D(B('اكتب `entry(name, about, optional=(), **fields)`: تبني مدخل أداة. الحقل نص مثل `"such as A-1042"` يصبح `type: string` مع `description`. والحقل قائمة يصبح `type: string` مع `enum`. وفي `required` كل ما ليس في `optional`، بالترتيب المكتوب. و`additionalProperties` هي `False`.', 'Write `entry(name, about, optional=(), **fields)`: it builds the entry of a tool. A field that is a text such as `"such as A-1042"` becomes `type: string` with a `description`. A field that is a list becomes `type: string` with an `enum`. In `required` there is all that is not in `optional`, in the order in which it is written. And `additionalProperties` is `False`.'),
      `def entry(name, about, optional=(), **fields):
    ...`,
      { test: `a = entry("find_orders", "Orders of a customer.", ["status"], customer="such as Reem", status=["new", "shipped"])
assert a["name"] == "find_orders" and a["description"] == "Orders of a customer."
s = a["inputSchema"]
assert s["type"] == "object" and s["additionalProperties"] is False and s["required"] == ["customer"]
assert s["properties"] == {"customer": {"type": "string", "description": "such as Reem"}, "status": {"type": "string", "enum": ["new", "shipped"]}}
b = entry("today", "What was sold today.")["inputSchema"]
assert b["properties"] == {} and b["required"] == []
assert entry("x", "y", b="1", a="2")["inputSchema"]["required"] == ["b", "a"]` },
      [B('`isinstance(rule, list)` يفرّق بين الحالتين.', '`isinstance(rule, list)` tells the two cases apart.'), B('`**fields` قاموس، ويحفظ الترتيب الذي كُتب به.', '`**fields` is a dictionary, and it keeps the order in which it was written.')],
      `def entry(name, about, optional=(), **fields):
    properties = {field: {"type": "string", "enum": rule} if isinstance(rule, list) else {"type": "string", "description": rule} for field, rule in fields.items()}
    return {"name": name, "description": about, "inputSchema": {
        "type": "object", "properties": properties, "required": [field for field in fields if field not in optional], "additionalProperties": False}}`),
    D(B('اكتب `advice(tools, name, values)`: استدعى النموذج أداة بمعطى لا تعرفه. `tools` قاموس من اسم الأداة إلى أسماء معطياتها. أعطِ جملة لكل معطى غريب، بترتيب المعطيات: `find_order has no customer. find_orders takes customer.` وإذا لم تأخذه أي أداة: `find_order has no color. It takes number.` ولا شيء غريب: نص فارغ.', 'Write `advice(tools, name, values)`: a model called a tool with an argument that the tool does not have. `tools` is a dictionary from the name of a tool to the names of its arguments. Give a sentence for each strange argument, in the order of the values: `find_order has no customer. find_orders takes customer.` If no tool takes it: `find_order has no color. It takes number.` Nothing strange: an empty text.'),
      `def advice(tools, name, values):
    ...`,
      { test: `tools = {"find_order": ["number"], "find_orders": ["customer", "status"], "history": ["customer", "year"]}
assert advice(tools, "find_order", {"number": "A-1"}) == ""
assert advice(tools, "find_orders", {"number": "A-1"}) == "find_orders has no number. find_order takes number."
assert advice(tools, "find_order", {"customer": "Reem"}) == "find_order has no customer. find_orders, history takes customer."
assert advice(tools, "find_order", {"color": "red"}) == "find_order has no color. It takes number."
assert advice(tools, "history", {"status": "new", "color": "red"}) == "history has no status. find_orders takes status. history has no color. It takes customer, year." ` },
      [B('لكل معطى غريب: اجمع أولاً الأدوات التي تأخذه.', 'For each strange argument: first collect the tools that take it.'), B('`" ".join(...)` بين الجمل، فتكون القائمة الفارغة نصاً فارغاً.', '`" ".join(...)` between the sentences, so an empty list is an empty text.')],
      `def advice(tools, name, values):
    said = []
    for field in values:
        if field in tools[name]:
            continue
        others = [other for other, fields in tools.items() if field in fields]
        way = f"{', '.join(others)} takes {field}." if others else f"It takes {', '.join(tools[name])}."
        said.append(f"{name} has no {field}. {way}")
    return " ".join(said)`),
    D(B('اكتب `doubts(tools)`: تعطي قائمة أسماء الأدوات التي لا تتفق إشاراتها مع أسمائها، بالترتيب. الأولى: اسمها يبدأ بـ `delete_` أو `send_` أو `refund` أو `set_`، وفيها `readOnlyHint` هي `True`. والثانية: اسمها يبدأ بـ `find_` أو `list_`، وليس فيها ذلك.', 'Write `doubts(tools)`: it gives the names of the tools whose hints do not go with their names, in order. The first kind: the name begins with `delete_`, `send_`, `refund` or `set_`, and its `readOnlyHint` is `True`. The second kind: the name begins with `find_` or `list_`, and it does not have this.'),
      `def doubts(tools):
    ...`,
      { test: `look, act = {"readOnlyHint": True}, {"readOnlyHint": False}
t = lambda name, hints=None: {"name": name} | ({"annotations": hints} if hints is not None else {})
assert doubts([t("find_order", look), t("refund", act), t("delete_note"), t("stock")]) == []
assert doubts([t("send_mail", look), t("find_order"), t("set_status", act), t("list_orders", {}), t("refund_order", look)]) == ["send_mail", "find_order", "list_orders", "refund_order"]
assert doubts([t("find_x", act), t("stock", look), t("resend_", look)]) == ["find_x"] and doubts([]) == []` },
      [B('`startswith` تأخذ مجموعة (tuple) من البدايات.', '`startswith` takes a tuple of beginnings.'), B('`tool.get("annotations", {}).get("readOnlyHint", False)` يعطي القيمة التي يفترضها العميل.', '`tool.get("annotations", {}).get("readOnlyHint", False)` gives the value that a client assumes.')],
      `def doubts(tools):
    found = []
    for tool in tools:
        reads = tool.get("annotations", {}).get("readOnlyHint", False)
        acts, looks = tool["name"].startswith(("delete_", "send_", "refund", "set_")), tool["name"].startswith(("find_", "list_"))
        if (acts and reads) or (looks and not reads):
            found.append(tool["name"])
    return found`),
    D(B('اكتب `may_go(name, log, last_day, today)`: هل نحذف الأداة القديمة اليوم؟ `log` قائمة من `(day, client, tool)`، والأيام تواريخ. أعطِ قائمة أسماء العملاء الذين ما زالوا يستدعونها في آخر 30 يوماً (واليوم نفسه منها)، مرتبة وبلا تكرار. وإذا لم يأتِ `last_day` بعد: `["too early"]`. والقائمة الفارغة تعني: احذف.', 'Write `may_go(name, log, last_day, today)`: can we remove the old tool today? `log` is a list of `(day, client, tool)`, and the days are dates. Give the names of the clients that still called it in the last 30 days (today is one of them), sorted and each only once. If `last_day` has not come yet: `["too early"]`. An empty list means: remove it.'),
      `from datetime import date, timedelta

def may_go(name, log, last_day, today):
    ...`,
      { test: `from datetime import date, timedelta
d = lambda m, n: date(2027, m, n)
log = [(d(1, 5), "claude", "stock"), (d(2, 10), "n8n", "stock"), (d(2, 20), "n8n", "stock"), (d(2, 25), "editor", "find_product"), (d(2, 1), "editor", "stock")]
assert may_go("stock", log, d(3, 1), d(2, 27)) == ["too early"]
assert may_go("stock", log, d(3, 1), d(3, 1)) == ["editor", "n8n"]
assert may_go("stock", log, d(3, 1), d(3, 21)) == ["n8n"]
assert may_go("stock", log, d(3, 1), d(3, 22)) == []
assert may_go("stock", log[::-1], d(2, 1), d(2, 3)) == ["claude", "editor"]
assert may_go("gone", log, d(1, 1), d(3, 1)) == [] and may_go("stock", [], d(1, 1), d(1, 1)) == []` },
      [B('30 يوماً مع اليوم: أول يوم منها هو `today - timedelta(days=29)`.', '30 days with today: the first of them is `today - timedelta(days=29)`.'), B('مجموعة `{...}` تحذف التكرار، و`sorted` ترتبها.', 'A set `{...}` keeps each only once, and `sorted` puts them in order.')],
      `from datetime import date, timedelta

def may_go(name, log, last_day, today):
    if today < last_day:
        return ["too early"]
    since = today - timedelta(days=29)
    return sorted({client for day, client, tool in log if tool == name and since <= day <= today})`)
  ],
  code: [
    C(B('`shop.py`: ثلاث أدوات بالمكتبة الرسمية، وفي كل مدخل ما يحتاج إليه النموذج (`uv add "mcp>=2.4"`)', '`shop.py`: three tools with the official library, and each entry says what a model needs (`uv add "mcp>=2.4"`)'), `"""shop.py: three tools for what people ask, with the official library. Everything that a model has to know stands in its entry."""
from typing import Annotated, Literal

from mcp.server import MCPServer
from mcp.server.mcpserver.exceptions import ToolError
from mcp.types import ToolAnnotations
from pydantic import BaseModel, Field

Status = Literal["new", "shipped", "delivered", "cancelled"]
MOST = 20                                                                    # a model reads all that we send, and somebody pays for it


class Order(BaseModel):
    number: str
    customer: str
    status: Status
    day: str
    items: list[str]
    total_sar: float
    parcel: str = "not sent yet"


class Orders(BaseModel):
    orders: list[Order]
    found: int = Field(description="how many there are. orders may be shorter than this")
    total_sar: float = Field(description="the sum of all that were found, and not only of those that are shown")
    note: str = ""


ORDERS = [Order(number="A-1042", customer="Reem Hassan", status="shipped", day="2026-12-28", items=["1 x Brava grinder", "2 x paper filters"], total_sar=1276.0, parcel="SMSA, the hub in Riyadh, due 2027-01-03"),
          Order(number="A-1043", customer="Fahad Omar", status="new", day="2026-12-29", items=["3 x coffee 1 kg"], total_sar=285.0),
          Order(number="A-1045", customer="Reem Hassan", status="new", day="2026-12-31", items=["2 x coffee 1 kg"], total_sar=190.0)]
STOCK = {"Brava grinder": 4, "coffee 1 kg": 60, "paper filters": 0}
LOOK = ToolAnnotations(read_only_hint=True, open_world_hint=False)               # changes nothing, and stays inside of our shop
server = MCPServer("shop", instructions="Orders and products of a coffee shop in Jeddah. Prices are in riyals, with VAT.")


@server.tool(annotations=LOOK)
def find_order(number: Annotated[str, Field(description="the order number, such as A-1042")]) -> Order:
    """All about one order: customer, items, total, status, and where the parcel is. Use it when you have an order number."""
    for order in ORDERS:
        if order.number == number.strip().upper():
            return order
    raise ToolError(f"there is no order {number!r}. A number looks like A-1042. If you have only a name, use find_orders")


@server.tool(annotations=LOOK)
def find_orders(customer: Annotated[str, Field(description="the name or a part of it, such as Reem. Leave it out for all customers")] = "",
                status: Annotated[Status | None, Field(description="leave it out for every status")] = None) -> Orders:
    """The orders of a customer, or all orders with one status, the newest first. Use it when there is no order number."""
    if not customer and status is None:                                      # the library says nothing about a word that it does not know, such as name="Reem"
        raise ToolError("give a customer, a status, or both. Nothing arrived that find_orders knows")
    found = sorted((order for order in ORDERS if customer.lower() in order.customer.lower() and status in (None, order.status)), key=lambda order: order.day, reverse=True)
    if not found:
        raise ToolError("no order fits. Try it with the first name only, or without the status")
    note = f"These are the newest {MOST} of {len(found)}. For fewer, give a customer or a status" if len(found) > MOST else ""
    return Orders(orders=found[:MOST], found=len(found), total_sar=sum(order.total_sar for order in found), note=note)


@server.tool(annotations=LOOK)
def find_product(name: Annotated[str, Field(description="a part of the name, such as grinder")]) -> dict[str, int]:
    """How many pieces of a product are in stock."""
    if found := {product: pieces for product, pieces in STOCK.items() if name.lower() in product.lower()}:
        return found
    raise ToolError(f"there is no such product. We have: {', '.join(STOCK)}")


if __name__ == "__main__":
    server.run()`, { show: 1 }),
    C(B('`surface.py`: القائمة في ملف، وكل تغيير فيها يُرى (بلا مكتبات، ومع أي خادم stdio)', '`surface.py`: the list in a file, and each change of it is seen (no libraries, and for any stdio server)'), `"""surface.py: what we have promised to those who use our server. The list of tools is kept in a file, and each change of it is seen.
python surface.py python shop.py            compares the server with tools.json, and ends with 1 if something breaks
python surface.py --write python shop.py    keeps the list as it is now"""
import json
import subprocess
import sys
from pathlib import Path
from typing import Any

Tools = dict[str, dict[str, Any]]
KEPT = Path("tools.json")
ASK = {"jsonrpc": "2.0", "id": 1, "method": "tools/list", "params": {"_meta": {
    "io.modelcontextprotocol/protocolVersion": "2026-07-28", "io.modelcontextprotocol/clientCapabilities": {}, "io.modelcontextprotocol/clientInfo": {"name": "surface", "version": "1"}}}}


def read(command: list[str]) -> Tools:
    """Start the server, ask for its list, and close its stdin, so that it ends. This works with each server that speaks stdio."""
    done = subprocess.run(command, input=json.dumps(ASK) + "\\n", capture_output=True, text=True, encoding="utf-8", timeout=60)
    for line in done.stdout.splitlines():
        message = json.loads(line)
        if message.get("id") == 1 and "result" in message:
            return {tool["name"]: {key: tool[key] for key in ("description", "inputSchema", "outputSchema", "annotations") if key in tool} for tool in message["result"]["tools"]}
    raise SystemExit(f"no list of tools came back:\\n{done.stdout[-500:]}\\n{done.stderr[-500:]}")


def allowed(rule: dict[str, Any]) -> tuple[set[str], set[str] | None]:
    """The types and the closed list of one field. \`Status | None\` arrives as anyOf, with the list inside of it."""
    parts = rule.get("anyOf", [rule])
    types = {part.get("type", "any") for part in parts}
    lists = [part.get("enum") for part in parts if part.get("type") != "null"]
    return types | ({"integer"} if "number" in types else set()), None if None in lists else {str(value) for values in lists for value in values}


def fields(name: str, was: dict[str, Any], now: dict[str, Any]) -> list[tuple[str, str]]:
    """The arguments of one tool. What was allowed has to stay allowed."""
    found, before, after = [], was.get("properties", {}), now.get("properties", {})
    found += [("BREAKS", f"{name}: {field} is gone") for field in before if field not in after]
    for field, rule in after.items():
        needed = field in now.get("required", []) and field not in was.get("required", [])
        if field not in before:
            found.append(("BREAKS", f"{name}: {field} is new, and required") if needed else ("fine", f"{name}: {field} is new, and can be left out"))
            continue
        if needed:
            found.append(("BREAKS", f"{name}: {field} is required now"))
        (types, values), (new_types, new_values) = allowed(before[field]), allowed(rule)
        if types - new_types:
            found.append(("BREAKS", f"{name}: {field} can no longer be of the type {', '.join(sorted(types - new_types))}"))
        elif new_values is not None and values is None:
            found.append(("BREAKS", f"{name}: {field} is a closed list now"))
        elif new_values is not None and values is not None and values - new_values:
            found.append(("BREAKS", f"{name}: {field} can no longer be {', '.join(sorted(values - new_values))}"))
        elif (types, values) != (new_types, new_values):
            found.append(("fine", f"{name}: {field} can be more than before"))
        if before[field].get("description") != rule.get("description"):
            found.append(("MEASURE", f"{name}: other words about {field}"))
    return found


def changes(old: Tools, new: Tools) -> list[tuple[str, str]]:
    """BREAKS: somebody who did nothing will see errors. MEASURE: models may choose in another way. fine: nobody has to do anything.
    This looks at the arguments and at the first level of the answer. What is deeper is only LOOK."""
    found = [("BREAKS", f"{name} is gone") for name in old if name not in new] + [("fine", f"{name} is new") for name in new if name not in old]
    for name in old.keys() & new.keys():
        was, now = old[name], new[name]
        here = fields(name, was["inputSchema"], now["inputSchema"])
        if was["description"] != now["description"]:
            here.append(("MEASURE", f"{name}: other words about the tool"))
        # the other way round here: what we promised to give has to be given, and more is fine
        given, gives = (one.get("outputSchema", {}).get("properties", {}) for one in (was, now))
        here += [("BREAKS", f"{name}: the answer has no {field} any more") for field in given if field not in gives]
        here += [("fine", f"{name}: the answer has {field}, too") for field in gives if field not in given]
        if was.get("annotations", {}) != now.get("annotations", {}):
            here.append(("MEASURE", f"{name}: other hints. Clients may ask a person more often, or no longer"))
        if was != now and not here:
            here.append(("LOOK", f"{name}: something deeper inside is different. Write the list with --write, and read git diff"))
        found += here
    return sorted(found)


if __name__ == "__main__":
    write, command = sys.argv[1] == "--write", [part for part in sys.argv[1:] if part != "--write"]
    now = read(command)
    if write or not KEPT.exists():
        KEPT.write_text(json.dumps(now, indent=2, ensure_ascii=False, sort_keys=True) + "\\n", encoding="utf-8", newline="\\n")
        raise SystemExit(print(f"{len(now)} tools are in {KEPT}. Put this file into git"))
    found = changes(json.loads(KEPT.read_text(encoding="utf-8")), now)
    print("\\n".join(f"{weight:8} {what}" for weight, what in found) or "nothing has changed")
    raise SystemExit(any(weight == "BREAKS" for weight, _ in found))`, { show: 1 }),
    C(B('`test_surface.py`: تسعة تغييرات تكسر، وستة لا تكسر (`uv add --dev pytest`)', '`test_surface.py`: nine changes that break, and six that do not (`uv add --dev pytest`)'), `# test_surface.py
import copy

import pytest
from surface import changes

LIST = {"find_orders": {"description": "Orders with one status.", "annotations": {"readOnlyHint": True},
                        "inputSchema": {"type": "object", "required": ["status"], "properties": {"status": {"type": "string", "enum": ["new", "shipped"]}, "day": {"type": "string", "description": "such as 2026-12-28"}}},
                        "outputSchema": {"type": "object", "properties": {"orders": {"type": "array"}, "found": {"type": "integer"}}}}}


def after(change):
    """The list after one change, and what is said about it."""
    new = copy.deepcopy(LIST)
    change(new, new["find_orders"], new["find_orders"]["inputSchema"])
    return changes(LIST, new)


def test_nothing_has_changed():
    assert changes(LIST, copy.deepcopy(LIST)) == []


@pytest.mark.parametrize("change, words", [
    (lambda tools, tool, takes: tools.pop("find_orders"), "find_orders is gone"),
    (lambda tools, tool, takes: takes["properties"].pop("day"), "day is gone"),
    (lambda tools, tool, takes: takes["properties"].update(city={"type": "string"}) or takes["required"].append("city"), "city is new, and required"),
    (lambda tools, tool, takes: takes["required"].append("day"), "day is required now"),
    (lambda tools, tool, takes: takes["properties"]["day"].update(type="integer"), "day can no longer be of the type string"),
    (lambda tools, tool, takes: takes["properties"]["day"].update(enum=["today"]), "day is a closed list now"),
    (lambda tools, tool, takes: takes["properties"]["status"]["enum"].remove("new"), "status can no longer be new"),
    (lambda tools, tool, takes: takes["properties"].update(status={"anyOf": [{"type": "string", "enum": ["new"]}, {"type": "null"}]}), "status can no longer be shipped"),
    (lambda tools, tool, takes: tool["outputSchema"]["properties"].pop("found"), "the answer has no found any more"),
])
def test_it_breaks(change, words):
    [(weight, what)] = after(change)
    assert weight == "BREAKS" and words in what


@pytest.mark.parametrize("change", [
    lambda tools, tool, takes: tools.update(find_order=copy.deepcopy(tool)),
    lambda tools, tool, takes: takes["properties"].update(city={"type": "string"}),
    lambda tools, tool, takes: takes["properties"]["status"]["enum"].append("returned"),
    lambda tools, tool, takes: takes["properties"]["status"].pop("enum"),
    lambda tools, tool, takes: takes["properties"].update(status={"anyOf": [{"type": "string", "enum": ["new", "shipped"]}, {"type": "null"}]}),
    lambda tools, tool, takes: tool["outputSchema"]["properties"].update(total_sar={"type": "number"}),
])
def test_it_is_fine(change):
    assert [weight for weight, _ in after(change)] == ["fine"]


@pytest.mark.parametrize("change", [
    lambda tools, tool, takes: tool.update(description="Orders."),
    lambda tools, tool, takes: takes["properties"]["day"].update(description="a day"),
    lambda tools, tool, takes: tool.update(annotations={}),
])
def test_measure_again(change):
    assert [weight for weight, _ in after(change)] == ["MEASURE"]


def test_what_is_deeper_is_not_passed_over():
    [(weight, _)] = after(lambda tools, tool, takes: tool["outputSchema"]["properties"]["orders"].update(items={"type": "string"}))
    assert weight == "LOOK"`, { show: 1 }),
    C(B('`measure.py`: 12 سؤالاً وثلاث قوائم، مع نموذج على حاسوبك', '`measure.py`: 12 questions and three lists, with a model on your own computer'), `"""measure.py: the same twelve questions, the same data, three lists of tools. How often does a small model get to the right answer?
Start Ollama, then: python measure.py qwen2.5:3b 3"""
import json
import sqlite3
import sys
import urllib.request
from collections.abc import Callable
from typing import Any

db = sqlite3.connect(":memory:")
db.row_factory = sqlite3.Row
db.executescript("""
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT, phone TEXT);
CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price_halalas INTEGER, stock INTEGER);
CREATE TABLE orders (id INTEGER PRIMARY KEY, number TEXT, customer_id INTEGER, status TEXT, day TEXT);
CREATE TABLE lines (order_id INTEGER, product_id INTEGER, pieces INTEGER);
CREATE TABLE parcels (order_id INTEGER, carrier TEXT, place TEXT, due TEXT);
INSERT INTO customers VALUES (11, 'Reem Hassan', 'Dammam', '0550000011'), (12, 'Fahad Omar', 'Jeddah', '0550000012'), (13, 'Maha Saleh', 'Riyadh', '0550000013');
INSERT INTO products VALUES (71, 'Brava grinder', 124000, 4), (72, 'coffee 1 kg', 9500, 60), (73, 'paper filters', 1800, 0), (74, 'gift box', 21000, 7);
INSERT INTO orders VALUES (501, 'A-1042', 11, 'shipped', '2026-12-28'), (502, 'A-1043', 12, 'new', '2026-12-29'), (503, 'A-1044', 13, 'delivered', '2026-12-20'),
    (504, 'A-1045', 11, 'new', '2026-12-31'), (505, 'A-1046', 12, 'cancelled', '2026-12-30');
INSERT INTO lines VALUES (501, 71, 1), (501, 73, 2), (502, 72, 3), (503, 74, 1), (504, 72, 2), (505, 71, 1);
INSERT INTO parcels VALUES (501, 'SMSA', 'the hub in Riyadh', '2027-01-03'), (503, 'Aramex', 'handed over', '2026-12-23');
""")
Tools = dict[str, tuple[str, dict[str, Any], Callable[..., Any]]]
TEXT, NUMBER = {"type": "string"}, {"type": "integer"}


def rows(sql: str, *values: Any) -> list[dict[str, Any]]:
    return [dict(row) for row in db.execute(sql, values)]


# 1. a mirror of the tables: one tool for each table, with the numbers of the database
MIRROR: Tools = {
    "list_customers": ("List customers", {}, lambda: rows("SELECT * FROM customers")),
    "get_customer": ("Get customer by id", {"id": NUMBER}, lambda id: rows("SELECT * FROM customers WHERE id = ?", id)),
    "list_orders": ("List orders", {}, lambda: rows("SELECT * FROM orders")),
    "get_order": ("Get order by id", {"id": NUMBER}, lambda id: rows("SELECT * FROM orders WHERE id = ?", id)),
    "get_order_lines": ("Get order lines", {"order_id": NUMBER}, lambda order_id: rows("SELECT * FROM lines WHERE order_id = ?", order_id)),
    "get_product": ("Get product by id", {"id": NUMBER}, lambda id: rows("SELECT * FROM products WHERE id = ?", id)),
    "list_products": ("List products", {}, lambda: rows("SELECT * FROM products")),
    "get_parcel": ("Get parcel", {"order_id": NUMBER}, lambda order_id: rows("SELECT * FROM parcels WHERE order_id = ?", order_id)),
}


def orders(where: str, *values: Any) -> list[dict[str, Any]]:
    found = []
    for row in rows(f"SELECT o.id, o.number, c.name AS customer, c.city, o.status, o.day FROM orders o JOIN customers c ON c.id = o.customer_id WHERE {where} ORDER BY o.day DESC", *values):
        lines = rows("SELECT p.name, l.pieces, p.price_halalas FROM lines l JOIN products p ON p.id = l.product_id WHERE l.order_id = ?", row["id"])
        parcel = rows("SELECT carrier, place, due FROM parcels WHERE order_id = ?", row.pop("id"))
        found.append(row | {"items": [f"{line['pieces']} x {line['name']}" for line in lines], "total_sar": sum(line["pieces"] * line["price_halalas"] for line in lines) / 100,
                            "parcel": parcel[0] if parcel else "not sent yet"})
    return found


def find_order(number: str) -> Any:
    return orders("o.number = ?", number) or f"There is no order {number}. A number looks like A-1042. If you have only a name, use find_orders."


def find_orders(customer: str = "", status: str = "") -> Any:
    return orders("instr(lower(c.name), lower(?)) AND (? = '' OR o.status = ?)", customer, status, status) or "No order fits. Try it with the first name only, or without the status."


def find_product(name: str) -> Any:
    found = rows("SELECT name, price_halalas / 100.0 AS price_sar, stock AS pieces_in_stock FROM products WHERE instr(lower(name), lower(?))", name)
    return found or "There is no such product. We have: " + ", ".join(row["name"] for row in rows("SELECT name FROM products"))


STATUS = {"type": "string", "enum": ["new", "shipped", "delivered", "cancelled"]}
# 2. one tool for each thing that people want to know, with two words about it
SHORT: Tools = {
    "find_order": ("Find order", {"number": TEXT}, find_order),
    "find_orders": ("Find orders", {"customer": TEXT, "status": TEXT}, find_orders),
    "find_product": ("Find product", {"name": TEXT}, find_product),
}
# 3. the same three, and each says what it gives, when to use it, and what an argument looks like
CLEAR: Tools = {
    "find_order": ("All about one order: customer, items, total, status, and where the parcel is. Use it when you have an order number.",
                   {"number": TEXT | {"description": "the order number, such as A-1042"}}, find_order),
    "find_orders": ("The orders of a customer, or all orders with one status, the newest first. Each comes with its items, total and parcel. Use it when there is no order number.",
                    {"customer": TEXT | {"description": "the name or a part of it, such as Reem. Leave it out for all customers"},
                     "status": STATUS | {"description": "leave it out for every status"}}, find_orders),
    "find_product": ("Price and stock of a product.", {"name": TEXT | {"description": "a part of the name, such as grinder"}}, find_product),
}
NEEDED = {"find_order": ["number"], "find_product": ["name"], "find_orders": []}
QUESTIONS = [("Where is the parcel of order A-1042?", "riyadh"), ("Which company delivers order A-1042?", "smsa"), ("What is the status of order A-1046?", "cancel"),
             ("What did Maha buy?", "gift box&!coffee"), ("How much does Fahad have to pay for order A-1043, in SAR?", "285"), ("Do we have paper filters in stock?", "don't have|do not have|no paper|out of stock|not in stock|stock is 0|0 pieces|not currently|currently no"),
             ("What does a Brava grinder cost, in SAR?", "1240|1,240"), ("Which order numbers have the status new?", "a-1043&a-1045"), ("When will the parcel of Reem arrive?", "2027-01-03|january 3|3 january|jan 3"),
             ("In which city does the customer of order A-1044 live?", "riyadh"), ("How many pieces of the gift box do we have?", "7|seven"), ("Which products are in order A-1042?", "grinder&filter")]


def chat(model: str, messages: list[dict[str, Any]], tools: list[dict[str, Any]], seed: int) -> dict[str, Any]:
    body = {"model": model, "messages": messages, "tools": tools, "stream": False, "options": {"seed": seed, "temperature": 0.3, "num_ctx": 8192}}
    request = urllib.request.Request("http://127.0.0.1:11434/api/chat", json.dumps(body).encode(), {"Content-Type": "application/json"})
    with urllib.request.urlopen(request, timeout=300) as answer:
        return json.load(answer)


def ask(model: str, tools: Tools, question: str, seed: int, errors: str) -> tuple[str, int, int]:
    """The answer, how often a tool was called, and how many tokens the model had to read for it."""
    offered = [{"type": "function", "function": {"name": name, "description": about, "parameters": {"type": "object", "properties": fields, "required": NEEDED.get(name, list(fields))}}}
               for name, (about, fields, _) in tools.items()]
    messages: list[dict[str, Any]] = [{"role": "system", "content": "You work in a coffee shop and answer in one sentence. Look everything up with the tools. Never guess."}, {"role": "user", "content": question}]
    calls = tokens = 0
    for _ in range(6):
        reply = chat(model, messages, offered, seed)
        tokens += reply.get("prompt_eval_count", 0)
        messages.append(reply["message"])
        if not reply["message"].get("tool_calls"):
            return reply["message"]["content"], calls, tokens
        for call in reply["message"]["tool_calls"]:
            calls += 1
            name, values = call["function"]["name"], call["function"]["arguments"]
            if "-vv" in sys.argv:
                print("      ", name, values)
            fields = tools[name][1] if name in tools else {}
            bad = [key for key in values if key not in fields] + [key for key in NEEDED.get(name, list(fields)) if key not in values]
            if name in tools and not bad:
                result = tools[name][2](**values)
            elif errors == "what":
                result = f"{name} was not done. Wrong or missing: {', '.join(bad) or name}"
            elif errors == "what to do":
                other = [f"{one} takes {key}" for key in bad for one in tools if key in tools[one][1] and one != name]
                result = f"{name} takes {' and '.join(fields) or 'nothing'}. {'; '.join(other) or 'The tools are ' + ', '.join(tools)}. Call the right one now."
            else:
                result = "error: bad request"
            messages.append({"role": "tool", "content": json.dumps(result)})
    return "", calls, tokens


def right(answer: str, wanted: str) -> bool:
    """One of the ways with all its parts. A part with ! must not be there: who lists all products has not said what Maha bought."""
    return any(all((part.lstrip("!") in answer.lower()) != part.startswith("!") for part in way.split("&")) for way in wanted.split("|"))


if __name__ == "__main__":
    model, times = sys.argv[1], int(sys.argv[2])
    for name, tools, errors in [("mirror", MIRROR, ""), ("short", SHORT, ""), ("clear", CLEAR, ""), ("clear + what is wrong", CLEAR, "what"), ("clear + what to do", CLEAR, "what to do")]:
        good = calls = tokens = 0
        for question, wanted in QUESTIONS:
            for seed in range(times):
                answer, used, read = ask(model, tools, question, seed, errors)
                good, calls, tokens = good + right(answer, wanted), calls + used, tokens + read
                if "-v" in sys.argv:
                    print(f"  {'ok ' if right(answer, wanted) else 'NO '} {used} {question} -> {answer[:150]!r}", flush=True)
        n = len(QUESTIONS) * times
        print(f"{name:22} {len(tools)} tools  right {good} of {n}  calls {calls / n:.1f}  tokens {tokens / n:,.0f} for each question", flush=True)`, { show: 1 })
  ],
  words: [
    W('to mirror', 'يعكس، يقلّد كالمرآة', 'to have the same shape as something else', 'These tools only mirror our tables.'),
    W('closed list', 'قائمة مغلقة', 'a list with all values that are allowed, and no others', 'The status is a closed list of four words.'),
    W('to truncate', 'يقطع من النهاية', 'to cut off the end because it is too long', 'The result was truncated, and nobody was told.'),
    W('public surface', 'السطح العام', 'all that others can see and build on', 'A tool name is part of our public surface.'),
    W('breaking change', 'تغيير كاسر', 'a change after which the programs of others stop working', 'A new required argument is a breaking change.'),
    W('to announce', 'يعلن', 'to say in public what is going to happen', 'We announce it a month before we remove it.')
  ],
  read: [
    R('MCP: tools', 'https://modelcontextprotocol.io/specification/2026-07-28/server/tools', 'مدخل الأداة كاملاً: الأسماء المسموحة، و`outputSchema`، والأخطاء.', 'The whole entry of a tool: which names are allowed, `outputSchema`, and the errors.'),
    R('Anthropic: writing tools for agents', 'https://www.anthropic.com/engineering/writing-tools-for-agents', 'القواعد نفسها من شركة قاستها على أدواتها: أدوات أقل، وأجوبة قصيرة، وأخطاء تساعد.', 'The same rules from a company that measured them with its own tools: fewer tools, short answers, and errors that help.')
  ],
  challenge: B('أضف إلى `measure.py` ستة أسئلة بالعربية، من الأسئلة التي جمعتها في أول تدريب، وأداة رابعة لها. اكتب قبل التشغيل رقماً تتوقعه لكل قائمة. ثم اسأل كما في الأسبوع 39: هل الفرق بين القائمتين أكبر من الصدفة؟ استعمل المقارنة في أزواج، لأن الأسئلة هي نفسها.',
        'Give `measure.py` six questions of your own, from those that you collected in the first exercise, and a fourth tool for them. Before you run it, write down the number that you expect for each list. Then ask as in week 39: is the difference between two lists larger than chance? Compare in pairs, as the questions are the same.'),
  quiz: [
    Q(B('سأل سامي عن الطلبية `A-1042`، والأداة هي `get_order(id: integer)`. أرسل النموذج `1042`، ولم يجد شيئاً. ما أفضل إصلاح؟', 'Sami asked about the order `A-1042`, and the tool is `get_order(id: integer)`. The model sent `1042`, and found nothing. What is the best repair?'), [
      B('تأخذ الأداة الرقم المطبوع على الفاتورة', 'the tool takes the number on the invoice'),
      B('نطلب من سامي أن يكتب الرقم الداخلي', 'we ask Sami to write the inner number of the database'),
      B('نضيف أداة تحوّل رقماً إلى الآخر', 'we add a tool that turns one number into the other'),
      B('نكتب في الوصف أن يخمّن أقل', 'we write into the description that it should guess less')
    ], B('الأداة تأخذ ما عند السائل. أداة للتحويل خطوة أخرى، وفيها خطأ آخر ممكن، وثمن آخر في كل سؤال.', 'A tool takes what the one who asks has. A tool that converts is one more step, one more possible mistake, and one more price in each question.')),
    Q(B('في القياس أعطت الأدوات الثلاث نفسها نتيجة أفضل بعد تغيير الوصف فقط. ماذا يعني ذلك لعملك؟', 'In the measurement the same three tools did better when only their descriptions had changed. What does this mean for your work?'), [
      B('الوصف جزء من البرنامج، ويُقاس بعد كل تغيير', 'a description is part of the program, and is measured'),
      B('الوصف الأطول يعطي دائماً نتيجة أفضل من القصير', 'a longer description always does better than a short one'),
      B('الكود وراء الأداة لا يهم النموذج ولا النتيجة', 'the code behind a tool matters neither to the model nor to the result'),
      B('النموذج الصغير يحتاج إلى أدوات أكثر من الكبير', 'a small model needs more tools than a large one does')
    ], B('لم يتغير سطر في الكود. لكن «أطول» ليس القاعدة: كل كلمة تُدفع في كل سؤال، والوصف المبالغ فيه يغيّر الاختيار إلى الأسوأ.', 'Not a line of the code had changed. But “longer” is not the rule: each word is paid for in each question, and words that shout change the choice for the worse.')),
    T(B('اكتب ما يطبعه الكود، وهو ما يجب أن يصل إلى النموذج مع القائمة المقطوعة.\n\n```python\norders = list(range(400))\nshown = orders[:20]\nprint(f"{len(shown)} of {len(orders)}")\n```', 'Write what the code prints. This is what has to get to the model with a list that was cut.\n\n```python\norders = list(range(400))\nshown = orders[:20]\nprint(f"{len(shown)} of {len(orders)}")\n```'), ['20 of 400'], B('بلا هذه الجملة يقول النموذج «20 طلبية»، وهذا ما رآه حقاً. القطع مقبول، والصمت عنه هو الخطأ.', 'Without these words the model says “20 orders”, and this is what it really saw. To cut is fine. To keep silent about it is the mistake.'), {}, `orders = list(range(400))
shown = orders[:20]
print(f"{len(shown)} of {len(orders)}")`),
    Q(B('أرسل النموذج `find_orders(name="Reem")`، واسم المعطى `customer`، وهو اختياري. ماذا فعلت المكتبة `mcp` 2.4.1 في تجربتنا؟', 'The model sent `find_orders(name="Reem")`. The argument is called `customer`, and it can be left out. What did the library `mcp` 2.4.1 do in our trial?'), [
      B('تجاهلت `name`، فرجعت طلبيات كل العملاء', 'it passed over `name`, and all orders came back'),
      B('رفضت الاستدعاء، وذكرت الاسم الغريب', 'it refused the call, and named the strange word'),
      B('فهمت أن `name` تعني هنا `customer`', 'it understood that `name` means `customer` here'),
      B('أعادت قائمة فارغة، بلا أي طلبية فيها', 'it gave back an empty list, with no order in it')
    ], B('لا خطأ، وجواب يبدو صحيحاً، عن سؤال آخر. لذلك تقول أداتنا: لم يصل شيء مما أعرفه.', 'No error, and an answer that looks right, to another question. This is why our tool says: nothing arrived that I know.')),
    Q(B('أداة في خادمك ليس فيها `annotations`. كيف يفهمها عميل يتبع المواصفة؟', 'A tool of your server has no `annotations`. How does a client understand it that follows the specification?'), [
      B('كأنها تغيّر شيئاً، وقد تمحوه', 'as one that changes something, and may delete it'),
      B('كأنها تقرأ فقط، ولا تغيّر شيئاً', 'as one that only reads, and changes nothing'),
      B('كأنها غير موجودة، فلا يعرضها', 'as one that is not there, and does not show it'),
      B('كأنها آمنة إذا أُعيدت مرتين', 'as one that is safe when it is done twice')
    ], B('القيم المفترضة هي الأخطر: `readOnlyHint` هي `false`، و`destructiveHint` هي `true`. فاكتب الإشارة لأدوات القراءة، وإلا سُئل إنسان قبل كل بحث.', 'What is assumed is the most dangerous case: `readOnlyHint` is `false`, and `destructiveHint` is `true`. So write the hint for tools that read. If not, a person is asked before each search.')),
    Q(B('خادم وجدته على الإنترنت يكتب `readOnlyHint: true` لكل أدواته. ماذا يفعل عميلك؟', 'A server that you found on the internet says `readOnlyHint: true` for all of its tools. What does your client do?'), [
      B('لا يصدّقه، ويسأل قبل كل استدعاء', 'it does not believe this, and asks before each call'),
      B('يشغّل الأدوات، فالإشارة جزء من البروتوكول', 'it runs the tools, as the hint is part of the protocol'),
      B('يشغّل ما يبدأ اسمه بكلمة `find` فقط', 'it runs only those whose names begin with `find`'),
      B('يسأل مرة واحدة، ثم يشغّلها كلها دائماً', 'it asks once, and then always runs all of them')
    ], B('الإشارة كلام الخادم عن نفسه. من خادم لا تعرفه هي كلمة غريب، والمواصفة تقول للعملاء ألا يقرروا بها.', 'A hint is what the server says about itself. From a server that you do not know it is the word of a stranger, and the specification tells clients not to decide by it.')),
    T(B('هذا ما يسمح به معطى قبل التغيير وبعده. اكتب ما يطبعه الكود: القيمة التي يكسر غيابها عمل الآخرين.\n\n```python\nold, new = {"new", "shipped", "lost"}, {"new", "shipped", "returned"}\nprint(sorted(old - new))\n```', 'This is what an argument allows before and after a change. Write what the code prints: the value whose absence breaks the work of others.\n\n```python\nold, new = {"new", "shipped", "lost"}, {"new", "shipped", "returned"}\nprint(sorted(old - new))\n```'), ['[\'lost\']', '["lost"]', 'lost'], B('القيمة الجديدة `returned` لا تكسر شيئاً. أما `lost` فقد تكون مكتوبة باليد في سير عمل لا تراه.', 'The new value `returned` breaks nothing. But `lost` may be written by hand into a workflow that you cannot see.'), {sp: 0}, `old, new = {"new", "shipped", "lost"}, {"new", "shipped", "returned"}
print(sorted(old - new))`),
    Q(B('غيّرت وصف أداة واحدة فقط، ومرت كل الاختبارات. ما الذي يستحق أن تفعله قبل النشر؟', 'You have changed only the description of one tool, and all tests pass. What is worth doing before you publish it?'), [
      B('أقيس من جديد، ومعها أسئلة الأدوات الأخرى', 'measure again, with the questions for the other tools, too'),
      B('لا شيء، فالوصف ليس جزءاً من الكود', 'nothing, as a description is not a part of the code'),
      B('أغيّر اسم الأداة أيضاً، كي يُرى التغيير', 'change the name of the tool, too, so that the change is seen'),
      B('أقيس أسئلة هذه الأداة وحدها، فهي التي تغيرت', 'measure the questions for this tool alone, as only it has changed')
    ], B('الأدوات تتنافس على السؤال نفسه. وصف أوسع لواحدة يأخذ من جاراتها، ولا يظهر ذلك في أسئلتها هي.', 'Tools compete for the same question. Wider words for one of them take away from its neighbours, and its own questions do not show this.')),
    O(B('تريد أن تستبدل `stock` بـ `find_product`. رتّب الخطوات.', 'You want to put `find_product` in the place of `stock`. Put the steps in order.'), [
      B('أضف `find_product` بجانب القديمة', 'Add `find_product` next to the old one'),
      B('اكتب في وصف `stock` متى تذهب، وما البديل', 'Say in the description of `stock` when it goes, and what to use'),
      B('انظر في السجل من ما زال يستدعي `stock`', 'Look in the log for who still calls `stock`'),
      B('تكلّم مع أصحاب آخر الأسماء في السجل', 'Talk to the people behind the last names in the log'),
      B('احذف `stock`، واكتب القائمة الجديدة في `tools.json`', 'Remove `stock`, and write the new list into `tools.json`')
    ], B('لا يوجد في أي لحظة من لا يجد أداة تعمل. والحذف آخر خطوة، بعد أن يصمت السجل.', 'At no moment is there anybody who finds no tool that works. To remove is the last step, after the log has gone silent.'))
  ]
};
