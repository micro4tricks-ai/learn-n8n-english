// Python week 4, day 6 — review, month 1 project (an expense tracker), test bank. Checked 2026-12-29 on Python 3.14.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع الشهر واختبار الأسبوع', 'The month project and weekly test'),
  goal: B('تجمع كل ما تعلمته في الشهر الأول في أداة واحدة كاملة، ثم تختبر نفسك.', 'Bring all you learned in the first month together in one complete tool, then test yourself.'),
  review: [
    B('طرق القائمة مثل `append` و`sort` تغيّرها وتعيد `None`. و`sorted` تعيد قائمة جديدة.', 'List methods such as `append` and `sort` change the list and give back `None`. `sorted` gives a new list.'),
    B('`pop` بالمكان وتعيد العنصر، و`remove` بالقيمة وتحذف أول تطابق.', '`pop` goes by position and gives the item back; `remove` goes by value and takes the first match.'),
    B('`[f(x) for x in a if c]` تبني وتصفّي في سطر. ولا تحذف من قائمة وأنت تمر عليها.', '`[f(x) for x in a if c]` builds and filters in one line. Never remove from a list while going through it.'),
    B('`b = a` اسم ثانٍ وليس نسخة. للنسخ `a.copy()`، وللقوائم المتداخلة `deepcopy`.', '`b = a` is a second name, not a copy. To copy use `a.copy()`, and `deepcopy` for nested lists.'),
    B('التفكيك `for name, price in rows` أوضح من أرقام الأماكن، والنجمة تأخذ الباقي.', 'Unpacking, `for name, price in rows`, is clearer than position numbers, and the star takes the rest.'),
    B('الجدول قائمة صفوف. رتّبه بـ `key=lambda r: r[2]`، وقارن مجموع الفئات بالمجموع الكلي.', 'A table is a list of rows. Sort it with `key=lambda r: r[2]`, and compare the group totals with the grand total.')
  ],
  project: B('**مشروع الشهر: متابعة المصروفات** (`expenses.py`). برنامج أوامر يحفظ كل مصروف في tuple من أربعة أجزاء: التاريخ والفئة والمبلغ والملاحظة.\n\n| الأمر | ما يفعله |\n|---|---|\n| `add 2026-01-20 food 45 Team lunch` | يضيف مصروفاً، والملاحظة قد تكون كلمات كثيرة أو لا شيء |\n| `list` | جدول مرقم مرتب حسب التاريخ، وتحته المجموع |\n| `top` | أكبر ثلاثة مصروفات |\n| `cats` | مجموع كل فئة ونسبتها، من الأكبر |\n| `delete 3` | يحذف السطر رقم 3 كما يظهر في `list` |\n| `quit` | يخرج |\n\nالمبلغ رقم أكبر من صفر، والتاريخ بالشكل `YYYY-MM-DD` وشهره من 1 إلى 12 ويومه من 1 إلى 31. الإدخال السيئ يعطي رسالة قصيرة ولا يغيّر البيانات.\n\nابدأ بستة مصروفات مكتوبة في الكود. واكتب ملف `README.md` قصيراً: ما البرنامج، وكيف يُشغَّل، وأوامره، ومثال. البيانات تضيع عند الخروج الآن؛ في الأسبوع 9 ستحفظها في ملف.',
    '**The month project: an expense tracker** (`expenses.py`). A command program that keeps each expense in a tuple of four parts: the date, the category, the amount and a note.\n\n| Command | What it does |\n|---|---|\n| `add 2026-01-20 food 45 Team lunch` | adds an expense; the note may be many words or nothing |\n| `list` | a numbered table sorted by date, with the total under it |\n| `top` | the three largest expenses |\n| `cats` | the total and share of each category, from the largest |\n| `delete 3` | deletes line number 3 as shown by `list` |\n| `quit` | leaves |\n\nThe amount is a number above zero, and the date has the form `YYYY-MM-DD` with a month from 1 to 12 and a day from 1 to 31. Bad input gives a short message and does not change the data.\n\nStart with six expenses written in the code. Write a short `README.md` too: what the program is, how to run it, its commands and an example. For now the data are lost when you leave; in week 9 you will save them in a file.'),
  data: `# type these commands, one per line
list
add 2026-01-20 food 45 Team lunch
add 2026-13-01 food 10
add 2026-01-21 food -5
top
delete 9
delete 1
cats
quit

# expected answers
 1. 2026-01-03  office       320.00  Printer ink
 2. 2026-01-05  travel        85.50  Taxi
 3. 2026-01-05  food          60.00
 4. 2026-01-11  travel     1,240.00  Flight to Jeddah
 5. 2026-01-14  office        75.25  Paper
 6. 2026-01-18  food         132.00  Client dinner
Total: 1,912.75
Added
The date must look like 2026-01-20
The amount must be a number above zero
2026-01-11  travel     1,240.00  Flight to Jeddah
2026-01-03  office       320.00  Printer ink
2026-01-18  food         132.00  Client dinner
Usage: delete <number from the list>
Deleted: 2026-01-03 office 320.00
travel     1,325.50   80.9%
food         237.00   14.5%
office        75.25    4.6%
Total      1,637.75
Bye`,
  doneIf: [
    B('الأوامر في البيانات تعطي الأجوبة المتوقعة نفسها.', 'The commands in the data give the same expected answers.'),
    B('أضفت مصروفاً بتاريخ قديم، فظهر في مكانه الصحيح في `list`.', 'You added an expense with an old date and it showed in its right place in `list`.'),
    B('رقم `delete` يحذف السطر الذي يظهر بهذا الرقم، حتى بعد إضافات كثيرة.', 'The number in `delete` removes the line shown with that number, even after many additions.'),
    B('بعد حذف كل شيء تعمل `list` و`top` و`cats` دون خطأ.', 'After everything is deleted, `list`, `top` and `cats` work with no error.'),
    B('مجموع `cats` يساوي مجموع `list` دائماً.', 'The total of `cats` always equals the total of `list`.'),
    B('شخص آخر شغّل البرنامج من `README.md` وحده دون أن تشرح له.', 'Another person ran the program from `README.md` alone, with no help from you.')
  ],
  solution: B('1. نُبقي `expenses` نفسها مرتبة بعد كل إضافة. لو رتّبنا عند الطباعة فقط لاختلف رقم السطر على الشاشة عن مكانه في القائمة، ولحذف `delete` سطراً آخر.\n2. الكلمة الأولى وحدها تُحوَّل إلى حروف صغيرة: `words[0] = words[0].lower()`، فتبقى حروف الملاحظة كما كُتبت.\n3. `*note` تأخذ أي عدد من الكلمات، ثم `" ".join(note)`.\n4. فحص التاريخ: الطول 10، والشرطتان في مكانهما، والباقي أرقام، ثم حدود الشهر واليوم. هذا الفحص يقبل 31 فبراير، وفي الأسبوع 20 تتعلم وحدة `datetime` التي تعرف الأيام الحقيقية.\n5. `cats` تبني قائمة من (المجموع، الفئة) ثم ترتّبها من الأكبر، والمجموع أولاً لأن الترتيب يبدأ بالعنصر الأول.\n6. `list` و`top` و`cats` على قائمة فارغة لها حالة واحدة في البداية، فلا نقسم على صفر أبداً.',
    '1. We keep `expenses` itself sorted after each addition. If we sorted only when printing, the line number on the screen would differ from the position in the list, and `delete` would remove another line.\n2. Only the first word is put in small letters, `words[0] = words[0].lower()`, so the note keeps the letters as typed.\n3. `*note` takes any number of words, then `" ".join(note)`.\n4. The date check: length 10, both dashes in place, digits everywhere else, then the limits of the month and the day. It accepts 31 February; in week 20 you learn the `datetime` module, which knows the real days.\n5. `cats` builds a list of (total, category) and sorts it from the largest; the total comes first because sorting starts with the first item.\n6. `list`, `top` and `cats` on an empty list share one case at the start, so we never divide by zero.'),
  solutionCode: `# expenses.py - a small expense tracker that works by commands
from decimal import Decimal

expenses = [                       # (date, category, amount, note)
    ("2026-01-05", "travel", Decimal("85.50"), "Taxi"),
    ("2026-01-03", "office", Decimal("320"), "Printer ink"),
    ("2026-01-05", "food", Decimal("60"), ""),
    ("2026-01-18", "food", Decimal("132"), "Client dinner"),
    ("2026-01-11", "travel", Decimal("1240"), "Flight to Jeddah"),
    ("2026-01-14", "office", Decimal("75.25"), "Paper"),
]
expenses.sort(key=lambda e: e[0])

while True:
    words = input("> ").split()
    if not words:
        continue
    words[0] = words[0].lower()
    match words:
        case ["add", date, category, amount, *note]:
            digits = date[:4] + date[5:7] + date[8:]
            date_ok = (len(date) == 10 and date[4] == date[7] == "-" and digits.isdigit()
                       and 1 <= int(date[5:7]) <= 12 and 1 <= int(date[8:]) <= 31)
            if not date_ok:
                print("The date must look like 2026-01-20")
            elif not amount.replace(".", "", 1).isdigit() or Decimal(amount) == 0:
                print("The amount must be a number above zero")
            else:
                expenses.append((date, category.lower(), Decimal(amount), " ".join(note)))
                expenses.sort(key=lambda e: e[0])      # keep the numbers of "list" true
                print("Added")
        case ["add", *_]:
            print("Usage: add <date> <category> <amount> [note]")
        case ["list" | "top" | "cats"] if not expenses:
            print("No expenses yet")
        case ["list"]:
            for i, (date, category, amount, note) in enumerate(expenses, 1):
                print(f"{i:>2}. {date}  {category:<8}{amount:>11,.2f}  {note}".rstrip())
            print(f"Total: {sum(e[2] for e in expenses):,.2f}")
        case ["top"]:
            for date, category, amount, note in sorted(expenses, key=lambda e: e[2], reverse=True)[:3]:
                print(f"{date}  {category:<8}{amount:>11,.2f}  {note}".rstrip())
        case ["cats"]:
            grand = sum(e[2] for e in expenses)
            totals = [(sum(e[2] for e in expenses if e[1] == cat), cat) for cat in set(e[1] for e in expenses)]
            for total, cat in sorted(totals, reverse=True):
                print(f"{cat:<8}{total:>11,.2f}{total / grand:>8.1%}")
            print(f"{'Total':<8}{grand:>11,.2f}")
        case ["delete", n] if n.isdigit() and 1 <= int(n) <= len(expenses):
            date, category, amount, _ = expenses.pop(int(n) - 1)
            print(f"Deleted: {date} {category} {amount:.2f}")
        case ["delete", *_]:
            print("Usage: delete <number from the list>")
        case ["quit" | "q"]:
            print("Bye")
            break
        case _:
            print("Commands: add, list, top, cats, delete, quit")`,
  pitfalls: [
    B('الترتيب عند الطباعة فقط: يحذف `delete 1` سطراً غير الذي يراه المستخدم.', 'Sorting only when printing: `delete 1` removes a line other than the one the user sees.'),
    B('كتابة `expenses = expenses.sort()`: تصبح البيانات كلها `None` بعد أول إضافة.', 'Writing `expenses = expenses.sort()`: all the data become `None` after the first addition.'),
    B('حفظ المبلغ نصاً: يظهر الخطأ متأخراً عند الجمع وليس عند الإضافة.', 'Storing the amount as text: the error shows late, when adding up, and not when the expense is added.'),
    B('ترك `Food` و`food` فئتين: وحّد حروف الفئة عند الإضافة.', 'Leaving `Food` and `food` as two categories: put the category in small letters when it is added.')
  ],
  test: [
    T(B('`a = ["x", "y", "z"]`. ما ناتج `a[len(a) - 1]`؟', '`a = ["x", "y", "z"]`. What is `a[len(a) - 1]`?'), ['z', '"z"', "'z'"], B('الطول 3 وآخر مكان هو 2. والكتابة الأقصر `a[-1]`.', 'The length is 3 and the last position is 2. The shorter way is `a[-1]`.'), null, 'a = ["x", "y", "z"]\nprint(a[len(a) - 1])'),
    Q(B('`a` فيها 4 عناصر. أي سطر يعطي `IndexError`؟', '`a` has 4 items. Which line gives an `IndexError`?'), ['a[4]', 'a[-4]', 'a[4:]', 'a[3]'], B('الأماكن من 0 إلى 3، و`a[-4]` هو الأول، والتقطيع لا يعطي خطأ.', 'Positions go from 0 to 3, `a[-4]` is the first, and a slice gives no error.')),
    Q(B('كيف تضيف كل عناصر `new` إلى آخر `old`؟', 'How do you add every item of `new` to the end of `old`?'), ['old.extend(new)', 'old.append(new)', 'old.insert(new)', 'old = old + [new]'], B('`append` والسطر الأخير يضيفان القائمة كلها كعنصر واحد.', '`append` and the last line add the whole list as one item.')),
    T(B('`a = [1, 2]`، ثم `a.insert(1, 9)`. ما ناتج `a`؟ اكتبه كما تطبعه بايثون.', '`a = [1, 2]`, then `a.insert(1, 9)`. What is `a`? Type it as Python prints it.'), '[1, 9, 2]', B('يدخل العنصر قبل المكان 1، فيتحرك ما كان فيه خطوة.', 'The item goes in before position 1, and what was there moves one step.'), { sp: 0 }, 'a = [1, 2]\na.insert(1, 9)\nprint(a)'),
    Q(B('أي من هذه يغيّر القائمة نفسها؟', 'Which of these changes the list itself?'), ['a.reverse()', 'a[::-1]', 'sorted(a)', 'a + [1]'], B('الثلاثة الأخرى تعطي قائمة جديدة، والأصل يبقى كما هو.', 'The other three give a new list, and the original stays as it was.')),
    Q(B('`names = names.append("Ali")`، ثم `names.append("Omar")`. ما الخطأ الذي يظهر؟', '`names = names.append("Ali")`, then `names.append("Omar")`. Which error shows?'), ['AttributeError', 'ZeroDivisionError', 'ValueError', 'IndexError'], B('أصبحت `names` هي `None`، و`None` ليس لها `append`. السبب في السطر السابق.', '`names` became `None`, and `None` has no `append`. The cause is on the line before.')),
    T(B('`a = [5, 6, 7]`، ثم `x = a.pop(0)`. ما ناتج `x + len(a)`؟', '`a = [5, 6, 7]`, then `x = a.pop(0)`. What is `x + len(a)`?'), '7', B('`x` هو 5، وبقي في القائمة عنصران، فالناتج 5 + 2.', '`x` is 5, and two items are left in the list.'), null, 'a = [5, 6, 7]\nx = a.pop(0)\nprint(x + len(a))'),
    Q(B('`a.remove("Ali")` أعطت `ValueError`. لماذا؟', '`a.remove("Ali")` gave a `ValueError`. Why?'), [B('الاسم غير موجود في القائمة', 'The name is not in the list'), B('الاسم موجود أكثر من مرة', 'The name is there more than once'), B('`remove` تأخذ رقماً فقط', '`remove` only takes a number'), B('القائمة مرتبة أبجدياً', 'The list is in alphabetical order')], B('افحص بـ `if "Ali" in a:` أولاً. وربما الفرق مسافة أو حرف كبير.', 'Check with `if "Ali" in a:` first. The difference may be a space or a capital.')),
    Q(B('`top = sorted(a)[:3]`. ماذا فيها؟', '`top = sorted(a)[:3]`. What does it hold?'), [B('أصغر ثلاث قيم', 'The three smallest values'), B('أكبر ثلاث قيم', 'The three largest values'), B('أول ثلاث قيم كما أضيفت', 'The first three as added'), B('ثلاث نسخ من القائمة', 'Three copies of the list')], B('الترتيب من الأصغر إلى الأكبر. أضف `reverse=True` للأكبر.', 'Sorting goes from small to large. Add `reverse=True` for the largest.')),
    Q(B('ما ناتج `sorted(["b", "C", "a"])`؟', 'What does `sorted(["b", "C", "a"])` give?'), ["['C', 'a', 'b']", "['a', 'b', 'C']", "['a', 'C', 'b']", "['C', 'b', 'a']"], B('الحروف الكبيرة تأتي قبل الصغيرة. استعمل `key=str.lower` للترتيب المعتاد.', 'Capitals come before small letters. Use `key=str.lower` for the usual order.'), 'print(sorted(["b", "C", "a"]))'),
    T(B('ما ناتج `max(["fig", "banana", "kiwi"], key=len)`؟', 'What does `max(["fig", "banana", "kiwi"], key=len)` give?'), ['banana', '"banana"', "'banana'"], B('المقارنة بالطول، والناتج هو العنصر نفسه وليس طوله.', 'The comparison is by length, but the result is the item itself, not its length.'), null, 'print(max(["fig", "banana", "kiwi"], key=len))'),
    Q(B('كتبت `sorted(names, key=str.lower())` فظهر خطأ. ما الصحيح؟', 'You wrote `sorted(names, key=str.lower())` and got an error. What is right?'), ['key=str.lower', 'key="lower"', 'key=lower(str)', 'key=names.lower()'], B('نمرر الدالة نفسها لتستعملها `sorted`، ولا نشغّلها نحن بالأقواس.', 'We hand over the function itself for `sorted` to use; we do not run it with brackets.')),
    T(B('ما الوسيط (median) للأرقام 3 و100 و5؟', 'What is the median of 3, 100 and 5?'), '5', B('بعد الترتيب 3 ثم 5 ثم 100، والقيمة في الوسط 5.', 'Sorted, they are 3, 5 and 100, and the middle value is 5.'), null, 'from statistics import median\nprint(median([3, 100, 5]))'),
    Q(B('كيف تحسب متوسط قائمة قد تكون فارغة؟', 'How do you work out the average of a list that may be empty?'), ['sum(a) / len(a) if a else 0', 'sum(a) / len(a) or 0', 'sum(a or 0) / len(a)', 'sum(a) / len(a, default=0)'], B('الشرط يمنع القسمة أصلاً. وفي السطر الثاني يقع الخطأ قبل الوصول إلى `or`.', 'The condition keeps the division from happening. In the second line the error comes before `or` is reached.')),
    Q(B('ما الطريقة الآمنة لحذف كل القيم الفارغة من `rows`؟', 'What is the safe way to drop every empty value from `rows`?'), ['rows = [r for r in rows if r]', 'for r in rows: rows.remove("")', 'rows = rows.remove("")', 'rows = [r if r for r in rows]'], B('نبني قائمة بما نريد إبقاءه. السطر الثالث يحذف واحداً ويضيّع القائمة.', 'We build a list of what to keep. The third line removes one and loses the list.')),
    T(B('ما ناتج `[x for x in range(6) if x % 3 == 0]`؟ اكتبه كما تطبعه بايثون.', 'What does `[x for x in range(6) if x % 3 == 0]` give? Type it as Python prints it.'), '[0, 3]', B('الأرقام من 0 إلى 5، والصفر يقبل القسمة على 3 أيضاً.', 'The numbers run from 0 to 5, and zero divides by 3 as well.'), { sp: 0 }, 'print([x for x in range(6) if x % 3 == 0])'),
    Q(B('أي سطر يستبدل كل رقم سالب بصفر ويُبقي الطول؟', 'Which line replaces each negative number with zero and keeps the length?'), ['[0 if n < 0 else n for n in a]', '[n for n in a if n >= 0]', '[0 for n in a if n < 0]', '[n if n >= 0 for n in a]'], B('السطر الثاني يحذف السالب فتقصر القائمة، والأخير خطأ كتابة.', 'The second line drops the negatives, so the list gets shorter, and the last is a syntax error.')),
    Q(B('كيف تكتب «هل كل المبالغ أكبر من صفر؟»', 'How do you write “are all amounts above zero?”'), ['all(x > 0 for x in amounts)', 'any(x > 0 for x in amounts)', 'all(amounts) > 0', 'amounts > 0'], B('`all(amounts) > 0` تفحص أن القيم ليست صفراً، فتقبل السالب.', '`all(amounts) > 0` checks only that the values are not zero, so it accepts negatives.')),
    Q(B('ما ناتج `any(x > 10 for x in [])`؟', 'What does `any(x > 10 for x in [])` give?'), ['False', 'True', 'None', 'ValueError'], B('لا يوجد أي عنصر يحقق الشرط، والقائمة الفارغة لا تسبب خطأ هنا.', 'There is no item that meets the condition, and an empty list causes no error here.'), 'print(any(x > 10 for x in []))'),
    Q(B('الناتج قائمة أسماء بحروف صغيرة. أي حلقة تساوي `[n.lower() for n in names]`؟', 'Which loop does the same as `[n.lower() for n in names]`?'), [B('تبدأ بـ `[]` وتضيف `n.lower()` كل دورة', 'Starts from `[]` and appends `n.lower()`'), B('تكتب `n = n.lower()` في كل دورة', 'Writes `n = n.lower()` in each round'), B('تكتب `names.lower()` مرة واحدة', 'Writes `names = names.lower()` once'), B('تطبع `n.lower()` في كل دورة', 'Prints `n.lower()` in each of its rounds')], B('الشكل القصير يبني قائمة جديدة. تغيير `n` وحدها لا يحفظ شيئاً.', 'The short shape builds a new list. Changing `n` alone stores nothing.')),
    Q(B('أي سطر يصنع tuple فيه عنصر واحد؟', 'Which line makes a tuple with one item?'), ['t = ("Ali",)', 't = ("Ali")', 't = ["Ali"]', 't = "Ali"'], B('الفاصلة هي المهمة. من دونها يبقى نصاً بين قوسين.', 'The comma is what matters. Without it, it is just a text in brackets.')),
    Q(B('`t = (1, 2)`، ثم `t[0] = 5`. ماذا يحدث؟', '`t = (1, 2)`, then `t[0] = 5`. What happens?'), ['TypeError', 'ValueError', B('تصبح `(5, 2)`', 'it becomes `(5, 2)`'), B('لا شيء، ولا رسالة', 'nothing, and no message')], B('الـ tuple لا يتغير بعد إنشائه. اصنع واحداً جديداً أو استعمل قائمة.', 'A tuple does not change after it is made. Make a new one, or use a list.')),
    T(B('`x, y, z = "a-b-c".split("-")`. ما قيمة `y`؟', '`x, y, z = "a-b-c".split("-")`. What is `y`?'), ['b', '"b"', "'b'"], B('ثلاثة أجزاء لثلاثة أسماء بالترتيب، والثاني هو `b`.', 'Three parts for three names in order, and the second is `b`.'), null, 'x, y, z = "a-b-c".split("-")\nprint(y)'),
    T(B('`*start, last = [4, 5, 6]`. ما ناتج `sum(start)`؟', '`*start, last = [4, 5, 6]`. What is `sum(start)`?'), '9', B('النجمة أخذت 4 و5 في قائمة، وبقي 6 للاسم الأخير.', 'The star took 4 and 5, and 6 was left for the last name.'), null, '*start, last = [4, 5, 6]\nprint(sum(start))'),
    Q(B('`old = data`، ثم `data.clear()`. ما الذي في `old`؟', '`old = data`, then `data.clear()`. What is in `old`?'), [B('لا شيء، فهي القائمة نفسها', 'Nothing, as it is the same list'), B('البيانات كما كانت قبل المسح', 'The data as they were before'), B('القيمة `None` بعد المسح', 'The value `None` after clearing'), B('آخر عنصر فقط من البيانات', 'Only the last item of the data')], B('لم تُصنع نسخة. الصحيح `old = data.copy()` قبل المسح.', 'No copy was made. The right way is `old = data.copy()` before clearing.')),
    Q(B('`a = [1, 2]` و`b = [1, 2]`. أي سطر يعطي `False`؟', '`a = [1, 2]` and `b = [1, 2]`. Which line gives `False`?'), ['a is b', 'a == b', 'a == [1, 2]', 'a is a'], B('المحتوى متساوٍ ولكنهما قائمتان منفصلتان، و`is` تسأل عن الشيء نفسه.', 'The contents are equal, but they are two separate lists, and `is` asks about the same object.'), ),
    Q(B('نسخت جدولاً من القوائم بـ `table.copy()`، ثم غيّرت خانة في الأصل. ماذا ترى في النسخة؟', 'You copied a table of lists with `table.copy()`, then changed a cell in the original. What do you see in the copy?'), [B('الخانة تغيرت فيها أيضاً', 'The cell changed there too'), B('الخانة القديمة كما كانت', 'The old cell as it was'), B('الصف كله أصبح فارغاً', 'The whole row is now empty'), B('خطأ عند قراءة الخانة', 'An error on reading the cell')], B('النسخة السطحية تشترك مع الأصل في الصفوف. استعمل `copy.deepcopy`.', 'A shallow copy shares its rows with the original. Use `copy.deepcopy`.')),
    Q(B('`rows[2][0]` في جدول من الصفوف هي:', '`rows[2][0]` in a table of rows is:'), [B('العمود الأول من الصف الثالث', 'the first column of the third row'), B('العمود الثالث من الصف الأول', 'the third column of the first row'), B('العمود الثاني من الصف الأول', 'the second column of the first row'), B('العمود الأول من الصف الثاني', 'the first column of the second row')], B('الصف أولاً ثم العمود، وكلاهما يبدأ من صفر.', 'The row first, then the column, and both start from zero.')),
    Q(B('كيف تجد صف العميل الأعلى إنفاقاً، والإنفاق في العمود الثالث؟', 'How do you find the row of the customer who spent most, with the spending in the third column?'), ['max(rows, key=lambda r: r[2])', 'max(r[2] for r in rows)', 'max(rows)[2]', 'rows[max(r[2])]'], B('السطر الثاني يعطي المبلغ وحده، والثالث يقارن بالعمود الأول.', 'The second line gives only the amount, and the third compares by the first column.')),
    Q(B('`sorted(rows, key=lambda r: -r[1])` أعطت `TypeError`. ما السبب المحتمل؟', '`sorted(rows, key=lambda r: -r[1])` gave a `TypeError`. What is the likely cause?'), [B('العمود الثاني نصوص', 'The second column holds texts'), B('الجدول فيه صف واحد', 'The table has one row'), B('العمود الثاني فيه أصفار', 'The second column has zeros'), B('`lambda` تحتاج إلى اسم', '`lambda` needs a name')], B('لا يوجد سالب لنص. حوّل العمود، أو استعمل `reverse=True`.', 'A text has no negative. Convert the column, or use `reverse=True`.')),
    T(B('`t = [[1, 2], [3, 4]]`. ما ناتج `[sum(c) for c in zip(*t)]`؟ اكتبه كما تطبعه بايثون.', '`t = [[1, 2], [3, 4]]`. What does `[sum(c) for c in zip(*t)]` give? Type it as Python prints it.'), '[4, 6]', B('تجمع الأعمدة وليس الصفوف: 1 مع 3، ثم 2 مع 4.', 'It adds up the columns: 1 with 3, then 2 with 4.'), { sp: 0 }, 't = [[1, 2], [3, 4]]\nprint([sum(c) for c in zip(*t)])'),
    Q(B('ما أفضل فحص سريع لتقرير مجاميع الفئات؟', 'What is the best quick check for a report of group totals?'), [B('مجموع الفئات يساوي المجموع الكلي', 'The groups add up to the grand total'), B('الفئات مرتبة ترتيباً أبجدياً صحيحاً', 'The groups are in alphabetical order'), B('كل فئة فيها صفان على الأقل', 'Every group has at least two rows'), B('النسب مكتوبة بخانة عشرية واحدة', 'The shares have one decimal place')], B('الفرق يكشف صفاً حُسب مرتين أو لم يُحسب. والترتيب والشكل لا يكشفان خطأ.', 'A difference reveals a row counted twice or not at all. Order and format reveal nothing.')),
    Q(B('لماذا نرتّب `expenses` بعد كل إضافة وليس عند الطباعة فقط؟', 'Why sort `expenses` after each addition, and not only when printing?'), [B('ليطابق رقم السطر مكانه في القائمة', 'So line numbers match the list'), B('لأن `sorted` لا تعمل مع التواريخ أبداً', '`sorted` never works with dates'), B('لأن الطباعة تمسح الترتيب القديم', 'Printing wipes the old order'), B('ليصبح البرنامج أصغر حجماً', 'To make the program smaller')], B('المستخدم يكتب الرقم الذي يراه، ويجب أن يحذف هذا السطر نفسه.', 'The user types the number they see, and exactly that line must be deleted.')),
    Q(B('لماذا يصلح الشكل `2026-01-05` لترتيب التواريخ نصوصاً؟', 'Why does the form `2026-01-05` suit sorting dates as text?'), [B('السنة أولاً، والأرقام بأصفار', 'The year comes first, with zeros'), B('بايثون تعرف أن هذا النص تاريخ', 'Python knows that this text is a date'), B('الشرطة تأتي قبل كل الأرقام', 'The dash comes before all digits'), B('طول النص فيه عشرة أحرف', 'The text has ten characters')], B('المقارنة من اليسار، فيُقارن الأهم أولاً. والشكل `5/1/2026` يفسد الترتيب.', 'The comparison goes from the left, so the most important part comes first. The form `5/1/2026` breaks the order.')),
    Q(B('`words = input().split()` والمستخدم ضغط Enter فقط. ما قيمة `words`؟', '`words = input().split()` and the user only pressed Enter. What is `words`?'), ['[]', "['']", 'None', '""'], B('لذلك يعطي `words[0]` خطأ `IndexError`. افحص `if not words:` أولاً.', 'So `words[0]` gives an `IndexError`. Check `if not words:` first.'), 'print("".split())'),
    O(B('رتّب إضافة أمر جديد إلى برنامج يعمل.', 'Put the adding of a new command to a working program in order.'), [B('اكتب مثالاً للأمر وناتجه المتوقع', 'Write an example of the command and its expected result'), B('أضف `case` واحدة وشغّل المثال', 'Add one `case` and run the example'), B('جرّب إدخالاً سيئاً وقائمة فارغة', 'Try bad input and an empty list'), B('أضف الأمر إلى الرسالة و`README.md`', 'Add the command to the message and `README.md`')], B('المثال أولاً يجعلك تعرف متى انتهيت، والتوثيق آخراً يصف ما يعمل فعلاً.', 'The example first tells you when you are done; the notes last describe what really works.')),
    Q(B('كيف تقسّم `items` إلى مجموعات من 50؟', 'How do you cut `items` into groups of 50?'), ['items[i:i + 50] for i in range(0, len(items), 50)', 'items[i:50] for i in range(0, len(items), 50)', 'items[i:i + 50] for i in range(50)', 'items[50] for i in range(0, len(items))'], B('البداية تقفز 50 كل مرة، والتقطيع يأخذ 50 من عندها أو ما بقي.', 'The start jumps by 50 each time, and the slice takes 50 from there, or what is left.')),
    Q(B('كيف تأخذ القيم المختلفة من قائمة وترتبها؟', 'How do you take the different values of a list, in order?'), ['sorted(set(a))', 'set(sorted(a))', 'a.sort(set)', 'sorted(a)[0]'], B('`set` لا تحفظ ترتيباً، فيجب أن يكون الترتيب آخر خطوة.', 'A `set` keeps no order, so the sorting has to be the last step.')),
    Q(B('ما الذي يطبعه `print(*["a", "b"], sep="/")`؟', 'What does `print(*["a", "b"], sep="/")` print?'), ['a/b', "['a', 'b']", 'a b/', '/a/b'], B('النجمة تمرر كل عنصر وحده، و`sep` تُكتب بينها فقط.', 'The star passes each item on its own, and `sep` is written only between them.'), 'print(*["a", "b"], sep="/")'),
    Q(B('أي شيء يجب أن يكون في `README.md` لبرنامج صغير؟', 'What must be in the `README.md` of a small program?'), [B('ما هو، وكيف يُشغَّل، ومثال', 'What it is, how to run it, an example'), B('الكود كله منسوخاً مرة ثانية', 'The whole code copied once more'), B('كل خطأ وقعت فيه وأنت تكتبه', 'Every mistake you made on the way'), B('كلمات المرور التي يحتاج إليها', 'The passwords that it needs')], B('القارئ يريد أن يبدأ خلال دقيقة. وكلمات المرور لا تُكتب في ملف كهذا أبداً.', 'The reader wants to start within a minute. Passwords never go in such a file.')),
    Q(B('`totals = [(300, "food"), (900, "travel")]`. ماذا يرتّب `sorted(totals, reverse=True)`؟', '`totals = [(300, "food"), (900, "travel")]`. What does `sorted(totals, reverse=True)` sort by?'), [B('المجموع، من الأكبر', 'The total, from the largest'), B('الاسم، من آخر الأبجدية', 'The name, from the end of the alphabet'), B('طول كل اسم في القائمة', 'The length of each name'), B('ترتيب الإضافة معكوساً', 'The order of adding, reversed')], B('المقارنة تبدأ بالعنصر الأول من كل tuple، ولا تنظر إلى الاسم إلا عند التساوي.', 'Comparing starts with the first item of each tuple and looks at the name only when they are equal.')),
    Q(B('كم صفاً مستقلاً في `[[0] * 4] * 3`؟', 'How many separate rows are there in `[[0] * 4] * 3`?'), ['1', '3', '4', '12'], B('الصف نفسه مكرر ثلاث مرات. لصفوف مستقلة: `[[0] * 4 for _ in range(3)]`.', 'The same row is repeated three times. For separate rows: `[[0] * 4 for _ in range(3)]`.'), 'print(len(set(id(r) for r in [[0] * 4] * 3)))')
  ]
};
