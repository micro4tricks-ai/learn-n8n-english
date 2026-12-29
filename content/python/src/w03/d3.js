// Python week 3, day 3 — while, validation, break, continue, sentinels, retries. Checked 2026-12-29 on Python 3.14.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('`while`: كرّر حتى يحدث شيء', '`while`: repeat until something happens'),
  goal: B('تكرر عملاً ما دام الشرط صحيحاً، وتسأل المستخدم حتى يجيب إجابة سليمة، وتخرج من الحلقة أو تتجاوز دورة في الوقت المناسب.',
    'Repeat work as long as a condition is true, ask the user until the answer is valid, and leave a loop or skip a round at the right moment.'),
  learn: [
    L(B('الحلقة: كتلة تعمل أكثر من مرة', 'A loop: a block that runs more than once'),
      B('`while` مثل `if`، لكنها بعد آخر سطر في الكتلة **ترجع** إلى الشرط وتسأله من جديد. تستمر ما دام الجواب `True`.\n\nلكل حلقة ثلاثة أجزاء: قيمة بداية قبلها، وشرط، وسطر داخلها **يغيّر** ما يسأل عنه الشرط. إذا نسيت الثالث لم تتوقف أبداً.',
        '`while` is like `if`, but after the last line of the block it goes **back** to the condition and asks again. It goes on as long as the answer is `True`.\n\nEvery loop has three parts: a starting value before it, a condition, and a line inside that **changes** what the condition asks about. Forget the third and it never stops.'),
      `balance = 1000
year = 0
while balance < 1500:
    balance = balance * 1.10
    year += 1
    print(f"year {year}: {balance:,.2f}")
print("Reached after", year, "years")`,
      B('إذا علقت الحلقة في الطرفية فاضغط `Ctrl+C`: يظهر `KeyboardInterrupt` ويتوقف البرنامج. وفي هذه الصفحة تتوقف وحدها بعد 15 ثانية.', 'When a loop is stuck in the terminal press `Ctrl+C`: you see `KeyboardInterrupt` and the program stops. On this page it stops by itself after 15 seconds.'), { run: 1 }),
    L(B('اسأل حتى تأتي إجابة سليمة', 'Ask until the answer is valid'),
      B('هذا أهم استعمال لـ `while` في البرامج الصغيرة. `while True:` تعني «كرر دون نهاية»، و`break` في الداخل تخرج حين تكون الإجابة صحيحة. وترتيب الداخل دائماً: اسأل، افحص، اخرج إن صح، وإلا اطبع سبب الرفض.\n\nلاحظ التوقف المبكر من درس أمس: `text.isdigit()` تحمي `int(text)`.',
        'This is the most important use of `while` in small programs. `while True:` means “repeat with no end”, and `break` inside leaves when the answer is right. The order inside is always: ask, check, leave if right, otherwise print why it was refused.\n\nNotice the early stop from yesterday: `text.isdigit()` protects `int(text)`.'),
      `while True:
    text = input("Quantity (1-99): ").strip()
    if text.isdigit() and 1 <= int(text) <= 99:
        qty = int(text)
        break
    print("\\nPlease type a whole number from 1 to 99.")
print("\\nOK:", qty)`,
      B('الرسالة يجب أن تقول ما **المطلوب**، لا أن الإجابة خاطئة فقط. المستخدم لا يعرف الشرط الذي في رأسك.', 'The message must say what you **want**, not only that the answer is wrong. The user cannot see the condition in your head.'), { run: 1, stdin: 'abc\n150\n12' }),
    L(B('`break` تخرج و`continue` تتجاوز', '`break` leaves, `continue` skips'),
      B('`break` تنهي الحلقة كلها فوراً وتذهب إلى أول سطر بعدها. و`continue` تترك بقية هذه الدورة فقط وترجع إلى الشرط. الأولى للحظة «وجدت ما أريد»، والثانية للحظة «هذا لا يهمني، التالي».\n\nوكلتاهما تعملان على الحلقة **الأقرب** إليهما فقط.',
        '`break` ends the whole loop at once and goes to the first line after it. `continue` drops the rest of this round only and goes back to the condition. The first is for “I found what I wanted”, the second for “this one does not matter, next”.\n\nBoth act only on the **nearest** loop.'),
      `n = 0
while n < 10:
    n += 1
    if n % 3 == 0:
        continue        # skip 3, 6, 9
    if n == 8:
        break           # stop completely
    print(n, end=" ")
print("| ended at", n)`,
      B('ضع سطر التغيير `n += 1` قبل `continue`. لو جاء بعدها لبقي `n` يساوي 3 إلى الأبد.', 'Put the changing line `n += 1` before `continue`. If it came after, `n` would stay 3 for ever.'), { run: 1 }),
    L(B('كلمة توقف، ومجموع يكبر', 'A stop word, and a growing sum'),
      B('حين لا تعرف عدد القيم مسبقاً، اتفق مع المستخدم على كلمة تنهي الإدخال مثل `done`. تسمى **sentinel**. ومعها متغيران يبدآن من صفر قبل الحلقة: مجموع وعدد.\n\nالعلامة `:=` تحفظ القيمة وتعيدها في اللحظة نفسها، فتقرأ وتفحص في سطر الشرط: `while (line := input()) != "done":`. ستراها في كود الآخرين. والطريقة الأطول بـ `while True` و`break` سليمة تماماً.',
        'When you do not know how many values are coming, agree with the user on a word that ends the input, such as `done`. It is called a **sentinel**. With it go two variables that start at zero before the loop: a sum and a count.\n\nThe sign `:=` stores a value and gives it back at the same moment, so you read and check on the condition line: `while (line := input()) != "done":`. You will meet it in other people’s code. The longer way with `while True` and `break` is perfectly fine.'),
      `total = 0
count = 0
while (line := input("Amount or done: ").strip()) != "done":
    total += float(line)
    count += 1
print()
print(f"{count} amounts, total {total:.2f}")
if count:
    print(f"average {total / count:.2f}")`,
      B('افحص `count` قبل القسمة: إذا كتب المستخدم `done` مباشرة كان العدد صفراً.', 'Check `count` before dividing: if the user types `done` straight away, the count is zero.'), { run: 1, stdin: '120\n85.5\n300\ndone' }),
    L(B('محاولات محدودة', 'A limited number of tries'),
      B('أحياناً لا يصح أن تكرر دون نهاية: كلمة مرور، أو اتصال بخادم لا يرد. ضع حداً: عدّاد يبدأ من صفر، وشرط `tries < 3`.\n\nولـ `while` جزء اختياري `else:` يعمل حين ينتهي الشرط **دون** `break`. وهو مناسب تماماً لمعنى «انتهت المحاولات ولم ننجح».',
        'Sometimes repeating with no end is wrong: a password, or a server that does not answer. Set a limit: a counter that starts at zero and the condition `tries < 3`.\n\n`while` has an optional `else:` part that runs when the condition ends **without** a `break`. It fits exactly the meaning “the tries are over and we did not succeed”.'),
      `secret = "blue42"
tries = 0
while tries < 3:
    tries += 1
    guess = input(f"Code (try {tries} of 3): ").strip()
    if guess == secret:
        print("\\nWelcome")
        break
    print("\\nWrong code")
else:
    print("Locked. Ask the manager.")`, null, { run: 1, stdin: 'red\ngreen\nblack' })
  ],
  practice: [
    P('اطبع عدّاً تنازلياً من 5 إلى 1 ثم `Go!`، بـ `while`.', 'Print a countdown from 5 to 1, then `Go!`, with `while`.', 'اسأل نفسك: ما الذي يتغير في كل دورة؟', 'Ask yourself: what changes in each round?', '5\n4\n3\n2\n1\nGo!'),
    P('احذف عمداً السطر الذي يغيّر العدّاد، وشغّل البرنامج في الطرفية، ثم أوقفه بـ `Ctrl+C`.', 'Remove on purpose the line that changes the counter, run the program in the terminal, then stop it with `Ctrl+C`.', 'الرقم نفسه يتكرر حتى توقفه، ثم `KeyboardInterrupt`.', 'The same number repeats until you stop it, then `KeyboardInterrupt`.'),
    P('اكتب سؤالاً عن بريد إلكتروني يتكرر حتى تكون في الإجابة علامة `@` ونقطة بعدها.', 'Write a question for an email address that repeats until the answer has an `@` and a dot after it.', 'هذا فحص بسيط يكشف أخطاء الكتابة، ولا يثبت أن البريد حقيقي.', 'It is a simple check that catches typing mistakes; it does not prove the address is real.'),
    P('بكم شهراً يكتمل ادخار 10,000 إذا بدأت بـ 1,500 وتضيف 600 كل شهر؟ اكتبه بحلقة، ثم تحقق بالقسمة.', 'How many months does it take to save 10,000 if you start with 1,500 and add 600 a month? Write it with a loop, then check by dividing.', 'الفرق 8,500 على 600 يساوي 14.17، فتحتاج إلى الشهر التالي كاملاً.', 'The difference 8,500 over 600 is 14.17, so you need the whole next month.', '15'),
    P('عدّل مثال المجموع ليرفض المبالغ التي ليست أرقاماً دون أن يتوقف: اطبع رسالة ثم `continue`.', 'Change the sum example so it refuses amounts that are not numbers without stopping: print a message, then `continue`.', 'جرّب `abc` ثم `50` ثم `done`: المجموع 50 والعدد 1.', 'Try `abc`, then `50`, then `done`: the total is 50 and the count 1.'),
    P('اكتب لعبة تخمين رقم من 1 إلى 100 بـ `random.randint`: بعد كل محاولة قل `higher` أو `lower`، واعرض عدد المحاولات في النهاية.', 'Write a guessing game for a number from 1 to 100 with `random.randint`: after each guess say `higher` or `lower`, and show the number of tries at the end.', 'إذا خمّنت المنتصف دائماً فلن تحتاج إلى أكثر من 7 محاولات.', 'If you always guess the middle, you never need more than 7 tries.')
  ],
  drills: [
    D(B('احفظ في `years` عدد السنوات حتى يصل `balance` إلى 2000 أو أكثر، والزيادة 8% كل سنة. البداية 1000.', 'Store in `years` how many years it takes `balance` to reach 2000 or more, growing 8% a year. It starts at 1000.'),
      'balance = 1000\nyears = 0\n', { test: 'assert years == 10, "it takes 10 years, you have " + str(years)\nassert balance >= 2000' },
      [B('الشرط: ما دام أقل من 2000.', 'The condition: as long as it is under 2000.'), B('داخل الحلقة سطران: `balance *= 1.08` و`years += 1`.', 'Two lines inside: `balance *= 1.08` and `years += 1`.')],
      'balance = 1000\nyears = 0\nwhile balance < 2000:\n    balance *= 1.08\n    years += 1\n'),
    D(B('اقرأ أسطراً بـ `input()` حتى تأتي كلمة `stop`، واطبع عدد الأسطر التي قبلها ثم مجموعها: `3 60`.', 'Read lines with `input()` until the word `stop`, and print how many came before it and their sum: `3 60`.'),
      'count = 0\ntotal = 0\nline = input()\nprint(count, total)\n', { out: '3 60' },
      [B('`while line != "stop":` وداخلها جمع وعدّ وقراءة السطر التالي.', '`while line != "stop":` with adding, counting and reading the next line inside.'), B('آخر سطر في الكتلة `line = input()`، وإلا تكررت القيمة نفسها.', 'The last line of the block is `line = input()`, or the same value repeats.')],
      'count = 0\ntotal = 0\nline = input()\nwhile line != "stop":\n    total += int(line)\n    count += 1\n    line = input()\nprint(count, total)\n', { stdin: '10\n20\n30\nstop' }),
    D(B('هذه الحلقة تتوقف قبل أوانها. أصلحها لتطبع `1 2 4 5` في سطر واحد (تتجاوز 3).', 'This loop stops too early. Repair it to print `1 2 4 5` on one line (skipping 3).'),
      'n = 1\nwhile n <= 5:\n    if n == 3:\n        break\n    print(n, end=" ")\n    n += 1\nprint()\n', { out: '1 2 4 5' },
      [B('المطلوب تجاوز 3 وليس الخروج عندها.', 'You want to skip 3, not to leave there.'), B('زد `n` أول الدورة: ابدأ من 0 واجعل الشرط `n < 5`، ثم `continue` عند 3.', 'Raise `n` first in the round: start at 0, make the condition `n < 5`, then `continue` at 3.')],
      'n = 0\nwhile n < 5:\n    n += 1\n    if n == 3:\n        continue\n    print(n, end=" ")\nprint()\n'),
    D(B('اسأل حتى تأتي كمية صحيحة من 1 إلى 10، واحفظها رقماً في `qty`. الإجابات الواردة: `zero` ثم `50` ثم `7`.', 'Ask until a whole quantity from 1 to 10 comes, and store it as a number in `qty`. The answers that arrive are `zero`, `50`, `7`.'),
      'qty = input()\n', { test: 'assert qty == 7 and type(qty) is int, "qty should be the number 7"' },
      [B('`while True:` ثم اقرأ وافحص و`break`.', '`while True:`, then read, check and `break`.'), B('`text.isdigit() and 1 <= int(text) <= 10`', '`text.isdigit() and 1 <= int(text) <= 10`')],
      'while True:\n    text = input()\n    if text.isdigit() and 1 <= int(text) <= 10:\n        qty = int(text)\n        break\n', { stdin: 'zero\n50\n7' }),
    D(B('أعطِ ثلاث محاولات على الأكثر لرمز `code`. اطبع `open` إذا صح، و`locked` إذا انتهت المحاولات. الإجابات الواردة كلها خاطئة.', 'Give three tries at most for `code`. Print `open` when it is right and `locked` when the tries are over. The answers that arrive are all wrong.'),
      'code = "7788"\ntries = 0\nif input() == code:\n    print("open")\n', { out: 'locked' },
      [B('حلقة شرطها `tries < 3`، ومعها `else` تعمل دون `break`.', 'A loop with `tries < 3`, and an `else` that runs without a `break`.'), B('داخلها: زد العدّاد، وافحص، واطبع `open` ثم `break`.', 'Inside: raise the counter, check, print `open`, then `break`.')],
      'code = "7788"\ntries = 0\nwhile tries < 3:\n    tries += 1\n    if input() == code:\n        print("open")\n        break\nelse:\n    print("locked")\n', { stdin: '1111\n2222\n3333' })
  ],
  code: [
    C(B('جدول ادخار شهري', 'A monthly savings table'),
      `goal, saved, monthly = 5000, 1200, 850
month = 0
while saved < goal:
    month += 1
    saved = min(saved + monthly, goal)
    print(f"month {month:>2}: {saved:>8,.2f}  {saved / goal:>4.0%}")`),
    C(B('سؤال رقم عشري يقبل فاصل الآلاف', 'Asking for a decimal number, thousands separator allowed'),
      `while True:
    text = input("Price: ").strip().replace(",", "")
    if text.replace(".", "", 1).isdigit():
        price = float(text)
        break
    print("\\nType a number such as 1250.50")
print(f"\\n{price:,.2f}")`, { run: 1, stdin: 'free\n1,250.5' })
  ],
  words: [
    W('while loop', 'كتلة تتكرر ما دام الشرط صحيحاً', 'a block that repeats as long as a condition is true', 'while balance < 1500:'),
    W('iteration', 'دورة واحدة من الحلقة', 'one round of a loop', 'the third iteration'),
    W('infinite loop', 'حلقة لا يتغير شرطها فلا تنتهي', 'a loop whose condition never changes, so it never ends', 'while True: with no break'),
    W('break', 'تخرج من الحلقة كلها فوراً', 'leaves the whole loop at once', 'if found: break'),
    W('continue', 'تترك بقية هذه الدورة وتبدأ التالية', 'drops the rest of this round and starts the next', 'if not line: continue'),
    W('input validation', 'فحص ما كتبه المستخدم قبل استعماله', 'checking what the user typed before using it', 'text.isdigit()'),
    W('sentinel', 'قيمة متفق عليها تعني «توقف»', 'an agreed value that means “stop”', 'while line != "done":'),
    W('running sum', 'مجموع يكبر في كل دورة', 'a sum that grows in every round', 'total += amount'),
    W('walrus operator', 'العلامة `:=` التي تحفظ القيمة وتعيدها معاً', 'the sign `:=` that stores a value and gives it back together', 'while (line := input()) != "":')
  ],
  read: [
    R('Automate the Boring Stuff: Loops', 'https://automatetheboringstuff.com/3e/chapter3.html', 'الفصل الثالث: الحلقات مع رسوم. اقرأ جزء `while` اليوم.', 'Chapter three: loops, with drawings. Read the `while` part today.'),
    R('Python Tutorial: First Steps Towards Programming', 'https://docs.python.org/3/tutorial/introduction.html#first-steps-towards-programming', 'أول مثال `while` في الدليل الرسمي، وشرحه سطراً سطراً.', 'The first `while` example of the official tutorial, explained line by line.')
  ],
  challenge: B('اكتب `atm.py`: رصيد 1000 وثلاث محاولات للرقم السري، ثم سحب متكرر حتى يكتب المستخدم `exit`. ارفض السحب الذي يزيد على الرصيد أو ليس من مضاعفات 50، واعرض الرصيد بعد كل عملية.',
    'Write `atm.py`: a balance of 1000, three tries for the PIN, then repeated withdrawals until the user types `exit`. Refuse a withdrawal above the balance or not a multiple of 50, and show the balance after each one.'),
  quiz: [
    T(B('`n = 3` ثم `while n > 0: n -= 1` ثم `print(n)`. ماذا يُطبع؟', '`n = 3`, then `while n > 0: n -= 1`, then `print(n)`. What is printed?'), '0', B('تتكرر الحلقة مع 3 و2 و1، وحين يصبح 0 يفشل الشرط ويُطبع.', 'The loop repeats with 3, 2 and 1; when it reaches 0 the condition fails and it prints.'), null, 'n = 3\nwhile n > 0:\n    n -= 1\nprint(n)'),
    Q(B('ما الذي يجعل حلقة `while` لا تنتهي غالباً؟', 'What usually makes a `while` loop never end?'), [B('لا يتغير داخلها ما يفحصه الشرط', 'Nothing inside changes what it checks'), B('وجود `print` داخل الكتلة', 'There is a `print` in the block'), B('عدم وجود `else` بعدها', 'There is no `else` after it'), B('بدء العدّاد من صفر', 'The counter starts from zero')], B('الشرط يُسأل من جديد كل دورة بالقيم نفسها، فيبقى الجواب نفسه.', 'The condition is asked again each round with the same values, so the answer stays the same.')),
    Q(B('ما الفرق بين `break` و`continue`؟', 'What is the difference between `break` and `continue`?'), [B('الأولى تنهي الحلقة والثانية تنهي الدورة', 'One ends the loop, the other the round'), B('الأولى تنهي البرنامج والثانية الحلقة', 'One ends the program, the other the loop'), B('الأولى لـ `while` والثانية لـ `for`', 'One is for `while`, the other for `for`'), B('لا فرق بينهما داخل الشروط', 'There is none inside conditions')], B('بعد `break` تعمل الأسطر التي بعد الحلقة، وبعد `continue` يرجع التنفيذ إلى الشرط.', 'After `break` the lines after the loop run; after `continue` it goes back to the condition.')),
    Q(B('كم مرة تعمل كتلة `while False:`؟', 'How many times does the block of `while False:` run?'), ['0', '1', '2', B('إلى ما لا نهاية', 'for ever')], B('يُفحص الشرط قبل أول دورة، فإذا كان خطأ من البداية تجاوزها البرنامج كلها.', 'The condition is checked before the first round, so if it is false at the start the whole loop is skipped.')),
    O(B('رتّب ما داخل حلقة تسأل حتى تأتي إجابة سليمة.', 'Put the inside of a loop that asks until the answer is valid in order.'), [B('اقرأ الإجابة ونظّفها', 'Read the answer and clean it'), B('افحص هل هي مقبولة', 'Check whether it is accepted'), B('إن قُبلت فاحفظها واخرج بـ `break`', 'If accepted, store it and `break`'), B('اطبع ما المطلوب', 'Print what is wanted')], B('الرسالة في الآخر، فلا يصل إليها إلا من كانت إجابته مرفوضة.', 'The message is last, so only a refused answer reaches it.')),
    T(B('أي مفتاحين يوقفان برنامجاً عالقاً في الطرفية؟ اكتبهما بالشكل `Ctrl+...`', 'Which keys stop a program that is stuck in the terminal? Type them as `Ctrl+...`'), ['Ctrl+C', 'Ctrl + C', 'Ctrl-C'], B('يرسلان إشارة توقف، فتطبع بايثون `KeyboardInterrupt` وتخرج.', 'They send a stop signal, and Python prints `KeyboardInterrupt` and leaves.'), { sp: 0 }),
    Q(B('متى تعمل `else` التي بعد `while`؟', 'When does the `else` after a `while` run?'), [B('حين تنتهي الحلقة دون `break`', 'When the loop ends without a `break`'), B('حين تخرج الحلقة بـ `break`', 'When the loop leaves by `break`'), B('بعد كل دورة من دوراتها', 'After every round of it'), B('حين يكون في الحلقة خطأ', 'When the loop has an error')], B('معناها: وصل الشرط إلى نهايته الطبيعية. وهي مناسبة لحالة «لم نجد» أو «انتهت المحاولات».', 'It means the condition came to its natural end. It suits “not found” or “no tries left”.')),
    Q(B('أين تضع `total = 0` لجمع مبالغ في حلقة؟', 'Where do you put `total = 0` when adding amounts in a loop?'), [B('قبل الحلقة', 'Before the loop'), B('أول سطر داخلها', 'First line inside it'), B('آخر سطر داخلها', 'Last line inside it'), B('بعد الحلقة', 'After the loop')], B('داخل الحلقة يعود المجموع إلى صفر في كل دورة، فيبقى آخر مبلغ فقط.', 'Inside the loop the sum goes back to zero every round, so only the last amount stays.')),
    Q(B('الإجابة `text` قد تكون كلمة. أي شرط آمن؟', 'The answer `text` may be a word. Which condition is safe?'), ['text.isdigit() and int(text) > 0', 'int(text) > 0 and text.isdigit()', 'int(text) > 0', 'text > 0'], B('الفحص أولاً، فإن لم تكن أرقاماً توقفت بايثون قبل التحويل ولم يظهر `ValueError`.', 'Check first: when it is not digits, Python stops before converting, so there is no `ValueError`.'))
  ]
};
