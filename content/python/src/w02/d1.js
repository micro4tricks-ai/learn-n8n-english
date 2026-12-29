// Python week 2, day 1 — strings: quotes, escapes, raw strings, len, in, joining. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('النص من الداخل', 'Strings from the inside'),
  goal: B('تكتب النص بكل أشكاله، وتستعمل الحروف الخاصة مثل السطر الجديد، وتعرف طول النص وهل فيه كلمة معينة.',
    'Write text in every form, use special characters such as the new line, and find the length of a text and whether it holds a word.'),
  learn: [
    L(B('أي علامة تنصيص أستعمل؟', 'Which quotes do I use?'),
      B('`"..."` و`\'...\'` متساويتان تماماً. اختر المزدوجة عادةً، واستعمل المفردة حين يكون في النص نفسه علامة مزدوجة، والعكس. وللنص الذي يمتد على عدة أسطر استعمل ثلاث علامات `"""`، وهي مناسبة للرسائل والبريد، ويُحفظ فيها كل سطر كما كتبته.',
        '`"..."` and `\'...\'` are exactly equal. Use double quotes as a habit, and single ones when the text itself holds a double quote, and the other way round. For text over several lines use three quotes `"""`; it suits messages and emails, and every line is kept as you typed it.'),
      `title = "Monthly report"
note = 'The status is "ready"'
owner = "Sara's shop"
email = """Hello Sara,
Your order has shipped.
Thank you!"""
print(note)
print(owner)
print(email)`,
      B('نسخ الكود من Word أو من موقع قد يحمل علامات مائلة `“ ”` لا تفهمها بايثون، فيظهر `SyntaxError: invalid character`. أعد كتابة العلامة بيدك.',
        'Code copied from Word or a website may carry curly quotes `“ ”` that Python does not understand, and you get `SyntaxError: invalid character`. Type the quote again by hand.'), { run: 1 }),
    L(B('حروف لا تُكتب مباشرة: `\\n` و`\\t`', 'Characters you cannot type directly: `\\n` and `\\t`'),
      B('الشرطة المائلة `\\` داخل النص تعني «الحرف التالي له معنى خاص»:\n\n| الكتابة | المعنى |\n|---|---|\n| `\\n` | سطر جديد |\n| `\\t` | مسافة جدولة Tab |\n| `\\"` | علامة تنصيص داخل النص |\n| `\\\\` | شرطة مائلة واحدة |\n\nهي تُكتب بحرفين لكنها **حرف واحد** في النص. لرؤية ما في النص فعلاً، ومنه المسافات والأسطر المخفية، استعمل `repr()`.',
        'A backslash `\\` inside text means “the next character has a special meaning”:\n\n| You write | Meaning |\n|---|---|\n| `\\n` | a new line |\n| `\\t` | a tab |\n| `\\"` | a quote inside the text |\n| `\\\\` | one backslash |\n\nYou type two characters but it is **one character** in the text. To see what is really in a text, hidden spaces and line breaks included, use `repr()`.'),
      `line = "Name\\tCity\\nSara\\tCairo"
print(line)
print(repr(line))
print(len("a\\nb"))     # 3: a, new line, b`, null, { run: 1 }),
    L(B('مسارات Windows والنص الخام `r"..."`', 'Windows paths and the raw string `r"..."`'),
      B('المسار `"C:\\new\\files"` فيه فخ: بايثون تقرأ `\\n` على أنها سطر جديد. الحل أن تضع `r` قبل العلامة، فيصبح النص **خاماً** وتبقى كل شرطة كما هي: `r"C:\\new\\files"`. وتقبل بايثون على Windows الشرطة العادية أيضاً: `"C:/new/files"`، وهو أبسط.\n\nوستحتاج إلى النص الخام مرة أخرى مع Regex في الأسبوع 10.',
        'The path `"C:\\new\\files"` holds a trap: Python reads `\\n` as a new line. The answer is to put `r` before the quote; the string becomes **raw** and every backslash stays as it is: `r"C:\\new\\files"`. On Windows Python also accepts the normal slash, `"C:/new/files"`, which is simpler.\n\nYou will need raw strings again with regex in week 10.'),
      `print("C:\\new\\files")
print(r"C:\\new\\files")
print("C:/new/files")`,
      B('`"C:\\Users\\sara"` لا يعمل أصلاً: `\\U` بداية لرمز خاص، فيظهر `SyntaxError: (unicode error)`. متى رأيت هذه الرسالة مع مسار، أضف `r`.',
        '`"C:\\Users\\sara"` does not run at all: `\\U` starts a special code, and you get `SyntaxError: (unicode error)`. Whenever you see that message with a path, add `r`.'), { run: 1 }),
    L(B('الطول، والبحث، والعدّ', 'Length, searching and counting'),
      B('`len(s)` تعدّ الحروف، ومنها المسافات. و`"x" in s` تسأل: هل هذا النص موجود في الداخل؟ والجواب `True` أو `False`. و`s.count("x")` تعدّ مرات ظهوره. الحروف الكبيرة والصغيرة مختلفة هنا أيضاً.\n\nوالحروف العربية تُعد مثل غيرها: `len` للكلمة ذات خمسة الحروف تعطي 5.',
        '`len(s)` counts the characters, spaces included. `"x" in s` asks: is this text inside? The answer is `True` or `False`. `s.count("x")` counts how many times it appears. Capitals and small letters differ here too.\n\nArabic letters count like any others: `len` of a five-letter word gives 5.'),
      `msg = "Invoice INV-2026-0042 is overdue"
print(len(msg))
print("overdue" in msg)
print("Overdue" in msg)
print("paid" not in msg)
print(msg.count("0"))`,
      B('`in` تبحث عن حروف وليس عن كلمات: `"art" in "Start"` تعطي `True`.', '`in` looks for characters, not for words: `"art" in "Start"` gives `True`.'), { run: 1 }),
    L(B('اللصق والتكرار، ومتى تختار الـ f-string', 'Joining and repeating, and when to choose an f-string'),
      B('`+` تلصق نصين، و`*` تكرر النص. لكن حين تختلط النصوص بالأرقام فالـ f-string أوضح ولا تحتاج إلى `str()`. قارن:\n\n- `"Order " + str(n) + " for " + name`\n- `f"Order {n} for {name}"`\n\nوللنص الطويل في الكود اكتب أجزاءه بين قوسين، كل جزء بين علامتيه، فتلصقها بايثون وحدها.',
        '`+` joins two texts and `*` repeats one. When text is mixed with numbers an f-string is clearer and needs no `str()`. Compare:\n\n- `"Order " + str(n) + " for " + name`\n- `f"Order {n} for {name}"`\n\nFor a long text in the code, write its parts inside brackets, each part in its own quotes, and Python joins them by itself.'),
      `n = 1042
name = "Mona"
print("Order " + str(n) + " for " + name)
print(f"Order {n} for {name}")
print("-" * 24)
message = (f"Dear {name}, "
           "your order is on its way. "
           "Reply to this email if you need help.")
print(message)`,
      B('انتبه إلى المسافة في آخر كل جزء، فبايثون تلصق الأجزاء دون أن تضيف شيئاً بينها.', 'Mind the space at the end of each part; Python joins the parts and adds nothing between them.'), { run: 1 })
  ],
  practice: [
    P('اطبع الجملة `She said "yes" to Sara\'s plan` بطريقتين: مرة بـ `\\"`، ومرة بثلاث علامات تنصيص.', 'Print the sentence `She said "yes" to Sara\'s plan` in two ways: once with `\\"`, once with triple quotes.',
      'السطر نفسه مرتين.', 'The same line twice.', 'She said "yes" to Sara\'s plan\nShe said "yes" to Sara\'s plan'),
    P('اطبع جدولاً من ثلاثة أسطر (المنتج ثم السعر) في أمر `print` واحد باستعمال `\\t` و`\\n`.', 'Print a table of three lines (product, then price) in a single `print`, using `\\t` and `\\n`.',
      'عمودان متحاذيان تقريباً. في اليوم الرابع ستتعلم محاذاة لا تختل مع الأسماء الطويلة.', 'Two columns that nearly line up. On day four you learn an alignment that does not break with long names.'),
    P('اكتب مسار مجلد Documents على جهازك نصاً بثلاث طرق: بـ `\\\\`، وبـ `r"..."`، وبـ `/`. اطبعها.', 'Write the path of your Documents folder as text in three ways: with `\\\\`, with `r"..."` and with `/`. Print them.',
      'الأولان متطابقان على الشاشة.', 'The first two look the same on the screen.'),
    P('جرّب في الـ REPL: اكتب `"a\\tb"` واضغط Enter، ثم `print("a\\tb")`.', 'Try in the REPL: type `"a\\tb"` and press Enter, then `print("a\\tb")`.',
      'الأول يعرض النص كما يُكتب في الكود (مثل `repr`)، والثاني يعرض أثره.', 'The first shows the text the way it is written in code, like `repr`; the second shows its effect.'),
    P('خذ أي رسالة بريد عندك من ثلاثة أسطر أو أكثر، واجعلها نصاً بثلاث علامات مع اسم العميل ورقم الطلب من متغيرين.', 'Take any email you have of three lines or more, and turn it into a triple-quoted text with the customer’s name and the order number coming from two variables.',
      'ضع `f` قبل العلامات الثلاث: `f"""..."""`. غيّر المتغيرين فتتغير الرسالة.', 'Put `f` before the three quotes: `f"""..."""`. Change the two variables and the message changes.'),
    P('اكتب سطراً يعدّ كم مرة تظهر `error` في النص `"error: disk full; error: no network; Error: login"`، ثم فسّر الرقم.', 'Write a line that counts how many times `error` appears in `"error: disk full; error: no network; Error: login"`, then explain the number.',
      'الثالثة تبدأ بحرف كبير فلا تُحسب.', 'The third starts with a capital, so it is not counted.', '2')
  ],
  drills: [
    D(B('اطبع بأمر `print` واحد هذه الأسطر الثلاثة بالضبط: `Receipt` ثم سطر من 10 شرطات `-` ثم `Paid`.', 'With a single `print`, print exactly these three lines: `Receipt`, then a line of 10 dashes `-`, then `Paid`.'),
      'print("Receipt")\n', { out: 'Receipt\n----------\nPaid' },
      [B('السطر الجديد داخل النص هو `\\n`.', 'A new line inside text is `\\n`.'), B('`"Receipt\\n" + "-" * 10 + "\\nPaid"`', '`"Receipt\\n" + "-" * 10 + "\\nPaid"`')],
      'print("Receipt\\n" + "-" * 10 + "\\nPaid")\n'),
    D(B('هذا المسار يُطبع مكسوراً على سطرين. أصلحه بإضافة حرف واحد ليطبع `C:\\new\\table.csv`.', 'This path prints broken over lines. Repair it by adding one letter, so it prints `C:\\new\\table.csv`.'),
      'path = "C:\\new\\table.csv"\nprint(path)\n', { out: 'C:\\new\\table.csv' },
      [B('في النص `\\n` و`\\t`، ولكل منهما معنى خاص.', 'The text holds `\\n` and `\\t`, and each has a special meaning.'), B('حرف يوضع قبل علامة التنصيص يجعل النص خاماً: `r"..."`.', 'A letter placed before the quote makes the string raw: `r"..."`.')],
      'path = r"C:\\new\\table.csv"\nprint(path)\n'),
    D(B('احفظ في `size` عدد حروف `code`، وفي `is_cairo` هل يحتوي على `CAI`، وفي `dashes` عدد الشرطات فيه.', 'Store in `size` the number of characters of `code`, in `is_cairo` whether it holds `CAI`, and in `dashes` how many dashes it has.'),
      'code = "EG-CAI-2026-0042"\nsize = 0\nis_cairo = None\ndashes = 0\n', { test: 'assert size == len(code), "size is not right"\nassert is_cairo is True, "is_cairo should be True"\nassert dashes == 3, "there are 3 dashes"' },
      [B('ثلاث أدوات من الدرس الرابع.', 'Three tools from lesson four.'), B('`len(code)` و`"CAI" in code` و`code.count("-")`.', '`len(code)`, `"CAI" in code` and `code.count("-")`.')],
      'code = "EG-CAI-2026-0042"\nsize = len(code)\nis_cairo = "CAI" in code\ndashes = code.count("-")\n'),
    D(B('اجعل `message` يساوي بالضبط: `Hi "Omar", order 1042 is ready.` باستعمال المتغيرين.', 'Make `message` exactly `Hi "Omar", order 1042 is ready.` using the two variables.'),
      'name = "Omar"\norder = 1042\nmessage = ""\n', { test: 'assert message == \'Hi "Omar", order 1042 is ready.\', "got: " + message' },
      [B('في النص علامات مزدوجة، فابدأه بعلامة مفردة.', 'The text holds double quotes, so start it with a single one.'), B('`f\'Hi "{name}", ...\'`', '`f\'Hi "{name}", ...\'`')],
      'name = "Omar"\norder = 1042\nmessage = f\'Hi "{name}", order {order} is ready.\'\n'),
    D(B('اطبع عنواناً تحته خط من علامات `=` بطول العنوان **نفسه**، مهما كان العنوان.', 'Print a title with a line of `=` signs under it, of the **same length** as the title, whatever the title is.'),
      'title = "Sales report"\nprint(title)\nprint("=====")\n', { out: 'Sales report\n============' },
      [B('كم مرة تكرر العلامة؟ بعدد حروف العنوان.', 'How many times do you repeat the sign? As many as the title has characters.'), B('`"=" * len(title)`', '`"=" * len(title)`')],
      'title = "Sales report"\nprint(title)\nprint("=" * len(title))\n')
  ],
  code: [
    C(B('قالب رسالة من عدة أسطر', 'A message template over several lines'),
      `name = "Laila"
order = 1042
total = 1250.5
message = f"""Hello {name},

Your order #{order} is confirmed.
Amount: {total:,.2f} SAR

Thank you."""
print(message)`),
    C(B('كشف المسافات المخفية بـ `repr`', 'Finding hidden spaces with `repr`'),
      `a = "Cairo"
b = "Cairo "
print(a, b)              # they look the same
print(a == b)
print(repr(a), repr(b))
print(len(a), len(b))`)
  ],
  words: [
    W('string', 'سلسلة حروف بين علامتي تنصيص، أي نص', 'a chain of characters in quotes, that is, text', '"Cairo"'),
    W('escape sequence', 'حرفان يبدآن بـ `\\` ويمثلان حرفاً واحداً خاصاً', 'two characters that start with `\\` and stand for one special character', '\\n is a new line'),
    W('newline', 'الحرف الذي ينهي السطر، ويُكتب `\\n`', 'the character that ends a line, written `\\n`', '"one\\ntwo"'),
    W('raw string', 'نص قبله `r` تبقى فيه كل شرطة مائلة كما هي', 'a string with `r` before it, where every backslash stays as it is', 'r"C:\\new\\files"'),
    W('multiline string', 'نص يمتد على عدة أسطر بين ثلاث علامات', 'text over several lines between three quotes', '"""Dear Sara, ..."""'),
    W('len()', 'دالة تعطي عدد الحروف أو العناصر', 'a function that gives the number of characters or items', 'len("Cairo") is 5'),
    W('membership test', 'سؤال بـ `in`: هل هذا موجود في ذاك؟', 'a question with `in`: is this inside that?', '"paid" in message'),
    W('repr()', 'دالة تعرض القيمة كما تُكتب في الكود، فتكشف المسافات المخفية', 'a function that shows a value the way it is written in code, so hidden spaces show', "repr('a ') is \"'a '\"")
  ],
  read: [
    R('Python Tutorial: Text', 'https://docs.python.org/3/tutorial/introduction.html#text', 'الجزء 3.1.2 حتى مثال النص متعدد الأسطر.', 'Section 3.1.2, up to the example of a string over several lines.'),
    R('Escape sequences', 'https://docs.python.org/3/reference/lexical_analysis.html#escape-sequences', 'الجدول الكامل للحروف الخاصة، للرجوع إليه وليس للحفظ.', 'The full table of special characters, to look things up and not to learn by heart.')
  ],
  challenge: B('اكتب `banner.py` يأخذ أي عنوان ويطبعه داخل إطار من `*` يتسع لطوله: سطر علوي، ثم العنوان بين نجمتين، ثم سطر سفلي. جرّبه بعنوان قصير وآخر طويل.',
    'Write `banner.py` that takes any title and prints it inside a frame of `*` that fits its length: a top line, the title between two stars, and a bottom line. Try it with a short title and a long one.'),
  quiz: [
    T(B('ما ناتج `len("a\\tb")`؟', 'What is `len("a\\tb")`?'), '3', B('`\\t` تُكتب بحرفين لكنها حرف واحد في النص، فالحروف ثلاثة.', '`\\t` is typed with two characters but is one character in the text, so there are three.'), null, 'print(len("a\\tb"))'),
    Q(B('كيف تكتب المسار `C:\\temp\\new` بأمان؟', 'How do you write the path `C:\\temp\\new` safely?'), ['r"C:\\temp\\new"', '"C:\\temp\\new"', 'f"C:\\temp\\new"', '\'C:\\temp\\new\''], B('الحرف `r` يبقي كل شرطة كما هي. ودونه تصبح `\\t` و`\\n` مسافة جدولة وسطراً جديداً.', 'The letter `r` keeps every backslash. Without it `\\t` and `\\n` become a tab and a new line.')),
    Q(B('ما ناتج `"cat" in "Category"`؟', 'What does `"cat" in "Category"` give?'), ['False', 'True', '0', 'cat'], B('أول الكلمة `Cat` بحرف كبير، والبحث يفرّق بين الحروف الكبيرة والصغيرة.', 'The word starts with `Cat`, with a capital, and the search tells capitals from small letters.'), 'print("cat" in "Category")'),
    Q(B('النصان يبدوان متطابقين لكن `==` تعطي `False`. كيف تكشف السبب؟', 'Two texts look the same but `==` gives `False`. How do you find the reason?'), [B('اطبعهما بـ `repr()`', 'Print both with `repr()`'), B('اطبعهما بـ `print()` مرتين', 'Print both twice with `print()`'), B('حوّلهما بـ `int()`', 'Convert both with `int()`'), B('استبدل `==` بـ `=`', 'Replace `==` with `=`')], B('`repr` تُظهر المسافات والأسطر المخفية بين علامتي تنصيص، وهي السبب المعتاد.', '`repr` shows hidden spaces and line breaks between the quotes, and they are the usual reason.')),
    T(B('ماذا يطبع `print("ab" * 2 + "c")`؟', 'What does `print("ab" * 2 + "c")` print?'), 'ababc', B('التكرار قبل اللصق كما أن الضرب قبل الجمع: `abab` ثم `c`.', 'Repeating comes before joining, as multiplying comes before adding: `abab`, then `c`.'), null, 'print("ab" * 2 + "c")'),
    Q(B('أي سطر صحيح لحفظ النص `It\'s ready`؟', 'Which line is right for the text `It\'s ready`?'), ['s = "It\'s ready"', 's = \'It\'s ready\'', 's = It\'s ready', 's = "It"s ready"'], B('الفاصلة العليا داخل علامتين مزدوجتين لا تسبب مشكلة. أما بين مفردتين فتنهي النص مبكراً.', 'An apostrophe inside double quotes is no problem. Between single quotes it ends the text too early.')),
    Q(B('كم سطراً يطبع `print("one\\ntwo\\nthree")`؟', 'How many lines does `print("one\\ntwo\\nthree")` print?'), [B('ثلاثة أسطر', 'Three lines'), B('سطراً واحداً', 'One line'), B('سطرين', 'Two lines'), B('أربعة أسطر', 'Four lines')], B('في النص علامتا سطر جديد، تفصلان بين ثلاث كلمات، فتظهر على ثلاثة أسطر.', 'The text has two new-line characters that separate three words, so they show on three lines.')),
    Q(B('ظهرت الرسالة `SyntaxError: (unicode error)` عند سطر فيه مسار. ما الحل؟', 'You get `SyntaxError: (unicode error)` on a line with a path. What is the fix?'), [B('أضف `r` قبل علامة التنصيص', 'Add `r` before the quote'), B('أضف `f` قبل علامة التنصيص', 'Add `f` before the quote'), B('احذف علامتي التنصيص', 'Remove the quotes'), B('غيّر اسم المجلد', 'Rename the folder')], B('`\\U` في `C:\\Users` بداية لرمز خاص. النص الخام يلغي هذا المعنى.', '`\\U` in `C:\\Users` starts a special code. A raw string removes that meaning.')),
    T(B('اكتب الحرف الذي يوضع قبل `"""` لتعمل المتغيرات `{name}` داخل نص متعدد الأسطر.', 'Type the letter that goes before `"""` so that variables such as `{name}` work inside a text over several lines.'), 'f', B('الـ f-string تعمل مع كل أنواع التنصيص، ومنها العلامات الثلاث.', 'An f-string works with every kind of quote, the triple ones included.'))
  ]
};
