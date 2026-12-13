// Python week 8 — Errors, debugging and logging.
const B = (ar, en) => ({ ar, en });
module.exports = {
  level: B('مبتدئ', 'Beginner'),
  title: B('الأخطاء والـ Debugging والـ Logging', 'Errors, debugging and logging'),
  goal: B('تلتقط الأخطاء المتوقعة بـ try/except بدون أن تخفي الخطأ الحقيقي، وتُطلق أخطاء واضحة بـ raise، وتجد أي bug بالـ debugger، وتسجّل ما يفعله سكربتك بـ logging — حتى يعمل السكربت وحده ليلاً وأنت مطمئن.',
          'Catch expected errors with try/except without hiding real bugs, raise clear errors, find any bug with the debugger, and record what your script does with logging — so a script can run alone at night while you sleep easy.'),
  days: [
    { title: B('try وexcept', 'try and except'),
      goal: B('تلتقط أخطاء معيّنة وتتعامل معها، وتستخدم else وfinally، ولا تلتقط كل شيء بشكل أعمى.', 'Catch specific errors and handle them, use else and finally, and never catch everything blindly.'),
      learn: [
        { h: B('التقط الخطأ الذي تتوقعه', 'Catch the error you expect'),
          p: B('`try:` فيها الكود الذي يمكن أن يفشل، و`except ValueError:` تُنفَّذ إذا حدث هذا الخطأ بالذات. ضع في try أقل كود ممكن، والتقط نوعاً محدداً. `except ValueError as e:` تعطيك الخطأ نفسه لتطبع رسالته.', '`try:` holds the code that may fail, and `except ValueError:` runs only when that particular error happens. Put as little code as possible in try, and catch a specific type. `except ValueError as e:` gives you the error itself to print its message.'),
          ex: 'for text in ["42", "4.5", "abc", ""]:\n    try:\n        qty = int(text)\n    except ValueError as e:\n        print(f"{text!r}: not a whole number ({e})")\n        continue\n    print(f"{text!r}: ok -> {qty * 2}")', run: 1 },
        { h: B('أكثر من except، وelse وfinally', 'Several excepts, else and finally'),
          p: B('يمكنك وضع عدة except لأنواع مختلفة، أو tuple: `except (KeyError, IndexError):`. `else` تُنفَّذ إذا لم يحدث خطأ (ضع فيها الكود الذي يكمل)، و`finally` تُنفَّذ **دائماً** سواء حدث خطأ أم لا (تغلق ملفاً، تطبع «خلصت»).', 'You can have several excepts for different types, or a tuple: `except (KeyError, IndexError):`. `else` runs when no error happened (put the follow-up code there), and `finally` runs **always**, error or not (close a file, print «done»).'),
          ex: 'def safe_divide(a, b):\n    try:\n        result = a / b\n    except ZeroDivisionError:\n        print("cannot divide by zero")\n        return None\n    except TypeError as e:\n        print("bad types:", e)\n        return None\n    else:\n        return round(result, 2)\n    finally:\n        print(f"tried {a!r} / {b!r}")\n\nprint(safe_divide(10, 4))\nprint(safe_divide(10, 0))\nprint(safe_divide("10", 2))', run: 1 },
        { h: B('لا تلتقط كل شيء', 'Do not catch everything'),
          p: B('`except:` وحدها أو `except Exception: pass` تبتلع كل الأخطاء، حتى الـ bugs الحقيقية (خطأ كتابة في اسم متغير)، ويكمل السكربت بنتائج خاطئة دون أن تعرف. إذا كان يجب أن تلتقط كل شيء (في الطبقة الأعلى)، فسجّل الخطأ كاملاً ولا تسكت عنه.', 'A bare `except:` or `except Exception: pass` swallows every error, even real bugs (a misspelt variable), and the script carries on with wrong results without you knowing. If you must catch everything (at the top level), log the full error and never stay silent.'),
          ex: 'prices = {"pen": 7.5}\n\ndef price_of(item):\n    try:\n        return prices[itme]      # typo: a real bug\n    except Exception:\n        return 0                 # hides the bug!\n\nprint(price_of("pen"))   # prints 0 and you never learn why', run: 1 }
      ],
      practice: [
        B('اكتب `to_number(text)` تُرجع int أو float أو None بدون أن تفشل، واختبرها على 6 نصوص.', 'Write `to_number(text)` returning an int, a float or None without crashing, and test it on 6 strings.'),
        B('اقرأ مفتاحاً من dict وعنصراً من قائمة في try نفسها، والتقط الخطأين بـ except واحدة.', 'Read a dict key and a list item in one try, and catch both errors with a single except.'),
        B('استخدم else وfinally في مثال واحد واطبع ترتيب التنفيذ.', 'Use else and finally in one example and print the order things run in.'),
        B('أصلح مثال «لا تلتقط كل شيء»: اجعله يلتقط KeyError فقط، ولاحظ ظهور الـ bug.', 'Fix the «do not catch everything» example: catch only KeyError and watch the bug appear.')
      ],
      code: [
        { u: B('قراءة أرقام من مدخلات غير مرتبة', 'Reading numbers from messy input'), p: 'rows = ["Sara,1200", "Omar,abc", "Mona", "Hany,450.5"]\ngood, bad = [], []\nfor line in rows:\n    try:\n        name, amount = line.split(",")\n        good.append((name, float(amount)))\n    except ValueError as e:\n        bad.append((line, str(e)))\nprint("ok:", good)\nprint("skipped:", bad)', run: 1 }
      ],
      words: [
        { t: 'exception', m: B('خطأ يحدث وقت التشغيل ويوقف البرنامج إذا لم يلتقطه أحد', 'an error at run time that stops the program unless caught'), ex: 'ValueError, KeyError' },
        { t: 'try/except', m: B('جملة تجرّب كوداً وتلتقط منه أخطاء معيّنة', 'a statement that tries code and catches given errors'), ex: 'try: ... except ValueError: ...' },
        { t: 'finally', m: B('جزء يُنفَّذ دائماً بعد try، سواء حدث خطأ أم لا', 'a part that always runs after try, error or not'), ex: 'finally: f.close()' },
        { t: 'ZeroDivisionError', m: B('خطأ القسمة على صفر', 'the error for dividing by zero'), ex: '10 / 0' },
        { t: 'bare except', m: B('except بدون نوع: تلتقط كل شيء وتخفي الـ bugs', 'an except with no type: catches everything and hides bugs'), ex: 'except:  # avoid' },
        { t: 'swallow an error', m: B('تلتقط خطأ ولا تفعل به شيئاً فيضيع', 'catching an error and doing nothing, so it is lost'), ex: 'except Exception: pass' }
      ],
      read: [{ lib: 'Errors and Exceptions (tutorial)', what: B('اقرأ 8.3 Handling Exceptions و8.7 Defining Clean-up Actions.', 'Read 8.3 Handling Exceptions and 8.7 Defining Clean-up Actions.') }, { lib: 'Automate the Boring Stuff with Python', what: B('فصل Functions: جزء Exception Handling.', 'The Functions chapter: the Exception Handling part.') }],
      challenge: B('ارجع إلى مشروع «كاشير المحل» (أسبوع 3) واجعله يستحيل أن يفشل من أي مدخل: سعر بالحروف، كمية سالبة، رقم سطر غير موجود في remove — وفي كل حالة رسالة واضحة.', 'Go back to the «shop cashier» project (week 3) and make it impossible to crash with any input: letters for a price, a negative quantity, a missing line number in remove — each with a clear message.'),
      quiz: [
        { q: B('`else` في try/except متى تُنفَّذ؟', 'When does `else` in try/except run?'), o: [B('إذا لم يحدث خطأ', 'when no error happened'), B('إذا حدث خطأ', 'when an error happened'), B('دائماً', 'always')], a: 0, why: B('finally هي التي تُنفَّذ دائماً.', 'finally is the one that always runs.') },
        { q: B('لماذا `except Exception: pass` خطر؟', 'Why is `except Exception: pass` dangerous?'), o: [B('يخفي الـ bugs الحقيقية', 'it hides real bugs'), B('يبطّئ الكود', 'it slows the code'), B('غير مسموح في Python', 'Python forbids it')], a: 0, why: B('يمرّ الخطأ دون أن تعرف.', 'Mistakes slip by unnoticed.') },
        { q: B('لكي تلتقط KeyError وIndexError معاً:', 'To catch KeyError and IndexError together:'), o: ['except (KeyError, IndexError):', 'except KeyError or IndexError:', 'except KeyError, IndexError:'], a: 0, why: B('tuple من الأنواع.', 'A tuple of types.') }
      ] },

    { title: B('raise وأخطاؤك أنت', 'raise and your own errors'),
      goal: B('تُطلق أخطاء واضحة من دوالك بـ raise، وتنشئ نوع خطأ خاصاً بك، وتربط الأخطاء ببعضها، وتختار بين «اسأل أولاً» و«جرّب وتصرّف».', 'Raise clear errors from your functions, define your own error type, chain errors, and choose between «look before you leap» and «try and handle».'),
      learn: [
        { h: B('raise برسالة واضحة', 'raise with a clear message'),
          p: B('إذا وصل إلى دالتك مدخل غير صالح، فلا تكتفِ بالطباعة وإرجاع None؛ أطلق خطأ: `raise ValueError(f"quantity must be positive, got {qty}")`. مَن استدعى الدالة يقرر كيف يتصرف، والرسالة تقول المشكلة بالضبط والقيمة التي وصلت.', 'When your function receives unusable input, do not print and return None; raise an error: `raise ValueError(f"quantity must be positive, got {qty}")`. The caller decides what to do, and the message states the exact problem and the value received.'),
          ex: 'def add_item(cart, name, qty):\n    if not name:\n        raise ValueError("item name is empty")\n    if qty <= 0:\n        raise ValueError(f"quantity must be positive, got {qty}")\n    cart[name] = cart.get(name, 0) + qty\n\ncart = {}\nadd_item(cart, "pen", 2)\ntry:\n    add_item(cart, "bag", 0)\nexcept ValueError as e:\n    print("rejected:", e)\nprint(cart)', run: 1 },
        { h: B('نوع خطأ خاص بك', 'Your own error type'),
          p: B('`class PaymentError(Exception): pass` — أصبح عندك خطأ باسم يصف مشكلتك، ومن يستخدم كودك يمكنه التقاطه وحده بدون أن يلتقط أخطاء Python العادية. يمكنك إنشاء عائلة: `class ShopError(Exception)` وتحتها `class OutOfStock(ShopError)`.', '`class PaymentError(Exception): pass` — now you have an error named after your problem, and users of your code can catch it alone without catching Python’s ordinary errors. You can build a family: `class ShopError(Exception)` with `class OutOfStock(ShopError)` below it.'),
          ex: 'class ShopError(Exception):\n    """Base error for the shop."""\n\nclass OutOfStock(ShopError):\n    pass\n\nstock = {"pen": 3}\n\ndef take(item, qty):\n    if stock.get(item, 0) < qty:\n        raise OutOfStock(f"{item}: wanted {qty}, have {stock.get(item, 0)}")\n    stock[item] -= qty\n\nfor item, qty in [("pen", 2), ("pen", 5), ("bag", 1)]:\n    try:\n        take(item, qty)\n        print("ok", item, qty)\n    except ShopError as e:\n        print(type(e).__name__, "-", e)', run: 1 },
        { h: B('raise from، وEAFP مقابل LBYL', 'raise from, and EAFP versus LBYL'),
          p: B('عندما تلتقط خطأ وتُطلق خطأ أوضح منه: `raise ConfigError("bad port") from e` يحفظ الخطأ الأصلي في الـ traceback. وهناك أسلوبان: «اسأل أولاً» `if key in d:` (LBYL)، و«جرّب وتصرّف» `try: d[key]` (EAFP). في Python الثاني شائع، خصوصاً مع الملفات والشبكة لأن الحال يمكن أن يتغير بين السؤال والتنفيذ.', 'When you catch an error and raise a clearer one: `raise ConfigError("bad port") from e` keeps the original in the traceback. There are two styles: «look before you leap» `if key in d:` (LBYL) and «easier to ask forgiveness» `try: d[key]` (EAFP). Python favours the second, especially with files and the network, because things can change between the check and the action.'),
          ex: 'class ConfigError(Exception):\n    pass\n\ndef read_port(settings):\n    try:\n        return int(settings["PORT"])\n    except (KeyError, ValueError) as e:\n        raise ConfigError("PORT must be set to a number") from e\n\nfor s in [{"PORT": "8080"}, {"PORT": "eighty"}, {}]:\n    try:\n        print(read_port(s))\n    except ConfigError as e:\n        print("config problem:", e, "| caused by", repr(e.__cause__))', run: 1 }
      ],
      practice: [
        B('اكتب `parse_date(text)` تُطلق ValueError برسالة فيها النص الخاطئ إذا لم يكن `YYYY-MM-DD`.', 'Write `parse_date(text)` raising ValueError with the bad text in the message when it is not `YYYY-MM-DD`.'),
        B('أنشئ عائلة أخطاء لمشروع المصاريف: `ExpenseError` وتحتها `BadAmount` و`BadDate`.', 'Make an error family for the expense project: `ExpenseError` with `BadAmount` and `BadDate` under it.'),
        B('اكتب الفحص نفسه مرتين: LBYL وEAFP، وقل أيّهما أوضح هنا.', 'Write the same check twice, LBYL and EAFP, and say which is clearer here.'),
        B('استخدم `raise ... from e` واقرأ الـ traceback الكامل في التيرمنال (الجزء «The above exception was the direct cause»).', 'Use `raise ... from e` and read the full traceback in the terminal (the «The above exception was the direct cause» part).')
      ],
      code: [
        { u: B('التحقق في أول الدالة', 'Validating at the top of a function'), p: 'def transfer(balance: float, amount: float) -> float:\n    if not isinstance(amount, (int, float)):\n        raise TypeError(f"amount must be a number, got {type(amount).__name__}")\n    if amount <= 0:\n        raise ValueError("amount must be positive")\n    if amount > balance:\n        raise ValueError(f"insufficient balance: {balance} < {amount}")\n    return balance - amount\n\nfor amt in [200, -5, 5000, "100"]:\n    try:\n        print(transfer(1000, amt))\n    except (TypeError, ValueError) as e:\n        print(f"{amt!r}: {e}")', run: 1 }
      ],
      words: [
        { t: 'raise', m: B('تُطلق خطأ بنفسك عندما يكون شيء ما خاطئاً', 'throws an error yourself when something is wrong'), ex: 'raise ValueError("empty name")' },
        { t: 'custom exception', m: B('نوع خطأ تنشئه أنت بكلاس يرث Exception', 'an error type you define with a class inheriting Exception'), ex: 'class OutOfStock(Exception): pass' },
        { t: 'exception chaining', m: B('ربط خطأ جديد بالخطأ الأصلي بـ from', 'linking a new error to the original with from'), ex: 'raise ConfigError(...) from e' },
        { t: 'EAFP', m: B('أسلوب «جرّب وتصرّف إذا فشل» بـ try', 'the «try it and handle failure» style with try'), ex: 'try: d[k] except KeyError: ...' },
        { t: 'LBYL', m: B('أسلوب «اسأل أولاً» بـ if قبل التنفيذ', 'the «check first» style with if before acting'), ex: 'if k in d: d[k]' },
        { t: 'error message', m: B('النص الذي يصف الخطأ؛ يجب أن يقول المشكلة والقيمة', 'the text describing an error; it should state the problem and the value'), ex: '"quantity must be positive, got 0"' }
      ],
      read: [{ lib: 'Errors and Exceptions (tutorial)', what: B('اقرأ 8.4 Raising Exceptions و8.5 Exception Chaining و8.6 User-defined Exceptions.', 'Read 8.4 Raising Exceptions, 8.5 Exception Chaining and 8.6 User-defined Exceptions.') }, { lib: 'Python Glossary', what: B('ابحث عن EAFP وLBYL.', 'Look up EAFP and LBYL.') }],
      challenge: B('اكتب `validate_order(order: dict)` تتأكد من 6 أشياء (customer وemail فيه @ وitems غير فارغة وكل qty موجب وكل price رقم وstatus من قائمة مسموحة) وتُطلق `InvalidOrder` برسالة تجمع كل المشاكل مرة واحدة لا الأولى فقط.', 'Write `validate_order(order: dict)` that checks 6 things (customer, an email with @, non-empty items, every qty positive, every price a number, status from an allowed list) and raises `InvalidOrder` with a message listing every problem at once, not only the first.'),
      quiz: [
        { q: B('دالة وصلها مدخل خاطئ، الأفضل:', 'A function gets bad input; the best response:'), o: [B('raise خطأ برسالة واضحة', 'raise an error with a clear message'), B('print وإرجاع None', 'print and return None'), B('تكمل بشكل عادي', 'carry on as usual')], a: 0, why: B('مَن استدعاها يقرر كيف يتصرف.', 'The caller decides what to do.') },
        { q: B('الخطأ الخاص بك يرث من:', 'Your own error class inherits from:'), o: ['Exception', 'Error', B('object فقط', 'object only')], a: 0, why: B('Exception أو أي نوع تحتها.', 'Exception or one of its subclasses.') },
        { q: B('`try: x = d["k"]` بدل `if "k" in d:` هذا أسلوب:', 'Using `try: x = d["k"]` instead of `if "k" in d:` is:'), o: ['EAFP', 'LBYL', 'OOP'], a: 0, why: B('جرّب وتصرّف.', 'Try it and handle failure.') }
      ] },

    { title: B('الـ Debugging: تجد الخطأ', 'Debugging: finding the bug'),
      goal: B('تجد أي bug بطريقة منظمة: تقرأ الـ traceback، وتصغّر المشكلة، وتستخدم print بذكاء، وbreakpoint()، وdebugger الخاص بـ VS Code.', 'Find any bug methodically: read the traceback, shrink the problem, use print wisely, breakpoint(), and the VS Code debugger.'),
      learn: [
        { h: B('طريقة لا تخمين', 'A method, not guessing'),
          p: B('1) اقرأ الـ traceback كله (آخر سطر والسطر الذي في ملفك). 2) كرّر الخطأ بأصغر مدخل ممكن. 3) اسأل: ماذا كنت تتوقع، وماذا حدث؟ 4) اطبع أو أوقف قبل مكان الخطأ وافحص القيم. 5) غيّر شيئاً واحداً فقط واختبر. واشرح المشكلة بصوت عالٍ لأحد (أو لبطة على المكتب) — ستجد الحل وأنت تتكلم.', '1) Read the whole traceback (the last line and the line in your file). 2) Reproduce the bug with the smallest possible input. 3) Ask: what did I expect, and what happened? 4) Print or pause just before the failure and look at the values. 5) Change one thing only, then test. And explain the problem out loud to someone (or a rubber duck on your desk) — you often find the answer while talking.'),
          ex: 'def average(values):\n    total = 0\n    for v in values:\n        total += v\n    return total / len(values)\n\nscores = [80, 95, 70]\nprint(average(scores))\nprint(average([]))      # step 2: the smallest input that breaks it', run: 1, err: 1 },
        { h: B('print بذكاء و`{x=}`', 'Smart printing and `{x=}`'),
          p: B('اطبع القيمة **ونوعها** قبل السطر الذي يتعطل: `print(f"{price=} {type(price)=}")`. كثيراً ما تكون المشكلة أن القيمة نص "120" لا رقماً 120، أو None. احذف هذه الـ prints بعد أن تنتهي (أو حوّلها إلى logging غداً).', 'Print the value **and its type** just before the failing line: `print(f"{price=} {type(price)=}")`. Very often the problem is that the value is the text "120", not the number 120, or None. Remove those prints when done (or turn them into logging tomorrow).'),
          ex: 'row = {"price": "120", "qty": 3}\nprice = row["price"]\nprint(f"{price=} {type(price)=}")\nprint(price * row["qty"])      # "120120120" — the clue!\nprint(float(price) * row["qty"])', run: 1 },
        { h: B('breakpoint() والـ debugger', 'breakpoint() and the debugger'),
          p: B('`breakpoint()` في أي سطر توقف البرنامج هناك وتفتح pdb في التيرمنال: `p x` اطبع، `n` السطر التالي، `s` ادخل داخل الدالة، `c` أكمل، `q` اخرج. في VS Code أسهل: اضغط على يمين رقم السطر لتضع نقطة حمراء، وشغّل بـ F5، وشاهد كل المتغيرات على اليسار، وتقدّم بـ F10 وF11.', '`breakpoint()` on any line pauses the program there and opens pdb in the terminal: `p x` print, `n` next line, `s` step into the function, `c` continue, `q` quit. VS Code is easier: click left of a line number to set a red dot, run with F5, see every variable on the left, and step with F10 and F11.'),
          ex: 'def total(lines):\n    result = 0\n    for price, qty in lines:\n        breakpoint()        # pdb: p price, p qty, n, c\n        result += price * qty\n    return result\n\nprint(total([(10, 2), ("5", 3)]))', show: 1 }
      ],
      practice: [
        B('أصلح `average([])` بطريقتين: تُرجع 0، أو تُطلق ValueError واضحاً — واختر.', 'Fix `average([])` two ways — return 0, or raise a clear ValueError — and choose one.'),
        B('شغّل مثال breakpoint في التيرمنال وجرّب p وn وc.', 'Run the breakpoint example in the terminal and try p, n and c.'),
        B('ضع نقطة توقف في VS Code في لوب وتابع قيمة المتغير في كل لفة بـ F10.', 'Set a breakpoint in VS Code inside a loop and follow a variable on each round with F10.'),
        B('خذ bug حدث لك هذا الأسبوع واكتبه كمثال صغير من 5 سطور يكرره (minimal example).', 'Take a bug you hit this week and write it as a 5-line example that reproduces it (a minimal example).')
      ],
      code: [
        { u: B('3 bugs لتجدها', '3 bugs to find'), p: 'def apply_discount(prices, percent):\n    for i in range(1, len(prices)):          # bug 1\n        prices[i] = prices[i] * percent / 100   # bug 2\n    return prices\n\ndef count_words(text):\n    counts = {}\n    for w in text.split():\n        counts[w] = counts.get(w, 1) + 1      # bug 3\n    return counts\n\nprint(apply_discount([100, 200, 300], 10))\nprint(count_words("a b a"))', run: 1 }
      ],
      words: [
        { t: 'bug', m: B('خطأ في الكود يجعل النتيجة خاطئة أو يجعل البرنامج يفشل', 'a mistake in code that gives wrong results or a crash'), ex: 'range(1, n) skips the first item' },
        { t: 'debugger', m: B('أداة توقف البرنامج وتجعلك ترى قيمه سطراً سطراً', 'a tool that pauses a program so you can inspect it line by line'), ex: 'VS Code F5' },
        { t: 'breakpoint', m: B('نقطة توقف: السطر الذي يتوقف عنده البرنامج', 'a pause point: the line where the program stops'), ex: 'breakpoint()' },
        { t: 'pdb', m: B('الـ debugger الذي يأتي مع Python في التيرمنال', 'the debugger that ships with Python, in the terminal'), ex: '(Pdb) p total' },
        { t: 'step over', m: B('تنفيذ السطر التالي كله بدون أن تدخل داخل الدوال', 'running the next line without going inside functions'), ex: 'F10 / n' },
        { t: 'minimal reproducible example', m: B('أصغر كود يكرر المشكلة، تسأل به أو تصلح انطلاقاً منه', 'the smallest code that shows the problem, to ask about or fix'), ex: 'five lines instead of the whole app' },
        { t: 'rubber duck debugging', m: B('تشرح الكود سطراً سطراً بصوت عالٍ فتجد الخطأ', 'explaining code line by line out loud until you spot the bug'), ex: 'talk it through with a duck' }
      ],
      read: ['lib:pdb — The Python Debugger', { lib: 'Python in Visual Studio Code', what: B('افتح جزء Configure and run the debugger.', 'Open the Configure and run the debugger part.') }],
      challenge: B('جِد وأصلح الـ 3 bugs في «3 bugs لتجدها» بالـ debugger (لا بالتخمين)، واكتب لكل bug: ماذا كنت تتوقع، وماذا حدث، والسبب.', 'Find and fix the 3 bugs in «3 bugs to find» with the debugger (not by guessing), and write for each: what you expected, what happened, and the cause.'),
      quiz: [
        { q: B('أول خطوة عندما يفشل الكود:', 'The first step when code crashes:'), o: [B('تقرأ الـ traceback كله', 'read the whole traceback'), B('تمسح الكود وتبدأ من البداية', 'delete the code and start over'), B('تضع try حوله كله', 'wrap everything in try')], a: 0, why: B('فيه نوع الخطأ والسطر.', 'It has the error type and the line.') },
        { q: B('في pdb الأمر `n` يفعل:', 'In pdb the `n` command:'), o: [B('ينفّذ السطر التالي', 'runs the next line'), B('يخرج', 'quits'), B('يطبع n', 'prints n')], a: 0, why: B('next.', 'next.') },
        { q: B('`"120" * 3` ينتج `"120120120"`. هذا معناه:', '`"120" * 3` gives `"120120120"`. That means:'), o: [B('السعر نص لا رقم', 'the price is text, not a number'), B('يوجد bug في Python', 'Python has a bug'), B('الضرب خاطئ', 'multiplication is wrong')], a: 0, why: B('حوّله إلى float أولاً.', 'Convert it to float first.') }
      ] },

    { title: B('الـ Logging بدل print', 'Logging instead of print'),
      goal: B('تسجّل ما يفعله سكربتك بمستويات (DEBUG وINFO وWARNING وERROR)، في التيرمنال وفي ملف، مع الوقت والمكان، وتسجّل الأخطاء كاملة.', 'Record what your script does with levels (DEBUG, INFO, WARNING, ERROR), in the terminal and in a file, with the time and place, and log errors in full.'),
      learn: [
        { h: B('لماذا logging؟', 'Why logging?'),
          p: B('السكربت الذي يعمل وحده الساعة 3 فجراً لا يرى أحد ما يطبعه بـ print. الـ logging يكتب كل سطر مع الوقت والمستوى، ويمكنك أن تجعله يكتب في ملف، وأن تغيّر مقدار التفاصيل بدون أن تحذف سطوراً. `logging.basicConfig(level=logging.INFO)` ثم `logging.info("...")`.', 'A script running alone at 3 a.m. has nobody reading its prints. Logging writes every line with the time and level, can write to a file, and lets you change how much detail you see without deleting lines. `logging.basicConfig(level=logging.INFO)` then `logging.info("...")`.'),
          ex: 'import logging, sys\nlogging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)-7s %(message)s", datefmt="%H:%M:%S", stream=sys.stdout, force=True)\nlogging.debug("not shown: below INFO")\nlogging.info("starting the report")\nlogging.warning("3 rows had no email")\nlogging.error("could not reach the API")', run: 1 },
        { h: B('المستويات', 'The levels'),
          p: B('`DEBUG` تفاصيل للتصحيح، `INFO` العمل يسير («بعت 42 إيميل»)، `WARNING` شيء غريب لكننا أكملنا، `ERROR` شيء فشل، `CRITICAL` لن يستطيع السكربت أن يكمل. في العمل العادي اجعل المستوى INFO، وعندما تبحث عن مشكلة اجعله DEBUG.', '`DEBUG` is detail for fixing, `INFO` normal progress («sent 42 emails»), `WARNING` something odd but we carried on, `ERROR` something failed, `CRITICAL` the script cannot go on. Run at INFO normally and switch to DEBUG when hunting a problem.'),
          ex: 'import logging, sys\nlogging.basicConfig(level=logging.DEBUG, format="%(levelname)s:%(name)s: %(message)s", stream=sys.stdout, force=True)\nlog = logging.getLogger("invoices")\nfor amount in [1200, 0, -50]:\n    log.debug("checking amount=%s", amount)\n    if amount == 0:\n        log.warning("zero invoice skipped")\n    elif amount < 0:\n        log.error("negative invoice: %s", amount)\n    else:\n        log.info("invoice ok: %s", amount)', run: 1 },
        { h: B('ملف لوج والأخطاء كاملة', 'A log file and full errors'),
          p: B('`filename="app.log"` في basicConfig يكتب في ملف. `log.exception("...")` داخل except يسجّل الرسالة **والـ traceback كاملاً** — أهم سطر في أي سكربت أتمتة. و`getLogger(__name__)` في كل موديول يوضح من أين جاء السطر.', '`filename="app.log"` in basicConfig writes to a file. `log.exception("...")` inside an except records the message **and the full traceback** — the most important line in any automation script. `getLogger(__name__)` in each module shows where a line came from.'),
          ex: 'import logging, sys\nlogging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s", stream=sys.stdout, force=True)\nlog = logging.getLogger("sync")\n\ndef sync(order):\n    return 100 / order["qty"]\n\nfor order in [{"id": 1, "qty": 4}, {"id": 2, "qty": 0}]:\n    try:\n        sync(order)\n        log.info("order %s synced", order["id"])\n    except Exception:\n        log.exception("order %s failed", order["id"])', run: 1 }
      ],
      practice: [
        B('حوّل كل أوامر print في سكربت قديم إلى logging بمستويات مناسبة.', 'Turn every print in an old script into logging at suitable levels.'),
        B('اجعل اللوج يُكتب في `app.log` وفي التيرمنال معاً (اثنان من handlers).', 'Write the log to `app.log` and the terminal at the same time (two handlers).'),
        B('أحدث خطأ داخل try وسجّله بـ `log.exception` وافتح ملف اللوج وشاهد الـ traceback.', 'Cause an error inside try, record it with `log.exception`, then open the log file and see the traceback.'),
        B('غيّر المستوى من INFO إلى DEBUG بمتغير بيئة `LOG_LEVEL` بدون أن تعدّل الكود.', 'Switch the level from INFO to DEBUG with a `LOG_LEVEL` environment variable without editing the code.')
      ],
      code: [
        { u: B('إعداد لوج لأي سكربت', 'A logging setup for any script'), p: 'import logging, os\n\ndef setup_logging(name: str = "app") -> logging.Logger:\n    level = os.environ.get("LOG_LEVEL", "INFO").upper()\n    fmt = logging.Formatter("%(asctime)s %(levelname)-7s %(name)s: %(message)s")\n    log = logging.getLogger(name)\n    log.setLevel(level)\n    for handler in (logging.StreamHandler(), logging.FileHandler(f"{name}.log", encoding="utf-8")):\n        handler.setFormatter(fmt)\n        log.addHandler(handler)\n    return log\n\nlog = setup_logging("invoice-bot")\nlog.info("ready")' }
      ],
      words: [
        { t: 'logging', m: B('تسجيل أحداث البرنامج مع الوقت والمستوى بدل print', 'recording a program’s events with time and level instead of print'), ex: 'logging.info("sent 42 emails")' },
        { t: 'log level', m: B('درجة أهمية السطر: DEBUG حتى CRITICAL', 'how important a line is: DEBUG up to CRITICAL'), ex: 'logging.WARNING' },
        { t: 'logger', m: B('كائن يسجّل باسم معيّن', 'an object that logs under a given name'), ex: 'logging.getLogger(__name__)' },
        { t: 'handler', m: B('المكان الذي يذهب إليه اللوج: شاشة أو ملف', 'where log lines go: the screen or a file'), ex: 'logging.FileHandler("app.log")' },
        { t: 'log file', m: B('ملف يُكتب فيه سجل البرنامج', 'a file the program writes its log into'), ex: 'app.log' },
        { t: 'log.exception', m: B('تسجّل رسالة خطأ ومعها الـ traceback كاملاً', 'logs an error message with the full traceback'), ex: 'except Exception: log.exception("failed")' }
      ],
      read: [{ lib: 'logging HOWTO', what: B('اقرأ Basic Logging Tutorial كله.', 'Read the whole Basic Logging Tutorial.') }, { lib: 'Real Python Tutorials', what: B('ابحث عن «logging in python».', 'Search for «logging in python».') }],
      challenge: B('اكتب سكربت «معالجة طلبات» يمر على 10 طلبات (منها 3 بمشاكل مختلفة)، ويسجّل INFO لكل نجاح، وWARNING للأشياء الغريبة، وexception للفشل، وفي النهاية سطر INFO بالملخص (كم نجح وكم فشل). اللوج في ملف وفي التيرمنال.', 'Write an «order processing» script that loops over 10 orders (3 with different problems), logging INFO for each success, WARNING for odd things and an exception for failures, ending with an INFO summary line (how many succeeded and failed). Log to a file and the terminal.'),
      quiz: [
        { q: B('سطر «فيه 3 صفوف ملهاش إيميل بس كمّلنا» مستواه:', 'A line «3 rows had no email but we carried on» is level:'), o: ['WARNING', 'ERROR', 'DEBUG'], a: 0, why: B('غريب لكنه ليس فشلاً.', 'Odd, but not a failure.') },
        { q: B('`log.exception` فرقها عن `log.error`:', 'How `log.exception` differs from `log.error`:'), o: [B('تضيف الـ traceback كاملاً', 'it adds the full traceback'), B('أسرع', 'it is faster'), B('لا يوجد فرق', 'no difference')], a: 0, why: B('استخدمها داخل except.', 'Use it inside except.') },
        { q: B('المستوى INFO، سطر `log.debug(...)`:', 'At level INFO, a `log.debug(...)` line:'), o: [B('لا يظهر', 'is not shown'), B('يظهر', 'is shown'), B('يُظهر خطأً', 'raises an error')], a: 0, why: B('DEBUG أقل من INFO.', 'DEBUG is below INFO.') }
      ] },

    { title: B('سكربتات متينة', 'Robust scripts'),
      goal: B('تكتب سكربت أتمتة يتحمل الفشل: يعيد المحاولة بانتظار متزايد، وينظّف بعده بـ with، ويخرج بالكود الصحيح، ويتعامل مع Ctrl+C بلطف.', 'Write an automation script that survives failure: retries with growing waits, cleans up with with, exits with the right code, and handles Ctrl+C politely.'),
      learn: [
        { h: B('إعادة المحاولة بانتظار متزايد', 'Retries with exponential backoff'),
          p: B('الشبكة والـ APIs تفشل أحياناً لثوانٍ. الحل: جرّب مرة أخرى بعد 1 ثانية، ثم 2، ثم 4 (backoff)، ومعها بعض العشوائية (jitter) حتى لا يعود مليون سكربت في اللحظة نفسها. وحدد أقصى عدد للمحاولات، وأعد المحاولة للأخطاء المؤقتة فقط (timeout و429 و503)، لا لـ 401 مثلاً.', 'Networks and APIs fail for a few seconds now and then. The fix: retry after 1 second, then 2, then 4 (backoff), with a little randomness (jitter) so a million scripts do not come back at the same instant. Cap the number of attempts, and retry only temporary errors (timeouts, 429, 503), never a 401, for example.'),
          ex: 'import random, time\nrandom.seed(5)\n\nclass TemporaryError(Exception):\n    pass\n\ndef call_api():\n    if random.random() < 0.7:\n        raise TemporaryError("503 Service Unavailable")\n    return {"ok": True}\n\ndef with_retry(func, attempts=5, base=0.1):\n    for n in range(1, attempts + 1):\n        try:\n            return func()\n        except TemporaryError as e:\n            if n == attempts:\n                raise\n            wait = base * 2 ** (n - 1) + random.uniform(0, base)\n            print(f"attempt {n} failed ({e}); waiting {wait:.2f}s")\n            time.sleep(wait)\n\nprint(with_retry(call_api))', run: 1 },
        { h: B('with: نظّف بعدك دائماً', 'with: always clean up'),
          p: B('`with open("f.txt") as f:` يغلق الملف تلقائياً حتى لو حدث خطأ في المنتصف. أي شيء يُفتح ويُغلق (ملف، اتصال قاعدة بيانات، قفل) يُستخدم مع with. ويمكنك أن تنشئ واحداً بنفسك بـ `contextlib.contextmanager` — مثل مؤقت يقيس أي block.', '`with open("f.txt") as f:` closes the file by itself even if an error happens midway. Anything opened and closed (a file, a database connection, a lock) goes in a with. You can make your own with `contextlib.contextmanager` — like a timer for any block.'),
          ex: 'import time\nfrom contextlib import contextmanager\n\n@contextmanager\ndef timer(label):\n    start = time.perf_counter()\n    try:\n        yield\n    finally:\n        print(f"{label}: {time.perf_counter() - start:.3f}s")\n\nwith timer("build list"):\n    data = [n * n for n in range(300_000)]\ntry:\n    with timer("failing block"):\n        1 / 0\nexcept ZeroDivisionError:\n    print("error handled, and the timer still printed")', run: 1 },
        { h: B('كود الخروج وCtrl+C', 'Exit codes and Ctrl+C'),
          p: B('السكربت الذي ينتهي بنجاح يخرج بـ 0، والذي فشل برقم آخر: `sys.exit(1)`. هذا ما يراه cron وTask Scheduler وGitHub Actions وn8n (Execute Command) ليعرفوا هل نجح أم لا. و`except KeyboardInterrupt:` في main يجعلك تغلق بلطف عندما يضغط المستخدم Ctrl+C (تحفظ ما اكتمل وتخرج).', 'A script that ends well exits with 0, and a failed one with another number: `sys.exit(1)`. That is what cron, Task Scheduler, GitHub Actions and n8n (Execute Command) look at to know whether it worked. `except KeyboardInterrupt:` in main lets you stop politely when the user presses Ctrl+C (save what is done and exit).'),
          ex: 'import sys, logging\n\nlog = logging.getLogger("job")\n\ndef run() -> int:\n    done = 0\n    try:\n        for i in range(3):\n            done += 1\n        return 0\n    except KeyboardInterrupt:\n        log.warning("stopped by user after %s items", done)\n        return 130\n    except Exception:\n        log.exception("job failed")\n        return 1\n\nif __name__ == "__main__":\n    code = run()\n    print("exit code", code)\n    sys.exit(code)', run: 1 }
      ],
      practice: [
        B('استخدم `with_retry` على دالة تفشل عشوائياً واطبع عدد المحاولات.', 'Use `with_retry` on a randomly failing function and print the number of attempts.'),
        B('أنشئ context manager يطبع «بداية» و«نهاية» حول أي block حتى لو حدث خطأ.', 'Make a context manager that prints «start» and «end» around any block, even when an error happens.'),
        B('شغّل سكربت يخرج بـ `sys.exit(2)` واعرض الكود في التيرمنال (`$LASTEXITCODE` أو `echo $?`).', 'Run a script that exits with `sys.exit(2)` and show the code in the terminal (`$LASTEXITCODE` or `echo $?`).'),
        B('أنشئ لوب طويلاً فيه `time.sleep` وأوقفه بـ Ctrl+C، واجعله يطبع «اتحفظ X عنصر» قبل أن يخرج.', 'Write a long loop with `time.sleep`, stop it with Ctrl+C, and make it print «saved X items» before exiting.')
      ],
      code: [
        { u: B('هيكل سكربت أتمتة متين', 'The skeleton of a robust automation script'), p: '"""nightly_sync.py — run by cron / Task Scheduler."""\nimport logging, sys\n\nlog = logging.getLogger("nightly_sync")\n\ndef main() -> int:\n    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s",\n                        handlers=[logging.FileHandler("nightly_sync.log", encoding="utf-8"), logging.StreamHandler()])\n    log.info("start")\n    try:\n        # 1. fetch  2. transform  3. save  (each in its own function)\n        log.info("done")\n        return 0\n    except KeyboardInterrupt:\n        log.warning("interrupted")\n        return 130\n    except Exception:\n        log.exception("failed")\n        return 1\n\nif __name__ == "__main__":\n    sys.exit(main())' }
      ],
      words: [
        { t: 'retry', m: B('إعادة محاولة عملية فشلت لسبب مؤقت', 'trying a failed operation again after a temporary error'), ex: 'retry on 503 and timeouts' },
        { t: 'exponential backoff', m: B('الانتظار يتضاعف بين المحاولات: 1 ثم 2 ثم 4', 'the wait doubles between attempts: 1, then 2, then 4'), ex: 'wait = base * 2 ** n' },
        { t: 'jitter', m: B('بعض العشوائية تُضاف إلى الانتظار', 'a little randomness added to the wait'), ex: '+ random.uniform(0, 1)' },
        { t: 'context manager', m: B('شيء يُستخدم مع with وينظّف بعده تلقائياً', 'something used with with that cleans up after itself'), ex: 'with open(path) as f:' },
        { t: 'exit code', m: B('الرقم الذي يخرج به البرنامج: 0 نجاح وغيره فشل', 'the number a program exits with: 0 success, anything else failure'), ex: 'sys.exit(1)' },
        { t: 'KeyboardInterrupt', m: B('الخطأ الذي يحدث عندما تضغط Ctrl+C', 'the error raised when you press Ctrl+C'), ex: 'except KeyboardInterrupt:' },
        { t: 'transient error', m: B('خطأ مؤقت يزول وحده إذا انتظرت وجربت مرة أخرى', 'a temporary error that goes away if you wait and retry'), ex: '429 Too Many Requests' }
      ],
      read: [{ lib: 'Python Tutorial (python.org)', what: B('اقرأ 8.8 Predefined Clean-up Actions.', 'Read 8.8 Predefined Clean-up Actions.') }, { lib: 'The Python Standard Library', what: B('افتح contextlib واقرأ @contextmanager.', 'Open contextlib and read @contextmanager.') }],
      challenge: B('اكتب decorator اسمه `@retry(attempts=4, on=(TimeoutError, ConnectionError))` بانتظار متزايد وjitter ويسجّل كل محاولة بالـ logging، ويُطلق آخر خطأ إذا فشلت كل المحاولات. اختبره على دالة وهمية.', 'Write a decorator `@retry(attempts=4, on=(TimeoutError, ConnectionError))` with backoff and jitter that logs each attempt and re-raises the last error when every attempt fails. Test it on a fake function.'),
      quiz: [
        { q: B('أيّ خطأ تعيد المحاولة عليه؟', 'Which error is worth retrying?'), o: [B('503 أو timeout', '503 or a timeout'), B('401 مفتاح خاطئ', '401 wrong key'), B('400 بيانات خاطئة', '400 bad data')], a: 0, why: B('المؤقت فقط؛ الباقي سيفشل مرة أخرى.', 'Only temporary ones; the rest will just fail again.') },
        { q: B('`with open(...)` ميزتها:', 'The benefit of `with open(...)`:'), o: [B('يُغلق الملف حتى لو حدث خطأ', 'the file closes even if an error happens'), B('أسرع في القراءة', 'faster reading'), B('تقرأ الملف كله', 'it reads the whole file')], a: 0, why: B('context manager.', 'A context manager.') },
        { q: B('سكربت فشل المفروض أن يخرج بـ:', 'A failed script should exit with:'), o: [B('رقم غير الصفر', 'a non-zero number'), '0', B('بدون كود', 'no code at all')], a: 0, why: B('حتى تعرف الجدولة أنه فشل.', 'So the scheduler knows it failed.') }
      ] },

    { title: B('مراجعة ومشروع واختبار الأسبوع', 'Review, project and weekly test'),
      goal: B('تحوّل مشروعاً إلى سكربت يعمل وحده بدون أن يفشل ويسجّل كل شيء، وتجتاز الاختبار فيُفتح امتحان الشهر.', 'Turn a project into a script that runs alone without crashing and logs everything, pass the test, and open the month exam.'),
      review: [
        B('try/except بنوع محدد، وelse وfinally، ولا تبتلع الأخطاء.', 'try/except with specific types, else and finally, and never swallowing errors.'),
        B('raise برسالة واضحة، وأخطاؤك الخاصة، وfrom، وEAFP وLBYL.', 'raise with a clear message, your own errors, from, and EAFP and LBYL.'),
        B('الـ debugging: الطريقة، و`{x=}`، وbreakpoint، وdebugger الخاص بـ VS Code.', 'Debugging: the method, `{x=}`, breakpoint and the VS Code debugger.'),
        B('logging بالمستويات والملفات وlog.exception.', 'logging with levels, files and log.exception.'),
        B('retry وbackoff وwith وكود الخروج وCtrl+C.', 'Retries, backoff, with, exit codes and Ctrl+C.')
      ],
      project: B('**متتبع المصاريف المتين** (من أسبوع 6): أضف أخطاء خاصة (`BadAmount` و`BadDate`) تُطلقها دوال الـ parse ولا تُلتقط إلا في main، وlogging إلى ملف `expenses.log` (INFO لكل عملية، WARNING للمدخلات الخاطئة، exception لأي شيء غير متوقع)، و`with timer(...)` حول تقرير by-cat، وخروج بلطف على Ctrl+C بكود 130، و`LOG_LEVEL` من البيئة. اكتب 5 tests جديدة بـ assert تتأكد أن الأخطاء الصحيحة تُطلق (`try: ... except BadDate: pass else: assert False`).', '**The robust expense tracker** (from week 6): add your own errors (`BadAmount` and `BadDate`) raised by the parse functions and caught only in main, logging to `expenses.log` (INFO for each action, WARNING for bad input, an exception for anything unexpected), `with timer(...)` around the by-cat report, a polite Ctrl+C exit with code 130, and `LOG_LEVEL` from the environment. Write 5 new assert tests checking the right errors are raised (`try: ... except BadDate: pass else: assert False`).'),
      test: [
        { q: B('ناتج `try: int("x")` `except ValueError: print("A")` `finally: print("B")`:', 'Output of `try: int("x")` `except ValueError: print("A")` `finally: print("B")`:'), o: ['A B', 'B', 'A'], a: 0, why: B('except ثم finally.', 'except, then finally.') },
        { q: B('`{}["k"]` يُطلق:', '`{}["k"]` raises:'), o: ['KeyError', 'IndexError', 'ValueError'], a: 0, why: B('مفتاح غير موجود.', 'A missing key.') },
        { q: B('`[1][3]` يُطلق:', '`[1][3]` raises:'), o: ['IndexError', 'KeyError', 'TypeError'], a: 0, why: B('فهرس خارج القائمة.', 'An index outside the list.') },
        { q: B('لكي تُطلق خطأ بنفسك:', 'To throw an error yourself:'), o: ['raise ValueError("...")', 'throw ValueError("...")', 'error("...")'], a: 0, why: B('raise في Python.', 'raise in Python.') },
        { q: B('`class AppError(Exception): pass` هذا:', '`class AppError(Exception): pass` is:'), o: [B('خطأ خاص بك', 'your own error type'), B('دالة', 'a function'), B('موديول', 'a module')], a: 0, why: B('كلاس يرث Exception.', 'A class inheriting Exception.') },
        { q: B('في pdb لكي تطبع قيمة x:', 'In pdb, to print x:'), o: ['p x', 'n x', 'c x'], a: 0, why: B('p = print.', 'p = print.') },
        { q: B('المستوى الافتراضي لـ logging إذا لم تضبطه:', 'logging’s default level when not configured:'), o: ['WARNING', 'INFO', 'DEBUG'], a: 0, why: B('لذلك لا يظهر info بدون basicConfig.', 'That is why info does not show without basicConfig.') },
        { q: B('أفضل مكان لـ `log.exception`:', 'The best place for `log.exception`:'), o: [B('داخل except', 'inside an except'), B('أول الملف', 'at the top of the file'), B('داخل finally دائماً', 'always inside finally')], a: 0, why: B('لكي يكون هناك خطأ يُسجَّل.', 'So there is an error to record.') },
        { q: B('انتظار 1 ثم 2 ثم 4 ثوانٍ اسمه:', 'Waiting 1, then 2, then 4 seconds is called:'), o: ['exponential backoff', 'jitter', 'timeout'], a: 0, why: B('يتضاعف.', 'It doubles.') },
        { q: B('سكربت انتهى بنجاح يخرج بـ:', 'A script that succeeded exits with:'), o: ['0', '1', '130'], a: 0, why: B('صفر = نجاح.', 'Zero means success.') },
        { q: B('`raise NewError(...) from e` فائدتها:', 'What `raise NewError(...) from e` is for:'), o: [B('تحفظ الخطأ الأصلي كسبب', 'keeps the original error as the cause'), B('تحذف الخطأ القديم', 'deletes the old error'), B('تعيد المحاولة', 'retries')], a: 0, why: B('exception chaining.', 'Exception chaining.') },
        { q: B('`def average(v): return sum(v) / len(v)` — `average([])` يُطلق:', '`def average(v): return sum(v) / len(v)` — `average([])` raises:'), o: ['ZeroDivisionError', 'IndexError', 'ValueError'], a: 0, why: B('القسمة على len = 0.', 'Dividing by len, which is 0.') }
      ] }
  ]
};
