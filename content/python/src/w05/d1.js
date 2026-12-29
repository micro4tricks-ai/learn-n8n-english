// Python week 5, day 1 — dictionaries: make, read, get, change, delete, loop. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('القاموس: كل قيمة لها اسم', 'The dictionary: every value has a name'),
  goal: B('تحفظ بيانات شيء واحد بأسماء واضحة، وتقرأ منها دون أن يتوقف البرنامج عند اسم ناقص، وتمر على كل ما فيها.',
    'Keep the data of one thing under clear names, read it without stopping when a name is missing, and go through all of it.'),
  learn: [
    L(B('اسم بدلاً من رقم', 'A name in place of a number'),
      B('في الأسبوع الماضي كتبت `row[2]` وكان عليك أن تتذكر أن الرقم 2 هو المبلغ. القاموس (`dict`) يحل ذلك: كل قيمة لها **مفتاح** تكتبه أنت.\n\n`customer = {"name": "Sara", "orders": 3}`\n\nتقرأ بـ `customer["name"]`. المفتاح نص في الغالب، والقيمة أي شيء: رقم أو نص أو قائمة أو قاموس آخر. وكل مفتاح يظهر مرة واحدة فقط.',
        'Last week you wrote `row[2]` and had to remember that number 2 is the amount. A dictionary (`dict`) solves this: every value has a **key** that you write.\n\n`customer = {"name": "Sara", "orders": 3}`\n\nYou read with `customer["name"]`. The key is usually a text, and the value is anything: a number, a text, a list or another dictionary. Each key appears only once.'),
      `customer = {"name": "Sara", "city": "Riyadh", "orders": 3}
print(customer["name"], customer["orders"])
print(len(customer))
prices = {"pen": 7.5, "bag": 650, "pen": 8}     # the same key twice
print(prices)`,
      B('مفتاح مكرر عند الكتابة لا يعطي خطأ: القيمة الأخيرة تبقى والأولى تضيع. راجع القواميس الطويلة التي تكتبها بيدك.', 'A key written twice gives no error: the last value stays and the first is lost. Check long dictionaries that you type by hand.'), { run: 1 }),
    L(B('أضف وغيّر واحذف', 'Add, change and delete'),
      B('سطر واحد للإضافة والتغيير: `d[key] = value`. إذا كان المفتاح موجوداً تغيرت قيمته، وإلا أُضيف. لذلك فالخطأ الإملائي في المفتاح لا يعطي رسالة، بل يضيف مفتاحاً جديداً.\n\n- `d.pop("x")` يحذف ويعيد القيمة، و`d.pop("x", None)` لا يعطي خطأ إذا لم يوجد.\n- `del d["x"]` يحذف فقط.\n- `d.update({...})` يضيف عدة مفاتيح ويغيّر الموجود منها.',
        'One line both adds and changes: `d[key] = value`. If the key is there its value changes; if not, it is added. So a spelling mistake in a key gives no message; it just adds a new key.\n\n- `d.pop("x")` removes and gives the value back, and `d.pop("x", None)` gives no error when it is missing.\n- `del d["x"]` only removes.\n- `d.update({...})` adds several keys and changes those already there.'),
      `customer = {"name": "Sara", "orders": 3}
customer["orders"] += 1             # change
customer["vip"] = True              # add
customer["Orders"] = 9              # a new key: capitals matter!
print(customer)
wrong = customer.pop("Orders")
customer.update({"city": "Riyadh", "vip": False})
print(wrong, customer)
print(customer.pop("fax", None))`, null, { run: 1 }),
    L(B('مفتاح ناقص: `get` و`in`', 'A missing key: `get` and `in`'),
      B('`customer["phone"]` تعطي `KeyError` إذا لم يوجد المفتاح، ويتوقف البرنامج. عندك خياران، ولكل منهما وقته:\n\n- المفتاح **يجب** أن يوجد: استعمل القوسين. الخطأ هنا مفيد لأنه يكشف بيانات ناقصة.\n- المفتاح **قد** يغيب: استعمل `customer.get("phone", "-")`، فتأخذ البديل بلا خطأ.\n\n`get` دون بديل تعيد `None`. و`"phone" in customer` تسأل عن المفاتيح وليس القيم.',
        '`customer["phone"]` gives a `KeyError` when the key is not there, and the program stops. You have two choices, each with its time:\n\n- The key **must** be there: use the brackets. Here the error is useful, because it reveals missing data.\n- The key **may** be missing: use `customer.get("phone", "-")` and take the default with no error.\n\n`get` without a default gives `None`. `"phone" in customer` asks about the keys, not the values.'),
      `customer = {"name": "Sara", "city": "Riyadh", "discount": 0}
print(customer.get("phone"))
print(customer.get("phone", "no phone"))
print("city" in customer, "Riyadh" in customer)
print(customer.get("discount", 10), customer.get("discount") or 10)
print(customer["phone"])`,
      B('السطر قبل الأخير فيه فخ: `or 10` تستبدل الصفر أيضاً لأنه يُحسب `False`. والبديل داخل `get` يُستعمل عند غياب المفتاح فقط.', 'The line before the last holds a trap: `or 10` replaces zero too, because it counts as `False`. The default inside `get` is used only when the key is missing.'), { run: 1, err: 1 }),
    L(B('مرّ على القاموس', 'Go through a dictionary'),
      B('- `for key in d:` تعطي المفاتيح.\n- `for value in d.values():` تعطي القيم.\n- `for key, value in d.items():` تعطي الاثنين، وهي ما ستستعمله أكثر من غيرها.\n\nالترتيب هو ترتيب الإضافة. و`sum(d.values())` تجمع القيم، و`sorted(d)` تعطي قائمة المفاتيح مرتبة.\n\nولا تضف مفاتيح أو تحذفها أثناء المرور، فذلك يعطي `RuntimeError`. مرّ على نسخة: `for k in list(d):`.',
        '- `for key in d:` gives the keys.\n- `for value in d.values():` gives the values.\n- `for key, value in d.items():` gives both, and is the one you will use most.\n\nThe order is the order of adding. `sum(d.values())` adds up the values, and `sorted(d)` gives a sorted list of the keys.\n\nDo not add or remove keys on the way; that gives a `RuntimeError`. Go through a copy: `for k in list(d):`.'),
      `prices = {"pen": 7.5, "notebook": 45, "bag": 650}
for item, price in prices.items():
    print(f"{item:<10}{price:>8.2f}")
print(list(prices), sum(prices.values()))
print(sorted(prices), max(prices, key=prices.get))

for item in list(prices):           # a copy of the keys
    if prices[item] < 10:
        del prices[item]
print(prices)`, null, { run: 1 }),
    L(B('ابنِ قاموساً، وادمج قاموسين', 'Build one, and merge two'),
      B('- من أزواج: `dict([("a", 1), ("b", 2)])`، أو من قائمتين: `dict(zip(names, prices))`.\n- الدمج: `defaults | user` يعطي قاموساً جديداً، والأيمن يغلب عند التكرار. هكذا تُبنى الإعدادات: قيم مبدئية، ثم ما اختاره المستخدم فوقها.\n- جدول بحث بدلاً من سلسلة `elif` طويلة: `days = {"express": 1, "standard": 3}` ثم `days.get(service)`.\n\nوالقاموس مثل القائمة في النسخ: `b = a` اسم ثانٍ، و`a.copy()` نسخة سطحية.',
        '- From pairs: `dict([("a", 1), ("b", 2)])`, or from two lists: `dict(zip(names, prices))`.\n- Merging: `defaults | user` gives a new dictionary, and the right one wins when a key is in both. This is how settings are built: starting values, then what the user chose on top.\n- A lookup in place of a long `elif` chain: `days = {"express": 1, "standard": 3}`, then `days.get(service)`.\n\nA dictionary copies like a list: `b = a` is a second name, and `a.copy()` is a shallow copy.'),
      `prices = dict(zip(["pen", "bag"], [7.5, 650]))
print(prices)

defaults = {"lang": "ar", "currency": "SAR", "rows": 20}
chosen = {"rows": 50}
print(defaults | chosen)
print(defaults["rows"])               # defaults did not change

delivery = {"express": 1, "standard": 3}
for service in ["express", "drone"]:
    print(service, delivery.get(service, "unknown"))`, null, { run: 1 })
  ],
  practice: [
    P('اكتب قاموساً لمنتج: اسم وسعر وكمية وألوان (قائمة). اطبع جملة منه، ثم أضف لوناً جديداً.', 'Write a dictionary for a product: name, price, quantity and colours (a list). Print a sentence from it, then add a new colour.', '`product["colours"].append("blue")` تغيّر القائمة التي داخل القاموس.', '`product["colours"].append("blue")` changes the list inside the dictionary.'),
    P('اطلب مفتاحاً غير موجود بالقوسين، واقرأ الخطأ، ثم بـ `get` مع بديل.', 'Ask for a key that is not there with brackets, read the error, then use `get` with a default.', "`KeyError: 'phone'`: الرسالة هي اسم المفتاح نفسه لا أكثر.", "`KeyError: 'phone'`: the message is just the name of the key."),
    P('اكتب قائمة أسعار من خمسة منتجات، ثم اقرأ اسماً من المستخدم واطبع سعره أو `not sold here`.', 'Write a price list of five products, then read a name from the user and print its price, or `not sold here`.', 'اكتب الاسم بحروف كبيرة ومسافة زائدة. هل ما زال يُعثر عليه؟', 'Type the name in capitals with an extra space. Is it still found?'),
    P('حوّل سلسلة `elif` لأيام التوصيل من الأسبوع الثالث إلى قاموس.', 'Turn the `elif` chain for delivery days from week three into a dictionary.', 'أربعة أسطر أو أكثر تصبح سطرين، وإضافة خدمة جديدة لا تحتاج إلى كود.', 'Four lines or more become two, and a new service needs no new code.'),
    P('امشِ على قائمة الأسعار واطبعها جدولاً، ثم اطبع أغلى منتج والمجموع.', 'Go through the price list and print it as a table, then print the dearest product and the sum.', '`max(prices, key=prices.get)` تعطي الاسم وليس السعر.', '`max(prices, key=prices.get)` gives the name, not the price.'),
    P('احذف داخل `for key in d:` مباشرة لترى الخطأ، ثم أصلحه بـ `list(d)`.', 'Delete inside a plain `for key in d:` to see the error, then repair it with `list(d)`.', '`RuntimeError: dictionary changed size during iteration`.', '`RuntimeError: dictionary changed size during iteration`.')
  ],
  drills: [
    D(B('أضف إلى `product` مفتاح `stock` بقيمة 12، وارفع `price` بمقدار 5.', 'Add the key `stock` with the value 12 to `product`, and raise `price` by 5.'),
      'product = {"name": "Lamp", "price": 95}\n', { test: 'assert product == {"name": "Lamp", "price": 100, "stock": 12}, "product = " + str(product)' },
      [B('الإضافة والتغيير بالشكل نفسه.', 'Adding and changing have the same shape.'), B('`product["price"] += 5`', '`product["price"] += 5`')],
      'product = {"name": "Lamp", "price": 95}\nproduct["stock"] = 12\nproduct["price"] += 5\n'),
    D(B('اطبع هاتف العميل، أو `no phone` إذا لم يوجد المفتاح.', 'Print the customer’s phone, or `no phone` when the key is not there.'),
      'customer = {"name": "Omar", "city": "Jeddah"}\nprint(customer["phone"])\n', { out: 'no phone' },
      [B('طريقة تأخذ مفتاحاً وبديلاً.', 'A method that takes a key and a default.'), B('`customer.get("phone", "no phone")`', '`customer.get("phone", "no phone")`')],
      'customer = {"name": "Omar", "city": "Jeddah"}\nprint(customer.get("phone", "no phone"))\n'),
    D(B('احسب `total` للسلة: كل اسم في `cart` له كمية، والأسعار في `prices`.', 'Work out the `total` of the cart: each name in `cart` has a quantity, and the prices are in `prices`.'),
      'prices = {"pen": 5, "bag": 200, "lamp": 90}\ncart = {"pen": 4, "lamp": 2}\ntotal = sum(prices.values())\n', { test: 'assert total == 200, "total = " + str(total)' },
      [B('مرّ على السلة وليس على الأسعار.', 'Go through the cart, not the prices.'), B('`for name, qty in cart.items():` ثم `prices[name] * qty`.', '`for name, qty in cart.items():`, then `prices[name] * qty`.')],
      'prices = {"pen": 5, "bag": 200, "lamp": 90}\ncart = {"pen": 4, "lamp": 2}\ntotal = 0\nfor name, qty in cart.items():\n    total += prices[name] * qty\n'),
    D(B('ادمج الإعدادات في `settings` بحيث يغلب اختيار المستخدم، دون تغيير `defaults`.', 'Merge the settings into `settings` so that the user’s choice wins, without changing `defaults`.'),
      'defaults = {"lang": "ar", "rows": 20}\nuser = {"rows": 50, "dark": True}\nsettings = user | defaults\n', { test: 'assert settings == {"lang": "ar", "rows": 50, "dark": True}, "settings = " + str(settings)\nassert defaults == {"lang": "ar", "rows": 20}, "defaults changed"' },
      [B('أي الجهتين تغلب مع `|`؟', 'Which side wins with `|`?'), B('الأيمن يغلب: `defaults | user`.', 'The right one wins: `defaults | user`.')],
      'defaults = {"lang": "ar", "rows": 20}\nuser = {"rows": 50, "dark": True}\nsettings = defaults | user\n'),
    D(B('احذف من `stock` كل منتج كميته صفر.', 'Delete every product with a quantity of zero from `stock`.'),
      'stock = {"pen": 5, "bag": 0, "lamp": 2, "desk": 0}\nfor name in stock:\n    if stock[name] == 0:\n        del stock[name]\n', { test: 'assert stock == {"pen": 5, "lamp": 2}, "stock = " + str(stock)' },
      [B('مرّ على نسخة من المفاتيح.', 'Go through a copy of the keys.'), B('`for name in list(stock):`', '`for name in list(stock):`')],
      'stock = {"pen": 5, "bag": 0, "lamp": 2, "desk": 0}\nfor name in list(stock):\n    if stock[name] == 0:\n        del stock[name]\n')
  ],
  code: [
    C(B('فاتورة من قائمة أسعار', 'An invoice from a price list'),
      `prices = {"pen": 7.5, "notebook": 45, "bag": 650}
order = {"pen": 4, "bag": 1, "tent": 2}
total, missing = 0, []
for name, qty in order.items():
    if name not in prices:
        missing.append(name)
        continue
    line = prices[name] * qty
    total += line
    print(f"{name:<10}{qty:>3} x {prices[name]:>7.2f} = {line:>8.2f}")
print(f"Total {total:.2f}", "| no price for:", missing)`),
    C(B('قاموس من نص فيه أسطر `key=value`', 'A dictionary from lines of `key=value`'),
      `text = """host = mail.shop.com
port = 587
# a comment
user=info"""
config = {}
for line in text.splitlines():
    line = line.strip()
    if not line or line.startswith("#"):
        continue
    key, value = line.split("=", 1)
    config[key.strip()] = value.strip()
print(config)`)
  ],
  words: [
    W('dictionary', 'مجموعة قيم لكل منها مفتاح', 'a collection where every value has a key', '{"name": "Sara", "orders": 3}'),
    W('key', 'الاسم الذي تقرأ به القيمة', 'the name you read a value by', 'customer["name"]'),
    W('value', 'ما يُحفظ تحت المفتاح', 'what is stored under the key', '"Sara"'),
    W('get()', 'تقرأ مفتاحاً مع بديل إذا غاب', 'reads a key, with a default when it is missing', 'customer.get("phone", "-")'),
    W('KeyError', 'خطأ طلب مفتاح غير موجود', 'the error for asking for a key that is not there', "KeyError: 'phone'"),
    W('items()', 'المفاتيح والقيم معاً في المرور', 'keys and values together when looping', 'for key, value in prices.items():'),
    W('default settings', 'قيم مبدئية تُستعمل ما لم يغيّرها المستخدم', 'starting values used unless the user changes them', 'defaults | chosen')
  ],
  read: [
    R('Python Tutorial: Dictionaries', 'https://docs.python.org/3/tutorial/datastructures.html#dictionaries', 'الجزء 5.5، صفحة واحدة. وبعده 5.6 عن طرق المرور.', 'Section 5.5, one page. After it, 5.6 on ways of looping.'),
    R('Automate the Boring Stuff: Dictionaries', 'https://automatetheboringstuff.com/3e/chapter7.html', 'الفصل السابع. جرّب مشروع لوحة الشطرنج الصغير إن أردت تحدياً.', 'Chapter 7. Try its small chessboard project if you want a challenge.')
  ],
  challenge: B('اكتب دفتر هواتف بأوامر: `add` و`find` و`rename` و`list`. الاسم هو المفتاح، والبحث لا يهتم بالحروف الكبيرة. فكّر: ماذا تفعل `rename` إذا كان الاسم الجديد موجوداً؟',
    'Write a phone book with commands `add`, `find`, `rename` and `list`. The name is the key, and searching ignores capitals. Think: what does `rename` do when the new name already exists?'),
  quiz: [
    T(B('`d = {"a": 1}`، ثم `d["b"] = 2`، ثم `d["a"] = 5`. ما `len(d)`؟', '`d = {"a": 1}`, then `d["b"] = 2`, then `d["a"] = 5`. What is `len(d)`?'), '2', B('السطر الثالث غيّر مفتاحاً موجوداً ولم يضف جديداً.', 'The third line changed a key that was there and added nothing new.'), null, 'd = {"a": 1}\nd["b"] = 2\nd["a"] = 5\nprint(len(d))'),
    Q(B('متى تفضّل `d["id"]` على `d.get("id")`؟', 'When do you prefer `d["id"]` to `d.get("id")`?'), [B('حين يكون غياب المفتاح خطأ يجب أن يظهر', 'When a missing key is a mistake that must show'), B('حين يكون المفتاح غائباً في أغلب الأحيان', 'When the key is missing most of the time'), B('حين تكون القيمة قائمة وليست نصاً', 'When the value is a list and not a text'), B('حين تريد قيمة بديلة مثل الصفر', 'When you want a default value such as zero')], B('فاتورة دون رقم يجب أن توقف العمل، لا أن تكمل بـ `None`.', 'An invoice without a number should stop the work, not go on with `None`.')),
    Q(B('`"Riyadh" in {"city": "Riyadh"}` يعطي:', '`"Riyadh" in {"city": "Riyadh"}` gives:'), ['False', 'True', 'KeyError', '"city"'], B('`in` تبحث في المفاتيح. للقيم اكتب `in d.values()`.', '`in` searches the keys. For the values write `in d.values()`.'), 'print("Riyadh" in {"city": "Riyadh"})'),
    T(B('ما ناتج `{"x": 0}.get("x", 7)`؟', 'What does `{"x": 0}.get("x", 7)` give?'), '0', B('المفتاح موجود فتعود قيمته، ولو كانت صفراً.', 'The key is there, so its value comes back, even when it is zero.'), null, 'print({"x": 0}.get("x", 7))'),
    Q(B('ماذا تعطي `for x in d:` في كل دورة؟', 'What does `for x in d:` give in each round?'), [B('مفتاحاً', 'A key'), B('قيمة', 'A value'), B('مفتاحاً وقيمة معاً', 'A key with its value'), B('رقماً متسلسلاً', 'A running number')], B('للاثنين معاً اكتب `for key, value in d.items():`.', 'For both together write `for key, value in d.items():`.')),
    Q(B('كتبت `order["totel"] = 90` بالخطأ. ماذا يحدث؟', 'You wrote `order["totel"] = 90` by mistake. What happens?'), [B('يُضاف مفتاح جديد دون رسالة', 'A new key is added with no message'), B('يظهر `KeyError` عند هذا السطر', 'A `KeyError` shows on that line'), B('يتغير المفتاح الصحيح `total`', 'The correct key `total` changes'), B('تقترح بايثون الاسم الصحيح', 'Python suggests the right name')], B('الكتابة تضيف ما ليس موجوداً، والخطأ يظهر متأخراً حين تقرأ `total`.', 'Writing adds what is not there, and the mistake shows later, when you read `total`.')),
    T(B('ما ناتج `({"a": 1, "b": 2} | {"b": 9})["b"]`؟', 'What does `({"a": 1, "b": 2} | {"b": 9})["b"]` give?'), '9', B('عند تكرار المفتاح في الاثنين يغلب القاموس الأيمن.', 'When a key is in both, the dictionary on the right wins.'), null, 'print(({"a": 1, "b": 2} | {"b": 9})["b"])'),
    Q(B('أي سطر يحذف `"fax"` دون خطأ إن لم يوجد؟', 'Which line removes `"fax"` with no error when it is not there?'), ['d.pop("fax", None)', 'd.pop("fax")', 'del d["fax"]', 'd.remove("fax")'], B('القيمة الثانية بديل يعود عند الغياب. و`remove` ليست من طرق القاموس.', 'The second value comes back when the key is missing. `remove` is not a dictionary method.')),
    Q(B('ما الأنسب لتحويل رمز المدينة `RUH` إلى اسمها، والمدن عشرون؟', 'What suits turning a city code such as `RUH` into its name, for twenty cities?'), [B('قاموس من الرموز إلى الأسماء', 'A dictionary from codes to names'), B('عشرون سطراً من `elif`', 'Twenty lines of `elif`'), B('قائمة أسماء مرتبة أبجدياً', 'A list of names in order'), B('نص طويل فيه كل الأسماء', 'One long text with all the names')], B('إضافة مدينة تصبح إضافة بيانات وليس كوداً، والقراءة سطر واحد.', 'Adding a city becomes adding data, not code, and reading takes one line.'))
  ]
};
