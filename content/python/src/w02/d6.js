// Python week 2, day 6 — review, project (a customer list cleaner), test bank. Checked 2026-12-29 on Python 3.14.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('المراجعة والمشروع واختبار الأسبوع', 'Review, project and weekly test'),
  goal: B('تستعمل أدوات النصوص والأرقام كلها في أداة تنظيف حقيقية، ثم تختبر نفسك.', 'Use every text and number tool in a real cleaning tool, then test yourself.'),
  review: [
    B('كتابة النص: `"..."` و`\'...\'` و`"""..."""`، والنص الخام `r"..."` للمسارات، و`repr()` لكشف المخفي.', 'Writing text: `"..."`, `\'...\'` and `"""..."""`, the raw string `r"..."` for paths, and `repr()` to see what is hidden.'),
    B('التقطيع: `s[a:b]` من `a` حتى ما قبل `b`، والسالب يعدّ من الآخر، والتقطيع لا يعطي خطأ.', 'Slicing: `s[a:b]` runs from `a` up to just before `b`, negatives count from the end, and a slice never gives an error.'),
    B('النص لا يتغير: كل طريقة تعيد نصاً جديداً، فاحفظ الناتج.', 'A string never changes: every method gives back a new one, so store the result.'),
    B('التنظيف: `strip` ثم `lower`، و`" ".join(s.split())` للمسافات الداخلية، و`replace` للحذف.', 'Cleaning: `strip` and then `lower`, `" ".join(s.split())` for the inner spaces, and `replace` to delete.'),
    B('الجداول: `{name:<12}` للنص و`{x:>12,.2f}` للأرقام، و`{r:.1%}` للنسب.', 'Tables: `{name:<12}` for text, `{x:>12,.2f}` for numbers, and `{r:.1%}` for percentages.'),
    B('المال بـ `Decimal` من نص، والرموز السرية بـ `secrets` وليس `random`.', 'Money with `Decimal` made from text; secret codes with `secrets`, not `random`.')
  ],
  project: B('**منظّف قائمة العملاء** (`clean_contacts.py`). وصلتك قائمة من ستة عملاء كتبها أشخاص مختلفون. كل سطر: `الاسم ; البريد ; الهاتف ; المدينة`، وفيه مسافات زائدة وحروف مختلطة وهواتف بشرطات وأقواس.\n\nاطبع جدولاً نظيفاً فيه:\n\n- الاسم بحرف كبير لكل كلمة، ومسافة واحدة بين الكلمات.\n- البريد بحروف صغيرة.\n- الهاتف أرقاماً فقط، ووسطه مخفي: `050****567`.\n- المدينة بحرف كبير.\n\nوفي الآخر سطر ملخص: عدد العملاء، ونسبة من بريده على `gmail.com`.\n\nالبيانات في متغير نصي داخل الملف. تقرؤها سطراً سطراً بـ `for line in data.strip().splitlines():`؛ والأسطر المزاحة تحتها تعمل لكل عميل. وفي الأسبوع 11 ستفعل الشيء نفسه مع ملف CSV حقيقي.',
    '**The customer list cleaner** (`clean_contacts.py`). You receive a list of six customers typed by different people. Every line is `name ; email ; phone ; city`, with extra spaces, mixed case, and phones with dashes and brackets.\n\nPrint a clean table with:\n\n- the name with a capital for each word and one space between words;\n- the email in small letters;\n- the phone as digits only, with its middle hidden: `050****567`;\n- the city with a capital.\n\nEnd with a summary line: the number of customers, and the share whose email is on `gmail.com`.\n\nThe data are in a text variable inside the file. Read them line by line with `for line in data.strip().splitlines():`; the indented lines under it run for each customer. In week 11 you will do the same with a real CSV file.'),
  data: `data = """
  sara   ALI ; Sara.Ali@Gmail.com ; 050-123 4567 ; riyadh
OMAR adel;omar@SHOP.com;(055) 765-4321;JEDDAH
 mona hassan ;  MONA@gmail.COM; 0533334444 ;  dammam
ali  nasser; ali.n@mail.com ;056 111 2233;Riyadh
 LAILA Karim;laila@gmail.com ; 054-999-8877 ; abha
huda SAMI ; Huda.S@Shop.com ;0501112222; jeddah
"""

# expected output
Name          Email               Phone       City
------------------------------------------------------
Sara Ali      sara.ali@gmail.com  050****567  Riyadh
Omar Adel     omar@shop.com       055****321  Jeddah
Mona Hassan   mona@gmail.com      053****444  Dammam
Ali Nasser    ali.n@mail.com      056****233  Riyadh
Laila Karim   laila@gmail.com     054****877  Abha
Huda Sami     huda.s@shop.com     050****222  Jeddah
------------------------------------------------------
Customers: 6 | gmail.com: 50%`,
  doneIf: [
    B('الأسطر الستة تطابق الخرج المتوقع تماماً، والأعمدة مستقيمة.', 'The six lines match the expected output exactly, and the columns are straight.'),
    B('لا يظهر رقم هاتف كامل في أي مكان على الشاشة.', 'No full phone number shows anywhere on the screen.'),
    B('أضفت سطراً سابعاً فيه فوضى من عندك، ونُظّف دون تعديل الكود.', 'You added a seventh messy line of your own and it was cleaned with no change to the code.'),
    B('النسبة يحسبها الشكل `%` ولا تضرب أنت في 100.', 'The percentage comes from the `%` format; you do not multiply by 100.'),
    B('كل خطوة تنظيف في سطر واضح، ويمكنك شرح كل طريقة فيه.', 'Each cleaning step is on a clear line, and you can explain every method in it.')
  ],
  solution: B('1. `data.strip()` تحذف السطرين الفارغين في أول النص وآخره، و`splitlines()` تعطي الأسطر.\n2. `line.split(";")` تعطي أربعة أجزاء لأربعة أسماء. لا يهم أن حولها مسافات، فالتنظيف بعدها.\n3. الاسم: `" ".join(name.split()).title()` تحذف مسافات الطرفين وتوحد الداخلية في خطوة واحدة.\n4. الهاتف: احذف الشرطة والقوسين والمسافات، ثم أول ثلاثة أرقام + نجوم + آخر ثلاثة.\n5. العدّ: `gmail += email.endswith("@gmail.com")` تزيد واحداً حين تكون `True`. رأيت في الأسبوع 1 أن `True` تُحسب 1.\n\nنكتب `@gmail.com` كاملة وليس `gmail`، حتى لا نحسب عنواناً مثل `gmail.fan@mail.com`.',
    '1. `data.strip()` removes the empty lines at the start and end of the text, and `splitlines()` gives the lines.\n2. `line.split(";")` gives four parts for four names. The spaces around them do not matter; cleaning comes next.\n3. The name: `" ".join(name.split()).title()` removes the outer spaces and makes the inner ones single in one step.\n4. The phone: remove the dash, the brackets and the spaces, then take the first three digits + stars + the last three.\n5. The count: `gmail += email.endswith("@gmail.com")` adds one when it is `True`. You saw in week 1 that `True` counts as 1.\n\nWe write the whole `@gmail.com`, not `gmail`, so an address such as `gmail.fan@mail.com` is not counted.'),
  solutionCode: `# clean_contacts.py - cleans a list of customers typed by hand
data = """
  sara   ALI ; Sara.Ali@Gmail.com ; 050-123 4567 ; riyadh
OMAR adel;omar@SHOP.com;(055) 765-4321;JEDDAH
 mona hassan ;  MONA@gmail.COM; 0533334444 ;  dammam
ali  nasser; ali.n@mail.com ;056 111 2233;Riyadh
 LAILA Karim;laila@gmail.com ; 054-999-8877 ; abha
huda SAMI ; Huda.S@Shop.com ;0501112222; jeddah
"""

count = 0
gmail = 0
print(f"{'Name':<14}{'Email':<20}{'Phone':<12}City")
print("-" * 54)
for line in data.strip().splitlines():
    name, email, phone, city = line.split(";")
    name = " ".join(name.split()).title()
    email = email.strip().lower()
    phone = phone.replace("-", "").replace("(", "").replace(")", "").replace(" ", "")
    hidden = phone[:3] + "*" * (len(phone) - 6) + phone[-3:]   # never print the full number
    city = city.strip().title()
    count += 1
    gmail += email.endswith("@gmail.com")
    print(f"{name:<14}{email:<20}{hidden:<12}{city}")
print("-" * 54)
print(f"Customers: {count} | gmail.com: {gmail / count:.0%}")`,
  pitfalls: [
    B('كتابة `name.strip()` في سطر وحده دون حفظ الناتج: يعمل البرنامج ولا يتغير شيء.', 'Writing `name.strip()` on a line alone without storing the result: the program runs and nothing changes.'),
    B('ترك أسطر فارغة في البيانات: `split(";")` تعطي جزءاً واحداً فيظهر `ValueError`. لهذا نبدأ بـ `data.strip()`.', 'Leaving empty lines in the data: `split(";")` gives one part and you get a `ValueError`. That is why we start with `data.strip()`.'),
    B('إخفاء الهاتف قبل تنظيفه: تُحسب الشرطات والمسافات أرقاماً فتظهر أرقام أكثر من اللازم أو أقل.', 'Hiding the phone before cleaning it: dashes and spaces are counted as digits, so too many or too few digits show.'),
    B('مقارنة البريد قبل `lower()`: العنوان `MONA@gmail.COM` لن يُحسب.', 'Comparing the email before `lower()`: the address `MONA@gmail.COM` will not be counted.')
  ],
  test: [
    T(B('ما ناتج `len("Riyadh\\n")`؟', 'What is `len("Riyadh\\n")`?'), '7', B('ستة حروف وحرف السطر الجديد. لهذا تنظف الأسطر القادمة من ملف بـ `strip()`.', 'Six letters and the new-line character. That is why lines from a file are cleaned with `strip()`.'), null, 'print(len("Riyadh\\n"))'),
    Q(B('أي نص يطبع سطرين؟', 'Which text prints on two lines?'), ['"one\\ntwo"', '"one\\ttwo"', 'r"one\\ntwo"', '"one/ntwo"'], B('`\\n` وحدها سطر جديد، والحرف `r` يلغي معناها فتُطبع كما هي.', 'Only `\\n` is a new line, and the letter `r` takes that meaning away, so it prints as it is.')),
    Q(B('ما الذي يفعله الحرف `r` قبل النص؟', 'What does the letter `r` before a string do?'), [B('يبقي الشرطة المائلة كما هي', 'Keeps every backslash as it is'), B('يقلب النص من آخره إلى أوله', 'Turns the text back to front'), B('يسمح بكتابة المتغيرات داخله', 'Allows variables inside it'), B('يحذف المسافات من طرفيه', 'Removes spaces at both ends')], B('هو اختصار raw، أي خام، ويناسب مسارات Windows وأنماط Regex.', 'It is short for raw, and suits Windows paths and regex patterns.')),
    Q(B('ما ناتج `"on" in "London"`؟', 'What does `"on" in "London"` give?'), ['True', 'False', '1', '2'], B('الجواب نعم أو لا فقط. لمعرفة عدد المرات استعمل `count`.', 'The answer is only yes or no. To know how many times, use `count`.'), 'print("on" in "London")'),
    T(B('ما ناتج `"London".count("on")`؟', 'What does `"London".count("on")` give?'), '2', B('تظهر مرة بعد الحرف الأول ومرة في آخر الكلمة.', 'It appears once after the first letter and once at the end of the word.'), null, 'print("London".count("on"))'),
    T(B('`s = "python"`. ما ناتج `s[-2]`؟', '`s = "python"`. What is `s[-2]`?'), 'o', B('العدّ من الآخر: `n` هو -1، والذي قبله `o` هو -2.', 'Counting from the end: `n` is -1, and `o` before it is -2.'), null, 's = "python"\nprint(s[-2])'),
    T(B('`s = "python"`. ما ناتج `s[1:4]`؟', '`s = "python"`. What is `s[1:4]`?'), 'yth', B('الناتج من الأماكن 1 و2 و3، والمكان 4 غير داخل فيه.', 'Positions 1, 2 and 3; position 4 is not included.'), null, 's = "python"\nprint(s[1:4])'),
    Q(B('`d = "2026-12-29"`. كيف تأخذ الشهر؟', '`d = "2026-12-29"`. How do you take the month?'), ['d[5:7]', 'd[5:6]', 'd[6:8]', 'd[4:7]'], B('السنة في 0 إلى 3 والشرطة في 4، فالشهر في 5 و6، والنهاية تُكتب 7.', 'The year is in 0 to 3 and the dash in 4, so the month is in 5 and 6, and the stop is 7.')),
    Q(B('ما الفرق بين `s[10]` و`s[10:]` حين يكون طول النص 5؟', 'What is the difference between `s[10]` and `s[10:]` when the text has 5 characters?'), [B('الأول خطأ والثاني نص فارغ', 'An error, then empty text'), B('كلاهما خطأ `IndexError`', 'An `IndexError` both times'), B('كلاهما نص فارغ دون خطأ', 'Empty text both times'), B('الأول نص فارغ والثاني خطأ', 'Empty text, then an error')], B('طلب حرف غير موجود خطأ، أما التقطيع فيعيد ما وجده ولو كان لا شيء.', 'Asking for a character that is not there is an error; slicing gives what it found, even nothing.')),
    Q(B('لماذا تفشل `s[0] = "A"`؟', 'Why does `s[0] = "A"` fail?'), [B('لأن النص لا يتغير بعد إنشائه', 'A string cannot change once made'), B('لأن العدّ يبدأ من الرقم واحد', 'Positions start from one, not zero'), B('لأن الحرف يحتاج إلى `str()`', 'The letter needs `str()`'), B('لأن النص قصير جداً', 'The text is too short')], B('اصنع نصاً جديداً: `s = "A" + s[1:]`، واحفظه في الاسم نفسه.', 'Make a new string, `s = "A" + s[1:]`, and store it under the same name.')),
    Q(B('كيف تقلب نصاً؟', 'How do you reverse a text?'), ['s[::-1]', 's[-1]', 's[:-1]', 's[1::]'], B('الخطوة -1 تمشي إلى الخلف على النص كله. و`s[:-1]` تحذف آخر حرف فقط.', 'A step of -1 walks backwards over the whole text. `s[:-1]` only drops the last character.')),
    Q(B('ما ناتج `" a b ".strip()`؟', 'What does `" a b ".strip()` give?'), ['a b', 'ab', 'a, b', "['a', 'b']"], B('تحذف الطرفين فقط، والمسافة بين الحرفين تبقى.', 'It cleans the two ends only; the space between the letters stays.'), 'print(" a b ".strip())'),
    T(B('ما ناتج `"SARA".lower().title()`؟', 'What does `"SARA".lower().title()` give?'), 'Sara', B('تصبح `sara` أولاً، ثم يكبر أول حرف من كل كلمة.', 'It becomes `sara` first, then the first letter of each word is made a capital.'), { cs: 1 }, 'print("SARA".lower().title())'),
    Q(B('ما ناتج `"a;b;c".split(";")[1]`؟', 'What does `"a;b;c".split(";")[1]` give?'), ['b', 'a', ';', "['b']"], B('`split` تعطي ثلاثة أجزاء، والرقم 1 هو الثاني لأن العدّ من صفر.', '`split` gives three parts, and number 1 is the second because counting starts from zero.'), 'print("a;b;c".split(";")[1])'),
    Q(B('كيف توحّد المسافات الكثيرة بين الكلمات في مسافة واحدة؟', 'How do you turn many spaces between words into one?'), ['" ".join(s.split())', 's.strip().strip()', 's.replace(" ", "")', '"".join(s.split())'], B('`split()` تتجاهل كثرة المسافات، ثم `join` تضع واحدة بين كل كلمتين.', '`split()` ignores how many spaces there are, then `join` puts one between every two words.')),
    Q(B('ما نوع ما تعيده `split`؟', 'What type does `split` give back?'), [B('قائمة نصوص', 'a list of texts'), B('نص واحد', 'one text'), B('قائمة أرقام', 'a list of numbers'), B('عدد الأجزاء', 'the number of parts')], B('حتى لو كان النص `"1,2,3"` فالأجزاء نصوص، وتحتاج إلى `int()` للحساب.', 'Even when the text is `"1,2,3"` the parts are texts and need `int()` for sums.')),
    T(B('ما ناتج `"-".join(["a", "b", "c"])`؟', 'What does `"-".join(["a", "b", "c"])` give?'), 'a-b-c', B('الفاصل يوضع بين العناصر فقط، فلا شرطة في الأول ولا في الآخر.', 'The separator goes only between the items, so there is no dash at the start or the end.'), null, 'print("-".join(["a", "b", "c"]))'),
    Q(B('`name, city = "Sara;Riyadh;050".split(";")` يعطي خطأ. ما السبب؟', '`name, city = "Sara;Riyadh;050".split(";")` gives an error. Why?'), [B('ثلاثة أجزاء لاسمين فقط', 'Three parts for only two names'), B('الرقم 050 يبدأ بصفر', 'The number 050 starts with zero'), B('الفاصلة المنقوطة ممنوعة', 'A semicolon is not allowed'), B('ينقص النص مسافة', 'The text needs a space')], B('الرسالة `too many values to unpack`. أضف اسماً ثالثاً، أو خذ الأجزاء بأرقامها.', 'The message is `too many values to unpack`. Add a third name, or take the parts by number.')),
    Q(B('أي شرط يقبل `Report.PDF` و`report.pdf` معاً؟', 'Which condition accepts both `Report.PDF` and `report.pdf`?'), ['f.lower().endswith(".pdf")', 'f.endswith(".pdf")', 'f.endswith(".PDF")', 'f.startswith(".pdf")'], B('توحيد الحروف أولاً يجعل سؤالاً واحداً يكفي لكل الأشكال.', 'Making the case the same first lets one question cover every form.')),
    T(B('ما ناتج `"12a".isdigit()`؟', 'What does `"12a".isdigit()` give?'), 'False', B('السؤال: هل **كل** الحروف أرقام؟ وحرف واحد يكفي ليكون الجواب لا.', 'The question is whether **all** the characters are digits, and one letter is enough for a no.'), null, 'print("12a".isdigit())'),
    Q(B('`"INV-0042".removeprefix("INV-")` تعطي:', '`"INV-0042".removeprefix("INV-")` gives:'), ['0042', '42', 'INV', '-0042'], B('تحذف البداية بالضبط إن وُجدت، والناتج نص، فتبقى الأصفار.', 'It removes exactly that beginning if it is there; the result is text, so the zeros stay.'), 'print("INV-0042".removeprefix("INV-"))'),
    Q(B('أي شكل يضع النص إلى اليسار في 15 حرفاً؟', 'Which format puts text to the left in 15 characters?'), ['{name:<15}', '{name:>15}', '{name:^15}', '{name:15<}'], B('اتجاه العلامة هو اتجاه النص: `<` يسار و`>` يمين و`^` وسط.', 'The sign points where the text goes: `<` left, `>` right, `^` centre.')),
    T(B('ماذا يطبع `print(f"{5:04}")`؟', 'What does `print(f"{5:04}")` print?'), '0005', B('العرض أربعة والفراغ يُملأ بأصفار، وهذا شكل أرقام الفواتير المعتاد.', 'The width is four and the space is filled with zeros, the usual shape of invoice numbers.'), null, 'print(f"{5:04}")'),
    T(B('ماذا يطبع `print(f"{0.125:.1%}")`؟', 'What does `print(f"{0.125:.1%}")` print?'), '12.5%', B('الشكل يضرب في 100 ويضيف العلامة، و`.1` تعني خانة عشرية واحدة.', 'The format multiplies by 100 and adds the sign; `.1` means one decimal.'), null, 'print(f"{0.125:.1%}")'),
    Q(B('أي شكل يعطي `  1,250.00` (عشرة أحرف)؟', 'Which format gives `  1,250.00` (ten characters)?'), ['{1250:>10,.2f}', '{1250:<10,.2f}', '{1250:,.10f}', '{1250:>10}'], B('إلى اليمين، ثم العرض 10، ثم فاصل الآلاف، ثم رقمان عشريان، بهذا الترتيب.', 'To the right, then the width 10, the thousands separator, and two decimals, in that order.')),
    Q(B('في الجدول اسم أطول من عموده. ما الذي يصلح الجدول دون تغيير العرض؟', 'A name in the table is longer than its column. What repairs the table without changing the width?'), ['{name[:12]:<12}', '{name:<12:12}', '{name:12<12}', '{name.strip():<12}'], B('القص يحدث على النص قبل التنسيق، لأن العرض في الشكل حد أدنى ولا يقص شيئاً.', 'The cut happens on the text before formatting, because the width in the format is a minimum and cuts nothing.')),
    Q(B('ما ناتج `round(6.5)`؟', 'What does `round(6.5)` give?'), ['6', '7', '6.5', '6.0'], B('المنتصف يذهب إلى الزوجي الأقرب وهو 6. و`round` برقم واحد تعطي رقماً صحيحاً.', 'The middle goes to the nearest even number, which is 6. `round` with one number gives a whole number.'), 'print(round(6.5))'),
    Q(B('130 ضيفاً، والطاولة لـ 8. كم طاولة؟', '130 guests, 8 to a table. How many tables?'), ['math.ceil(130 / 8)', 'math.floor(130 / 8)', '130 // 8', 'round(130 / 8)'], B('الناتج 16.25، ويلزم 17 طاولة ليجلس الجميع. والطرق الأخرى كلها تعطي 16.', 'The result is 16.25, and 17 tables are needed to seat everyone. All the other ways give 16.')),
    Q(B('لماذا نكتب `Decimal("0.1")` وليس `Decimal(0.1)`؟', 'Why write `Decimal("0.1")` and not `Decimal(0.1)`?'), [B('حتى لا ينتقل خطأ الـ float إليه', 'So the float’s error does not come along'), B('لأن `Decimal` لا تقبل الأرقام أصلاً', '`Decimal` does not accept numbers at all'), B('لأن النص يُحسب أسرع من الرقم', 'Text is calculated faster than numbers'), B('لأن الأقواس تحتاج إلى تنصيص دائماً', 'Brackets always need quotes inside')], B('الرقم `0.1` مخزن تقريبياً قبل أن يصل إلى `Decimal`، والنص يصل كما كتبته.', 'The number `0.1` is already approximate before it reaches `Decimal`; the text arrives as you wrote it.')),
    Q(B('أي سطر يقرّب `x` (وهو `Decimal`) إلى هللتين بالطريقة المدرسية؟', 'Which line rounds `x`, a `Decimal`, to two decimals the school way?'), ['x.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)', 'x.quantize(2, rounding=ROUND_HALF_UP)', 'round(x, ROUND_HALF_UP, Decimal("0.01"))', 'Decimal(x, 0.01, rounding=ROUND_HALF_UP)'], B('`quantize` تأخذ مثالاً على الدقة المطلوبة وهو `0.01`، ثم قاعدة التقريب.', '`quantize` takes an example of the precision you want, `0.01`, and then the rounding rule.')),
    Q(B('ما الوحدة المناسبة لإنشاء كلمة مرور مؤقتة؟', 'Which module suits making a temporary password?'), ['secrets', 'random', 'math', 'decimal'], B('أي قيمة يجب ألا يخمّنها أحد تأتي من `secrets`، و`random` للألعاب والعينات.', 'Any value nobody should guess comes from `secrets`; `random` is for games and samples.')),
    Q(B('كتبت `import math` ثم `ceil(4.2)` فظهر `NameError`. ما الحل؟', 'You wrote `import math` and then `ceil(4.2)`, and got a `NameError`. What is the fix?'), ['math.ceil(4.2)', 'import ceil', 'ceil.math(4.2)', 'math(ceil, 4.2)'], B('بعد `import math` تُكتب الدالة مع اسم وحدتها. أو استورد الدالة نفسها: `from math import ceil`.', 'After `import math` the function is written with its module. Or import the function itself: `from math import ceil`.')),
    Q(B('لماذا نخفي وسط رقم الهاتف في التقرير؟', 'Why hide the middle of a phone number in a report?'), [B('التقرير قد يصل إلى من لا يحتاج الرقم', 'The report may reach people who do not need it'), B('الأرقام الطويلة تفسد محاذاة الأعمدة', 'Long numbers spoil the columns'), B('بايثون تحذف الصفر من أول الرقم', 'Python drops the zero at the start'), B('الطباعة تصبح أسرع بأرقام أقل', 'Printing is faster with fewer digits')], B('البيانات الشخصية تُعرض بأقل قدر يكفي الغرض، وهذه عادة تبدأ من أول تقرير تكتبه.', 'Personal data are shown only as far as the purpose needs, a habit that starts with your first report.')),
    O(B('رتّب تنظيف سطر عميل.', 'Put the cleaning of a customer line in order.'), [B('قسّم السطر عند الفاصل', 'Split the line at the separator'), B('نظّف كل جزء من المسافات والحروف', 'Clean the spaces and case of each part'), B('أخفِ وسط الهاتف', 'Hide the middle of the phone'), B('اطبع السطر بأعمدة متحاذية', 'Print the line in straight columns')], B('الإخفاء يحتاج إلى رقم نظيف حتى يعدّ الأرقام فقط، والطباعة تأتي في النهاية.', 'Hiding needs a clean number, so that it counts only digits, and printing comes last.')),
    Q(B('`a = "x"` ثم `a.upper()` ثم `print(a)`. ماذا يُطبع؟', '`a = "x"`, then `a.upper()`, then `print(a)`. What is printed?'), ['x', 'X', 'None', 'xX'], B('الناتج الجديد لم يُحفظ، والأصل لم يتغير. الصحيح `a = a.upper()`.', 'The new result was not stored and the original did not change. The right way is `a = a.upper()`.'), 'a = "x"\na.upper()\nprint(a)'),
    Q(B('ما ناتج `"5" + "5" * 2`؟', 'What does `"5" + "5" * 2` give?'), ['555', '5510', '15', '55 55'], B('التكرار أولاً فيصبح `55`، ثم تُلصق الخمسة الأولى أمامه.', 'Repeating comes first and gives `55`, then the first five is joined in front of it.'), 'print("5" + "5" * 2)'),
    Q(B('ما الذي يكشف أن نصاً فيه مسافة في آخره؟', 'What shows that a text has a space at its end?'), ['print(repr(s))', 'print(s)', 'print(s.strip())', 'print(type(s))'], B('`repr` تطبع علامتي التنصيص، فترى المسافة قبل الأخيرة. و`print` وحدها تخفيها.', '`repr` prints the quotes, so you see the space before the last one. `print` alone hides it.')),
    T(B('اكتب اسم الطريقة التي تقسم نصاً متعدد الأسطر إلى أسطره.', 'Type the name of the method that cuts a text of several lines into its lines.'), ['splitlines', 'splitlines()', '.splitlines()', '.splitlines'], B('`text.splitlines()` تعطي قائمة الأسطر دون علامة السطر الجديد في آخر كل منها.', '`text.splitlines()` gives a list of the lines without the new-line character at the end of each.')),
    Q(B('`email.split("@")[1]` للعنوان `sara@shop.com` تعطي:', '`email.split("@")[1]` for `sara@shop.com` gives:'), ['shop.com', 'sara', '@shop.com', 'shop'], B('الجزء الثاني بعد `@`، والعلامة نفسها لا تظهر في أي جزء.', 'The second part, after `@`; the sign itself is not in either part.'), 'print("sara@shop.com".split("@")[1])'),
    Q(B('أردت حذف كل الشرطات من `s`. ما الصحيح؟', 'You want to remove every dash from `s`. Which is right?'), ['s = s.replace("-", "")', 's.replace("-", "")', 's = s.strip("-")', 's = s.split("-")'], B('`strip` تحذف من الطرفين فقط، ودون الحفظ يضيع الناتج.', '`strip` removes from the ends only, and without storing it the result is lost.')),
    Q(B('مجموع ثلاثة أقساط 99.99 والمبلغ 100. أين المشكلة؟', 'Three payments add up to 99.99 and the amount is 100. Where is the problem?'), [B('قُرّب كل قسط ولم يُضف الباقي', 'Each payment was rounded and the rest not added'), B('استُعملت `//` في مكان لا يصلح لها', '`//` was used where it does not belong'), B('الأقساط الثلاثة ليست أرقاماً صحيحة', 'The three payments are not whole numbers'), B('بايثون لا تقسم 100 على 3 بدقة أبداً', 'Python can never divide 100 by 3')], B('بعد التقريب إلى أسفل يبقى جزء صغير يجب أن يُحمّل على أحد الأقساط.', 'After rounding down, a small part is left that one of the payments must carry.')),
    Q(B('ما الذي يعطي `TypeError`؟', 'Which one gives a `TypeError`?'), ['Decimal("2") + 0.5', 'Decimal("2") + 1', 'Decimal("2") * 3', 'Decimal("2") + Decimal("0.5")'], B('الأرقام الصحيحة دقيقة فيُسمح بها، والـ float تقريبي فيُمنع خلطه.', 'Whole numbers are exact, so they are allowed; a float is approximate, so mixing it is refused.'))
  ]
};
