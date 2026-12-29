// Python week 6, day 6 — review, project (the expense tracker rebuilt with functions and tests), test bank. Checked 2026-12-29 on Python 3.14.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('المشروع واختبار الأسبوع', 'Project and weekly test'),
  goal: B('تعيد بناء برنامج المصروفات من دوال صغيرة مختبرة، والناتج لا يتغير، ثم تختبر نفسك.', 'Rebuild the expense program from small tested functions with the same output, then test yourself.'),
  review: [
    B('`return` تعطي القيمة لمن استدعى الدالة وتنهيها. ودالة بلا `return` تعيد `None`.', '`return` gives the value to the caller and ends the function. A function without `return` gives back `None`.'),
    B('المدخلات بالترتيب أو بالاسم. وما بعد `*` بالاسم فقط، و`*args` تجمع في tuple، و`**kwargs` في قاموس.', 'Arguments go by position or by name. What comes after `*` is by name only; `*args` collects into a tuple and `**kwargs` into a dictionary.'),
    B('لا تكتب قائمة قيمةً مبدئية. اكتب `None` ثم أنشئ القائمة في الداخل.', 'Never write a list as a default value. Write `None`, then make the list inside.'),
    B('الدالة النقية ناتجها من مدخلاتها وحدها. اجمع الطباعة والقراءة في دوال قليلة على الأطراف.', 'A pure function gets its result from its inputs alone. Keep printing and reading in a few functions at the edges.'),
    B('الدالة قيمة: تمررها، وتضعها في قاموس أوامر، وتغلفها بمزخرف. و`yield` تعطي قيمة ثم تتوقف.', 'A function is a value: pass it, put it in a dictionary of commands, wrap it with a decorator. `yield` gives a value and pauses.'),
    B('اختبر الحالة العادية والحدود والقائمة الفارغة بـ `assert`، ثم أعد الترتيب بخطوات صغيرة.', 'Test the normal case, the limits and the empty list with `assert`, then rearrange in small steps.')
  ],
  project: B('**المشروع: المصروفات من دوال** (`expenses2.py`). ابدأ من مشروع الشهر الأول. الأوامر نفسها تعمل، ولكن الحلقة الطويلة تصبح دوال صغيرة:\n\n| الدالة | ما تعيده |\n|---|---|\n| `parse_date(text)` | التاريخ إذا كان شكله صحيحاً، أو `None` |\n| `parse_amount(text)` | المبلغ `Decimal`، أو `None` |\n| `add_expense(rows, words)` | قائمة جديدة مرتبة، والرسالة |\n| `by_category(rows)` | قاموس: الفئة ومجموعها |\n| `top(rows, count=3)` | أكبر المصروفات |\n| `format_table(rows)` | نص الجدول |\n\nالشروط:\n\n1. الدوال الست لا تطبع ولا تقرأ ولا تغيّر القائمة التي تصل إليها.\n2. الأوامر في قاموس، وكل أمر دالة تأخذ `(rows, words)` وتعيد `(rows, message)`.\n3. أمر جديد `test` يشغّل عشرة سطور `assert` على الأقل ويطبع عددها.\n4. أمر جديد `undo` يلغي آخر تغيير. سيكون سهلاً لأن كل دالة تعيد قائمة جديدة.\n5. الملف ينتهي بـ `if __name__ == "__main__":`.',
    '**Project: expenses made of functions** (`expenses2.py`). Start from the project of month 1. The same commands work, but the long loop becomes small functions:\n\n| Function | What it returns |\n|---|---|\n| `parse_date(text)` | the date when its form is right, or `None` |\n| `parse_amount(text)` | the amount as a `Decimal`, or `None` |\n| `add_expense(rows, words)` | a new sorted list, and the message |\n| `by_category(rows)` | a dictionary: each category and its total |\n| `top(rows, count=3)` | the largest expenses |\n| `format_table(rows)` | the text of the table |\n\nThe conditions:\n\n1. The six functions do not print, read, or change the list they receive.\n2. The commands are in a dictionary, and each command is a function that takes `(rows, words)` and returns `(rows, message)`.\n3. A new command `test` runs at least ten `assert` lines and prints how many.\n4. A new command `undo` takes back the last change. It will be easy, because every function returns a new list.\n5. The file ends with `if __name__ == "__main__":`.'),
  data: `# type these commands, one per line
test
list
add 2026-01-20 food 45 Team lunch
add 2026-13-01 food 10
add 2026-01-21 food -5
top
delete 1
cats
undo
undo
undo
list
fly
quit

# expected answers
12 tests passed
 1. 2026-01-03  office       320.00  Printer ink
 2. 2026-01-05  travel        85.50  Taxi
 3. 2026-01-18  food         132.00  Client dinner
Total: 537.50
Added
The date must look like 2026-01-20
The amount must be a number above zero
2026-01-03  office       320.00  Printer ink
2026-01-18  food         132.00  Client dinner
2026-01-05  travel        85.50  Taxi
Deleted: 2026-01-03 office 320.00
food         177.00   67.4%
travel        85.50   32.6%
Total        262.50
Undone
Undone
Nothing to undo
 1. 2026-01-03  office       320.00  Printer ink
 2. 2026-01-05  travel        85.50  Taxi
 3. 2026-01-18  food         132.00  Client dinner
Total: 537.50
Commands: add, list, top, cats, delete, test, undo, quit
Bye`,
  doneIf: [
    B('الأوامر في البيانات تعطي الأجوبة المتوقعة نفسها.', 'The commands in the data give the same expected answers.'),
    B('لا توجد كلمة `print` ولا `input` إلا في `main`.', 'The words `print` and `input` appear only in `main`.'),
    B('لا توجد كلمة `global` في الملف كله.', 'The word `global` appears nowhere in the file.'),
    B('إذا غيّرت `>` إلى `>=` في فحص المبلغ فشل أحد الاختبارات.', 'If you change `>` to `>=` in the amount check, one of the tests fails.'),
    B('تستطيع أن تستورد الملف في بايثون وتجرب `parse_date("2026-02-30x")` وحدها.', 'You can import the file in Python and try `parse_date("2026-02-30x")` alone.'),
    B('إضافة أمر `count` يطبع عدد المصروفات تحتاج إلى دالة واحدة وسطر واحد في القاموس.', 'Adding a command `count` that shows the number of expenses takes one function and one line in the dictionary.')
  ],
  solution: B('1. كل أمر له الشكل نفسه: يأخذ `(rows, words)` ويعيد `(rows, message)`. لذلك يكفي أن تبحث الحلقة عن الدالة في القاموس وتشغّلها، ولا تعرف شيئاً عن عملها.\n2. `add_expense` لا تستعمل `append`، بل تعيد `sorted([*rows, new])`. القائمة القديمة تبقى سليمة، فيكفي أن نضعها في `history` لينجح `undo`.\n3. نحفظ في `history` فقط إذا تغيرت القائمة: `if new_rows is not rows`. فأمر `list` لا يُحسب خطوة.\n4. `parse_date` و`parse_amount` تعيدان `None` للخطأ. و`add_expense` وحدها تختار الرسالة.\n5. الاختبارات جدول وسطور `assert` تعمل على بيانات صغيرة خاصة بها، فلا تعتمد على ما أضافه المستخدم.\n6. الحد الأدنى للمبلغ يختبره `parse_amount("0")`، وهو الاختبار الذي يفشل إذا كتبت `>=`.',
    '1. Every command has the same shape: it takes `(rows, words)` and returns `(rows, message)`. So the loop only looks the function up in the dictionary and runs it, and knows nothing about its work.\n2. `add_expense` does not use `append`; it returns `sorted([*rows, new])`. The old list stays whole, so putting it in `history` is enough for `undo` to work.\n3. We keep a step in `history` only when the list changed: `if new_rows is not rows`. So `list` does not count as a step.\n4. `parse_date` and `parse_amount` return `None` for a mistake. Only `add_expense` picks the message.\n5. The tests are a table and `assert` lines that work on small data of their own, so they do not depend on what the user added.\n6. The lower limit of the amount is tested by `parse_amount("0")`, the test that fails if you write `>=`.'),
  solutionCode: `"""expenses2.py - the expense tracker, built from small functions."""
from decimal import Decimal

Row = tuple[str, str, Decimal, str]            # (date, category, amount, note)

START: list[Row] = [
    ("2026-01-03", "office", Decimal("320"), "Printer ink"),
    ("2026-01-05", "travel", Decimal("85.50"), "Taxi"),
    ("2026-01-18", "food", Decimal("132"), "Client dinner"),
]


# ---------- pure functions ----------
def parse_date(text: str) -> str | None:
    """Return the text when it looks like 2026-01-20, else None."""
    digits = text[:4] + text[5:7] + text[8:]
    if len(text) != 10 or text[4] != "-" or text[7] != "-" or not digits.isdecimal():
        return None
    month, day = int(text[5:7]), int(text[8:])
    return text if 1 <= month <= 12 and 1 <= day <= 31 else None


def parse_amount(text: str) -> Decimal | None:
    """Return a Decimal above zero, else None."""
    if not text.replace(".", "", 1).isdecimal():
        return None
    amount = Decimal(text)
    return amount if amount > 0 else None


def by_category(rows: list[Row]) -> dict[str, Decimal]:
    """Return {category: total}, from the largest."""
    totals: dict[str, Decimal] = {}
    for _, category, amount, _ in rows:
        totals[category] = totals.get(category, Decimal(0)) + amount
    return dict(sorted(totals.items(), key=lambda pair: pair[1], reverse=True))


def top(rows: list[Row], count: int = 3) -> list[Row]:
    """Return the largest expenses."""
    return sorted(rows, key=lambda row: row[2], reverse=True)[:count]


def format_row(row: Row) -> str:
    date, category, amount, note = row
    return f"{date}  {category:<8}{amount:>11,.2f}  {note}".rstrip()


def format_table(rows: list[Row]) -> str:
    """Return the numbered table with its total."""
    lines = [f"{i:>2}. {format_row(row)}" for i, row in enumerate(rows, 1)]
    return "\\n".join([*lines, f"Total: {sum(row[2] for row in rows):,.2f}"])


# ---------- commands: (rows, words) -> (rows, message) ----------
def add_expense(rows, words):
    if len(words) < 3:
        return rows, "Usage: add <date> <category> <amount> [note]"
    date, category, amount, *note = words
    good_date, good_amount = parse_date(date), parse_amount(amount)
    if good_date is None:
        return rows, "The date must look like 2026-01-20"
    if good_amount is None:
        return rows, "The amount must be a number above zero"
    new = (good_date, category.lower(), good_amount, " ".join(note))
    return sorted([*rows, new], key=lambda row: row[0]), "Added"


def show_list(rows, words):
    return rows, format_table(rows) if rows else "No expenses yet"


def show_top(rows, words):
    return rows, "\\n".join(format_row(row) for row in top(rows)) or "No expenses yet"


def show_categories(rows, words):
    if not rows:
        return rows, "No expenses yet"
    totals = by_category(rows)
    grand = sum(totals.values())
    lines = [f"{name:<8}{total:>11,.2f}{total / grand:>8.1%}" for name, total in totals.items()]
    return rows, "\\n".join([*lines, f"{'Total':<8}{grand:>11,.2f}"])


def delete(rows, words):
    if len(words) != 1 or not words[0].isdecimal() or not 1 <= int(words[0]) <= len(rows):
        return rows, "Usage: delete <number from the list>"
    i = int(words[0]) - 1
    date, category, amount, _ = rows[i]
    return rows[:i] + rows[i + 1:], f"Deleted: {date} {category} {amount:.2f}"


def run_tests(rows, words):
    small = [("2026-01-02", "a", Decimal(5), ""), ("2026-01-03", "b", Decimal(9), ""),
             ("2026-01-04", "a", Decimal(6), "")]
    checks = [
        (parse_date("2026-01-20"), "2026-01-20"),
        (parse_date("2026-13-01"), None),
        (parse_date("20-01-2026"), None),
        (parse_date(""), None),
        (parse_amount("12.50"), Decimal("12.50")),
        (parse_amount("0"), None),
        (parse_amount("-5"), None),
        (parse_amount("ten"), None),
        (by_category(small), {"a": Decimal(11), "b": Decimal(9)}),
        (by_category([]), {}),
        (top(small, 1), [small[1]]),
        (add_expense(small, ["2026-01-01", "C", "1"])[0][0][1], "c"),
    ]
    for number, (got, want) in enumerate(checks, 1):
        assert got == want, f"test {number}: got {got!r}, expected {want!r}"
    assert len(small) == 3, "a function changed its input"
    return rows, f"{len(checks)} tests passed"


COMMANDS = {
    "add": add_expense, "list": show_list, "top": show_top,
    "cats": show_categories, "delete": delete, "test": run_tests,
}


# ---------- the only part that reads and prints ----------
def main() -> None:
    rows, history = START, []
    while True:
        name, *words = input("> ").split() or [""]
        name = name.lower()
        if name == "quit":
            print("Bye")
            break
        if name == "undo":
            if history:
                rows = history.pop()
                print("Undone")
            else:
                print("Nothing to undo")
        elif name in COMMANDS:
            new_rows, message = COMMANDS[name](rows, words)
            if new_rows is not rows:
                history.append(rows)
                rows = new_rows
            print(message)
        elif name:
            print("Commands:", ", ".join([*COMMANDS, "undo", "quit"]))


if __name__ == "__main__":
    main()`,
  pitfalls: [
    B('دالة تطبع بدلاً من أن تعيد: لا تستطيع اختبارها، ويظهر `None` في آخر الناتج.', 'A function that prints in place of returning: you cannot test it, and `None` shows at the end of the output.'),
    B('`rows.append(new)` داخل `add_expense`: القائمة في `history` هي نفسها، فلا يلغي `undo` شيئاً.', '`rows.append(new)` inside `add_expense`: the list in `history` is the same one, so `undo` takes nothing back.'),
    B('كتابة `{"list": show_list()}` بقوسين: تعمل الدالة عند بناء القاموس ويظهر خطأ.', 'Writing `{"list": show_list()}` with brackets: the function runs while the dictionary is built, and an error shows.'),
    B('نقل الحلقة كلها إلى دالة واحدة طويلة: تغير المكان فقط، ولم يصبح شيء أسهل في الاختبار.', 'Moving the whole loop into one long function: only the place changed, and nothing became easier to test.')
  ],
  test: [
    T(B('`def f(a, b=2): return a * b`. ما ناتج `f(3) + f(3, 3)`؟', '`def f(a, b=2): return a * b`. What is `f(3) + f(3, 3)`?'), '15', B('الأول 3 × 2 = 6، والثاني 3 × 3 = 9، والمجموع 15.', 'The first is 3 × 2 = 6 and the second is 3 × 3 = 9.'), null, 'def f(a, b=2): return a * b\nprint(f(3) + f(3, 3))'),
    Q(B('دالة فيها `print(total)` فقط. ما قيمة `x = f()`؟', 'A function has only `print(total)`. What is `x` after `x = f()`?'), ['None', B('قيمة `total`', 'the value of `total`'), B('نص قيمة `total`', '`total` as a text'), '0'], B('الطباعة تعرض على الشاشة فقط. لا يصل شيء إلى `x` دون `return`.', 'Printing only shows on the screen. Nothing reaches `x` without `return`.')),
    Q(B('ماذا يحدث للأسطر التي بعد `return` في المستوى نفسه؟', 'What happens to the lines after a `return` at the same level?'), [B('لا تعمل أبداً', 'They never run'), B('تعمل بعد الإعادة', 'They run after returning'), B('تعمل مرة واحدة فقط', 'They run only once'), B('تسبب خطأ في الكتابة', 'They cause a syntax error')], B('الدالة تنتهي عند أول `return` تصل إليها.', 'The function ends at the first `return` it reaches.')),
    T(B('الدالة `def g(): pass`. ما ناتج `print(g())`؟', 'The function is `def g(): pass`. What does `print(g())` show?'), 'None', B('الدالة التي لا تعيد شيئاً تعيد `None` في الحقيقة.', 'A function that returns nothing really returns `None`.'), null, 'def g(): pass\nprint(g())'),
    Q(B('أين يُكتب شرح الدالة (docstring)؟', 'Where does the docstring go?'), [B('أول سطر داخل الدالة', 'On the first line inside the function'), B('السطر الذي فوق `def`', 'On the line above `def`'), B('آخر سطر في الدالة', 'On the last line of the function'), B('بعد اسم الدالة مباشرة', 'Right after the function name')], B('هناك فقط تجده `help()` ويعرضه المحرر عند المرور على الاسم.', 'Only there does `help()` find it and the editor show it over the name.')),
    Q(B('`def f(a, b)`، ثم `f(1)`. ما الخطأ؟', '`def f(a, b)`, then `f(1)`. Which error?'), ['TypeError', 'NameError', 'ValueError', 'SyntaxError'], B('الرسالة تذكر المدخل الناقص بالاسم: `missing 1 required positional argument: \'b\'`.', 'The message names what is missing: `missing 1 required positional argument: \'b\'`.')),
    Q(B('أي سطر `def` خطأ؟', 'Which `def` line is wrong?'), ['def f(a=1, b):', 'def f(a, b=1):', 'def f(*, a, b):', 'def f(a=1, b=2):'], B('المدخل الذي له قيمة مبدئية يأتي بعد المدخلات الإلزامية.', 'A parameter with a default comes after the required ones.')),
    Q(B('`def send(to, *, copy=False)`. أي استدعاء خطأ؟', '`def send(to, *, copy=False)`. Which call is wrong?'), ['send("Ali", True)', 'send("Ali")', 'send("Ali", copy=True)', 'send(copy=True, to="Ali")'], B('ما بعد النجمة لا يُقبل إلا باسمه، فلا يبقى معنى `True` غامضاً.', 'What comes after the star is accepted only by name, so the meaning of `True` is never a guess.')),
    T(B('`def f(*nums): return len(nums)`. ما ناتج `f(4, 5, 6)`؟', '`def f(*nums): return len(nums)`. What does `f(4, 5, 6)` give?'), '3', B('النجمة تجمع المدخلات الثلاثة في tuple طولها 3.', 'The star collects the three arguments into a tuple of length 3.'), null, 'def f(*nums): return len(nums)\nprint(f(4, 5, 6))'),
    Q(B('ما نوع `kw` داخل `def f(**kw)`؟', 'What is the type of `kw` inside `def f(**kw)`?'), ['dict', 'tuple', 'list', 'set'], B('الأسماء تصبح مفاتيح القاموس، والقيم تبقى قيماً لها.', 'The names become keys, and the values become the values.'), 'def f(**kw): return type(kw).__name__\nprint(f(a=1))'),
    Q(B('`def add(x, box=[]): box.append(x); return box`. ما ناتج `add(1)` ثم `add(2)`؟', '`def add(x, box=[]): box.append(x); return box`. What does `add(2)` give after `add(1)`?'), ['[1, 2]', '[2]', '[1]', '[2, 1]'], B('القائمة المبدئية تُنشأ مرة واحدة عند `def` وتبقى بين الاستدعاءات.', 'The default list is made once, at `def`, and stays between calls.'), 'def add(x, box=[]):\n    box.append(x)\n    return box\nadd(1)\nprint(add(2))'),
    Q(B('ما الإصلاح المعتاد لهذه المشكلة؟', 'What is the usual repair for that problem?'), ['box=None', 'box=()', 'box=list', 'box=""'], B('ثم في الداخل: `if box is None: box = []`، فتنشأ قائمة جديدة كل مرة.', 'Then inside: `if box is None: box = []`, so a new list is made each time.')),
    T(B('`def f(a, b, c): return a + b * c` و`t = (1, 2, 3)`. ما ناتج `f(*t)`؟', '`def f(a, b, c): return a + b * c` and `t = (1, 2, 3)`. What is `f(*t)`?'), '7', B('النجمة تفك الـ tuple إلى ثلاثة مدخلات: 1 + 2 × 3.', 'The star opens the tuple into three arguments: 1 + 2 × 3.'), null, 'def f(a, b, c): return a + b * c\nt = (1, 2, 3)\nprint(f(*t))'),
    Q(B('`opts = {"rate": 0.05}`. كيف تمرره إلى `tax(price, rate=0.15)`؟', '`opts = {"rate": 0.05}`. How do you pass it to `tax(price, rate=0.15)`?'), ['tax(100, **opts)', 'tax(100, *opts)', 'tax(100, opts)', 'tax(100, opts.rate)'], B('النجمتان تفكان القاموس إلى `rate=0.05`. ونجمة واحدة تمرر المفتاح نصاً.', 'Two stars open the dictionary into `rate=0.05`. One star passes the key as a text.')),
    Q(B('أي استدعاء أوضح لمن يقرأ الكود؟', 'Which call is clearest to the reader?'), ['resize(img, width=80, height=60)', 'resize(img, 80, 60)', 'resize(img, *[80, 60])', 'resize(*[img], *[80, 60])'], B('الأسماء تمنع الخلط بين العرض والارتفاع دون فتح تعريف الدالة.', 'The names keep width and height from being mixed up, with no need to open the definition.')),
    T(B('`n = 1`، والدالة `def f(): n = 5; return n`. ما ناتج `f() + n`؟', '`n = 1`, and the function `def f(): n = 5; return n`. What is `f() + n`?'), '6', B('الدالة تعيد متغيرها المحلي 5، و`n` في الخارج بقي 1.', 'The function returns its local 5, and `n` outside stayed 1.'), null, 'n = 1\ndef f():\n    n = 5\n    return n\nprint(f() + n)'),
    Q(B('أنشأت `subtotal` داخل دالة، ثم طبعته خارجها. ما الخطأ؟', 'You made `subtotal` inside a function, then printed it outside. Which error?'), ['NameError', 'KeyError', 'TypeError', 'ValueError'], B('المتغير المحلي يختفي عند نهاية الدالة. أعده بـ `return`.', 'A local variable disappears when the function ends. Give it back with `return`.')),
    Q(B('ما أفضل بديل عن `global total`؟', 'What is the best replacement for `global total`?'), [B('مرر القيمة وأعد الجديدة', 'Pass the value in and return the new one'), B('ضع `total` في أول كل دالة', 'Put `total` at the start of each function'), B('اكتب الاسم بحروف كبيرة', 'Write the name in capital letters'), B('اطبع القيمة داخل الدالة', 'Print the value inside the function')], B('`total = add(total, 5)` يُظهر التغيير في السطر الذي حدث فيه.', '`total = add(total, 5)` shows the change on the line where it happens.')),
    Q(B('أي سطر داخل دالة هو أثر جانبي؟', 'Which line inside a function is a side effect?'), ['rows.append(new)', 'total = a + b', 'return sorted(rows)', 'name = text.strip()'], B('يغيّر قائمة تخص من استدعى الدالة. الأسطر الأخرى تعمل على أشياء محلية.', 'It changes a list that belongs to the caller. The other lines work on local things.')),
    Q(B('لماذا الدوال النقية أسهل في الاختبار؟', 'Why are pure functions easier to test?'), [B('المدخلات نفسها تعطي الناتج نفسه', 'The same inputs give the same result'), B('لأنها أسرع من الدوال الأخرى', 'They run faster than other functions'), B('لأنها لا تأخذ أي مدخلات', 'They do not take any inputs'), B('لأن بايثون تختبرها بنفسها', 'Python tests them by itself')], B('سطر واحد يكفي: `assert f(2) == 4`، ولا تحتاج إلى تجهيز شيء قبله.', 'One line is enough: `assert f(2) == 4`, with nothing to prepare first.')),
    T(B('`a = [3, 1]`، والدالة `def f(x): return sorted(x)`. بعد `f(a)` ما قيمة `a[0]`؟', '`a = [3, 1]`, and the function `def f(x): return sorted(x)`. After `f(a)`, what is `a[0]`?'), '3', B('`sorted` صنعت قائمة جديدة ولم تلمس القائمة `a` نفسها.', '`sorted` made a new list and did not touch `a`.'), null, 'a = [3, 1]\ndef f(x): return sorted(x)\nf(a)\nprint(a[0])'),
    Q(B('كيف تضيف مفتاحاً إلى سجل دون تغيير الأصل؟', 'How do you add a key to a record without changing the original?'), ['{**row, "ok": True}', 'row["ok"] = True', 'row.update(ok=True)', 'row.setdefault("ok", True)'], B('الثلاثة الأخرى تغيّر `row` نفسه، فيراه كل من يملكه.', 'The other three change `row` itself, and everyone holding it sees that.')),
    Q(B('ما الذي يصلح ثابتاً في أول الملف؟', 'What fits as a fixed value at the top of the file?'), [B('نسبة الضريبة المستعملة', 'The VAT rate in use'), B('كلمة مرور البريد', 'The password of the mailbox'), B('مجموع الفاتورة الحالية', 'The total of this invoice'), B('عداد الحلقة الرئيسية', 'The counter of the main loop')], B('قيمة ثابتة يعرفها الجميع. وكلمة المرور لا تُكتب في الكود أبداً.', 'A fixed value anyone may know. A password is never written in the code.')),
    Q(B('`ops = {"up": str.upper}`. كيف تشغّل الأمر على `"ab"`؟', '`ops = {"up": str.upper}`. How do you run the command on `"ab"`?'), ['ops["up"]("ab")', 'ops("up", "ab")', 'ops["up"]["ab"]', 'ops.up("ab")'], B('القوسان المربعان يعطيان الدالة، والدائريان يشغلانها.', 'The square brackets give the function, and the round ones run it.'), 'ops = {"up": str.upper}\nassert ops["up"]("ab") == "AB"\nprint(\'ops["up"]("ab")\')'),
    T(B('ما ناتج `list(map(len, ["hi", "", "abc"]))`؟ اكتبه كما تطبعه بايثون.', 'What does `list(map(len, ["hi", "", "abc"]))` give? Type it as Python prints it.'), '[2, 0, 3]', B('`len` تعمل على كل نص بالترتيب، والنص الفارغ طوله صفر.', '`len` runs on each text in order, and the empty text has length zero.'), { sp: 0 }, 'print(list(map(len, ["hi", "", "abc"])))'),
    Q(B('أي سطر يساوي `list(filter(is_big, a))`؟', 'Which line equals `list(filter(is_big, a))`?'), ['[x for x in a if is_big(x)]', '[is_big(x) for x in a]', '[is_big for x in a]', '[x if is_big for x in a]'], B('`filter` تبقي العناصر نفسها. والسطر الثاني يعطي `True` و`False`.', '`filter` keeps the items themselves. The second line gives `True` and `False`.')),
    Q(B('`make_tax(0.15)` تعيد دالة. ماذا يسمى تذكّرها للرقم 0.15؟', '`make_tax(0.15)` returns a function. What do we call its remembering of 0.15?'), ['closure', 'recursion', 'unpacking', 'docstring'], B('الدالة الداخلية تحمل معها متغيرات المكان الذي وُلدت فيه.', 'The inner function carries the variables of the place where it was made.')),
    Q(B('`@timer` فوق `def load():` تعني أن الاسم `load` أصبح:', '`@timer` above `def load():` means the name `load` is now:'), [B('ما أعادته `timer(load)`', 'what `timer(load)` returned'), B('الدالة الأصلية كما هي', 'the original function as it was'), B('نسخة محفوظة من `timer`', 'a stored copy of `timer`'), B('ناتج تشغيل الدالة مرة', 'the result of one run')], B('المزخرف يأخذ الدالة ويعطي بدلاً منها غلافاً حولها.', 'The decorator takes the function and gives a wrapper around it in its place.')),
    Q(B('ما الذي يحفظه `@wraps(func)`؟', 'What does `@wraps(func)` keep?'), [B('اسم الدالة وشرحها', 'The name and the docstring'), B('ناتج آخر استدعاء', 'The result of the last call'), B('مدخلات الدالة الأصلية', 'The inputs of the original'), B('عدد مرات التشغيل', 'The number of runs')], B('بدونه تعرض `help(load)` شرح الغلاف بدلاً من شرح `load`.', 'Without it, `help(load)` shows the wrapper and not `load`.')),
    Q(B('الغلاف في المزخرف يأخذ `*args, **kwargs`. لماذا؟', 'The wrapper in a decorator takes `*args, **kwargs`. Why?'), [B('ليناسب دوال بأي مدخلات', 'To fit functions with any inputs'), B('ليعمل أسرع من الأصلية', 'To run faster than the original'), B('ليمنع المدخلات الخاطئة', 'To keep wrong inputs out'), B('لأن بايثون تشترط الاسمين', 'Because Python demands both names')], B('يجمع كل ما وصل ثم يمرره كما هو: `func(*args, **kwargs)`.', 'It collects whatever came and passes it on as it is: `func(*args, **kwargs)`.')),
    T(B('`def g(): yield 1; yield 2; yield 4`. ما ناتج `sum(g())`؟', '`def g(): yield 1; yield 2; yield 4`. What is `sum(g())`?'), '7', B('`sum` تطلب القيم واحدة بعد أخرى حتى تنتهي: 1 + 2 + 4.', '`sum` asks for the values one after another until they end: 1 + 2 + 4.'), null, 'def g():\n    yield 1\n    yield 2\n    yield 4\nprint(sum(g()))'),
    Q(B('استدعيت دالة فيها `yield` فلم يُطبع شيء من داخلها. لماذا؟', 'You called a function with `yield` and nothing inside it printed. Why?'), [B('لم يطلب أحد القيمة الأولى', 'Nobody asked for the first value'), B('الطباعة ممنوعة مع `yield`', 'Printing is not allowed with `yield`'), B('نسيت `return` في آخرها', 'You forgot a `return` at the end'), B('الدالة انتهت قبل الطباعة', 'It ended before the printing')], B('الاستدعاء يصنع المولّد فقط. والعمل يبدأ مع `for` أو `next` أو `list`.', 'The call only makes the generator. The work starts with `for`, `next` or `list`.')),
    Q(B('كتبت `total = sum(gen)` ثم `for x in gen:`، والحلقة لم تعمل. ما الحل؟', 'You wrote `total = sum(gen)`, then `for x in gen:`, and the loop did nothing. What is the fix?'), [B('احفظ القيم في قائمة أولاً', 'Keep the values in a list first'), B('استعمل `len(gen)` قبل الحلقة', 'Use `len(gen)` before the loop'), B('اكتب `gen.reset()` بينهما', 'Write `gen.reset()` in between'), B('احذف السطر الذي فيه `for`', 'Delete the line with the `for`')], B('المولّد استُهلك في `sum`. وليس له `len` ولا `reset`.', 'The generator was used up by `sum`. It has no `len` and no `reset`.')),
    Q(B('أي دالة تحتاج إلى تقسيم؟', 'Which function needs splitting?'), [B('تقرأ الطلب وتحسبه وترسله', 'Reads an order, prices it and sends it'), B('تعيد مجموع قائمة أسعار', 'Returns the total of a price list'), B('تفحص هل التاريخ صحيح', 'Checks whether a date is right'), B('ترتب الصفوف حسب المبلغ', 'Sorts the rows by the amount')], B('ثلاثة أفعال تعني ثلاثة أعمال، وكل منها يتغير لسبب مختلف.', 'Three verbs mean three jobs, and each one changes for a different reason.')),
    Q(B('ماذا تفعل بايثون إذا مررت نصاً إلى `def f(n: int)`؟', 'What does Python do if you pass a text to `def f(n: int)`?'), [B('تشغّل الدالة دون اعتراض', 'Runs the function without a word'), B('تحوّل النص إلى عدد', 'Turns the text into a number'), B('توقف البرنامج بخطأ نوع', 'Stops with a type error at once'), B('تطبع تحذيراً ثم تكمل', 'Prints a warning and goes on')], B('التلميحات للقارئ والمحرر، ولا تُفحص عند التشغيل.', 'Hints are for the reader and the editor, and are not checked while running.')),
    Q(B('كيف تكتب نوع قاموس من نص إلى عدد عشري؟', 'How do you write the type of a dictionary from text to decimal number?'), ['dict[str, float]', 'dict(str, float)', 'dict{str: float}', 'dict<str, float>'], B('الأنواع بين قوسين مربعين، المفتاح أولاً ثم القيمة.', 'The types go in square brackets, the key first and then the value.')),
    Q(B('الخصم يبدأ عند 10 قطع. أي مجموعة اختبارات أفضل؟', 'The discount starts at 10 items. Which group of tests is best?'), ['9, 10, 11', '1, 2, 3', '20, 30, 40', '100, 1000'], B('الأخطاء تختبئ حول الحد نفسه، قبله وعنده وبعده.', 'Mistakes hide around the limit itself: before it, on it and after it.')),
    T(B('الكلمة التي توقف البرنامج إذا كان الشرط بعدها خاطئاً:', 'The keyword that stops the program when the condition after it is false:'), 'assert', B('مثل `assert total > 0, "total must be above zero"`.', 'As in `assert total > 0, "total must be above zero"`.')),
    Q(B('ما فائدة `if __name__ == "__main__":`؟', 'What is `if __name__ == "__main__":` for?'), [B('يمنع بدء البرنامج عند الاستيراد', 'It stops the program starting on import'), B('يجعل البرنامج أسرع عند التشغيل', 'It makes the program faster when it runs'), B('يمنع تشغيل الملف مباشرة', 'It keeps the file from being run directly'), B('يعطي الملف اسماً جديداً', 'It gives the file a new name')], B('تستطيع ملفات أخرى والاختبارات استعمال الدوال دون تشغيل `main`.', 'Other files and tests can use the functions without `main` starting.')),
    Q(B('في `doctest` كيف يبدأ سطر المثال؟', 'In `doctest`, how does an example line start?'), ['>>>', '$', '#', 'test:'], B('كما في نافذة بايثون التفاعلية، والناتج المتوقع في السطر التالي.', 'As in the interactive Python window, with the expected result on the next line.')),
    O(B('رتّب طريقة إصلاح خطأ وجده مستخدم.', 'Put the way to repair a mistake found by a user in order.'), [B('اكتب اختباراً يُظهر الخطأ', 'Write a test that shows the mistake'), B('شغّله وتأكد أنه يفشل', 'Run it and see that it fails'), B('أصلح الدالة', 'Repair the function'), B('شغّل كل الاختبارات', 'Run all the tests')], B('الاختبار الذي فشل أولاً يثبت أنك أصلحت هذا الخطأ، ويمنع عودته.', 'A test that failed first proves that you repaired this mistake, and keeps it from coming back.')),
    O(B('رتّب ما يحدث عند `total = with_vat(100)`.', 'Put in order what happens at `total = with_vat(100)`.'), [B('تأخذ `price` القيمة 100', '`price` takes the value 100'), B('يعمل جسم الدالة', 'The body of the function runs'), B('تعطي `return` الناتج', '`return` gives the result'), B('يأخذ `total` الناتج', '`total` takes the result')], B('الجانب الأيمن من `=` يكتمل أولاً، ثم يأخذ الاسم القيمة.', 'The right side of `=` is finished first, and then the name takes the value.'))
  ]
};
