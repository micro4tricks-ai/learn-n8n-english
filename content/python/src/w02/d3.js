// Python week 2, day 3 — string methods: strip, case, split, join, replace, find, checks. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('طرق النصوص وتنظيف البيانات', 'String methods and cleaning data'),
  goal: B('تنظّف نصاً كتبه إنسان: مسافات زائدة، وحروف كبيرة وصغيرة، وفواصل، وتقسمه إلى أجزاء وتجمعها من جديد.',
    'Clean text typed by a person: extra spaces, capitals and small letters, separators; split it into parts and join them again.'),
  learn: [
    L(B('الطريقة: دالة تأتي بعد نقطة', 'A method: a function that comes after a dot'),
      B('بعض الدوال تعمل على قيمة معينة وتُكتب بعدها بنقطة: `name.upper()`. تسمى **method**، وتُقرأ: «خذ `name` وأعطني نسخة بحروف كبيرة».\n\nالأربع التي ستستعملها يومياً: `strip()` تحذف المسافات والأسطر من الطرفين، و`lower()` و`upper()` للحروف الصغيرة والكبيرة، و`title()` تجعل أول كل كلمة كبيراً. ولأن كل واحدة تعيد نصاً، يمكنك أن تصلها بالتي بعدها، وتعمل من اليسار إلى اليمين: `raw.strip().lower()`.',
        'Some functions work on a particular value and are written after it with a dot: `name.upper()`. They are called **methods**, and you read it as “take `name` and give me a copy in capitals”.\n\nThe four you will use every day: `strip()` removes spaces and line breaks from both ends, `lower()` and `upper()` change the case, and `title()` puts a capital at the start of each word. Since each gives back a text, you can chain the next one to it, and they run from left to right: `raw.strip().lower()`.'),
      `raw = "   SARA.Ahmed@Mail.COM  "
email = raw.strip().lower()
print(repr(raw))
print(repr(email))
print("  mona  ali ".strip().title())`,
      B('`strip()` لا تلمس المسافات التي **بين** الكلمات. لتوحيدها استعمل `" ".join(text.split())`، وشرحها في الدرس التالي.', '`strip()` does not touch the spaces **between** the words. To make those single, use `" ".join(text.split())`, explained in the next lesson.'), { run: 1 }),
    L(B('`split` تقسم و`join` تجمع', '`split` cuts and `join` puts back together'),
      B('`line.split(";")` تقسم النص عند كل فاصلة منقوطة وتعطيك **قائمة** أجزاء بين `[ ]`. وإذا عرفت عدد الأجزاء فاحفظها مباشرة في أسماء: `name, city, phone = line.split(";")`. و`split()` دون شيء تقسم عند أي مسافات مهما كثرت.\n\n`join` عكسها، وترتيبها غريب أول مرة: الفاصل أولاً، ثم القائمة: `", ".join(parts)`.',
        '`line.split(";")` cuts the text at every semicolon and gives you a **list** of parts inside `[ ]`. When you know how many parts there are, store them straight into names: `name, city, phone = line.split(";")`. `split()` with nothing cuts at any run of spaces.\n\n`join` is the opposite, and its order looks strange at first: the separator first, then the list: `", ".join(parts)`.'),
      `line = "Sara;Riyadh;0501 234 567"
print(line.split(";"))
name, city, phone = line.split(";")
print(name, city)

words = "  too   many    spaces ".split()
print(words)
print(" ".join(words))
print("-".join(["2026", "12", "29"]))`,
      B('إذا كان عدد الأسماء لا يساوي عدد الأجزاء توقف البرنامج: `ValueError: not enough values to unpack`. اطبع `line.split(";")` لترى ما وصلك فعلاً.', 'When the number of names is not the number of parts, the program stops: `ValueError: not enough values to unpack`. Print `line.split(";")` to see what really came.'), { run: 1 }),
    L(B('`replace`: استبدال كل ظهور', '`replace`: change every occurrence'),
      B('`s.replace(old, new)` تستبدل كل ظهور للنص الأول بالثاني. ولحذف شيء استبدله بنص فارغ `""`. وهي أسهل طريقة لتنظيف أرقام الهاتف والمبالغ.\n\nولتنظيف الطرفين فقط من حروف معينة أعطها لـ `strip`: مثلاً `strip(".,!")`. ولحذف بداية أو نهاية بعينها استعمل `removeprefix` و`removesuffix`.',
        '`s.replace(old, new)` changes every occurrence of the first text into the second. To delete something, replace it with an empty text `""`. It is the easiest way to clean phone numbers and amounts.\n\nTo clean certain characters from the two ends only, give them to `strip`, for example `strip(".,!")`. To remove one exact beginning or ending use `removeprefix` and `removesuffix`.'),
      `phone = "050-123 45-67"
phone = phone.replace("-", "").replace(" ", "")
print(phone)

print("Hello!!".strip("!"))
print("INV-0042".removeprefix("INV-"))
print("report.pdf".removesuffix(".pdf"))`,
      B('لا تستعمل `strip(".pdf")` لحذف الامتداد: `strip` تأخذ **مجموعة حروف** وليس كلمة، فالنص `"fdp.pdf".strip(".pdf")` يصبح فارغاً.', 'Do not use `strip(".pdf")` to remove an extension: `strip` takes a **set of characters**, not a word, so `"fdp.pdf".strip(".pdf")` becomes empty.'), { run: 1 }),
    L(B('أسئلة عن النص', 'Questions about a text'),
      B('طرق تعيد `True` أو `False`:\n\n| الطريقة | السؤال |\n|---|---|\n| `s.startswith("INV")` | هل يبدأ بكذا؟ |\n| `s.endswith(".pdf")` | هل ينتهي بكذا؟ |\n| `s.isdigit()` | هل كله أرقام؟ |\n| `s.isalpha()` | هل كله حروف؟ |\n\nو`s.find("@")` تعيد رقم مكان أول ظهور، أو `-1` إذا لم تجده. ويمكن تمرير أكثر من نهاية بين قوسين: `s.endswith((".jpg", ".png"))`.',
        'Methods that give back `True` or `False`:\n\n| Method | The question |\n|---|---|\n| `s.startswith("INV")` | does it start with this? |\n| `s.endswith(".pdf")` | does it end with this? |\n| `s.isdigit()` | is it all digits? |\n| `s.isalpha()` | is it all letters? |\n\n`s.find("@")` gives the position of the first occurrence, or `-1` when it is not there. You can pass several endings in brackets: `s.endswith((".jpg", ".png"))`.'),
      `name = "invoice_0931.PDF"
print(name.endswith(".pdf"))
print(name.lower().endswith(".pdf"))
print(name.find("_"), name.find("#"))
print("0501234567".isdigit(), "050-123".isdigit())
print("photo.png".endswith((".jpg", ".png")))`,
      B('الناتج `-1` ليس `False`. لا تكتب `if s.find("@"):`؛ إذا كان المطلوب نعم أو لا فاستعمل `"@" in s`.', 'The result `-1` is not `False`. Do not write `if s.find("@"):`; when all you need is yes or no, use `"@" in s`.'), { run: 1 }),
    L(B('المقارنة بعد التنظيف', 'Compare after cleaning'),
      B('المستخدم قد يكتب `Yes` أو `YES ` أو ` yes`. نظّف **قبل** أن تقارن، ومرة واحدة عند الإدخال: `answer = input(...).strip().lower()`. و`casefold()` أقوى من `lower()` في لغات مثل الألمانية، وللإنجليزية والعربية لا فرق.\n\nوانتبه في العربية: `أحمد` و`احمد` نصان مختلفان، وكذلك التاء المربوطة والهاء. لهذا يوحّد كثير من الأنظمة هذه الحروف بـ `replace` قبل البحث.',
        'A user may type `Yes`, `YES ` or ` yes`. Clean **before** you compare, once, as you read it: `answer = input(...).strip().lower()`. `casefold()` is stronger than `lower()` for languages such as German; for English and Arabic there is no difference.\n\nThe same idea serves any language with letters that people write in two ways, such as `é` and `e`: many systems turn them into one form with `replace` before they search.'),
      `answer = "  YES "
print(answer == "yes")
print(answer.strip().lower() == "yes")

typed = "Café Paris"
stored = "cafe paris"
print(typed.lower().replace("é", "e") == stored)`, null, { run: 1 })
  ],
  practice: [
    P('نظّف الأسماء `"  sara ALI "` و`"OMAR"` و`"mona  adel"` لتصبح `Sara Ali` و`Omar` و`Mona Adel`.', 'Clean the names `"  sara ALI "`, `"OMAR"` and `"mona  adel"` into `Sara Ali`, `Omar` and `Mona Adel`.',
      'الثالث يحتاج إلى `split` ثم `join` لأن المسافتين في الوسط.', 'The third needs `split` and then `join`, because its two spaces are in the middle.', 'Sara Ali\nOmar\nMona Adel'),
    P('خذ السطر `"Laptop | 3500 | 2"` واطبع اسم المنتج وإجمالي السعر رقماً.', 'Take the line `"Laptop | 3500 | 2"` and print the product name and the total as a number.',
      'قسّم عند `" | "` ثم حوّل الرقمين.', 'Split at `" | "`, then convert the two numbers.', 'Laptop 7000'),
    P('من البريد `"sara.ali@shop.com"` استخرج الاسم قبل `@` والنطاق بعده بـ `split`.', 'From the email `"sara.ali@shop.com"` take the name before `@` and the domain after it, with `split`.',
      'سطر واحد يحفظ الاثنين.', 'One line stores both.', 'sara.ali shop.com'),
    P('حوّل العنوان `"Monthly Sales Report 2026"` إلى اسم ملف: حروف صغيرة، و`-` مكان المسافات، و`.txt` في آخره.', 'Turn the title `"Monthly Sales Report 2026"` into a file name: small letters, `-` in place of the spaces, and `.txt` at the end.',
      'سلسلة من طريقتين ثم لصق.', 'A chain of two methods, then joining.', 'monthly-sales-report-2026.txt'),
    P('جرّب في الـ REPL `"fdp.pdf".strip(".pdf")` ثم `"fdp.pdf".removesuffix(".pdf")`، واكتب الفرق بجملة.', 'In the REPL try `"fdp.pdf".strip(".pdf")` and then `"fdp.pdf".removesuffix(".pdf")`, and write the difference in one sentence.',
      'الأول نص فارغ، والثاني `fdp`.', 'The first is an empty text, the second is `fdp`.'),
    P('افتح أي ملف Excel فيه أسماء أو هواتف كتبها أناس مختلفون، واكتب ثلاثة أشكال من الفوضى فيه، وبجانب كل منها الطريقة التي تصلحه.', 'Open any Excel file with names or phone numbers typed by different people. Write down three kinds of mess you see and, beside each, the method that repairs it.',
      'مثلاً: مسافة في الآخر `strip`، وشرطات في الهاتف `replace`، وحروف مختلفة `lower`.', 'For example: a space at the end `strip`, dashes in a phone `replace`, mixed case `lower`.')
  ],
  drills: [
    D(B('نظّف `raw` ليصبح `email` مساوياً `sara@shop.com`.', 'Clean `raw` so that `email` becomes `sara@shop.com`.'),
      'raw = "  Sara@Shop.COM\\n"\nemail = raw\n', { test: 'assert email == "sara@shop.com", "got: " + repr(email)' },
      [B('طرفان فيهما مسافات وسطر جديد، وحروف كبيرة.', 'There are spaces and a new line at the ends, and capitals.'), B('`raw.strip().lower()`', '`raw.strip().lower()`')],
      'raw = "  Sara@Shop.COM\\n"\nemail = raw.strip().lower()\n'),
    D(B('قسّم `line` واحفظ `name` نصاً، و`price` رقماً عشرياً، و`qty` رقماً صحيحاً، ثم اطبع `Desk lamp: 299.00`.', 'Split `line` and store `name` as text, `price` as a decimal number and `qty` as a whole number, then print `Desk lamp: 299.00`.'),
      'line = "Desk lamp;149.5;2"\n', { test: 'assert name == "Desk lamp"\nassert price == 149.5 and type(price) is float\nassert qty == 2 and type(qty) is int' },
      [B('`split` تعطي ثلاثة نصوص، والتحويل بعدها.', '`split` gives three texts; converting comes after.'), B('`name, price, qty = line.split(";")` ثم `price = float(price)`.', '`name, price, qty = line.split(";")`, then `price = float(price)`.')],
      'line = "Desk lamp;149.5;2"\nname, price, qty = line.split(";")\nprice = float(price)\nqty = int(qty)\nprint(f"{name}: {price * qty:.2f}")\n'),
    D(B('أرقام الهاتف تصل بأشكال مختلفة. اجعل `phone` أرقاماً فقط: `0501234567`.', 'Phone numbers arrive in different shapes. Make `phone` digits only: `0501234567`.'),
      'raw = "(050) 123-45 67"\nphone = raw\n', { test: 'assert phone == "0501234567", "got: " + phone' },
      [B('احذف أربعة أشياء: القوسين والشرطة والمسافة.', 'Remove four things: the two brackets, the dash and the space.'), B('صِل عدة `replace(..., "")` واحدة بعد أخرى.', 'Chain several `replace(..., "")` one after another.')],
      'raw = "(050) 123-45 67"\nphone = raw.replace("(", "").replace(")", "").replace("-", "").replace(" ", "")\n'),
    D(B('وحّد المسافات في `text` لتصبح مسافة واحدة بين كل كلمتين، ودون مسافات في الطرفين، واحفظ الناتج في `clean`.', 'Make the spaces of `text` single between words, with none at the ends, and store the result in `clean`.'),
      'text = "  Dear   Mr.  Omar  Adel "\nclean = text.strip()\n', { test: 'assert clean == "Dear Mr. Omar Adel", "got: " + repr(clean)' },
      [B('`split()` دون شيء تتجاهل كثرة المسافات.', '`split()` with nothing ignores how many spaces there are.'), B('`" ".join(text.split())`', '`" ".join(text.split())`')],
      'text = "  Dear   Mr.  Omar  Adel "\nclean = " ".join(text.split())\n'),
    D(B('احفظ في `ok` هل اسم الملف صورة، أي ينتهي بـ `.jpg` أو `.png`، مهما كانت حالة الحروف.', 'Store in `ok` whether the file is a picture, that is, ends in `.jpg` or `.png`, whatever the case of the letters.'),
      'file = "Holiday.PNG"\nok = file.endswith(".png")\n', { test: 'assert ok is True, "Holiday.PNG is a picture"' },
      [B('وحّد حالة الحروف أولاً.', 'Make the case the same first.'), B('`file.lower().endswith((".jpg", ".png"))`', '`file.lower().endswith((".jpg", ".png"))`')],
      'file = "Holiday.PNG"\nok = file.lower().endswith((".jpg", ".png"))\n')
  ],
  code: [
    C(B('تنظيف سطر عميل كامل', 'Cleaning a whole customer line'),
      `line = "  mona ADEL ; Mona@Mail.com ; 050-765 4321 ; jeddah "
name, email, phone, city = line.split(";")
name = " ".join(name.split()).title()
email = email.strip().lower()
phone = phone.strip().replace("-", "").replace(" ", "")
city = city.strip().title()
print(name, email, phone, city, sep=" | ")`),
    C(B('سؤال نعم أو لا يفهم كل الأشكال', 'A yes-or-no question that understands every shape'),
      `answer = input("Send the report? (yes/no) ").strip().lower()
send = answer in ("yes", "y", "ok")
print()
print("send:", send)`, { run: 1, stdin: '  Yes ' })
  ],
  words: [
    W('method', 'دالة تخص نوعاً معيناً وتُكتب بعد القيمة بنقطة', 'a function that belongs to a type and is written after the value with a dot', '"hi".upper()'),
    W('strip()', 'تحذف المسافات والأسطر من طرفي النص', 'removes spaces and line breaks from both ends of a text', '"  Sara ".strip()'),
    W('split()', 'تقسم النص إلى قائمة أجزاء', 'cuts a text into a list of parts', '"a,b".split(",")'),
    W('join()', 'تجمع قائمة نصوص في نص واحد بفاصل', 'puts a list of texts into one text with a separator', '", ".join(["a", "b"])'),
    W('replace()', 'تستبدل كل ظهور لنص بنص آخر', 'changes every occurrence of one text into another', 'phone.replace("-", "")'),
    W('method chaining', 'وصل عدة طرق متتالية، كل واحدة تعمل على ناتج التي قبلها', 'joining several methods in a row, each working on the result of the one before', 'raw.strip().lower()'),
    W('casefold', 'تحويل أقوى من `lower` مخصص للمقارنة', 'a stronger form of `lower`, made for comparing', 'a.casefold() == b.casefold()')
  ],
  read: [
    R('String Methods', 'https://docs.python.org/3/library/stdtypes.html#string-methods', 'القائمة الكاملة. اقرأ `strip` و`split` و`replace` و`startswith` فقط اليوم.', 'The full list. Today read only `strip`, `split`, `replace` and `startswith`.'),
    R('Automate the Boring Stuff: Text', 'https://automatetheboringstuff.com/3e/chapter8.html', 'فصل النصوص في الكتاب المجاني، مع أمثلة تنظيف أكثر.', 'The chapter on text in the free book, with more cleaning examples.')
  ],
  challenge: B('اكتب `slug.py` يحوّل أي عنوان إنجليزي إلى رابط: حروف صغيرة، وتُحذف علامات `.,!?:`، وتصبح المسافات المتكررة شرطة واحدة، ولا شرطة في أوله أو آخره. جرّبه بخمسة عناوين صعبة.',
    'Write `slug.py` that turns any English title into a link: small letters, the marks `.,!?:` removed, repeated spaces turned into one dash, and no dash at the start or the end. Try it on five difficult titles.'),
  quiz: [
    T(B('ماذا يطبع `print("a,b,c".replace(",", ""))`؟', 'What does `print("a,b,c".replace(",", ""))` print?'), 'abc', B('استبدال شيء بنص فارغ يعني حذفه من كل مكان في النص.', 'Replacing something with empty text removes it everywhere in the text.'), null, 'print("a,b,c".replace(",", ""))'),
    Q(B('ما ناتج `"2026-12-29".split("-")`؟', 'What does `"2026-12-29".split("-")` give?'), ["['2026', '12', '29']", "['2026', '-', '12', '-', '29']", '[2026, 12, 29]', "['2026-12-29']"], B('قائمة نصوص، والأجزاء تبقى نصوصاً وليست أرقاماً حتى تحوّلها.', 'A list of texts; the parts stay text, not numbers, until you convert them.'), 'print("2026-12-29".split("-"))'),
    Q(B('كيف تجمع `parts = ["a", "b"]` في `a/b`؟', 'How do you join `parts = ["a", "b"]` into `a/b`?'), ['"/".join(parts)', 'parts.join("/")', 'join(parts, "/")', 'parts + "/"'], B('الفاصل هو النص الذي تُستدعى منه `join`، والقائمة بين القوسين.', 'The separator is the text you call `join` on, and the list goes in the brackets.')),
    Q(B('المستخدم كتب ` YES`. أي شرط يقبلها؟', 'The user typed ` YES`. Which condition accepts it?'), ['answer.strip().lower() == "yes"', 'answer.lower() == "yes"', 'answer.strip() == "yes"', 'answer.strip("yes") == answer.lower()'], B('يلزم الأمران: حذف المسافة وتوحيد الحروف. وكل خيار آخر يترك واحداً منهما.', 'It needs both: removing the space and making the case the same. Every other choice leaves one of them.')),
    T(B('ما ناتج `"report.csv".find("x")`؟', 'What does `"report.csv".find("x")` give?'), '-1', B('حين لا يوجد النص تعيد `find` القيمة -1، وليس صفراً، لأن الصفر مكان حقيقي.', 'When the text is not there `find` gives -1 and not zero, because zero is a real position.'), null, 'print("report.csv".find("x"))'),
    Q(B('ما ناتج `"a  b".split()`؟ (مسافتان)', 'What does `"a  b".split()` give? (two spaces)'), ["['a', 'b']", "['a', '', 'b']", "['a  b']", "['a', ' ', 'b']"], B('دون فاصل محدد تعد `split` أي عدد من المسافات فاصلاً واحداً. أما `split(" ")` فتعطي جزءاً فارغاً.', 'With no separator, `split` counts any run of spaces as one. `split(" ")` would give an empty part.'), 'print("a  b".split())'),
    O(B('رتّب ما يحدث في `raw.strip().lower().replace(" ", "-")`.', 'Put in order what happens in `raw.strip().lower().replace(" ", "-")`.'), [B('تُحذف مسافات الطرفين', 'The spaces at the ends are removed'), B('تصبح الحروف صغيرة', 'The letters become small'), B('تصبح المسافات الباقية شرطات', 'The remaining spaces become dashes')], B('تعمل السلسلة من اليسار إلى اليمين. ولو جاء `replace` أولاً لتحولت مسافات الطرفين إلى شرطات أيضاً.', 'A chain runs from left to right. If `replace` came first, the spaces at the ends would become dashes too.')),
    Q(B('كيف تحذف `.pdf` من آخر اسم الملف بأمان؟', 'How do you safely remove `.pdf` from the end of a file name?'), ['name.removesuffix(".pdf")', 'name.strip(".pdf")', 'name.replace("pdf", ".")', 'name.split(".pdf")'], B('`strip` تحذف أي حرف من هذه المجموعة من الطرفين، فقد تأكل من الاسم نفسه.', '`strip` removes any character of that set from both ends, so it may eat into the name itself.')),
    Q(B('`a, b = "x;y;z".split(";")` يعطي:', '`a, b = "x;y;z".split(";")` gives:'), ['ValueError', 'IndexError', 'a = "x", b = "y"', 'TypeError'], B('ثلاثة أجزاء لاسمين. الرسالة `too many values to unpack`، والحل أن يتساوى العددان.', 'Three parts for two names. The message is `too many values to unpack`; the two numbers must match.'), 'a, b = "x;y;z".split(";")')
  ]
};
