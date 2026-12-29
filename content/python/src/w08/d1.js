// Python week 8, day 1 — exceptions: try/except/else/finally, choosing the type, never swallowing. Checked 2026-12-29 on Python 3.14
// and docs.python.org/3/tutorial/errors.html (PEP 758: "except A, B:" without brackets works from 3.14).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('`try` و`except`: الخطأ المتوقع', '`try` and `except`: the error you expect'),
  goal: B('تمسك الخطأ الذي تتوقعه وتكمل العمل، وتعرف متى تستعمل `else` و`finally`، ولا تخفي خطأً حقيقياً في كودك أبداً.',
    'Catch the error you expect and carry on, know when to use `else` and `finally`, and never hide a real mistake in your code.'),
  learn: [
    L(B('خطأ واحد يوقف كل شيء', 'One error stops everything'),
      B('عندك 500 سطر، والسطر 37 فيه `abc` بدلاً من عدد. `int("abc")` ترفع **استثناء** نوعه `ValueError`، فيتوقف البرنامج ولا تعمل السطور الباقية.\n\n`try` تعني: جرّب هذا. و`except ValueError` تعني: إذا حدث هذا النوع بالذات فافعل كذا وأكمل. و`as e` تعطيك الخطأ نفسه، ومنه رسالته.\n\nالأسماء التي تعرفها من رسائل الخطأ هي نفسها التي تمسكها: `ValueError` و`KeyError` و`ZeroDivisionError` و`FileNotFoundError`.',
        'You have 500 lines, and line 37 holds `abc` in place of a number. `int("abc")` raises an **exception** of the type `ValueError`, so the program stops and the remaining lines never run.\n\n`try` means: try this. `except ValueError` means: if exactly this type happens, do this and go on. `as e` gives you the error itself, with its message.\n\nThe names you know from error messages are the ones you catch: `ValueError`, `KeyError`, `ZeroDivisionError` and `FileNotFoundError`.'),
      `lines = ["42", "7", "abc", "", "15"]
total = 0
bad = []

for number, text in enumerate(lines, 1):
    try:
        total += int(text)
    except ValueError as e:
        bad.append(number)
        print(f"line {number} skipped: {e}")

print("total:", total, "| bad lines:", bad)`, null, { run: 1 }),
    L(B('ضع أقل كود ممكن داخل `try`', 'Put as little as possible inside `try`'),
      B('كل سطر داخل `try` قد يرفع الخطأ نفسه لسبب آخر، فتخطئ في معرفة السبب. ضع السطر الذي تتوقع منه الخطأ وحده.\n\nوما يعتمد على نجاحه يوضع في `else`: يعمل إذا لم يحدث خطأ.\n\nتستطيع كتابة أكثر من `except`، لكل نوع علاجه، أو نوعين معاً: `except (KeyError, TypeError):`. وتفحصها بايثون من أعلى إلى أسفل وتأخذ أول ما يناسب.',
        'Each line inside `try` may raise the same error for another reason, and then you get the cause wrong. Put in only the line from which you expect the error.\n\nWhat depends on its success goes in `else`, which runs when no error happened.\n\nYou may write several `except` parts, each type with its own cure, or two types together: `except (KeyError, TypeError):`. Python checks them from top to bottom and takes the first that fits.'),
      `prices = {"pen": "7.5", "bag": "a lot", "box": "12"}

def line_total(name: str, qty: int) -> float | None:
    try:
        price = float(prices[name])
    except KeyError:
        print(f"{name}: not in the price list")
    except ValueError:
        print(f"{name}: the price {prices[name]!r} is not a number")
    else:
        return price * qty          # only when both steps worked
    return None

for name in ["pen", "cup", "bag", "box"]:
    print(name, line_total(name, 2))`, null, { run: 1 }),
    L(B('`finally`: يعمل في كل الحالات', '`finally`: it runs in every case'),
      B('`finally` يعمل بعد `try` مهما حدث: نجح، أو فشل، أو خرجت الدالة بـ `return`، أو ظهر خطأ لم تمسكه. مكانه لأعمال التنظيف: أغلق الاتصال، واحذف الملف المؤقت، واكتب وقت الانتهاء.\n\nالترتيب الكامل: `try` ثم `except` ثم `else` ثم `finally`. ولا يلزم أن تكتبها كلها.\n\nولا تكتب `return` داخل `finally`، لأنه يبتلع الخطأ الذي كان في الطريق. وبايثون 3.14 تعرض تحذيراً عند ذلك.',
        '`finally` runs after `try` whatever happened: it worked, it failed, the function left with `return`, or an error came that you did not catch. It is the place for cleaning up: close the connection, delete the temporary file, write the end time.\n\nThe full order is `try`, `except`, `else`, `finally`. You need not write all of them.\n\nDo not write `return` inside `finally`, because it swallows the error that was on its way. Python 3.14 shows a warning for it.'),
      `def divide(a, b):
    print("open")
    try:
        result = a / b
    except ZeroDivisionError:
        print("cannot divide by zero")
        return None
    else:
        print("worked")
        return result
    finally:
        print("close")

print(divide(10, 4))
print(divide(1, 0))
print(divide("10", 4))         # TypeError is not caught, but "close" still runs`, null, { run: 1, err: 1 }),
    L(B('لا تمسك كل شيء', 'Do not catch everything'),
      B('`except:` وحدها، أو `except Exception: pass`، تبتلع كل خطأ، ومنه أخطاؤك أنت: اسم متغير مكتوب خطأ مثلاً. البرنامج يكمل، والأرقام خاطئة، ولا أحد يعرف.\n\nالخطأ الظاهر يكلفك دقيقة. والخطأ المخفي يكلفك شهراً من تقارير خاطئة.\n\nمكان واحد يجوز فيه `except Exception`: أعلى البرنامج أو حول كل عنصر في مهمة طويلة، بشرط أن **تسجل الخطأ كاملاً** وتعدّه. سترى طريقة التسجيل في اليوم الرابع.',
        'A bare `except:`, or `except Exception: pass`, swallows every error, your own mistakes included: a misspelled variable name, for example. The program goes on, the numbers are wrong and nobody knows.\n\nAn error you can see costs you a minute. A hidden one costs you a month of wrong reports.\n\nThere is one place where `except Exception` is acceptable: at the top of the program, or around each item of a long job, provided that you **record the whole error** and count it. Day four shows how to record.'),
      `prices = {"pen": 7.5}

def price_bad(item):
    try:
        return prices[itme]             # a typing mistake: itme
    except Exception:
        return 0                        # hides it

def price_good(item):
    try:
        return prices[item]
    except KeyError:
        return None                     # only "not in the list"

print("bad :", price_bad("pen"))        # 0? the pen costs 7.5!
print("good:", price_good("pen"), price_good("cup"))`, null, { run: 1 }),
    L(B('أنواع الأخطاء عائلات', 'Error types are families'),
      B('`except LookupError` تمسك `KeyError` و`IndexError` معاً، لأنهما من عائلتها. و`OSError` أم أخطاء الملفات والشبكة: `FileNotFoundError` و`PermissionError` و`ConnectionError`. و`Exception` أم كل ما سبق.\n\nلذلك اكتب **الأخص أولاً**: إذا وضعت `except OSError` فوق `except FileNotFoundError` فلن يعمل الثاني أبداً.\n\nوخارج هذه العائلة شيئان عن قصد: `KeyboardInterrupt` حين يضغط المستخدم `Ctrl+C`، و`SystemExit` من `sys.exit`. و`except:` الفارغة تمسكهما أيضاً، فلا يستطيع المستخدم إيقاف برنامجك. هذا سبب آخر لتجنبها.',
        '`except LookupError` catches both `KeyError` and `IndexError`, because they are of its family. `OSError` is the mother of file and network errors: `FileNotFoundError`, `PermissionError`, `ConnectionError`. `Exception` is the mother of all these.\n\nSo write the **most specific first**: if you put `except OSError` above `except FileNotFoundError`, the second never runs.\n\nTwo things are outside this family on purpose: `KeyboardInterrupt`, when the user presses `Ctrl+C`, and `SystemExit`, from `sys.exit`. An empty `except:` catches these as well, so the user cannot stop your program. That is another reason to avoid it.'),
      `def pick(data, key):
    try:
        return data[key]
    except LookupError as e:                  # KeyError and IndexError
        return f"nothing there ({type(e).__name__})"

print(pick({"a": 1}, "b"))
print(pick([10, 20], 5))

print(issubclass(KeyError, LookupError), issubclass(FileNotFoundError, OSError))
print(issubclass(KeyboardInterrupt, Exception))
print([c.__name__ for c in FileNotFoundError.__mro__])`, null, { run: 1 })
  ],
  practice: [
    P('شغّل المثال الأول دون `try` وانظر أين يتوقف وما الذي لم يُحسب.', 'Run the first example without the `try` and see where it stops and what was not added.', 'يتوقف عند السطر الثالث، ولا يصل إلى 15.', 'It stops at the third line and never reaches 15.'),
    P('اكتب `ask_number(texts)` تأخذ قائمة إجابات وتعيد أول واحدة تصلح عدداً، أو `None`.', 'Write `ask_number(texts)` that takes a list of answers and returns the first that works as a number, or `None`.', 'حلقة فيها `try` و`except ValueError: continue`.', 'A loop with a `try` and `except ValueError: continue`.'),
    P('اكتب دالة فيها `try` و`except` و`else` و`finally`، وكل واحد يطبع اسمه. شغّلها مع خطأ وبدونه.', 'Write a function with `try`, `except`, `else` and `finally`, each printing its name. Run it with and without an error.', 'بدون خطأ: `try` ثم `else` ثم `finally`. ومع خطأ: `try` ثم `except` ثم `finally`.', 'With no error: `try`, `else`, `finally`. With one: `try`, `except`, `finally`.'),
    P('ابحث في برامجك السابقة عن كل فحص `isdigit` واسأل: هل `try` أوضح هنا؟', 'Look in your earlier programs for each `isdigit` check and ask: is `try` clearer here?', '`isdigit` ترفض `-5` و`4.5`، و`float` مع `try` تقبلهما.', '`isdigit` refuses `-5` and `4.5`, and `float` with `try` accepts them.'),
    P('اكتب `except Exception: pass` حول كود فيه اسم مكتوب خطأ، وراقب كيف يختفي الخطأ.', 'Put `except Exception: pass` around code with a misspelled name and watch the mistake disappear.', 'لا رسالة ولا نتيجة صحيحة. تذكر هذا الشعور.', 'No message and no right result. Remember the feeling.'),
    P('اطبع `FileNotFoundError.__mro__` و`ValueError.__mro__` وارسم العائلتين.', 'Print `FileNotFoundError.__mro__` and `ValueError.__mro__` and draw the two families.', 'تلتقيان عند `Exception`.', 'They meet at `Exception`.')
  ],
  drills: [
    D(B('اكتب `to_float(text, default=0.0)` تعيد العدد، أو القيمة المبدئية إذا لم يصلح النص.', 'Write `to_float(text, default=0.0)` that returns the number, or the default when the text does not work.'),
      'def to_float(text, default=0.0):\n    return float(text)\n', { test: 'assert to_float("4.5") == 4.5\nassert to_float("abc") == 0.0\nassert to_float("", default=-1) == -1\nassert to_float("-3") == -3.0' },
      [B('أي خطأ ترفعه `float("abc")`؟', 'Which error does `float("abc")` raise?'), B('`except ValueError: return default`', '`except ValueError: return default`')],
      'def to_float(text, default=0.0):\n    try:\n        return float(text)\n    except ValueError:\n        return default\n'),
    D(B('اكتب `clean_total(texts)` تعيد `(المجموع، عدد السطور الخاطئة)` دون أن تتوقف.', 'Write `clean_total(texts)` that returns `(the total, the number of bad lines)` without stopping.'),
      'def clean_total(texts):\n    return sum(int(t) for t in texts), 0\n', { test: 'assert clean_total(["1", "x", "3", ""]) == (4, 2), str(clean_total(["1", "x", "3", ""]))\nassert clean_total([]) == (0, 0)\nassert clean_total(["5"]) == (5, 0)' },
      [B('`try` داخل الحلقة وليس حولها.', 'The `try` goes inside the loop and not around it.'), B('زد العداد في `except`.', 'Raise the counter in `except`.')],
      'def clean_total(texts):\n    total = bad = 0\n    for text in texts:\n        try:\n            total += int(text)\n        except ValueError:\n            bad += 1\n    return total, bad\n'),
    D(B('هذه الدالة تخفي خطأً في كودها. أصلح الاسم، واجعلها تمسك `KeyError` فقط.', 'This function hides a mistake in its own code. Repair the name and make it catch only `KeyError`.'),
      'stock = {"pen": 3}\n\ndef left(item):\n    try:\n        return stok[item]\n    except Exception:\n        return 0\n', { test: 'assert left("pen") == 3, "left(pen) gave " + str(left("pen"))\nassert left("cup") == 0\ntry:\n    left(["a list"])\nexcept TypeError:\n    pass\nelse:\n    raise AssertionError("a TypeError must not be hidden")' },
      [B('احذف `except` مؤقتاً لترى الخطأ الحقيقي.', 'Take the `except` away for a moment to see the real error.'), B('الاسم `stock`، والنوع `except KeyError`.', 'The name is `stock`, and the type is `except KeyError`.')],
      'stock = {"pen": 3}\n\ndef left(item):\n    try:\n        return stock[item]\n    except KeyError:\n        return 0\n'),
    D(B('اكتب `run_all(jobs)`: `jobs` قائمة دوال. شغّل كل واحدة، وأعد قائمة فيها ناتجها أو اسم نوع الخطأ.', 'Write `run_all(jobs)`: `jobs` is a list of functions. Run each one and return a list with its result, or the name of the error type.'),
      'def run_all(jobs):\n    return [job() for job in jobs]\n', { test: 'got = run_all([lambda: 5, lambda: 1 / 0, lambda: int("x"), lambda: "ok"])\nassert got == [5, "ZeroDivisionError", "ValueError", "ok"], str(got)' },
      [B('هنا يجوز `except Exception as e`، لأنك تسجل كل خطأ.', 'Here `except Exception as e` is fine, because you record every error.'), B('`type(e).__name__` يعطي اسم النوع.', '`type(e).__name__` gives the name of the type.')],
      'def run_all(jobs):\n    results = []\n    for job in jobs:\n        try:\n            results.append(job())\n        except Exception as e:\n            results.append(type(e).__name__)\n    return results\n'),
    D(B('أضف إلى `steps` الكلمة `"close"` في كل الحالات، حتى إذا فشلت القسمة ووصل الخطأ إلى من استدعى الدالة.', 'Add the word `"close"` to `steps` in every case, even when the division fails and the error reaches the caller.'),
      'steps = []\n\ndef share(total, people):\n    steps.append("open")\n    result = total / people\n    steps.append("close")\n    return result\n', { test: 'assert share(10, 2) == 5\nassert steps == ["open", "close"]\ntry:\n    share(10, 0)\nexcept ZeroDivisionError:\n    pass\nelse:\n    raise AssertionError("the error must still reach the caller")\nassert steps == ["open", "close"] * 2, str(steps)' },
      [B('لا تحتاج إلى `except` هنا.', 'You need no `except` here.'), B('`try:` ثم `finally:` فقط.', 'Only `try:` and `finally:`.')],
      'steps = []\n\ndef share(total, people):\n    steps.append("open")\n    try:\n        return total / people\n    finally:\n        steps.append("close")\n')
  ],
  code: [
    C(B('اقرأ بيانات فوضوية وأخبر بما حدث', 'Read messy data and say what happened'),
      `raw = """Sara,120.50
Omar,ten
Huda
Ali,80"""

good, problems = [], []
for number, line in enumerate(raw.splitlines(), 1):
    try:
        name, amount = line.split(",")
        good.append((name, float(amount)))
    except ValueError as e:
        problems.append(f"line {number} {line!r}: {e}")

print(good)
print(f"{len(good)} good, {len(problems)} with problems")
for problem in problems:
    print(" ", problem)`),
    C(B('اسأل حتى تأتي إجابة سليمة', 'Ask until a good answer comes'),
      `def ask_int(prompt: str, low: int, high: int) -> int:
    """Keep asking until the answer is a whole number in range."""
    while True:
        text = input(prompt)
        try:
            number = int(text)
        except ValueError:
            print(f"{text!r} is not a whole number")
            continue
        if low <= number <= high:
            return number
        print(f"It must be from {low} to {high}")

print("You chose", ask_int("1 to 5: ", 1, 5))`, { run: 1, stdin: 'two\n9\n3\n' })
  ],
  words: [
    W('exception', 'خطأ يحدث أثناء التشغيل ويمكن إمساكه', 'an error that happens while running and can be caught', 'ValueError, KeyError'),
    W('try / except', 'جرّب، وإذا حدث هذا الخطأ فافعل كذا', 'try this, and if this error happens do that', 'try: ... except ValueError: ...'),
    W('finally', 'جزء يعمل في كل الحالات', 'a part that runs in every case', 'finally: close()'),
    W('ZeroDivisionError', 'خطأ القسمة على صفر', 'the error of dividing by zero', '10 / 0'),
    W('bare except', 'إمساك كل شيء دون تحديد نوع', 'catching everything with no type', 'except:'),
    W('swallow an error', 'إخفاء الخطأ دون أن يعلم أحد', 'to hide an error so that nobody knows', 'except Exception: pass')
  ],
  read: [
    R('Python Tutorial: Errors and Exceptions', 'https://docs.python.org/3/tutorial/errors.html', 'الأقسام 8.1 إلى 8.3 اليوم، و8.4 إلى 8.6 غداً.', 'Sections 8.1 to 8.3 today, and 8.4 to 8.6 tomorrow.'),
    R('Python docs: Exception hierarchy', 'https://docs.python.org/3/library/exceptions.html#exception-hierarchy', 'شجرة كل العائلات في صورة واحدة.', 'The tree of all the families in one picture.')
  ],
  challenge: B('اكتب آلة حاسبة تأخذ سطراً مثل `12 / 0` أو `7 * x` أو `5 +`، ولا تتوقف أبداً: كل خطأ له رسالة قصيرة خاصة به، و`quit` تخرج.',
    'Write a calculator that takes a line such as `12 / 0`, `7 * x` or `5 +` and never stops: each mistake has its own short message, and `quit` leaves.'),
  quiz: [
    Q(B('أي `except` يناسب `int(text)` حيث `text` نص من المستخدم؟', 'Which `except` fits `int(text)`, where `text` was typed by the user?'), ['except ValueError:', 'except TypeError:', 'except KeyError:', 'except NameError:'], B('النوع صحيح (نص) والقيمة لا تصلح عدداً، فهو `ValueError`.', 'The type is right (a text), but its value does not work as a number, so it is a `ValueError`.')),
    T(B('`try: x = 1 / 0`، ثم `except ZeroDivisionError: x = -1`، ثم `finally: x += 1`. ما `x`؟', '`try: x = 1 / 0`, then `except ZeroDivisionError: x = -1`, then `finally: x += 1`. What is `x`?'), '0', B('أصبحت -1 في `except`، ثم زادها `finally` واحداً.', 'It became -1 in `except`, and `finally` added one.'), null, 'try:\n    x = 1 / 0\nexcept ZeroDivisionError:\n    x = -1\nfinally:\n    x += 1\nprint(x)'),
    Q(B('متى يعمل `else` بعد `try`؟', 'When does the `else` after a `try` run?'), [B('إذا لم يحدث أي خطأ', 'When no error happened'), B('إذا لم يناسب أي `except`', 'When no `except` fitted'), B('في كل الحالات', 'In every case'), B('بعد `finally` مباشرة', 'Right after `finally`')], B('تضع فيه ما يعتمد على النجاح، فيبقى `try` قصيراً.', 'You put in it what depends on success, so the `try` stays short.')),
    Q(B('ما أخطر شيء في `except Exception: pass`؟', 'What is the worst thing about `except Exception: pass`?'), [B('يخفي أخطاء كودك نفسه', 'It hides the mistakes of your own code'), B('يبطئ البرنامج كثيراً', 'It makes the program much slower'), B('يعمل مرة واحدة فقط', 'It works only one time'), B('يوقف البرنامج فوراً', 'It stops the program at once')], B('تحصل على نتائج خاطئة تبدو سليمة، ولا يخبرك شيء بالسبب.', 'You get wrong results that look right, and nothing tells you why.')),
    Q(B('كتبت `except OSError:` ثم `except FileNotFoundError:`. ما المشكلة؟', 'You wrote `except OSError:`, then `except FileNotFoundError:`. What is the problem?'), [B('الثاني لن يعمل أبداً', 'The second never runs'), B('الاثنان يعملان معاً', 'Both of them run together'), B('الأول خطأ في الكتابة', 'The first is a syntax error'), B('لا توجد أي مشكلة', 'There is no problem at all')], B('الثاني من عائلة الأول، فيمسكه الأول قبله. ضع الأخص فوق.', 'The second is of the family of the first, which catches it. Put the more specific one on top.')),
    Q(B('أين تضع `try` لتكمل بقية السطور بعد سطر خاطئ؟', 'Where does the `try` go so that the other lines continue after a bad one?'), [B('داخل الحلقة', 'Inside the loop'), B('حول الحلقة كلها', 'Around the whole loop'), B('قبل الحلقة', 'Before the loop'), B('في آخر الملف', 'At the end of the file')], B('إذا كان حول الحلقة خرجت منها عند أول خطأ.', 'If it is around the loop, you leave the loop at the first error.')),
    T(B('اكتب السطر الذي يمسك `KeyError` ويسمي الخطأ `e`:', 'Write the line that catches a `KeyError` and calls the error `e`:'), ['except KeyError as e:', 'except KeyError as e'], B('بعدها `str(e)` هي الرسالة، و`type(e).__name__` اسم النوع.', 'After that, `str(e)` is the message and `type(e).__name__` is the name of the type.')),
    Q(B('لماذا لا يستطيع المستخدم إيقاف برنامج فيه `while True` و`except:` فارغة؟', 'Why can the user not stop a program with `while True` and an empty `except:`?'), [B('تمسك `Ctrl+C` أيضاً', 'It catches `Ctrl+C` too'), B('تمنع لوحة المفاتيح', 'It blocks the keyboard'), B('تحذف زر الإغلاق', 'It removes the close button'), B('تعطل نظام Windows', 'It freezes Windows')], B('`Ctrl+C` ترفع `KeyboardInterrupt`، والفارغة تمسك كل شيء. حدد النوع.', '`Ctrl+C` raises `KeyboardInterrupt`, and the empty one catches everything. Name the type.')),
    O(B('رتّب ما يعمل حين يحدث خطأ تمسكه.', 'Put in order what runs when an error happens that you catch.'), [B('سطور `try` حتى مكان الخطأ', 'The `try` lines up to the error'), B('جزء `except` المناسب', 'The `except` part that fits'), B('جزء `finally`', 'The `finally` part'), B('السطور التي بعد كل ذلك', 'The lines after all of it')], B('باقي سطور `try` لا تعمل، و`else` لا يعمل أيضاً.', 'The rest of the `try` lines do not run, and neither does `else`.'))
  ]
};
