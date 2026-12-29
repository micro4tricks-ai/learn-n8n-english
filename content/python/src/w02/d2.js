// Python week 2, day 2 — indexing, slicing, immutability. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الفهرسة والتقطيع', 'Indexing and slicing'),
  goal: B('تأخذ أي حرف أو جزء من النص بمكانه، وتقطّع الأكواد والتواريخ، وتفهم أن النص نفسه لا يتغير.',
    'Take any character or part of a text by its position, cut codes and dates, and understand that a string itself never changes.'),
  learn: [
    L(B('لكل حرف رقم، والعدّ من الصفر', 'Every character has a number, counting from zero'),
      B('الحرف الأول `s[0]` والثاني `s[1]`. ومن الآخر تعدّ بالسالب: `s[-1]` الأخير و`s[-2]` الذي قبله. هذا الرقم يسمى **index**.\n\n| الحرف | E | G | - | C | A | I |\n|---|---|---|---|---|---|---|\n| من البداية | 0 | 1 | 2 | 3 | 4 | 5 |\n| من النهاية | -6 | -5 | -4 | -3 | -2 | -1 |',
        'The first character is `s[0]` and the second `s[1]`. From the end you count with negatives: `s[-1]` is the last and `s[-2]` the one before it. This number is called an **index**.\n\n| Character | E | G | - | C | A | I |\n|---|---|---|---|---|---|---|\n| From the start | 0 | 1 | 2 | 3 | 4 | 5 |\n| From the end | -6 | -5 | -4 | -3 | -2 | -1 |'),
      `code = "EG-CAI"
print(code[0])     # E
print(code[3])     # C
print(code[-1])    # I
print(len(code), code[len(code) - 1])
print(code[6])`,
      B('طول النص 6 وآخر رقم فيه 5. طلب `code[6]` يوقف البرنامج بخطأ `IndexError: string index out of range`. للحرف الأخير استعمل `[-1]` دائماً.',
        'The text has 6 characters and its last number is 5. Asking for `code[6]` stops the program with `IndexError: string index out of range`. For the last character always use `[-1]`.'), { run: 1, err: 1 }),
    L(B('التقطيع: من أين إلى أين', 'Slicing: from where to where'),
      B('`s[start:stop]` تأخذ من `start` حتى **ما قبل** `stop`. فـ `s[3:6]` تعطي الأماكن 3 و4 و5، وعددها 6 - 3 = 3. اترك البداية فارغة لتبدأ من أول النص، واترك النهاية فارغة لتصل إلى آخره.\n\nالتقطيع لا يعطي خطأ أبداً حتى لو تجاوز الطول: يعطيك ما وجده.',
        '`s[start:stop]` takes from `start` up to **just before** `stop`. So `s[3:6]` gives positions 3, 4 and 5, which is 6 - 3 = 3 characters. Leave the start empty to begin at the beginning, and the stop empty to go to the end.\n\nSlicing never gives an error, even past the length: it gives you what it found.'),
      `code = "EG-CAI-2026"
print(code[:2])      # EG
print(code[3:6])     # CAI
print(code[7:])      # 2026
print(code[-4:])     # 2026
print(code[:100])    # EG-CAI-2026`,
      B('الخطأ الشائع توقّع أن `s[0:2]` تعطي ثلاثة حروف. النهاية غير داخلة، فتعطي حرفين.', 'The usual mistake is to expect three characters from `s[0:2]`. The stop is not included, so it gives two.'), { run: 1 }),
    L(B('الخطوة، وقلب النص', 'The step, and reversing a text'),
      B('الرقم الثالث اختياري: `s[start:stop:step]`. فـ `s[::2]` تأخذ حرفاً وتترك حرفاً، و`s[::-1]` تمشي إلى الخلف فتقلب النص. واستعمال مشهور لها: هل تُقرأ الكلمة من الجهتين بالشكل نفسه؟',
        'A third number is optional: `s[start:stop:step]`. `s[::2]` takes one character and skips one, and `s[::-1]` walks backwards, which reverses the text. A well-known use: does a word read the same from both ends?'),
      `print("abcdef"[::2])      # ace
print("python"[::-1])     # nohtyp
word = "level"
print(word == word[::-1])
print("2026-12-29"[8:], "2026-12-29"[5:7], "2026-12-29"[:4], sep="/")`, null, { run: 1 }),
    L(B('النص لا يتغير: تصنع نصاً جديداً', 'A string does not change: you make a new one'),
      B('لا يمكنك تغيير حرف داخل النص: `sku[0] = "X"` تعطي `TypeError`. ويقال إن النص **immutable**. لتصحيح حرف تبني نصاً جديداً من الأجزاء وتحفظه في الاسم نفسه: `sku = "X" + sku[1:]`.\n\nوللسبب نفسه كل طريقة للنصوص ستراها غداً **تعيد** نصاً جديداً ولا تغيّر القديم. فإذا لم تحفظ الناتج ضاع.',
        'You cannot change a character inside a string: `sku[0] = "X"` gives a `TypeError`. We say a string is **immutable**. To correct a character you build a new string from the parts and store it under the same name: `sku = "X" + sku[1:]`.\n\nFor the same reason every string method you will see tomorrow **gives back** a new string and does not change the old one. If you do not store the result, it is lost.'),
      `sku = "ab-1001"
sku.upper()                     # result not stored
print(sku)
sku = sku[:2].upper() + sku[2:]
print(sku)
sku[0] = "X"`,
      B('السطر `sku.upper()` وحده لا يعطي خطأ ولا يفعل شيئاً مفيداً. هذا من أكثر أخطاء البداية خفاءً.', 'The line `sku.upper()` by itself gives no error and does nothing useful. It is one of the quietest beginner mistakes.'), { run: 1, err: 1 }),
    L(B('تقطيع حقيقي: الأكواد وإخفاء البيانات', 'Real slicing: codes and hiding data'),
      B('أكواد العمل لها شكل ثابت غالباً: الدولة ثم الفرع ثم السنة ثم الرقم. إذا كانت الأطوال ثابتة فالتقطيع كافٍ. وإن اختلفت الأطوال فالأنسب `split` من درس الغد.\n\nواستعمال ثانٍ مهم: إخفاء جزء من رقم الهاتف أو البطاقة قبل طباعته أو إرساله. اعرض أقل ما يكفي للتعرف عليه، مثل آخر أربعة أرقام.',
        'Work codes usually have a fixed shape: country, branch, year, number. When the lengths are fixed, slicing is enough. When they vary, `split` from tomorrow’s lesson suits better.\n\nA second important use: hiding part of a phone or card number before printing or sending it. Show the least that is enough to recognise it, such as the last four digits.'),
      `invoice = "EG-CAI-2026-0042"
country, branch = invoice[:2], invoice[3:6]
year, number = int(invoice[7:11]), int(invoice[-4:])
print(country, branch, year, number)

phone = "0501234567"
hidden = "*" * (len(phone) - 4) + phone[-4:]
print(hidden)`, null, { run: 1 })
  ],
  practice: [
    P('للنص `s = "automation"` اكتب على ورقة: `s[0]` و`s[4]` و`s[-1]` و`s[-3]`، ثم تحقق في الـ REPL.', 'For `s = "automation"` write on paper `s[0]`, `s[4]`, `s[-1]` and `s[-3]`, then check in the REPL.',
      'أربعة حروف.', 'Four letters.', 'a\nm\nn\ni'),
    P('للنص نفسه: خذ `auto`، ثم `mat`، ثم آخر ثلاثة حروف، ثم النص مقلوباً.', 'For the same text take `auto`, then `mat`, then the last three letters, then the text reversed.',
      'استعمل `[:4]` و`[4:7]` و`[-3:]` و`[::-1]`.', 'Use `[:4]`, `[4:7]`, `[-3:]` and `[::-1]`.', 'auto\nmat\nion\nnoitamotua'),
    P('اسم الملف `"report-2026-12.xlsx"`: استخرج السنة والشهر رقمين صحيحين، والامتداد دون نقطة.', 'The file name is `"report-2026-12.xlsx"`: take out the year and the month as whole numbers, and the extension without the dot.',
      'عدّ من أول الاسم للسنة، ومن آخره للامتداد.', 'Count from the start for the year and from the end for the extension.', '2026 12 xlsx'),
    P('حوّل التاريخ `"2026-12-29"` إلى الشكل `29/12/2026` بالتقطيع واللصق.', 'Turn the date `"2026-12-29"` into `29/12/2026` with slicing and joining.',
      'سطر واحد.', 'One line.', '29/12/2026'),
    P('شغّل `"abc"[5]` ثم `"abc"[5:]` في الـ REPL، وفسّر الفرق.', 'Run `"abc"[5]` and then `"abc"[5:]` in the REPL, and explain the difference.',
      'الأول `IndexError` لأن الحرف غير موجود، والثاني نص فارغ `\'\'` لأن التقطيع يعطي ما وجده.', 'The first is an `IndexError` because there is no such character; the second is an empty text `\'\'` because slicing gives what it found.'),
    P('أخفِ بريداً إلكترونياً: من `"sara@mail.com"` اصنع `s***@mail.com`. ستحتاج إلى مكان `@`: جرّب `email.find("@")`.', 'Hide an email address: from `"sara@mail.com"` make `s***@mail.com`. You need the place of `@`: try `email.find("@")`.',
      '`find` تعطي رقم المكان، فتستعمله في التقطيع.', '`find` gives the position, which you use in the slice.', 's***@mail.com')
  ],
  drills: [
    D(B('استخرج من `invoice` ثلاثة متغيرات: `branch` نص `RUH`، و`year` رقم 2026، و`number` رقم 731.', 'Take three variables out of `invoice`: `branch` the text `RUH`, `year` the number 2026, and `number` the number 731.'),
      'invoice = "SA-RUH-2026-0731"\nbranch = ""\nyear = 0\nnumber = 0\n', { test: 'assert branch == "RUH", "branch should be RUH"\nassert year == 2026 and type(year) is int, "year should be the number 2026"\nassert number == 731 and type(number) is int, "number should be the number 731"\nassert invoice == "SA-RUH-2026-0731", "keep invoice"' },
      [B('الفرع من المكان 3 حتى ما قبل 6.', 'The branch runs from position 3 up to just before 6.'), B('`int(invoice[7:11])` و`int(invoice[-4:])`؛ و`int` تحذف الصفر الأول.', '`int(invoice[7:11])` and `int(invoice[-4:])`; `int` drops the zero in front.')],
      'invoice = "SA-RUH-2026-0731"\nbranch = invoice[3:6]\nyear = int(invoice[7:11])\nnumber = int(invoice[-4:])\n'),
    D(B('اجعل `hidden` يعرض آخر أربعة أرقام فقط من `card`، ونجوماً مكان الباقي، بالطول نفسه. يجب أن يعمل مع أي رقم.', 'Make `hidden` show only the last four digits of `card`, with stars for the rest, at the same length. It must work for any number.'),
      'card = "4111222233334444"\nhidden = card\n', { test: 'assert hidden == "*" * (len(card) - 4) + card[-4:], "got: " + hidden\nassert len(hidden) == len(card)' },
      [B('كم نجمة؟ الطول ناقص 4.', 'How many stars? The length less 4.'), B('`"*" * (len(card) - 4) + card[-4:]`', '`"*" * (len(card) - 4) + card[-4:]`')],
      'card = "4111222233334444"\nhidden = "*" * (len(card) - 4) + card[-4:]\n'),
    D(B('احفظ في `same` هل تُقرأ الكلمة بالشكل نفسه من الجهتين.', 'Store in `same` whether the word reads the same from both ends.'),
      'word = "radar"\nsame = None\n', { test: 'assert same is True, "radar reads the same both ways"' },
      [B('اقلب الكلمة ثم قارن.', 'Reverse the word, then compare.'), B('`word == word[::-1]`', '`word == word[::-1]`')],
      'word = "radar"\nsame = word == word[::-1]\n'),
    D(B('السطر الثاني يعطي `TypeError`. صحّح الحرف الأول من `sku` بطريقة أخرى ليطبع `X-1001`.', 'The second line gives a `TypeError`. Correct the first letter of `sku` another way, so it prints `X-1001`.'),
      'sku = "Y-1001"\nsku[0] = "X"\nprint(sku)\n', { test: 'assert sku == "X-1001", "sku should be X-1001"' },
      [B('النص لا يتغير، فاصنع نصاً جديداً.', 'A string does not change, so make a new one.'), B('الحرف الجديد ثم بقية القديم: `sku[1:]`.', 'The new letter, then the rest of the old one: `sku[1:]`.')],
      'sku = "Y-1001"\nsku = "X" + sku[1:]\nprint(sku)\n'),
    D(B('التاريخ `day` بالشكل `2026-03-07`. اطبعه بالشكل `07/03/2026`.', 'The date `day` looks like `2026-03-07`. Print it as `07/03/2026`.'),
      'day = "2026-03-07"\nprint(day)\n', { out: '07/03/2026' },
      [B('ثلاث قطع: اليوم `day[8:]`، والشهر `day[5:7]`، والسنة `day[:4]`.', 'Three pieces: the day `day[8:]`, the month `day[5:7]`, the year `day[:4]`.'), B('`sep="/"` في `print` أسهل من اللصق.', '`sep="/"` in `print` is easier than joining.')],
      'day = "2026-03-07"\nprint(day[8:], day[5:7], day[:4], sep="/")\n')
  ],
  code: [
    C(B('تفكيك كود منتج ثابت الشكل', 'Taking a fixed-shape product code apart'),
      `sku = "TSH-BLU-XL-0193"
print("type:  ", sku[:3])
print("colour:", sku[4:7])
print("size:  ", sku[8:10])
print("number:", int(sku[-4:]))`),
    C(B('إخفاء رقم جوال مع إبقاء بدايته', 'Hiding a mobile number but keeping its start'),
      `phone = "0501234567"
hidden = phone[:3] + "*" * (len(phone) - 6) + phone[-3:]
print(hidden)
print(len(hidden) == len(phone))`)
  ],
  words: [
    W('index', 'رقم مكان الحرف أو العنصر، ويبدأ من صفر', 'the position number of a character or item, starting from zero', 's[0] is the first character'),
    W('negative index', 'رقم سالب يعدّ من النهاية', 'a negative number that counts from the end', 's[-1] is the last character'),
    W('slicing', 'أخذ جزء من النص بـ `[start:stop]`', 'taking part of a text with `[start:stop]`', '"EG-CAI"[3:6]'),
    W('step', 'مقدار القفز بين حرف وآخر في التقطيع', 'how far to jump between characters in a slice', '"abcdef"[::2]'),
    W('immutable', 'لا يمكن تغييره بعد إنشائه', 'cannot be changed after it is made', 'Strings are immutable.'),
    W('IndexError', 'خطأ يعني أن المكان المطلوب خارج النص أو القائمة', 'an error meaning the position asked for is outside the text or list', 'string index out of range'),
    W('masking', 'إخفاء جزء من بيانات حساسة قبل عرضها', 'hiding part of sensitive data before showing it', '******4567')
  ],
  read: [
    R('Python Tutorial: Text', 'https://docs.python.org/3/tutorial/introduction.html#text', 'النصف الثاني من 3.1.2: الفهرسة والتقطيع، وفيه رسم يوضح الأرقام.', 'The second half of 3.1.2: indexing and slicing, with a drawing of the numbers.'),
    R('Python Tutor', 'https://pythontutor.com/', 'شاهد `sku = "X" + sku[1:]` خطوة خطوة: نص جديد يُنشأ والاسم ينتقل إليه.', 'Watch `sku = "X" + sku[1:]` step by step: a new string is made and the name moves to it.')
  ],
  challenge: B('اكتب `iban.py` يأخذ رقم آيبان وهمياً دون مسافات، ويطبع رمز الدولة، وآخر أربعة أرقام، ثم الرقم كاملاً مخفياً عدا أوله وآخره. لا تستعمل رقماً حقيقياً.',
    'Write `iban.py` that takes a made-up IBAN with no spaces and prints the country code, the last four digits, then the whole number hidden except for its start and end. Do not use a real number.'),
  quiz: [
    T(B('`s = "report"`. ما ناتج `s[2]`؟', '`s = "report"`. What is `s[2]`?'), 'p', B('العدّ يبدأ من صفر: `r` هو 0 و`e` هو 1 و`p` هو 2.', 'Counting starts from zero: `r` is 0, `e` is 1 and `p` is 2.'), null, 's = "report"\nprint(s[2])'),
    T(B('`s = "invoice"`. ما ناتج `s[:2]`؟', '`s = "invoice"`. What is `s[:2]`?'), 'in', B('من البداية حتى ما قبل المكان 2، أي المكانان 0 و1.', 'From the start up to just before position 2, that is positions 0 and 1.'), null, 's = "invoice"\nprint(s[:2])'),
    Q(B('كيف تأخذ آخر ثلاثة حروف من أي نص؟', 'How do you take the last three characters of any text?'), ['s[-3:]', 's[:-3]', 's[-3]', 's[3:]'], B('تبدأ من الثالث قبل النهاية وتكمل إلى الآخر. أما `s[:-3]` فتعطي كل شيء **عدا** آخر ثلاثة.', 'It starts three from the end and goes on to the end. `s[:-3]` gives everything **except** the last three.')),
    Q(B('`s = "abc"`. ماذا يعطي `s[3]`؟', '`s = "abc"`. What does `s[3]` give?'), ['IndexError', 'c', '""', 'TypeError'], B('الأماكن 0 و1 و2 فقط. طلب مكان غير موجود يوقف البرنامج، بخلاف التقطيع.', 'The positions are 0, 1 and 2 only. Asking for one that does not exist stops the program, unlike slicing.'), 's = "abc"\ns[3]'),
    Q(B('`s = "abc"`. ماذا يعطي `s[1:10]`؟', '`s = "abc"`. What does `s[1:10]` give?'), ['bc', 'IndexError', 'abc', 'b'], B('التقطيع يعطي ما وجده في هذا المدى دون خطأ، وهو من المكان 1 إلى النهاية.', 'Slicing gives what it finds in that range with no error: from position 1 to the end.'), 's = "abc"\nprint(s[1:10])'),
    Q(B('كم حرفاً في `s[4:9]` إذا كان النص طويلاً؟', 'How many characters are in `s[4:9]` when the text is long?'), ['5', '4', '6', '9'], B('النهاية ناقص البداية: 9 - 4 = 5. هذه القاعدة تسرّع الحساب في ذهنك.', 'The stop less the start: 9 - 4 = 5. This rule makes it quick to work out in your head.'), 'print(len("abcdefghijklmnop"[4:9]))'),
    Q(B('كتبت `name.upper()` في سطر وحده، ثم طبعت `name` فلم يتغير. لماذا؟', 'You wrote `name.upper()` on a line alone, then printed `name`, and it had not changed. Why?'), [B('الناتج نص جديد لم يُحفظ', 'The result is a new text, not stored'), B('`upper` تعمل على الأرقام فقط', '`upper` works on numbers only'), B('يجب استدعاؤها مرتين', 'It has to be called twice'), B('ينقص السطر `print`', 'The line needs a `print`')], B('النص لا يتغير في مكانه. اكتب `name = name.upper()`.', 'A string does not change in place. Write `name = name.upper()`.')),
    T(B('ماذا يطبع `print("stop"[::-1])`؟', 'What does `print("stop"[::-1])` print?'), 'pots', B('الخطوة السالبة تمشي من آخر النص إلى أوله، فيُكتب مقلوباً.', 'A negative step walks from the end of the text to its start, so it comes out reversed.'), null, 'print("stop"[::-1])'),
    Q(B('لماذا نعرض آخر أربعة أرقام فقط من بطاقة العميل؟', 'Why show only the last four digits of a customer’s card?'), [B('يتعرف عليها صاحبها ولا يستغلها غيره', 'The owner knows it, others cannot use it'), B('لأن بايثون لا تطبع أرقاماً طويلة', 'Python cannot print long numbers'), B('لأن الأرقام الأولى دائماً أصفار', 'The first digits are always zeros'), B('ليصبح البرنامج أسرع في العمل', 'It makes the program run faster')], B('ما يُطبع قد يصل إلى سجل أو صورة شاشة. القاعدة: اعرض أقل ما يكفي للغرض.', 'What is printed may end up in a log or a screenshot. The rule: show the least that does the job.'))
  ]
};
