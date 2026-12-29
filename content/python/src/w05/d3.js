// Python week 5, day 3 — nested data: lists of dicts, safe access, pprint, flattening. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('بيانات داخل بيانات', 'Data inside data'),
  goal: B('تعمل مع قائمة من القواميس، وهي شكل البيانات في كل API وفي n8n، وتصل إلى قيمة عميقة دون خطأ، وتحوّل البيانات المتداخلة إلى صفوف مسطحة.',
    'Work with a list of dictionaries, the shape of data in every API and in n8n, reach a deep value without an error, and turn nested data into flat rows.'),
  learn: [
    L(B('قائمة قواميس: جدول أعمدته لها أسماء', 'A list of dictionaries: a table whose columns have names'),
      B('جدول الأسبوع الماضي كان `("Sara", "Riyadh", 1200)`. الآن كل صف قاموس: `{"customer": "Sara", "total": 1200}`. كل ما تعلمته يعمل كما هو: المرور والتصفية والترتيب والجمع، ولكن بأسماء واضحة بدلاً من أرقام.\n\nهذا هو الشكل الذي تعيده الـ APIs. وفي n8n كل عنصر قاموس داخل مفتاح `json`.',
        'Last week’s table was `("Sara", "Riyadh", 1200)`. Now each row is a dictionary: `{"customer": "Sara", "total": 1200}`. All you learned works as it was, looping, filtering, sorting and adding, but with clear names in place of numbers.\n\nThis is the shape that APIs send back. In n8n each item is a dictionary under the key `json`.'),
      `orders = [
    {"id": 1, "customer": "Sara", "total": 1200, "paid": True},
    {"id": 2, "customer": "Omar", "total": 450, "paid": False},
    {"id": 3, "customer": "Mona", "total": 3100, "paid": True},
]
print(orders[0]["customer"])
unpaid = [o for o in orders if not o["paid"]]
print([o["id"] for o in unpaid])
print(sum(o["total"] for o in orders if o["paid"]))
for o in sorted(orders, key=lambda o: o["total"], reverse=True):
    print(f"{o['customer']:<8}{o['total']:>6}")`,
      B('داخل f-string استعمل نوعاً آخر من التنصيص للمفتاح، `{o[\'total\']}`، لتقرأ السطر بسهولة وليعمل على نسخ بايثون الأقدم من 3.12.', 'Inside an f-string use the other kind of quotes for the key, `{o[\'total\']}`, so the line is easy to read and works on Python versions older than 3.12.'), { run: 1 }),
    L(B('امشِ درجة درجة', 'Walk down step by step'),
      B('القيمة قد تكون قاموساً أو قائمة. تقرأ من الخارج إلى الداخل: `order["customer"]["address"]["city"]`، و`order["items"][0]["sku"]`.\n\nحين تضيع في بيانات كبيرة اسأل ثلاثة أسئلة عند كل درجة: ما نوعها؟ `type(x)`. ما مفاتيحها إن كانت قاموساً؟ `list(x)`. كم عنصراً فيها إن كانت قائمة؟ `len(x)`.',
        'A value may be a dictionary or a list. You read from the outside in: `order["customer"]["address"]["city"]`, and `order["items"][0]["sku"]`.\n\nWhen you are lost in big data, ask three questions at each step. What type is it? `type(x)`. If it is a dictionary, what are its keys? `list(x)`. If it is a list, how many items does it have? `len(x)`.'),
      `order = {
    "id": 7,
    "customer": {"name": "Laila", "address": {"city": "Abha", "zip": "62521"}},
    "items": [{"sku": "P-1", "qty": 2, "price": 45}, {"sku": "B-4", "qty": 1, "price": 650}],
}
print(order["customer"]["address"]["city"])
print(order["items"][0]["sku"], len(order["items"]))
print(sum(i["qty"] * i["price"] for i in order["items"]))
print(type(order["items"]).__name__, list(order["customer"]))`, null, { run: 1 }),
    L(B('الوصول الآمن حين تنقص درجة', 'Safe access when a step is missing'),
      B('في البيانات الحقيقية قد يغيب العنوان كله. `get` مع قاموس فارغ بديلاً تكمل الطريق دون خطأ:\n\n`order.get("customer", {}).get("phone", "-")`\n\nولكنها لا تكفي إذا كان المفتاح موجوداً وقيمته `None`، وهذا كثير في الـ APIs. عندها تعيد `get` القيمة `None` وليس البديل، فيظهر `AttributeError`. الحل: `(order.get("customer") or {}).get("phone")`.',
        'In real data the whole address may be missing. `get` with an empty dictionary as its default goes on without an error:\n\n`order.get("customer", {}).get("phone", "-")`\n\nThat is not enough when the key is there and its value is `None`, which is common in APIs. Then `get` gives the `None` and not the default, and you get an `AttributeError`. The answer: `(order.get("customer") or {}).get("phone")`.'),
      `orders = [
    {"id": 1, "customer": {"name": "Sara", "phone": "0501"}},
    {"id": 2, "customer": {"name": "Omar"}},
    {"id": 3},
    {"id": 4, "customer": None},
]
for o in orders:
    customer = o.get("customer") or {}
    print(o["id"], customer.get("name", "?"), customer.get("phone", "-"))
print(orders[3].get("customer", {}).get("phone"))`,
      B('لا تستعمل `get` في كل مكان. رقم الفاتورة إذا غاب فالبيانات تالفة، ويجب أن تعرف ذلك من الخطأ.', 'Do not use `get` everywhere. If the invoice number is missing, the data are broken, and the error should tell you.'), { run: 1, err: 1 }),
    L(B('اطبعها لتقرأها', 'Print it so you can read it'),
      B('`print` تكتب كل شيء في سطر واحد طويل. أداتان:\n\n- `pprint` من الوحدة `pprint` توزّعه على أسطر.\n- `json.dumps(data, indent=2)` تكتبه بشكل JSON، وهو موضوع بعد غد.\n\nوإذا كان في البيانات ألف سجل فاطبع أول سجلين فقط: `pprint(data[:2])`. وقبل أن تطبع بيانات حقيقية تذكّر أن فيها أسماء وهواتف: لا تلصقها في موقع أو محادثة.',
        '`print` writes everything on one long line. Two tools:\n\n- `pprint`, from the module `pprint`, spreads it over lines.\n- `json.dumps(data, indent=2)` writes it as JSON, the subject of the day after tomorrow.\n\nWhen there are a thousand records, print only the first two: `pprint(data[:2])`. Before you print real data, remember that it holds names and phones: do not paste it into a site or a chat.'),
      `from pprint import pprint

user = {"id": 9, "name": "Hany", "roles": ["admin", "sales"],
        "address": {"city": "Jeddah", "zip": "21442"}, "active": True}
print(user)
pprint(user, width=40, sort_dicts=False)`, null, { run: 1 }),
    L(B('سطّح البيانات لجدول', 'Flatten the data for a table'),
      B('Excel يحتاج إلى صفوف مسطحة. والطلب فيه قائمة منتجات. القرار الأول: ماذا يمثل الصف الواحد؟\n\n- صف لكل **طلب**: خذ من كل طلب ما تحتاج إليه، واجمع المنتجات في رقم.\n- صف لكل **منتج**: حلقة داخل حلقة، ويتكرر رقم الطلب.\n\nابنِ قاموساً جديداً صريحاً بالمفاتيح التي تريدها فقط، فيبقى الجدول ثابتاً حتى لو أضافت الـ API حقولاً جديدة.',
        'Excel needs flat rows, and an order holds a list of products. The first decision: what does one row stand for?\n\n- One row per **order**: take what you need from each order, and bring the products down to one number.\n- One row per **product**: a loop inside a loop, with the order number repeated.\n\nBuild a new, explicit dictionary with only the keys you want, so the table stays the same even when the API adds new fields.'),
      `orders = [
    {"id": 1, "customer": {"name": "Sara"}, "items": [{"sku": "P-1", "qty": 2}, {"sku": "B-4", "qty": 1}]},
    {"id": 2, "customer": {"name": "Omar"}, "items": [{"sku": "P-1", "qty": 5}]},
]
per_order = [{"id": o["id"], "customer": o["customer"]["name"], "pieces": sum(i["qty"] for i in o["items"])}
             for o in orders]
print(per_order)

per_item = []
for o in orders:
    for i in o["items"]:
        per_item.append({"order": o["id"], "customer": o["customer"]["name"], **i})
for row in per_item:
    print(row)`,
      B('لا تجمع مبلغ الطلب من جدول فيه صف لكل منتج: مبلغ الطلب مكرر في كل صف، فيصبح المجموع أكبر من الحقيقة.', 'Do not add up the order amount from a table with one row per product: the amount is repeated in each row, so the total comes out too high.'), { run: 1 })
  ],
  practice: [
    P('حوّل جدول العملاء من الأسبوع الماضي إلى قائمة قواميس، وأعد كتابة الترتيب والتصفية.', 'Turn last week’s customer table into a list of dictionaries, and rewrite the sorting and filtering.', 'قارن `r[2]` مع `r["spent"]`: أيهما تفهمه بعد شهر؟', 'Compare `r[2]` with `r["spent"]`: which will you understand in a month?'),
    P('افتح `jsonplaceholder.typicode.com/users` في المتصفح، واكتب على ورقة الطريق إلى اسم الشركة وخط العرض.', 'Open `jsonplaceholder.typicode.com/users` in the browser and write on paper the path to the company name and the latitude.', '`user["company"]["name"]` و`user["address"]["geo"]["lat"]`. في الأسبوع 13 ستقرؤها من بايثون.', '`user["company"]["name"]` and `user["address"]["geo"]["lat"]`. In week 13 you will read it from Python.'),
    P('اكتب ثلاثة طلبات، أحدها دون `customer`، وآخر قيمته `None`. اطبع الأسماء الثلاثة دون أي خطأ.', 'Write three orders, one without `customer` and one where it is `None`. Print the three names with no error.', 'جرّب `get("customer", {})` أولاً لترى أين تفشل.', 'Try `get("customer", {})` first, to see where it fails.'),
    P('اطبع طلباً متداخلاً بـ `print` ثم بـ `pprint`، ثم اكتب دون تشغيل طريق كل قيمة فيه.', 'Print a nested order with `print`, then `pprint`, then write the path of each value in it without running anything.', 'تحقق من ثلاثة طرق بالتشغيل.', 'Check three of the paths by running them.'),
    P('من قائمة طلبات اصنع جدولين: صفاً لكل طلب، وصفاً لكل منتج، واطبع عدد الصفوف في كل منهما.', 'From a list of orders make two tables, one row per order and one per product, and print the number of rows in each.', 'مجموع القطع يجب أن يتساوى في الجدولين.', 'The number of pieces must be the same in both tables.'),
    P('ابنِ من قائمة عملاء فهرساً بالبريد، واستعمله لإضافة مدينة العميل إلى كل طلب.', 'Build an index by email from a list of customers, and use it to add the customer’s city to each order.', 'هذا مثل `VLOOKUP` في Excel، ولكن دون حلقة داخل حلقة.', 'It is like `VLOOKUP` in Excel, but with no loop inside a loop.')
  ],
  drills: [
    D(B('ضع في `city` مدينة العميل من `order`.', 'Put the customer’s city from `order` in `city`.'),
      'order = {"id": 5, "customer": {"name": "Sara", "address": {"city": "Riyadh"}}}\ncity = order\n', { test: 'assert city == "Riyadh", "city = " + str(city)' },
      [B('ثلاث درجات من الخارج إلى الداخل.', 'Three steps from the outside in.'), B('`order["customer"]["address"]["city"]`', '`order["customer"]["address"]["city"]`')],
      'order = {"id": 5, "customer": {"name": "Sara", "address": {"city": "Riyadh"}}}\ncity = order["customer"]["address"]["city"]\n'),
    D(B('ضع في `unpaid_total` مجموع الطلبات غير المدفوعة.', 'Put the total of the unpaid orders in `unpaid_total`.'),
      'orders = [{"total": 100, "paid": True}, {"total": 250, "paid": False}, {"total": 50, "paid": False}]\nunpaid_total = 0\n', { test: 'assert unpaid_total == 300, "unpaid_total = " + str(unpaid_total)' },
      [B('`sum` مع شرط في الآخر.', '`sum` with a condition at the end.'), B('`if not o["paid"]`', '`if not o["paid"]`')],
      'orders = [{"total": 100, "paid": True}, {"total": 250, "paid": False}, {"total": 50, "paid": False}]\nunpaid_total = sum(o["total"] for o in orders if not o["paid"])\n'),
    D(B('ضع في `phones` هاتف كل عميل، أو `"-"` إذا غاب الهاتف أو العميل أو كان `None`.', 'Put each customer’s phone in `phones`, or `"-"` when the phone or the customer is missing or `None`.'),
      'orders = [{"customer": {"phone": "0501"}}, {"customer": {}}, {"customer": None}, {}]\nphones = [o["customer"]["phone"] for o in orders]\n', { test: 'assert phones == ["0501", "-", "-", "-"], "phones = " + str(phones)' },
      [B('`None or {}` تعطي قاموساً فارغاً.', '`None or {}` gives an empty dictionary.'), B('`(o.get("customer") or {}).get("phone", "-")`', '`(o.get("customer") or {}).get("phone", "-")`')],
      'orders = [{"customer": {"phone": "0501"}}, {"customer": {}}, {"customer": None}, {}]\nphones = [(o.get("customer") or {}).get("phone", "-") for o in orders]\n'),
    D(B('ابنِ `rows` المسطحة: لكل طلب قاموس فيه `id` و`name` و`pieces` (مجموع الكميات).', 'Build the flat `rows`: for each order a dictionary with `id`, `name` and `pieces` (the sum of the quantities).'),
      'orders = [{"id": 1, "customer": {"name": "Sara"}, "items": [{"qty": 2}, {"qty": 3}]},\n          {"id": 2, "customer": {"name": "Omar"}, "items": [{"qty": 1}]}]\nrows = orders\n', { test: 'assert rows == [{"id": 1, "name": "Sara", "pieces": 5}, {"id": 2, "name": "Omar", "pieces": 1}], "rows = " + str(rows)' },
      [B('قاموس جديد لكل طلب داخل القائمة.', 'A new dictionary for each order, inside the list.'), B('`"pieces": sum(i["qty"] for i in o["items"])`', '`"pieces": sum(i["qty"] for i in o["items"])`')],
      'orders = [{"id": 1, "customer": {"name": "Sara"}, "items": [{"qty": 2}, {"qty": 3}]},\n          {"id": 2, "customer": {"name": "Omar"}, "items": [{"qty": 1}]}]\nrows = []\nfor o in orders:\n    rows.append({"id": o["id"], "name": o["customer"]["name"], "pieces": sum(i["qty"] for i in o["items"])})\n'),
    D(B('أضف إلى كل طلب مفتاح `city` من فهرس العملاء `index`.', 'Add the key `city` to each order from the customer index `index`.'),
      'index = {"s@x.com": {"city": "Riyadh"}, "o@x.com": {"city": "Abha"}}\norders = [{"id": 1, "email": "o@x.com"}, {"id": 2, "email": "s@x.com"}]\n', { test: 'assert [o.get("city") for o in orders] == ["Abha", "Riyadh"], "orders = " + str(orders)' },
      [B('بريد الطلب هو مفتاح الفهرس.', 'The email of the order is the key of the index.'), B('`o["city"] = index[o["email"]]["city"]`', '`o["city"] = index[o["email"]]["city"]`')],
      'index = {"s@x.com": {"city": "Riyadh"}, "o@x.com": {"city": "Abha"}}\norders = [{"id": 1, "email": "o@x.com"}, {"id": 2, "email": "s@x.com"}]\nfor o in orders:\n    o["city"] = index[o["email"]]["city"]\n')
  ],
  code: [
    C(B('عناصر بشكل n8n', 'Items in the shape of n8n'),
      `items = [{"json": {"name": "Sara", "total": 1200}}, {"json": {"name": "Omar", "total": 450}}]
result = [{"json": {**item["json"], "vat": round(item["json"]["total"] * 0.15, 2)}} for item in items]
for r in result:
    print(r)`),
    C(B('امشِ في طريق مكتوب نصاً', 'Follow a path written as text'),
      `order = {"customer": {"address": {"city": "Abha"}}, "items": [{"sku": "P-1"}]}
for path in ["customer.address.city", "items.0.sku", "customer.phone.home"]:
    value = order
    for step in path.split("."):
        if isinstance(value, dict):
            value = value.get(step)
        elif isinstance(value, list) and step.isdigit() and int(step) < len(value):
            value = value[int(step)]
        else:
            value = None
    print(path, "=", value)`)
  ],
  words: [
    W('record', 'قاموس يصف شيئاً واحداً', 'a dictionary that describes one thing', '{"id": 1, "customer": "Sara"}'),
    W('data path', 'الدرجات التي توصل إلى قيمة عميقة', 'the steps that lead to a deep value', 'customer.address.city'),
    W('nested data', 'بيانات داخل بيانات', 'data inside data', 'order["customer"]["address"]["city"]'),
    W('safe access', 'قراءة لا تتوقف عند درجة ناقصة', 'reading that does not stop at a missing step', '(o.get("customer") or {}).get("phone")'),
    W('pprint', 'طباعة بيانات متداخلة على أسطر', 'printing nested data over several lines', 'pprint(order)'),
    W('flatten', 'تحويل المتداخل إلى صفوف مستوية', 'turning nested data into plain rows', 'one row per product'),
    W('dict unpacking', 'نثر مفاتيح قاموس داخل آخر', 'spreading the keys of one dictionary into another', '{**order, "vat": 15}')
  ],
  read: [
    R('JSONPlaceholder: users', 'https://jsonplaceholder.typicode.com/users', 'بيانات وهمية مجانية بالشكل الذي تعيده الـ APIs الحقيقية. اقرأ شكلها.', 'Free made-up data in the shape real APIs send. Read its structure.'),
    R('pprint: Data pretty printer', 'https://docs.python.org/3/library/pprint.html', 'يكفي المثال الأخير في الصفحة، ومعاني `width` و`depth`.', 'The last example on the page is enough, with the meanings of `width` and `depth`.')
  ],
  challenge: B('حمّل في متغير ثلاثة مستخدمين من `jsonplaceholder` بالنسخ واللصق، واصنع جدولاً مسطحاً فيه الاسم والبريد والمدينة واسم الشركة، ثم اطبعه بأعمدة تحسب عرضها من البيانات.',
    'Copy three users from `jsonplaceholder` into a variable, make a flat table with name, email, city and company name, then print it with columns whose widths come from the data.'),
  quiz: [
    T(B('`d = {"a": {"b": [10, 20]}}`. ما ناتج `d["a"]["b"][1]`؟', '`d = {"a": {"b": [10, 20]}}`. What is `d["a"]["b"][1]`?'), '20', B('قاموس ثم قاموس ثم قائمة، ومكان 1 هو العنصر الثاني.', 'A dictionary, a dictionary, then a list, where position 1 is the second item.'), null, 'd = {"a": {"b": [10, 20]}}\nprint(d["a"]["b"][1])'),
    Q(B('`o = {"customer": None}`. ماذا يعطي `o.get("customer", {}).get("name")`؟', '`o = {"customer": None}`. What does `o.get("customer", {}).get("name")` give?'), ['AttributeError', 'None', 'KeyError', "{'name': None}"], B('المفتاح موجود فتعود قيمته `None`، و`None` ليس لها `get`.', 'The key is there, so its value `None` comes back, and `None` has no `get`.'), 'o = {"customer": None}\no.get("customer", {}).get("name")'),
    Q(B('ما الميزة الأساسية لقائمة القواميس على قائمة الـ tuples؟', 'What is the main advantage of a list of dictionaries over a list of tuples?'), [B('كل عمود له اسم واضح', 'Every column has a clear name'), B('تأخذ مساحة أقل في الذاكرة', 'It takes less memory'), B('تترتب وحدها حسب المفتاح', 'It sorts itself by key'), B('لا يمكن تغيير ما فيها', 'Nothing in it can change')], B('وإضافة حقل جديد لا تغيّر أماكن الحقول الأخرى فلا ينكسر الكود.', 'Adding a new field does not move the others, so the code does not break.')),
    Q(B('طلبان في الأول 3 منتجات وفي الثاني 2. كم صفاً في جدول «صف لكل منتج»؟', 'Two orders, the first with 3 products and the second with 2. How many rows are in a table with one row per product?'), ['5', '2', '6', '3'], B('كل منتج يأخذ صفاً، ورقم الطلب يتكرر في صفوفه: 3 + 2.', 'Each product takes a row, and the order number repeats in its rows: 3 + 2.')),
    Q(B('ماذا يفعل `{**order, "paid": True}`؟', 'What does `{**order, "paid": True}` do?'), [B('ينشئ قاموساً جديداً مع `paid`', 'Makes a new dictionary with `paid`'), B('يضيف `paid` إلى `order` نفسه', 'Adds `paid` to `order` itself'), B('يحذف كل المفاتيح ما عدا `paid`', 'Drops every key except `paid`'), B('يعيد `True` إذا كان مدفوعاً', 'Gives `True` when it is paid')], B('الأصل لا يتغير. وإذا كان فيه `paid` من قبل غلبت القيمة المكتوبة بعده.', 'The original does not change. If it already had `paid`, the value written after it wins.')),
    T(B('`users = [{"n": "A"}, {"n": "B"}]`. ما ناتج `users[-1]["n"]`؟', '`users = [{"n": "A"}, {"n": "B"}]`. What is `users[-1]["n"]`?'), ['B', '"B"', "'B'"], B('آخر سجل في القائمة، ثم قيمة المفتاح `n` منه.', 'The last record of the list, then its key `n`.'), null, 'users = [{"n": "A"}, {"n": "B"}]\nprint(users[-1]["n"])'),
    Q(B('جاءتك بيانات كبيرة لا تعرف شكلها. ما أول ما تفعله؟', 'You receive big data and do not know its shape. What do you do first?'), [B('اطبع النوع والمفاتيح وأول سجل', 'Print the type, the keys and the first record'), B('اطبع البيانات كلها دفعة واحدة', 'Print all the data in one go'), B('اكتب الكود ثم أصلح كل خطأ يظهر', 'Write the code and repair each error'), B('حوّلها إلى نص وابحث فيه عن القيمة', 'Turn it into text and search for the value')], B('ثلاثة أسطر تكشف الشكل، والباقي يتكرر غالباً على النمط نفسه.', 'Three lines reveal the shape, and the rest usually repeats the same pattern.')),
    Q(B('لماذا يخطئ جمع `order_total` من جدول فيه صف لكل منتج؟', 'Why is it wrong to add up `order_total` from a table with one row per product?'), [B('لأن المبلغ مكرر في كل صف من الطلب', 'The amount repeats in each row of the order'), B('لأن المنتجات ليس لها أسعار', 'The products have no prices'), B('لأن الصفوف غير مرتبة حسب الطلب', 'The rows are not sorted by order'), B('لأن `sum` لا تعمل مع القواميس', '`sum` does not work with dictionaries')], B('طلب من 3 منتجات يُحسب 3 مرات. اجمع قيم المنتجات، أو استعمل جدول الطلبات.', 'An order with 3 products is counted 3 times. Add up product values, or use the table of orders.')),
    O(B('رتّب ربط الطلبات بمدن العملاء.', 'Put the linking of orders to customer cities in order.'), [B('ابنِ فهرساً من البريد إلى العميل', 'Build an index from email to customer'), B('مرّ على الطلبات', 'Go through the orders'), B('خذ العميل من الفهرس بـ `get`', 'Take the customer from the index with `get`'), B('أضف مدينته إلى الطلب', 'Add the city to the order')], B('الفهرس يُبنى مرة واحدة، فلا نبحث في قائمة العملاء من أولها لكل طلب.', 'The index is built once, so we do not search the customer list from the top for every order.'))
  ]
};
