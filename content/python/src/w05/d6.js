// Python week 5, day 6 — review, project (an order report from JSON), test bank. Checked 2026-12-29 on Python 3.14.
const { B, Q, T, O } = require('../lib');
const ORDERS = `orders_json = """[
  {"id": 1, "status": "paid", "customer": {"name": "Sara", "email": "sara@x.com", "city": "Riyadh"},
   "items": [{"sku": "P-1", "name": "Pen", "price": 7.5, "qty": 10}, {"sku": "B-4", "name": "Bag", "price": 650, "qty": 1}]},
  {"id": 2, "status": "new", "customer": {"name": "Omar", "email": "omar@x.com", "city": "Jeddah"},
   "items": [{"sku": "L-2", "name": "Lamp", "price": 95, "qty": 2}]},
  {"id": 3, "status": "paid", "customer": {"name": "Mona", "email": "mona@x.com", "city": "Riyadh"},
   "items": [{"sku": "P-1", "name": "Pen", "price": 7.5, "qty": 4}]},
  {"id": 4, "status": "cancelled", "customer": {"name": "Omar", "email": "Omar@x.com ", "city": "Jeddah"},
   "items": [{"sku": "B-4", "name": "Bag", "price": 650, "qty": 1}]},
  {"id": 5, "status": "paid", "customer": {"name": "Ali", "email": "ali@x.com"},
   "items": [{"sku": "L-2", "name": "Lamp", "price": 95, "qty": 3}, {"sku": "P-1", "name": "Pen", "price": 7.5, "qty": 2}]},
  {"id": 6, "status": "cancelled", "customer": {"name": "Sara", "email": "sara@x.com", "city": "Riyadh"},
   "items": [{"sku": "L-2", "name": "Lamp", "price": 95, "qty": 1}]}
]"""`;
module.exports = {
  title: B('المراجعة والمشروع واختبار الأسبوع', 'Review, project and weekly test'),
  goal: B('تحلل طلبات متجر وصلت بشكل JSON، وتخرج تقريراً يمكن لبرنامج آخر أن يقرأه، ثم تختبر نفسك.', 'Analyse shop orders that arrived as JSON, produce a report another program can read, then test yourself.'),
  review: [
    B('`d[key]` حين يجب أن يوجد المفتاح، و`d.get(key, default)` حين قد يغيب.', '`d[key]` when the key must be there, `d.get(key, default)` when it may be missing.'),
    B('العدّ: `counts[x] = counts.get(x, 0) + 1`، أو `Counter`. والتجميع: `setdefault(k, []).append(x)`.', 'Counting: `counts[x] = counts.get(x, 0) + 1`, or `Counter`. Grouping: `setdefault(k, []).append(x)`.'),
    B('`(o.get("customer") or {}).get("phone")` آمنة من الغياب ومن `None` معاً.', '`(o.get("customer") or {}).get("phone")` is safe from both a missing key and `None`.'),
    B('المجموعات: `a - b` الناقص، و`a & b` المشترك. وحوّل القائمة إلى `set` قبل البحث المتكرر.', 'Sets: `a - b` for what is missing, `a & b` for what is shared. Turn a list into a `set` before searching it many times.'),
    B('فهرس `{c["id"]: c for c in rows}` يغنيك عن حلقة داخل حلقة.', 'An index, `{c["id"]: c for c in rows}`, saves you a loop inside a loop.'),
    B('`dumps` إلى نص و`loads` من نص. والمفاتيح تعود نصوصاً، والـ tuple يعود قائمة.', '`dumps` to text, `loads` from text. Keys come back as texts, and a tuple comes back as a list.')
  ],
  project: B('**تقرير طلبات المتجر** (`orders_report.py`). في أول الملف نص JSON فيه ستة طلبات. اقرأه واحسب:\n\n- `sales`: مجموع الطلبات المدفوعة فقط.\n- `by_status`: عدد الطلبات لكل حالة.\n- `top_customers`: أعلى عميلين حسب المدفوع. العميل يُعرف ببريده بعد تنظيفه.\n- `top_products`: أكثر منتجين حسب القطع المدفوعة.\n- `cities`: المدن المختلفة مرتبة. أحد الطلبات دون مدينة، فاكتب `unknown`.\n- `lost`: من ألغى طلباً ولم يدفع أي طلب.\n\nاطبع النتيجة نص JSON واحداً بـ `indent=2`. لا جمل ولا جداول: هذا الناتج سيقرؤه برنامج آخر. في الأسبوع 9 ستحفظه في ملف، وفي الأسبوع 13 ترسله إلى n8n.',
    '**The shop order report** (`orders_report.py`). At the top of the file is a JSON text with six orders. Read it and work out:\n\n- `sales`: the total of the paid orders only.\n- `by_status`: the number of orders in each state.\n- `top_customers`: the two customers who paid most. A customer is known by the cleaned email.\n- `top_products`: the two products with most paid pieces.\n- `cities`: the different cities, sorted. One order has no city, so write `unknown`.\n- `lost`: those who cancelled an order and never paid one.\n\nPrint the result as one JSON text with `indent=2`. No sentences and no tables: another program will read this output. In week 9 you will save it in a file, and in week 13 send it to n8n.'),
  data: ORDERS + `

# expected output
{
  "sales": 1055.0,
  "by_status": {
    "paid": 3,
    "new": 1,
    "cancelled": 2
  },
  "top_customers": [
    {
      "email": "sara@x.com",
      "paid": 725.0
    },
    {
      "email": "ali@x.com",
      "paid": 300.0
    }
  ],
  "top_products": [
    {
      "name": "Pen",
      "pieces": 16
    },
    {
      "name": "Lamp",
      "pieces": 3
    }
  ],
  "cities": [
    "Jeddah",
    "Riyadh",
    "unknown"
  ],
  "lost": [
    "omar@x.com"
  ]
}`,
  doneIf: [
    B('الناتج يطابق المتوقع تماماً، و`json.loads` تقرؤه دون خطأ.', 'The output matches the expected text exactly, and `json.loads` reads it with no error.'),
    B('الطلب دون مدينة لا يوقف البرنامج.', 'The order without a city does not stop the program.'),
    B('عمر عميل واحد مع أن البريد مكتوب بشكلين.', 'Omar is one customer, though the email is written in two ways.'),
    B('أضفت طلباً سابعاً من عندك وحسبت أثره بيدك أولاً، فتطابق الرقمان.', 'You added a seventh order, worked out its effect by hand first, and the numbers matched.'),
    B('كل مجموع يُحسب بمرور واحد على الطلبات، دون حلقة تبحث من البداية.', 'Every total comes from one pass over the orders, with no loop that searches from the start.')
  ],
  solution: B('1. `json.loads` تعطي قائمة قواميس، ثم حلقة واحدة تملأ كل القواميس معاً.\n2. البريد يُنظف مرة في أول الحلقة: `strip().lower()`، ويُستعمل بعدها في كل مكان.\n3. الحالة تُعدّ لكل طلب، أما المبالغ والقطع فداخل `if order["status"] == "paid":` فقط.\n4. المدن مجموعة، و`get("city", "unknown")` تعالج الغياب.\n5. `lost` طرح مجموعتين: من ألغى ناقص من دفع. سارة ألغت طلباً ولكنها دفعت آخر، فلا تظهر.\n6. المجموعة والأزواج تتحول إلى قوائم وقواميس قبل `dumps`، لأن JSON لا يعرف المجموعات، ولأن `{"email": ...}` أوضح للقارئ من زوج دون أسماء.',
    '1. `json.loads` gives a list of dictionaries, and one loop fills all the dictionaries together.\n2. The email is cleaned once at the top of the loop, `strip().lower()`, and used everywhere after that.\n3. The state is counted for every order, but amounts and pieces only inside `if order["status"] == "paid":`.\n4. The cities are a set, and `get("city", "unknown")` deals with the missing one.\n5. `lost` is one set minus another: those who cancelled minus those who paid. Sara cancelled an order but paid another, so she is not there.\n6. The set and the pairs become lists and dictionaries before `dumps`, because JSON does not know sets, and `{"email": ...}` is clearer to a reader than a pair without names.'),
  solutionCode: `# orders_report.py - turns shop orders (JSON) into a report (JSON)
import json
from collections import Counter

${ORDERS}

by_status, pieces, paid_by = Counter(), Counter(), Counter()
cities, cancelled = set(), set()

for order in json.loads(orders_json):
    customer = order["customer"]
    email = customer["email"].strip().lower()       # the customer's identity
    by_status[order["status"]] += 1
    cities.add(customer.get("city", "unknown"))
    if order["status"] == "cancelled":
        cancelled.add(email)
    if order["status"] == "paid":
        for item in order["items"]:
            paid_by[email] += item["price"] * item["qty"]
            pieces[item["name"]] += item["qty"]

report = {
    "sales": sum(paid_by.values()),
    "by_status": by_status,
    "top_customers": [{"email": e, "paid": amount} for e, amount in paid_by.most_common(2)],
    "top_products": [{"name": n, "pieces": count} for n, count in pieces.most_common(2)],
    "cities": sorted(cities),
    "lost": sorted(cancelled - paid_by.keys()),
}
print(json.dumps(report, indent=2, ensure_ascii=False))`,
  pitfalls: [
    B('جمع الطلبات الملغاة مع المبيعات: صفّ بالحالة قبل أي مبلغ.', 'Adding the cancelled orders to the sales: filter by state before any amount.'),
    B('استعمال الاسم بدلاً من البريد: شخصان باسم سارة يصبحان عميلاً واحداً.', 'Using the name in place of the email: two people called Sara become one customer.'),
    B('طباعة سطر عادي مع التقرير: كلمة واحدة زائدة تجعل الناتج JSON غير سليم للبرنامج التالي.', 'Printing an ordinary line with the report: one extra word makes the output invalid JSON for the next program.'),
    B('وضع المجموعة مباشرة في `dumps`: يظهر `TypeError`. حوّلها إلى قائمة مرتبة.', 'Putting the set straight into `dumps`: you get a `TypeError`. Turn it into a sorted list.')
  ],
  test: [
    T(B('`d = {"x": 3}`، ثم `d["x"] += 4`. ما قيمة `d["x"]`؟', '`d = {"x": 3}`, then `d["x"] += 4`. What is `d["x"]`?'), '7', B('تُقرأ القيمة القديمة ويُضاف إليها 4 وتُحفظ في المفتاح نفسه.', 'The old value is read, 4 is added, and it is stored under the same key.'), null, 'd = {"x": 3}\nd["x"] += 4\nprint(d["x"])'),
    Q(B('`d = {}`، ثم `d["n"] += 1`. ماذا يحدث؟', '`d = {}`, then `d["n"] += 1`. What happens?'), ['KeyError', B('تصبح القيمة 1', 'the value becomes 1'), B('تصبح القيمة `None`', 'the value becomes `None`'), 'TypeError'], B('يجب قراءة القيمة القديمة أولاً وهي غير موجودة. استعمل `get("n", 0) + 1`.', 'The old value has to be read first, and it is not there. Use `get("n", 0) + 1`.')),
    Q(B('أي سطر يقرأ هاتفاً قد يغيب ويضع `"-"` بدلاً منه؟', 'Which line reads a phone that may be missing and puts `"-"` in its place?'), ['c.get("phone", "-")', 'c["phone"] or "-"', 'c.get("phone" or "-")', 'c["phone", "-"]'], B('في السطر الثاني يقع `KeyError` قبل الوصول إلى `or`.', 'In the second line the `KeyError` comes before `or` is reached.')),
    Q(B('ما ناتج `list({"b": 1, "a": 2})`؟', 'What does `list({"b": 1, "a": 2})` give?'), ["['b', 'a']", "['a', 'b']", '[1, 2]', "[('b', 1), ('a', 2)]"], B('المفاتيح فقط، بترتيب إضافتها وليس أبجدياً.', 'Only the keys, in the order they were added, not by the alphabet.'), 'print(list({"b": 1, "a": 2}))'),
    T(B('ما ناتج `sum({"a": 2, "b": 5}.values())`؟', 'What does `sum({"a": 2, "b": 5}.values())` give?'), '7', B('`values()` تعطي القيم وحدها، فتُجمع 2 و5.', '`values()` gives the values alone, so 2 and 5 are added.'), null, 'print(sum({"a": 2, "b": 5}.values()))'),
    Q(B('كيف تجد اسم المنتج الأغلى في `prices`؟', 'How do you find the name of the dearest product in `prices`?'), ['max(prices, key=prices.get)', 'max(prices)', 'max(prices.values())', 'max(prices.items())[0]'], B('`max(prices)` تعطي آخر اسم أبجدياً، و`max(prices.values())` تعطي السعر.', '`max(prices)` gives the last name by the alphabet, and `max(prices.values())` gives the price.')),
    Q(B('`settings = user | defaults`. ما المشكلة؟', '`settings = user | defaults`. What is the problem?'), [B('القيم المبدئية تغلب اختيار المستخدم', 'The defaults win over the user’s choice'), B('القاموسان يتغيران بعد الدمج', 'Both dictionaries change after merging'), B('يظهر خطأ إذا تكرر مفتاح بينهما', 'A key in both gives an error'), B('تضيع المفاتيح المشتركة بينهما', 'Keys found in both are lost')], B('الأيمن يغلب دائماً، فاكتب `defaults | user`.', 'The right one always wins, so write `defaults | user`.')),
    Q(B('`b = a` وهما قاموس، ثم `b["x"] = 1`. ماذا حدث لـ `a`؟', '`b = a`, a dictionary, then `b["x"] = 1`. What happened to `a`?'), [B('أُضيف إليه `x` أيضاً', 'It got `x` as well'), B('لم يتغير', 'It did not change'), B('أصبح فارغاً', 'It became empty'), B('ظهر خطأ عند الإضافة', 'An error showed')], B('اسمان لقاموس واحد كما في القوائم. للنسخ `a.copy()`.', 'Two names for one dictionary, as with lists. To copy, use `a.copy()`.')),
    T(B('`from collections import Counter`. ما ناتج `Counter("aabba")["a"]`؟', '`from collections import Counter`. What does `Counter("aabba")["a"]` give?'), '3', B('يمر على النص حرفاً حرفاً، والحرف `a` ظهر ثلاث مرات.', 'It goes through the text letter by letter, and `a` appears three times.'), null, 'from collections import Counter\nprint(Counter("aabba")["a"])'),
    Q(B('ماذا تعطي `most_common(2)`؟', 'What does `most_common(2)` give?'), [B('قائمة من زوجين: القيمة وعددها', 'A list of two pairs: value and count'), B('قاموساً فيه أكثر مفتاحين تكراراً', 'A dictionary with the top two keys'), B('رقمين هما أكبر عددين', 'Two numbers, the largest counts'), B('كل قيمة ظهرت مرتين', 'Every value that appears twice')], B('لذلك تمر عليها بالتفكيك: `for word, n in c.most_common(2):`.', 'So you go through it by unpacking: `for word, n in c.most_common(2):`.')),
    Q(B('ما الذي يحدث في `groups.setdefault("HR", []).append("Mona")` والمفتاح موجود؟', 'What happens in `groups.setdefault("HR", []).append("Mona")` when the key is there?'), [B('يضاف الاسم إلى القائمة الموجودة', 'The name joins the existing list'), B('تُستبدل القائمة بقائمة فارغة', 'The list is replaced by an empty one'), B('يظهر `KeyError` لتكرار المفتاح', 'A `KeyError` shows for the repeated key'), B('لا يحدث شيء على الإطلاق', 'Nothing at all happens')], B('القيمة المبدئية تُستعمل حين يغيب المفتاح فقط.', 'The starting value is used only when the key is missing.')),
    Q(B('كتبت `groups.get(k, []).append(x)`، والقاموس بقي فارغاً. لماذا؟', 'You wrote `groups.get(k, []).append(x)`, and the dictionary stayed empty. Why?'), [B('القائمة البديلة لم تُحفظ في القاموس', 'The default list was never stored'), B('`append` لا تعمل مع القوائم الفارغة', '`append` fails on empty lists'), B('`get` تحذف المفتاح بعد قراءته', '`get` deletes the key after reading'), B('المفتاح `k` يجب أن يكون رقماً', 'The key `k` must be a number')], B('`get` تقرأ فقط. استعمل `setdefault` أو `defaultdict(list)`.', '`get` only reads. Use `setdefault` or `defaultdict(list)`.')),
    T(B('ما ناتج `len({w: len(w) for w in ["hi", "bye", "hi"]})`؟', 'What does `len({w: len(w) for w in ["hi", "bye", "hi"]})` give?'), '2', B('المفتاح `hi` مكرر، فيُكتب فوق نفسه ويبقى مرة واحدة.', 'The key `hi` repeats, so it is written over itself and stays once.'), null, 'print(len({w: len(w) for w in ["hi", "bye", "hi"]}))'),
    Q(B('أي سطر يبني فهرساً من الرقم إلى السجل؟', 'Which line builds an index from the id to the record?'), ['{r["id"]: r for r in rows}', '{r: r["id"] for r in rows}', '[r["id"] for r in rows]', '{r["id"], r for r in rows}'], B('المفتاح قبل النقطتين والقيمة بعدهما. والقاموس لا يصلح مفتاحاً.', 'The key goes before the colon and the value after it. A dictionary cannot be a key.')),
    Q(B('لماذا الفهرس أفضل من البحث في القائمة لكل طلب؟', 'Why is an index better than searching the list for every order?'), [B('يصل إلى السجل مباشرة دون مرور', 'It goes straight to the record'), B('يصحح الأخطاء الإملائية في الأرقام', 'It corrects spelling mistakes in ids'), B('يحفظ البيانات بعد إغلاق البرنامج', 'It keeps the data after the program ends'), B('يسمح بتكرار الرقم مرات كثيرة', 'It allows the same id many times')], B('مع ألف طلب وألف عميل: ألف خطوة بدلاً من مليون.', 'With a thousand orders and a thousand customers: a thousand steps, not a million.')),
    T(B('`o = {"items": [{"q": 2}, {"q": 5}]}`. ما ناتج `o["items"][1]["q"]`؟', '`o = {"items": [{"q": 2}, {"q": 5}]}`. What is `o["items"][1]["q"]`?'), '5', B('العنصر الثاني من القائمة ثم المفتاح `q` منه.', 'The second item of the list, then its key `q`.'), null, 'o = {"items": [{"q": 2}, {"q": 5}]}\nprint(o["items"][1]["q"])'),
    Q(B('`TypeError: list indices must be integers or slices, not str`. ما الخطأ المعتاد؟', '`TypeError: list indices must be integers or slices, not str`. What is the usual mistake?'), [B('قرأت قائمة كأنها قاموس', 'Reading a list as if it were a dictionary'), B('كتبت مفتاحاً بحرف كبير بالخطأ', 'Typing a key with a wrong capital'), B('قرأت قاموساً فارغاً من البداية', 'Reading an empty dictionary'), B('نسيت علامتي التنصيص حول المفتاح', 'Forgetting the quotes around the key')], B('كتبت مثلاً `orders["id"]` والصحيح `orders[0]["id"]`، أو مرّ على القائمة.', 'For example `orders["id"]` where `orders[0]["id"]` was needed, or a loop over the list.')),
    Q(B('كيف تقرأ `phone` بأمان إذا كان `customer` غائباً أو `None`؟', 'How do you read `phone` safely when `customer` may be missing or `None`?'), ['(o.get("customer") or {}).get("phone")', 'o.get("customer", {}).get("phone")', 'o["customer"].get("phone")', 'o.get("customer").get("phone", {})'], B('`or {}` تعالج الحالتين. والسطر الثاني يفشل حين تكون القيمة `None`.', '`or {}` covers both cases. The second line fails when the value is `None`.')),
    Q(B('أي عمل يناسبه `pprint`؟', 'Which job suits `pprint`?'), [B('قراءة سجل متداخل بعينك', 'Reading a nested record yourself'), B('إرسال سجل إلى موقع آخر', 'Sending a record to another site'), B('حفظ سجل في ملف JSON', 'Saving a record as JSON'), B('جمع أرقام سجل متداخل', 'Adding up the numbers of a record')], B('ناتجه للعين فقط وبشكل بايثون. للإرسال والحفظ استعمل `json.dumps`.', 'Its output is for the eye only and in Python form. To send or store, use `json.dumps`.')),
    T(B('`a = {"x": 1}`. ما ناتج `{**a, "x": 9}["x"]`؟', '`a = {"x": 1}`. What is `{**a, "x": 9}["x"]`?'), '9', B('المفتاح المكتوب بعد النثر يغلب، والأصل `a` لا يتغير.', 'The key written after the spread wins, and the original `a` does not change.'), null, 'a = {"x": 1}\nprint({**a, "x": 9}["x"])'),
    Q(B('ما ناتج `{1, 2, 3} - {2, 5}`؟', 'What does `{1, 2, 3} - {2, 5}` give?'), ['{1, 3}', '{1, 3, 5}', '{5}', '{2}'], B('يُحذف من الأولى ما يوجد في الثانية، والرقم 5 لا أثر له.', 'What is in the second is taken from the first, and the 5 has no effect.'), 'print({1, 2, 3} - {2, 5})'),
    Q(B('أي سؤال يجيب عنه `a & b`؟', 'Which question does `a & b` answer?'), [B('من اشترى في الشهرين معاً؟', 'Who bought in both months?'), B('من اشترى في أي من الشهرين؟', 'Who bought in either month?'), B('من اشترى في الأول وحده؟', 'Who bought only in the first?'), B('كم مرة اشترى كل عميل؟', 'How often did each one buy?')], B('المشترك بين المجموعتين. والسؤال الأخير عمل `Counter` وليس المجموعات.', 'What the two sets share. The last question is a job for `Counter`, not for sets.')),
    T(B('ما ناتج `{1, 2} <= {1, 2, 3}`؟', 'What does `{1, 2} <= {1, 2, 3}` give?'), 'True', B('كل عناصر الأولى موجودة في الثانية، فهي مجموعة جزئية منها.', 'Every item of the first is in the second, so it is a subset.'), null, 'print({1, 2} <= {1, 2, 3})'),
    Q(B('أي قيمة لا يمكن وضعها في `set`؟', 'Which value cannot go into a `set`?'), ['[1, 2]', '(1, 2)', '"1, 2"', '1.2'], B('القائمة تتغير، فليس لها hash ثابت. حوّلها إلى tuple أولاً.', 'A list can change, so it has no fixed hash. Turn it into a tuple first.')),
    Q(B('`len(names) != len(set(names))` تكون `True`. ماذا يعني ذلك؟', '`len(names) != len(set(names))` is `True`. What does it mean?'), [B('في القائمة تكرار', 'The list has repeats'), B('القائمة فارغة', 'The list is empty'), B('القائمة غير مرتبة', 'The list is not sorted'), B('في القائمة نص فارغ', 'The list has an empty text')], B('المجموعة حذفت شيئاً، أي أن قيمة واحدة على الأقل ظهرت أكثر من مرة.', 'The set dropped something, so at least one value appears more than once.')),
    Q(B('لماذا لا تعتمد على `list(set(a))[0]`؟', 'Why should you not rely on `list(set(a))[0]`?'), [B('المجموعة لا تضمن ترتيباً', 'A set promises no order'), B('المجموعة تحذف أول عنصر', 'A set drops the first item'), B('`list` لا تقبل مجموعة', '`list` does not accept a set'), B('الناتج نص وليس عنصراً', 'The result is a text')], B('قد يأتي عنصر مختلف في كل تشغيل. استعمل `sorted` أو `dict.fromkeys`.', 'A different item may come out on each run. Use `sorted` or `dict.fromkeys`.')),
    Q(B('عندك `required` مجموعة، و`record` قاموس. ما الأنسب لرسالة الخطأ؟', '`required` is a set and `record` a dictionary. What suits the error message best?'), ['required - record.keys()', 'record.keys() - required', 'required & record.keys()', 'required in record'], B('تعطي أسماء الحقول الناقصة نفسها، والعكس يعطي الحقول الزائدة.', 'It gives the names of the missing fields themselves; the other way gives the extra ones.')),
    Q(B('ما الفرق بين `json.dumps` و`json.loads`؟', 'What is the difference between `json.dumps` and `json.loads`?'), [B('الأولى تعطي نصاً والثانية تقرؤه', 'The first makes text, the second reads it'), B('الأولى تقرأ النص والثانية تكتبه', 'The first reads text, the second makes it'), B('الأولى للقوائم والثانية للقواميس', 'The first is for lists, the second for dictionaries'), B('الأولى للأرقام والثانية للنصوص', 'The first is for numbers, the second for texts')], B('الحرف s في آخرهما من string، فكلتاهما تتعامل مع نص.', 'The s at the end of both is for string: both deal with text.')),
    T(B('ما ناتج `json.loads("[1, 2, 3]")[0]`؟', 'What does `json.loads("[1, 2, 3]")[0]` give?'), '1', B('أصبح النص قائمة أرقام حقيقية، والمكان 0 هو الأول.', 'The text has become a real list of numbers, and position 0 is the first.'), null, 'import json\nprint(json.loads("[1, 2, 3]")[0])'),
    Q(B('ما الذي يعود بعد الذهاب والعودة عبر JSON من `(1, 2)`؟', 'What comes back from `(1, 2)` after a round trip through JSON?'), ['[1, 2]', '(1, 2)', '"(1, 2)"', '{1, 2}'], B('ليس في JSON tuple، فيُكتب array ويعود قائمة.', 'JSON has no tuple; it is written as an array and comes back as a list.'), 'import json\nprint(json.loads(json.dumps((1, 2))))'),
    Q(B('أي نص يعطي `JSONDecodeError`؟', 'Which text gives a `JSONDecodeError`?'), ['{"ok": True}', '{"ok": true}', '[]', '"ok"'], B('`True` بحرف كبير من بايثون. ونص أو قائمة وحدهما JSON سليم.', '`True` with a capital is Python. A text or a list alone is valid JSON.'), ),
    Q(B('`json.dumps({"d": {1, 2}})` يعطي `TypeError`. ما الحل الأوضح؟', '`json.dumps({"d": {1, 2}})` gives a `TypeError`. What is the clearest fix?'), ['{"d": sorted({1, 2})}', '{"d": str({1, 2})}', '{"d": dict({1, 2})}', '{"d": len({1, 2})}'], B('القائمة المرتبة تصل كقائمة. أما `str` فترسل نصاً لا يفهمه الطرف الآخر.', 'A sorted list arrives as a list. `str` sends a text the other side cannot use.')),
    Q(B('وصلك JSON كبير وتريد مقارنته بنسخة قديمة سطراً سطراً. أي خيارين يساعدان؟', 'You want to compare a big JSON with an old version line by line. Which two options help?'), ['indent=2, sort_keys=True', 'indent=0, default=str', 'ensure_ascii=True, indent=None', 'sort_keys=False, default=str'], B('كل قيمة في سطر، والمفاتيح بترتيب ثابت، فيظهر الفرق الحقيقي وحده.', 'Each value is on its own line and the keys are in a fixed order, so only real differences show.')),
    Q(B('خدمة ذكاء اصطناعي أعادت كلاماً قبل الـ JSON وبعده. ما أول خطوة؟', 'An AI service sent back words before and after the JSON. What is the first step?'), [B('خذ ما بين أول `{` وآخر `}`', 'Take what lies from the first `{` to the last `}`'), B('مرّر الإجابة كلها إلى `eval`', 'Pass the whole answer to `eval`'), B('احذف كل المسافات من الإجابة', 'Remove every space from the answer'), B('اقرأها بـ `json.dumps` مرتين', 'Read the whole answer twice with `json.dumps`')], B('ثم اقرأ الجزء بـ `loads` وافحص الحقول، فقد يكون ناقصاً أيضاً.', 'Then read that part with `loads` and check the fields, as it may be incomplete too.')),
    Q(B('طلبان متطابقان وصلا مرتين بالخطأ. ما الأفضل لاكتشافهما؟', 'The same order arrived twice by mistake. What is the best way to notice?'), [B('مجموعة بأرقام الطلبات التي عولجت', 'A set of the ids already handled'), B('مقارنة كل طلب بالذي قبله فقط', 'Comparing each order with the one before'), B('ترتيب الطلبات حسب المبلغ', 'Sorting the orders by amount'), B('عدّ الطلبات في آخر اليوم', 'Counting the orders at the end of the day')], B('اسأل `if id in done:` قبل التنفيذ. والتكرار قد لا يأتي متتالياً.', 'Ask `if id in done:` before acting. A repeat may not come right after the first.')),
    T(B('اكتب اسم الوحدة التي فيها `Counter` و`defaultdict`.', 'Type the name of the module that holds `Counter` and `defaultdict`.'), 'collections', B('`from collections import Counter, defaultdict` في أول الملف.', '`from collections import Counter, defaultdict` at the top of the file.')),
    Q(B('`for k in d: del d[k]` يعطي:', '`for k in d: del d[k]` gives:'), ['RuntimeError', 'KeyError', B('قاموساً فارغاً دون خطأ', 'an empty dictionary, no error'), 'TypeError'], B('تغيّر الحجم أثناء المرور. استعمل `for k in list(d):` أو `d.clear()`.', 'The size changed on the way. Use `for k in list(d):`, or `d.clear()`.')),
    Q(B('عميل ألغى طلباً ودفع طلباً آخر. هل يظهر في `cancelled - paid`؟', 'A customer cancelled one order and paid another. Do they show in `cancelled - paid`?'), [B('لا، لأنه في المجموعتين', 'No, being in both sets'), B('نعم، لأنه ألغى طلباً', 'Yes, having cancelled'), B('نعم، ولكن مرتين', 'Yes, but twice'), B('يظهر خطأ عند الطرح', 'The minus gives an error')], B('الطرح يحذف كل من دفع، ولو كان قد ألغى طلباً أيضاً.', 'The minus removes everyone who paid, even if they also cancelled something.')),
    O(B('رتّب قراءة بيانات API لا تعرف شكلها.', 'Put the reading of API data of unknown shape in order.'), [B('اطبع النوع: قائمة أم قاموس؟', 'Print the type: list or dictionary?'), B('اطبع مفاتيح أول سجل', 'Print the keys of the first record'), B('اكتب الطريق إلى القيمة المطلوبة', 'Write the path to the value you need'), B('طبّقه على كل السجلات مع الحالات الناقصة', 'Use it on every record, with the missing cases')], B('سجل واحد يكفي لفهم الشكل، ثم تكشف بقية السجلات الحالات الناقصة.', 'One record is enough to learn the shape, then the rest reveal the missing cases.')),
    Q(B('ما الأنسب مفتاحاً يميز العميل؟', 'What is best as the key that identifies a customer?'), [B('بريده بعد توحيد الحروف', 'The email, in small letters'), B('اسمه الأول كما كُتب', 'The first name as typed'), B('مدينته واسمه معاً', 'The city and name together'), B('ترتيبه في القائمة', 'The place in the list')], B('الأسماء تتكرر والترتيب يتغير، والبريد يخص شخصاً واحداً غالباً.', 'Names repeat and places change, while an email usually belongs to one person.')),
    T(B('`t = {}`، ثم `t["a", 1] = 5`. ما ناتج `t[("a", 1)]`؟', '`t = {}`, then `t["a", 1] = 5`. What is `t[("a", 1)]`?'), '5', B('الفاصلة بين القوسين المربعين تصنع tuple، فالمفتاح هو نفسه.', 'The comma inside the square brackets makes a tuple, so it is the same key.'), null, 't = {}\nt["a", 1] = 5\nprint(t[("a", 1)])'),
    Q(B('برنامجك يطبع JSON ليقرأه برنامج آخر. ما الذي يفسده؟', 'Your program prints JSON for another program to read. What breaks it?'), [B('سطر `print("Done")` في آخره', 'A `print("Done")` line at the end'), B('استعمال `indent=2` في الطباعة', 'Using `indent=2` when printing'), B('مفاتيح غير مرتبة أبجدياً', 'Keys that are not in order'), B('قائمة فارغة في أحد الحقول', 'An empty list in a field')], B('المسافات والترتيب والقوائم الفارغة كلها سليمة، والكلام الزائد ليس JSON.', 'Spaces, order and empty lists are all valid; extra words are not JSON.'))
  ]
};
