// Python week 2, day 4 — formatting reports: width, alignment, signs, percentages, dates in text, textwrap.
// Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('تنسيق النصوص والتقارير', 'Formatting text and reports'),
  goal: B('تطبع جداول وتقارير مرتبة: أعمدة متحاذية، ونسب مئوية، وأرقام فواتير بأصفار في أولها.',
    'Print tidy tables and reports: straight columns, percentages, and invoice numbers with leading zeros.'),
  learn: [
    L(B('العرض والمحاذاة', 'Width and alignment'),
      B('بعد النقطتين في الـ f-string تحدد عرض الخانة وجهة المحاذاة:\n\n| الكتابة | المعنى |\n|---|---|\n| `{name:<12}` | إلى اليسار في 12 حرفاً |\n| `{price:>8}` | إلى اليمين في 8 |\n| `{title:^20}` | في الوسط |\n| `{title:*^20}` | في الوسط، والفراغ يُملأ بـ `*` |\n\nالقاعدة في الجداول: النص إلى اليسار، والأرقام إلى اليمين لتقع الآحاد تحت الآحاد.',
        'After the colon in an f-string you set the width of the field and the side it lines up on:\n\n| You write | Meaning |\n|---|---|\n| `{name:<12}` | to the left in 12 characters |\n| `{price:>8}` | to the right in 8 |\n| `{title:^20}` | centred |\n| `{title:*^20}` | centred, with `*` filling the space |\n\nThe rule for tables: text to the left, numbers to the right, so units fall under units.'),
      `print(f"{'Item':<12}{'Price':>10}{'Qty':>5}")
print(f"{'Notebook':<12}{45:>10}{3:>5}")
print(f"{'Backpack':<12}{650:>10}{1:>5}")
print(f"{' TOTAL ':*^27}")`,
      B('إذا زاد النص على العرض فلن يُقص، بل يدفع العمود الذي بعده. اقطعه أولاً: `{name[:12]:<12}`.', 'Text longer than the width is not cut; it pushes the next column. Cut it first: `{name[:12]:<12}`.'), { run: 1 }),
    L(B('العرض مع شكل الرقم', 'Width together with the number format'),
      B('يجتمع الاثنان بهذا الترتيب: المحاذاة، ثم العرض، ثم `,`، ثم الخانات العشرية: `{x:>12,.2f}`. اقرأها: «إلى اليمين في 12 حرفاً، بفاصل آلاف ورقمين عشريين».\n\nوأشكال أخرى مفيدة: `{x:.1%}` نسبة مئوية، فتضرب في 100 وتضيف العلامة. و`{n:05}` تملأ بالأصفار حتى خمسة أرقام. و`{x:+}` تُظهر علامة الزيادة أو النقص دائماً.',
        'The two go together in this order: alignment, width, `,`, then decimals: `{x:>12,.2f}`. Read it as “to the right in 12 characters, with a thousands separator and two decimals”.\n\nOther useful forms: `{x:.1%}` is a percentage; it multiplies by 100 and adds the sign. `{n:05}` fills with zeros up to five digits. `{x:+}` always shows the plus or minus sign.'),
      `print(f"{1234567.5:>14,.2f}")
print(f"{980.25:>14,.2f}")
print(f"Invoice INV-{42:05}")
print(f"Share: {0.256:.1%}")
print(f"Change: {12.5:+.1f} / {-3:+.1f}")`,
      B('النسبة 25.6% تُحفظ 0.256. إذا كتبت `{25.6:.1%}` ظهر `2560.0%`.', 'A share of 25.6% is stored as 0.256. If you write `{25.6:.1%}` you get `2560.0%`.'), { run: 1 }),
    L(B('جدول من بيانات', 'A table from data'),
      B('حين تكون البيانات أسطراً متشابهة، اكتب شكل السطر مرة واحدة وكرره بحلقة `for`. ستدرس الحلقات بالتفصيل في الأسبوع 3؛ يكفيك الآن أن تقرأ السطر هكذا: «لكل اسم وسعر وكمية في القائمة، نفّذ الأسطر المزاحة».\n\nالخط الفاصل يُحسب من العرض الكلي: 12 + 10 + 5 + 12 = 39.',
        'When the data are similar rows, write the shape of the row once and repeat it with a `for` loop. You study loops in detail in week 3; for now it is enough to read the line as “for each name, price and quantity in the list, do the indented lines”.\n\nThe length of the ruled line comes from the total width: 12 + 10 + 5 + 12 = 39.'),
      `items = [("Notebook", 45, 3), ("Backpack", 650, 1), ("Pen", 7.5, 12)]
print(f"{'Item':<12}{'Price':>10}{'Qty':>5}{'Total':>12}")
print("-" * 39)
for name, price, qty in items:
    print(f"{name:<12}{price:>10,.2f}{qty:>5}{price * qty:>12,.2f}")`, null, { run: 1 }),
    L(B('شكل يتحدد أثناء التشغيل', 'A format chosen while running'),
      B('يمكن أن يأتي العرض من متغير بأقواس داخل الأقواس: `{name:<{width}}`. وهكذا يتسع العمود لأطول اسم مهما كان.\n\nوقد تقابل في كود قديم شكلين آخرين: `"{} {}".format(a, b)` و`"%s" % a`. افهمهما حين تقرؤهما، واكتب أنت f-string. ومن داخل الـ f-string يمكنك استدعاء طريقة: `{city.upper()}`.',
        'The width can come from a variable, with brackets inside brackets: `{name:<{width}}`. That way the column fits the longest name, whatever it is.\n\nIn older code you may meet two other forms: `"{} {}".format(a, b)` and `"%s" % a`. Understand them when you read them, and write f-strings yourself. Inside an f-string you can also call a method: `{city.upper()}`.'),
      `first = "Omar"
second = "Abdulrahman"
width = max(len(first), len(second)) + 2
print(f"{first:<{width}}| Riyadh")
print(f"{second:<{width}}| Jeddah")
print("{} owes {:.2f}".format("Omar", 75))
print(f"{'riyadh'.upper():>12}")`, null, { run: 1 }),
    L(B('نص طويل وشريط تقدم', 'Long text and a progress bar'),
      B('الوحدة الجاهزة `textwrap` تلف النص الطويل على عرض تحدده دون أن تقطع الكلمات. اكتب `import textwrap` في أول الملف، ثم `textwrap.fill(text, width=40)`.\n\nوشريط التقدم تمرين جميل على التكرار: جزء ممتلئ وجزء فارغ مجموعهما ثابت.',
        'The ready module `textwrap` folds a long text to a width you choose without cutting words. Write `import textwrap` at the top of the file, then `textwrap.fill(text, width=40)`.\n\nA progress bar is a nice exercise in repeating: a full part and an empty part whose sum is fixed.'),
      `import textwrap

note = "The delivery is late because the road is closed. We will call you tomorrow morning to choose a new time."
print(textwrap.fill(note, width=40))

done, total = 7, 20
filled = 10 * done // total
print(f"[{'#' * filled}{'.' * (10 - filled)}] {done / total:.0%}")`, null, { run: 1 })
  ],
  practice: [
    P('اطبع جدولاً من أربعة أشخاص: الاسم إلى اليسار في 15 حرفاً، والراتب إلى اليمين في 12 بفاصل آلاف ورقمين.', 'Print a table of four people: the name to the left in 15 characters, the salary to the right in 12 with a thousands separator and two decimals.',
      'الفواصل العشرية تحت بعضها تماماً في الأسطر الأربعة.', 'The decimal points fall exactly under each other on all four lines.'),
    P('اطبع الأرقام 7 و42 و1050 على شكل أرقام فواتير من ستة أرقام: `INV-000007`.', 'Print the numbers 7, 42 and 1050 as invoice numbers of six digits: `INV-000007`.',
      'ثلاثة أسطر بالطول نفسه.', 'Three lines of the same length.', 'INV-000007\nINV-000042\nINV-001050'),
    P('حضر 43 من 58 موظفاً. اطبع نسبة الحضور بخانة عشرية واحدة.', '43 of 58 staff were present. Print the attendance as a percentage with one decimal.',
      'اترك الضرب في 100 لعلامة `%`.', 'Leave the multiplying by 100 to the `%` sign.', '74.1%'),
    P('ضع في جدولك اسماً من 25 حرفاً وشاهد كيف يفسد الأعمدة، ثم أصلحه بالقص `[:15]`.', 'Put a name of 25 characters in your table and see how it breaks the columns, then repair it by cutting with `[:15]`.',
      'العمود يستقيم، والاسم مقصوص. فكّر: متى يكون القص مقبولاً؟', 'The column is straight again and the name is cut. Think: when is cutting acceptable?'),
    P('اطبع إيصالاً بعنوان في الوسط بين علامات `=` بعرض 30، وتحته ثلاثة أسطر، وفي آخره المبلغ إلى اليمين.', 'Print a receipt with a title centred between `=` signs in a width of 30, three lines under it, and the amount at the right on the last line.',
      'كل الأسطر تنتهي عند العمود نفسه.', 'All the lines end at the same column.'),
    P('خذ فاتورة الأسبوع الماضي وأعد طباعتها بأعمدة متحاذية: المنتج، والسعر، والكمية، والإجمالي.', 'Take last week’s invoice and print it again in straight columns: product, price, quantity and total.',
      'غيّر أسطر الطباعة فقط، ولا تلمس الحساب.', 'Change only the printing lines; do not touch the calculation.')
  ],
  drills: [
    D(B('اطبع سطرين متحاذيين: الاسم إلى اليسار في 10 أحرف، والمبلغ إلى اليمين في 10 برقمين عشريين وفاصل آلاف.', 'Print two lines that line up: the name to the left in 10 characters, the amount to the right in 10 with two decimals and a thousands separator.'),
      'print("Rent", 2500)\nprint("Internet", 349.5)\n', { out: 'Rent        2,500.00\nInternet      349.50' },
      [B('خانتان في كل سطر: `{...:<10}` ثم `{...:>10,.2f}`.', 'Two fields on each line: `{...:<10}`, then `{...:>10,.2f}`.'), B('داخل f-string بعلامات مزدوجة اكتب النص بعلامات مفردة: `{\'Rent\':<10}`.', 'Inside an f-string with double quotes, write the text in single ones: `{\'Rent\':<10}`.')],
      'print(f"{\'Rent\':<10}{2500:>10,.2f}")\nprint(f"{\'Internet\':<10}{349.5:>10,.2f}")\n'),
    D(B('اجعل `label` يساوي `INV-2026-00042` من المتغيرين.', 'Make `label` equal to `INV-2026-00042` from the two variables.'),
      'year = 2026\nnumber = 42\nlabel = f"INV-{year}-{number}"\n', { test: 'assert label == "INV-2026-00042", "got: " + label\nassert number == 42, "keep number as 42"' },
      [B('خمسة أرقام، والفارغ منها أصفار.', 'Five digits, with zeros in the empty places.'), B('`{number:05}`', '`{number:05}`')],
      'year = 2026\nnumber = 42\nlabel = f"INV-{year}-{number:05}"\n'),
    D(B('اطبع نسبة المدفوع بالضبط: `Paid: 62.5%`. لا تضرب في 100 بنفسك.', 'Print the share that was paid, exactly: `Paid: 62.5%`. Do not multiply by 100 yourself.'),
      'paid = 5\ntotal = 8\nprint(f"Paid: {paid / total}")\n', { out: 'Paid: 62.5%' },
      [B('الشكل الذي ينتهي بعلامة `%` يضرب وحده.', 'The format that ends in `%` multiplies by itself.'), B('`{paid / total:.1%}`', '`{paid / total:.1%}`')],
      'paid = 5\ntotal = 8\nprint(f"Paid: {paid / total:.1%}")\n'),
    D(B('اطبع `title` في وسط سطر عرضه 21، والفراغ حوله علامات `-`.', 'Print `title` in the middle of a line 21 characters wide, with `-` signs filling the space around it.'),
      'title = " March "\nprint(title)\n', { out: '------- March -------' },
      [B('علامة الوسط هي `^`، وقبلها الحرف الذي يملأ.', 'The sign for centring is `^`, with the filling character before it.'), B('`{title:-^21}`', '`{title:-^21}`')],
      'title = " March "\nprint(f"{title:-^21}")\n'),
    D(B('ارسم شريط تقدم من 10 خانات: `[######....] 60%` من المتغيرين `done` و`total`. يجب أن يتغير الشريط إذا تغير `done`.', 'Draw a progress bar of 10 places, `[######....] 60%`, from the variables `done` and `total`. The bar must change when `done` changes.'),
      'done = 12\ntotal = 20\nfilled = 0\nprint(f"[{\'#\' * filled}] {done / total}")\n', { out: '[######....] 60%' },
      [B('الممتلئ: `10 * done // total`، والفارغ: عشرة ناقص الممتلئ.', 'The full part is `10 * done // total`; the empty part is ten less the full part.'), B('أضف `{\'.\' * (10 - filled)}`، والنسبة `:.0%`.', 'Add `{\'.\' * (10 - filled)}`, and use `:.0%` for the percentage.')],
      'done = 12\ntotal = 20\nfilled = 10 * done // total\nprint(f"[{\'#\' * filled}{\'.\' * (10 - filled)}] {done / total:.0%}")\n')
  ],
  code: [
    C(B('تقرير مبيعات يومي', 'A daily sales report'),
      `sales = [("Riyadh", 48250.5, 41000), ("Jeddah", 31900, 35500), ("Dammam", 12780.25, 12000)]
print(f"{'Branch':<10}{'Today':>12}{'Change':>10}")
print("=" * 32)
total = 0
for branch, today, yesterday in sales:
    change = (today - yesterday) / yesterday
    print(f"{branch:<10}{today:>12,.2f}{change:>+10.1%}")
    total += today
print("=" * 32)
print(f"{'Total':<10}{total:>12,.2f}")`),
    C(B('عمود يتسع لأطول اسم', 'A column that fits the longest name'),
      `names = ["Omar", "Abdulrahman", "Sara"]
width = max(len(n) for n in names) + 2
for n in names:
    print(f"{n:<{width}}|")`)
  ],
  words: [
    W('alignment', 'الجهة التي يصطف عندها النص داخل خانته', 'the side a text lines up on inside its field', '{name:<12}'),
    W('width', 'عدد الأحرف المحجوزة للخانة', 'the number of characters kept for a field', '{price:>8}'),
    W('padding', 'الحروف التي تملأ الفراغ حتى العرض المطلوب', 'the characters that fill the space up to the width', '{number:05}'),
    W('percentage format', 'شكل يضرب في 100 ويضيف علامة `%`', 'a format that multiplies by 100 and adds the `%` sign', '{0.256:.1%}'),
    W('thousands separator', 'الفاصلة بين كل ثلاثة أرقام', 'the comma between every three digits', '1,234,567'),
    W('textwrap', 'وحدة جاهزة تلف النص على عرض محدد دون قطع الكلمات', 'a ready module that folds text to a width without cutting words', 'textwrap.fill(text, width=40)'),
    W('progress bar', 'شريط يبيّن كم أُنجز من العمل', 'a bar that shows how much of the work is done', '[######....] 60%')
  ],
  read: [
    R('Python Tutorial: Fancier Output Formatting', 'https://docs.python.org/3/tutorial/inputoutput.html#fancier-output-formatting', 'الجزء 7.1 و7.1.1 عن الـ f-strings.', 'Section 7.1 and 7.1.1 on f-strings.'),
    R('Format Specification Mini-Language', 'https://docs.python.org/3/library/string.html#format-specification-mini-language', 'مرجع لكل ما يُكتب بعد النقطتين. افتحه حين تحتاج إلى شكل جديد.', 'The reference for everything written after the colon. Open it when you need a new format.')
  ],
  challenge: B('اكتب `statement.py` يطبع كشف حساب من ثماني حركات: التاريخ، والوصف مقصوصاً عند 18 حرفاً، والمبلغ بعلامته، والرصيد بعد كل حركة. كل الأعمدة مستقيمة حتى مع الأرقام السالبة.',
    'Write `statement.py` that prints an account statement of eight movements: the date, the description cut at 18 characters, the amount with its sign, and the balance after each one. All columns stay straight, negative numbers included.'),
  quiz: [
    Q(B('أي شكل يضع الرقم إلى اليمين في 10 أحرف برقمين عشريين؟', 'Which format puts a number to the right in 10 characters with two decimals?'), ['{x:>10.2f}', '{x:<10.2f}', '{x:10>.2f}', '{x:.2f>10}'], B('الترتيب ثابت: المحاذاة ثم العرض ثم الخانات. و`<` تضعه إلى اليسار.', 'The order is fixed: alignment, width, decimals. `<` puts it to the left.')),
    T(B('ماذا يطبع `print(f"{7:03}")`؟', 'What does `print(f"{7:03}")` print?'), '007', B('العرض ثلاثة، والصفر قبله يعني املأ الفارغ بأصفار.', 'The width is three, and the zero before it says to fill the empty places with zeros.'), null, 'print(f"{7:03}")'),
    T(B('ماذا يطبع `print(f"{0.5:.0%}")`؟', 'What does `print(f"{0.5:.0%}")` print?'), '50%', B('تضرب العلامة في 100 وتضيف `%`، و`.0` تعني دون خانات عشرية.', 'The sign multiplies by 100 and adds `%`; `.0` means no decimals.'), null, 'print(f"{0.5:.0%}")'),
    Q(B('لماذا نحاذي الأرقام إلى اليمين؟', 'Why do we line numbers up on the right?'), [B('لتقع الآحاد تحت الآحاد فتسهل المقارنة', 'Units fall under units, so comparing is easy'), B('لأن بايثون لا تحاذي الأرقام يساراً', 'Python cannot put numbers on the left'), B('لأن الأرقام أقصر من النصوص دائماً', 'Numbers are always shorter than text'), B('ليأخذ الجدول مساحة أقل في الشاشة', 'The table then takes less room')], B('العين تقارن طول الرقم مباشرة، فيظهر الأكبر دون قراءة كل رقم.', 'The eye compares the length of the numbers at once, so the largest shows without reading each one.')),
    Q(B('عمود عرضه 8 ووصل اسم من 12 حرفاً. ماذا يحدث؟', 'A column is 8 wide and a name of 12 characters arrives. What happens?'), [B('يُطبع كاملاً ويدفع ما بعده', 'It prints in full and pushes the rest'), B('يُقص تلقائياً عند 8 أحرف', 'It is cut at 8 characters by itself'), B('يظهر خطأ `ValueError`', 'A `ValueError` shows'), B('ينتقل الباقي إلى سطر جديد', 'The rest moves to a new line')], B('العرض حد أدنى وليس أقصى. للقص اكتب `{name[:8]:<8}`.', 'The width is a minimum, not a maximum. To cut, write `{name[:8]:<8}`.'), null),
    Q(B('النسبة محفوظة `rate = 0.15`. أي سطر يطبع `15%`؟', 'The rate is stored as `rate = 0.15`. Which line prints `15%`?'), ['print(f"{rate:.0%}")', 'print(f"{rate}%")', 'print(f"{rate * 100:%}")', 'print(f"{rate:.2f}%")'], B('الشكل `%` يضرب في 100 وحده. فإذا ضربت أنت أيضاً ظهر رقم أكبر مئة مرة.', 'The `%` format multiplies by 100 by itself. If you multiply too, the number is a hundred times too large.')),
    T(B('ماذا يطبع `print(f"{\'ok\':.^6}")`؟', 'What does `print(f"{\'ok\':.^6}")` print?'), '..ok..', B('العرض 6 والنص حرفان، فيبقى أربعة تُقسم على الجانبين وتُملأ بالنقطة.', 'The width is 6 and the text has two characters, so four are left, shared between the sides and filled with dots.'), null, "print(f\"{'ok':.^6}\")"),
    Q(B('ما الذي تفعله `textwrap.fill(text, width=40)`؟', 'What does `textwrap.fill(text, width=40)` do?'), [B('تلف النص على أسطر لا تزيد على 40', 'Folds the text into lines of 40 at most'), B('تحذف كل ما بعد الحرف الأربعين', 'Drops everything after character 40'), B('تملأ النص بمسافات حتى 40 حرفاً', 'Fills the text with spaces up to 40'), B('تكرر النص حتى يصل إلى 40 حرفاً', 'Repeats the text until it reaches 40')], B('تنهي السطر عند آخر كلمة تتسع، فلا تُقطع كلمة من وسطها.', 'It ends each line at the last word that fits, so no word is cut in the middle.')),
    Q(B('وجدت في كود قديم `"Hi {}".format(name)`. ما مقابله اليوم؟', 'You find `"Hi {}".format(name)` in old code. What is its form today?'), ['f"Hi {name}"', '"Hi {name}"', 'f"Hi name"', '"Hi" + {name}'], B('الاثنان يعطيان الناتج نفسه، والـ f-string أقصر وأوضح لأن الاسم في مكانه.', 'Both give the same result, and the f-string is shorter and clearer because the name is in its place.'))
  ]
};
