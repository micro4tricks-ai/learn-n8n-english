// Python week 5, day 5 — JSON: dumps/loads, type mapping, Arabic, errors, unsupported types. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('JSON: لغة تبادل البيانات', 'JSON: how programs swap data'),
  goal: B('تحوّل بيانات بايثون إلى نص JSON وتعيدها، وتعرف ما يتغير في الطريق، وتكتب العربية بحروفها، وتتعامل مع نص JSON تالف.',
    'Turn Python data into JSON text and back, know what changes on the way, keep Arabic as letters, and deal with broken JSON text.'),
  learn: [
    L(B('نص يفهمه كل برنامج', 'A text every program understands'),
      B('القاموس يعيش داخل برنامجك فقط. لإرساله إلى موقع أو إلى n8n أو حفظه في ملف يجب أن يصبح **نصاً**، وJSON هو الشكل المتفق عليه.\n\n- `json.dumps(data)` من بيانات إلى نص. تذكّرها: s من string.\n- `json.loads(text)` من نص إلى بيانات.\n\nوالشكل قريب من بايثون، ولكن ليس هو: التنصيص المزدوج فقط، و`true` و`false` و`null` بحروف صغيرة، ولا فاصلة بعد آخر عنصر، ولا تعليقات.',
        'A dictionary lives only inside your program. To send it to a site or to n8n, or keep it in a file, it has to become **text**, and JSON is the agreed form.\n\n- `json.dumps(data)` goes from data to text. Remember the s, for string.\n- `json.loads(text)` goes from text to data.\n\nIt looks like Python but is not: double quotes only, `true`, `false` and `null` in small letters, no comma after the last item, and no comments.'),
      `import json

order = {"id": 7, "items": ["pen", "bag"], "paid": True, "coupon": None}
text = json.dumps(order)
print(type(text).__name__, text)
back = json.loads(text)
print(type(back).__name__, back["items"][1], back == order)
print(text[0], len(text))            # it is text: position 0 is a bracket`,
      B('`str(order)` ليست JSON: تعطي تنصيصاً مفرداً و`True` و`None`، فيرفضها كل برنامج آخر.', '`str(order)` is not JSON: it gives single quotes, `True` and `None`, and every other program refuses it.'), { run: 1 }),
    L(B('ما الذي يتغير في الطريق؟', 'What changes on the way?'),
      B('| بايثون | JSON | عند العودة |\n|---|---|---|\n| `dict` | object | `dict` |\n| `list` و`tuple` | array | `list` |\n| `True` و`None` | `true` و`null` | كما كانت |\n| مفتاح رقم `{1: "a"}` | `"1"` | مفتاح **نص** |\n| `set` و`Decimal` والتاريخ | لا يوجد | `TypeError` |\n\nأخطر صف هو المفتاح الرقمي: يعود نصاً، فتبحث عن `d[1]` ولا تجده. اجعل مفاتيحك نصوصاً من البداية.',
        '| Python | JSON | On the way back |\n|---|---|---|\n| `dict` | object | `dict` |\n| `list` and `tuple` | array | `list` |\n| `True` and `None` | `true` and `null` | as they were |\n| a number key `{1: "a"}` | `"1"` | a **text** key |\n| `set`, `Decimal`, a date | nothing | `TypeError` |\n\nThe most dangerous row is the number key: it comes back as text, so you look for `d[1]` and it is not there. Make your keys texts from the start.'),
      `import json

data = {"point": (30, 31), 1: "one", "ok": True, "note": None}
text = json.dumps(data)
print(text)
back = json.loads(text)
print(back["point"], list(back), "1" in back, 1 in back)
print(json.dumps({"tags": {"a", "b"}}))`, null, { run: 1, err: 1 }),
    L(B('العربية والقراءة', 'Arabic, and easy reading'),
      B('ثلاثة خيارات في `dumps`:\n\n- `ensure_ascii=False` تكتب الحروف العربية كما هي. من دونها تظهر رموزاً مثل `\\u0633`. الشكلان صحيحان ويعودان إلى النص نفسه، ولكن الثاني لا يقرؤه إنسان.\n- `indent=2` توزّع النص على أسطر. مناسبة لملف تقرؤه، وزائدة في الإرسال.\n- `sort_keys=True` ترتّب المفاتيح، فتسهل مقارنة نسختين.',
        'Three options of `dumps`:\n\n- `ensure_ascii=False` writes Arabic letters as they are. Without it you see codes such as `\\u0633`. Both forms are correct and come back to the same text, but nobody can read the second.\n- `indent=2` spreads the text over lines. Good for a file you read, and unneeded when sending.\n- `sort_keys=True` sorts the keys, so two versions are easy to compare.'),
      `import json

city = {"name": "\\u0623\\u0628\\u0647\\u0627", "id": 4}      # the city Abha, in Arabic
print(json.dumps(city))
print(json.loads(json.dumps(city)) == city)
print(json.dumps(city, ensure_ascii=False, indent=2, sort_keys=True))`, null, { run: 1 }),
    L(B('نص تالف', 'Broken text'),
      B('`json.loads` على نص غير سليم تعطي `JSONDecodeError`، وفيها رقم السطر والعمود. أشهر الأسباب:\n\n- تنصيص مفرد، أو فاصلة بعد آخر عنصر.\n- نص فارغ، أو صفحة خطأ HTML جاءت بدلاً من JSON: `Expecting value: line 1 column 1`.\n- كلام إضافي قبل JSON أو بعده، وهذا كثير في إجابات الذكاء الاصطناعي.\n\nتلتقط الخطأ بـ `try` و`except`، وستتعلمها بالتفصيل في الأسبوع 8. وفي الرسالة اطبع أول النص الذي وصلك: غالباً يكشف السبب فوراً.',
        '`json.loads` on a text that is not valid gives a `JSONDecodeError`, with the line and the column. The usual causes:\n\n- single quotes, or a comma after the last item;\n- an empty text, or an HTML error page that came in place of JSON: `Expecting value: line 1 column 1`;\n- extra words before or after the JSON, common in answers from AI.\n\nYou catch the error with `try` and `except`, which you learn in full in week 8. In your message, print the start of the text you received: it usually shows the cause at once.'),
      `import json

for text in ['{"ok": true}', "{'ok': true}", '{"a": 1,}', "", "<html>502</html>"]:
    try:
        print("good:", json.loads(text))
    except json.JSONDecodeError as error:
        print(f"bad: {text[:20]!r} -> {error}")`,
      B('لا تستعمل `eval(text)` لقراءة نص وصلك: هذه تشغّل أي كود داخله على جهازك. و`json.loads` تقرأ البيانات فقط.', 'Never use `eval(text)` to read a text you received: it runs any code inside it on your computer. `json.loads` only reads data.'), { run: 1 }),
    L(B('أنواع لا يعرفها JSON', 'Types that JSON does not know'),
      B('المال عندك `Decimal`، والمدن `set`، ولا مكان لهما في JSON. القرار لك:\n\n- **المال**: أرسله نصاً `"1200.50"` فيبقى دقيقاً، أو عدداً صحيحاً بالهللات. لا تحوّله إلى `float` ثم تجمعه في الجهة الأخرى.\n- **المجموعة**: `sorted(cities)` تعطي قائمة ثابتة الترتيب.\n- **أي شيء آخر**: `default=str` تحوّل ما لا تعرفه إلى نص. مريحة، ولكنها تخفي الأخطاء، فاستعملها في السجلات وليس في البيانات المهمة.',
        'Your money is a `Decimal`, your cities are a `set`, and JSON has no place for either. The decision is yours:\n\n- **Money**: send it as text, `"1200.50"`, so it stays exact, or as a whole number of halalas. Do not turn it into a `float` and add it up on the other side.\n- **A set**: `sorted(cities)` gives a list in a fixed order.\n- **Anything else**: `default=str` turns what it does not know into text. It is handy but hides mistakes, so use it for logs and not for important data.'),
      `import json
from decimal import Decimal

report = {"total": Decimal("1200.50"), "cities": {"Riyadh", "Abha"}}
clean = {"total": str(report["total"]), "cities": sorted(report["cities"])}
text = json.dumps(clean)
print(text)
print(Decimal(json.loads(text)["total"]) + Decimal("0.10"))
print(json.dumps({"total": report["total"]}, default=str))`, null, { run: 1 })
  ],
  practice: [
    P('حوّل قاموس عميل إلى JSON واطبعه مرة في سطر ومرة بـ `indent=2`، ثم أعده وقارن بالأصل.', 'Turn a customer dictionary into JSON, print it on one line and then with `indent=2`, then bring it back and compare with the original.', 'المقارنة `==` تعطي `True`، إلا إذا كان فيه tuple أو مفتاح رقمي.', 'The comparison `==` gives `True`, unless there is a tuple or a number key in it.'),
    P('اكتب JSON بيدك لفاتورة فيها منتجان، ومرّره إلى `json.loads`. أصلح الأخطاء حتى يُقرأ.', 'Write by hand the JSON of an invoice with two products, and give it to `json.loads`. Repair the mistakes until it is read.', 'رسالة الخطأ تعطيك السطر والعمود. ابدأ منهما.', 'The error message gives you the line and the column. Start there.'),
    P('اكتب اسمك بالعربية في قاموس واطبع `dumps` بالخيار وبدونه.', 'Put a word in Arabic letters in a dictionary and print `dumps` with the option and without it.', 'مع `ensure_ascii=False` تقرأ الحروف نفسها.', 'With `ensure_ascii=False` you read the letters themselves.'),
    P('حوّل `{1: "one"}` إلى JSON ثم أعده، واطبع `back[1]`.', 'Turn `{1: "one"}` into JSON and back, then print `back[1]`.', '`KeyError: 1`. المفتاح أصبح `"1"`.', '`KeyError: 1`. The key has become `"1"`.'),
    P('افتح في n8n أي node واعرض الناتج بشكل JSON، وانسخ عنصراً واحداً إلى نص في بايثون واقرأه.', 'Open any node in n8n, show its output as JSON, copy one item into a text in Python and read it.', 'إذا لم يكن n8n يعمل عندك فاستعمل مستخدماً من `jsonplaceholder`.', 'If n8n is not running on your computer, use a user from `jsonplaceholder`.'),
    P('جرّب خمسة نصوص تالفة من عندك، واكتب بجانب كل رسالة سببها بكلماتك.', 'Try five broken texts of your own, and next to each message write its cause in your words.', 'أضف نصاً سليماً قبله كلمة `Answer:` لترى كيف تفشل إجابات الذكاء الاصطناعي.', 'Add a good text with the word `Answer:` before it, to see how AI answers fail.')
  ],
  drills: [
    D(B('ضع في `text` نص JSON للقاموس `order`.', 'Put the JSON text of the dictionary `order` in `text`.'),
      'import json\norder = {"id": 7, "paid": True}\ntext = str(order)\n', { test: 'assert text == \'{"id": 7, "paid": true}\', "text = " + str(text)' },
      [B('الدالة التي في آخرها s.', 'The function that ends in s.'), B('`json.dumps(order)`', '`json.dumps(order)`')],
      'import json\norder = {"id": 7, "paid": True}\ntext = json.dumps(order)\n'),
    D(B('من نص الـ JSON في `text` اطبع مجموع قيم `total` كلها.', 'From the JSON text in `text`, print the sum of all the `total` values.'),
      'import json\ntext = \'[{"id": 1, "total": 120}, {"id": 2, "total": 80}]\'\nprint(text)\n', { out: '200' },
      [B('حوّل النص أولاً إلى قائمة قواميس.', 'First turn the text into a list of dictionaries.'), B('`sum(o["total"] for o in json.loads(text))`', '`sum(o["total"] for o in json.loads(text))`')],
      'import json\ntext = \'[{"id": 1, "total": 120}, {"id": 2, "total": 80}]\'\nprint(sum(o["total"] for o in json.loads(text)))\n'),
    D(B('أصلح النص `text` نفسه ليصبح JSON سليماً.', 'Repair the text `text` itself so that it is valid JSON.'),
      'import json\ntext = "{\'name\': \'Sara\', \'vip\': True,}"\ndata = json.loads(text)\n', { test: 'assert data == {"name": "Sara", "vip": True}, "data = " + str(data)\nassert json.loads(text) == data' },
      [B('ثلاثة أخطاء: التنصيص و`True` والفاصلة الأخيرة.', 'Three mistakes: the quotes, `True` and the last comma.'), B('اكتب النص بين علامتين مفردتين لتستعمل المزدوجة داخله.', 'Write the text inside single quotes so you can use double ones in it.')],
      'import json\ntext = \'{"name": "Sara", "vip": true}\'\ndata = json.loads(text)\n'),
    D(B('هذا الكود يعطي `TypeError`. اجعل `text` يحفظ المدن قائمة مرتبة.', 'This code gives a `TypeError`. Make `text` keep the cities as a sorted list.'),
      'import json\ncities = {"Riyadh", "Abha", "Jeddah"}\ntext = json.dumps({"cities": cities})\n', { test: 'assert json.loads(text) == {"cities": ["Abha", "Jeddah", "Riyadh"]}, "text = " + str(text)' },
      [B('JSON لا يعرف المجموعات.', 'JSON does not know sets.'), B('`sorted(cities)` تعطي قائمة.', '`sorted(cities)` gives a list.')],
      'import json\ncities = {"Riyadh", "Abha", "Jeddah"}\ntext = json.dumps({"cities": sorted(cities)})\n'),
    D(B('اقرأ كل سطر في `lines` كـ JSON واجمع السليم في `good`، وعدّ التالف في `bad`.', 'Read each line of `lines` as JSON, collect the good ones in `good`, and count the broken ones in `bad`.'),
      'import json\nlines = [\'{"a": 1}\', "oops", \'{"a": 2}\']\ngood, bad = [], 0\nfor line in lines:\n    good.append(json.loads(line))\n', { test: 'assert good == [{"a": 1}, {"a": 2}] and bad == 1, f"good = {good}, bad = {bad}"' },
      [B('ضع القراءة داخل `try`.', 'Put the reading inside a `try`.'), B('`except json.JSONDecodeError:` ثم `bad += 1`.', '`except json.JSONDecodeError:`, then `bad += 1`.')],
      'import json\nlines = [\'{"a": 1}\', "oops", \'{"a": 2}\']\ngood, bad = [], 0\nfor line in lines:\n    try:\n        good.append(json.loads(line))\n    except json.JSONDecodeError:\n        bad += 1\n')
  ],
  code: [
    C(B('اقرأ JSON من إجابة فيها كلام زائد', 'Read JSON from an answer with extra words'),
      `import json

answer = 'Here is the result: {"category": "invoice", "amount": 120} Hope it helps!'
start, end = answer.find("{"), answer.rfind("}")
if start == -1 or end < start:
    print("no JSON in the answer")
else:
    data = json.loads(answer[start:end + 1])
    missing = {"category", "amount"} - data.keys()
    print(data, "| missing:", sorted(missing))`),
    C(B('سجل في كل سطر: JSON Lines', 'One record per line: JSON Lines'),
      `import json

records = [{"id": 1, "ok": True}, {"id": 2, "ok": False}]
text = "\\n".join(json.dumps(r) for r in records)      # good for logs: add a line at any time
print(text)
back = [json.loads(line) for line in text.splitlines() if line.strip()]
print(back == records)`)
  ],
  words: [
    W('JSON', 'شكل نصي لتبادل البيانات بين البرامج', 'a text form for swapping data between programs', '{"id": 7, "paid": true}'),
    W('serialize', 'تحويل البيانات إلى نص للإرسال أو الحفظ', 'turning data into text to send or store', 'json.dumps(order)'),
    W('deserialize', 'إعادة النص إلى بيانات', 'turning the text back into data', 'json.loads(text)'),
    W('ensure_ascii', 'خيار يقرر كتابة الحروف العربية أو رموزها', 'the option for writing letters or codes', 'json.dumps(d, ensure_ascii=False)'),
    W('JSONDecodeError', 'خطأ نص JSON غير سليم', 'the error for text that is not valid JSON', 'Expecting value: line 1 column 1'),
    W('indent', 'عدد مسافات كل درجة عند الطباعة', 'the number of spaces per level when printing', 'json.dumps(d, indent=2)'),
    W('null', 'اسم `None` في JSON', 'the name of `None` in JSON', '{"coupon": null}')
  ],
  read: [
    R('json: JSON encoder and decoder', 'https://docs.python.org/3/library/json.html', 'الأمثلة الأولى، ثم جدولا التحويل بين الأنواع.', 'The first examples, then the two tables of how types are converted.'),
    R('MDN: JSON', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON', 'شرح JSON من جهة الويب. اقرأ جزء البنية وتجاهل كود JavaScript الآن.', 'JSON explained from the web side. Read the part on structure and skip the JavaScript for now.')
  ],
  challenge: B('اكتب محوّلاً بين شكلين: نص فيه أسطر `name;city;amount` إلى JSON مرتب بالمفاتيح، والعكس. اختبره بالذهاب والعودة: يجب أن تحصل على النص الأصلي نفسه بعد التنظيف.',
    'Write a converter between two forms: text with lines of `name;city;amount` to JSON with sorted keys, and back. Test it with a round trip: you should get the same cleaned original text.'),
  quiz: [
    Q(B('ما نوع ناتج `json.dumps({"a": 1})`؟', 'What type does `json.dumps({"a": 1})` give?'), ['str', 'dict', 'json', 'bytes'], B('نص عادي تماماً، فيه أقواس وتنصيص، ويصلح للإرسال والحفظ.', 'A plain text with brackets and quotes, ready to send or store.'), 'import json\nprint(type(json.dumps({"a": 1})).__name__)'),
    T(B('ما ناتج `json.dumps([True, None])`؟', 'What does `json.dumps([True, None])` give?'), '[true, null]', B('تُكتب `true` بحروف صغيرة، و`None` تصبح `null`.', 'In small letters, and `None` becomes `null`.'), { sp: 0, cs: 1 }, 'import json\nprint(json.dumps([True, None]))'),
    Q(B('أي نص JSON سليم؟', 'Which text is valid JSON?'), ['{"a": [1, 2]}', "{'a': [1, 2]}", '{"a": [1, 2],}', '{a: [1, 2]}'], B('المفاتيح والنصوص بتنصيص مزدوج دائماً، ولا فاصلة بعد الأخير.', 'Keys and texts always take double quotes, and there is no comma after the last item.')),
    Q(B('`json.loads(json.dumps({5: "x"}))` يعطي:', '`json.loads(json.dumps({5: "x"}))` gives:'), ["{'5': 'x'}", "{5: 'x'}", 'TypeError', "{'5': x}"], B('مفاتيح JSON نصوص دائماً، فعاد الرقم نصاً.', 'JSON keys are always texts, so the number came back as text.'), 'import json\nprint(json.loads(json.dumps({5: "x"})))'),
    Q(B('`Expecting value: line 1 column 1 (char 0)`. ما السبب الأكثر احتمالاً؟', '`Expecting value: line 1 column 1 (char 0)`. What is the most likely cause?'), [B('النص فارغ أو ليس JSON أصلاً', 'The text is empty or is not JSON at all'), B('ينقص قوس في آخر النص', 'A bracket is missing at the end'), B('يوجد مفتاح مكرر في النص', 'A key appears twice in the text'), B('النص أطول من المسموح', 'The text is longer than allowed')], B('الخطأ عند أول حرف. اطبع أول 100 حرف مما وصلك لترى ما هو.', 'The error is at the very first character. Print the first 100 of what you received to see what it is.')),
    Q(B('لماذا لا نقرأ نصاً وصلنا بـ `eval`؟', 'Why do we not read a text we received with `eval`?'), [B('لأنها تشغّل أي كود داخله', 'It runs any code inside it'), B('لأنها لا تفهم الأرقام', 'It does not understand numbers'), B('لأنها أبطأ بكثير من غيرها', 'It is much slower than others'), B('لأنها تقبل نصاً قصيراً فقط', 'It accepts only short texts')], B('نص من الخارج قد يحذف ملفاتك. و`json.loads` لا تنفّذ شيئاً.', 'A text from outside could delete your files. `json.loads` never runs anything.')),
    Q(B('كيف ترسل مبلغاً `Decimal("99.90")` دون أن يفقد دقته؟', 'How do you send the amount `Decimal("99.90")` without losing its exactness?'), [B('نصاً `"99.90"`', 'As the text `"99.90"`'), B('رقماً عشرياً `float`', 'As a `float`'), B('عدداً صحيحاً 99', 'As the whole number 99'), B('مجموعة فيها الرقم', 'As a set with the number')], B('النص يصل كما كُتب، والجهة الأخرى تعيده `Decimal`.', 'The text arrives as written, and the other side turns it back into a `Decimal`.')),
    T(B('اكتب الخيار الذي يجعل `dumps` تكتب الحروف العربية كما هي.', 'Type the option that makes `dumps` write Arabic letters as they are.'), ['ensure_ascii=False', 'ensure_ascii = False'], B('القيمة المبدئية `True` تحوّل كل حرف غير إنجليزي إلى رمز.', 'The default, `True`, turns every letter outside plain English into a code.'), { sp: 0 }),
    O(B('رتّب التعامل مع JSON وصلك من خدمة.', 'Put the handling of JSON received from a service in order.'), [B('اقرأ النص بـ `json.loads` داخل `try`', 'Read the text with `json.loads` inside a `try`'), B('تأكد من وجود الحقول المطلوبة', 'Make sure the required fields are there'), B('حوّل القيم إلى أنواعها', 'Convert the values to their types'), B('استعملها في الحساب', 'Use them in your sums')], B('نص سليم الشكل قد تنقصه حقول، لذلك يأتي فحصها بعد القراءة مباشرة.', 'A well-formed text may still lack fields, so checking them comes right after reading.'))
  ]
};
