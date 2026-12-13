const B = (ar, en) => ({ ar, en });
const P = (code) => B('ماذا يطبع هذا الكود؟\n' + code, 'What does this code print?\n' + code);
const F = (ar, en, code) => B(ar + '\n' + code, en + '\n' + code);

module.exports = {
  options: {
    d1q0: ['global', 'enclosing', 'outer'],
    d1q1: ['0, 1, 2', '3, 3, 3', '0, 0, 0'],
    d1q2: [
      B('دالة تُغلق بعد أول استدعاء ولا يمكن استدعاؤها مرة أخرى', 'a function that closes after one call and cannot run again'),
      B('دالة تنسخ كل المتغيرات الـ global داخلها وقت تعريفها', 'a function that copies every global variable into itself when defined'),
      B('بلوك with يغلق الملف تلقائياً عندما ينتهي', 'a with block that closes the file automatically when it ends')
    ],
    d2q0: [
      B('الدالة تطلق TypeError فور استدعائها', 'the function raises TypeError as soon as you call it'),
      B('الـ decorator يُطبَّق لكن الـ wrapper لا يعمل', 'the decorator is applied but the wrapper never runs'),
      B('قيمة الإرجاع تضيع', 'the return value is lost')
    ],
    d2q1: [
      B('دالة واحدة تستلم func و times معاً', 'one function that receives func and times together'),
      B('for loop حول سطر def دون أي دالة', 'a for loop around the def line, outside any function'),
      B('class يرث من functools.wraps', 'a class that inherits from functools.wraps')
    ],
    d2q2: ['b(a(f))', 'a(f)(b)', 'a(b)(f)'],
    d3q0: [
      B('تحويل العناصر إلى dictionary أولاً', 'turning the items into a dictionary'),
      B('احذف المكرر', 'removing duplicates'),
      B('ترتيب بمفتاح غير مفتاح التجميع', 'sorting by a key other than the grouping one')
    ],
    d3q1: [
      B('كل العناصر تُحمَّل أولاً لكي تستخدمها مرة أخرى', 'all items are loaded first so you can reuse them'),
      B('كل مرحلة تعمل في thread خاص بها بالتوازي', 'each stage runs in its own thread in parallel'),
      B('يمكنك المرور عليه عدة مرات من البداية', 'you can loop over it again and again')
    ],
    d3q2: [
      B('يسلّم الـ generator الداخلي نفسه كعنصر واحد', 'yields the inner generator object itself as one item'),
      B('يخرج من الدالة الخارجية بأول عنصر داخلي', 'returns from the outer function with the first inner item'),
      B('يسلّم list واحدة فيها الكل', 'yields one list holding all items')
    ],
    d4q0: ['GeneratorExit', 'StopAsyncIteration', 'EndOfIteration'],
    d4q1: [
      B('تبدأ من جديد من أول عنصر', 'starts again from the first item'),
      B('تطلق StopIteration عندما تعطيها لـ list()', 'raises StopIteration when given to list()'),
      B('تظل تعطي آخر عنصر فقط', 'keeps giving only its last item')
    ],
    d4q2: [
      B('__next__ تعيد list', '__next__ that returns a list'),
      B('__len__ فيها return', '__len__ with a return'),
      B('__str__ فيها for', '__str__ with a for loop')
    ],
    d5q0: [
      B('دوال ترسل بريداً كل مرة', 'functions that send an email each time'),
      B('دوال عشوائية', 'random functions'),
      B('دوال تأخذ list كمدخل', 'functions that take a list as an argument')
    ],
    d5q1: [
      B('نوع كل المدخلات معاً', 'the types of all the arguments together'),
      B('قيمة أول مدخل', 'the value of the first argument'),
      B('الـ return type hint الخاص بالدالة', 'the return type hint of the function')
    ],
    d5q2: [
      B('مع كل قراءة', 'on every read'),
      B('مرة واحدة وقت إنشاء الـ object', 'once, when the object is created'),
      B('مرة واحدة للـ class كله ومشتركة بين الـ objects', 'once for the whole class, shared by all objects')
    ],
    t0: [
      B('متغيرات المكان الذي تُستدعى منه', 'variables from where it is called'),
      B('القيمة التي أعادتها آخر مرة', 'the value it returned on its last call'),
      B('نسخ من القيم وقت الـ import فقط', 'copies of the values made at import time')
    ],
    t1: [
      B('استدعيت الدالة الداخلية مرتين', 'you called the inner function twice'),
      B('نسيت return', 'you forgot return'),
      B('المتغير الخارجي معرّف بـ 0', 'the outer variable starts at 0')
    ],
    t2: [
      B('ضع جسم اللوب في try/except', 'wrap the loop body in try/except'),
      B('استخدم list comprehension بدلاً من for', 'use a list comprehension instead of a for loop'),
      B('أضف nonlocal i داخل الـ lambda', 'add nonlocal i inside the lambda')
    ],
    t3: [
      B('سرعة الدالة الأصلية', 'the speed of the original function'),
      B('المتغيرات المحلية بين الاستدعاءات', 'the local variables between calls'),
      B('قيمة الإرجاع من آخر استدعاء', 'the return value from the last call')
    ],
    t4: [
      B('تأخذ دالة وتعيد class', 'takes a function and returns a class'),
      B('تأخذ دالة وتعيد نتيجتها مباشرة', 'takes a function and returns its result at once'),
      B('تنشئ decorators كثيرة من ملف واحد', 'creates many decorators from one file')
    ],
    t5: [
      B('أسطر الكود', 'lines of code'),
      B('وقت المعالج دائماً', 'processor time, always'),
      B('القرص الصلب', 'disk')
    ],
    t6: [
      B('يرتّب الـ iterator', 'sorts an iterator'),
      B('يحذف عناصر من الـ list الأصلية', 'removes items from the source list'),
      B('يوصّل iterator بعد الآخر', 'joins two iterators one after another')
    ],
    t7: [
      B('يطلق ValueError', 'raises ValueError'),
      B('يرتّب العناصر بالمفتاح قبل أن يجمّعها', 'sorts the items by key before grouping them'),
      B('يجمع كل عناصر المفتاح في مجموعة واحدة', 'collects all items of a key into one group')
    ],
    t8: [B('__next__ تعيد False', '__next__ returns False'), 'GeneratorExit', 'StopAsyncIteration'],
    t9: [
      B('__next__ تعيد self كل مرة', '__next__ returns self on every call'),
      B('__iter__ تعيد الـ iterator المستهلك نفسه', '__iter__ returns the same used-up iterator'),
      B('فيها __len__ بجانب __next__', 'it defines __len__ next to __next__')
    ],
    t10: [
      B('حفظ الكود المصدري للدوال', 'storing the source code of functions'),
      B('تسجيل كل استدعاء في ملف log', 'writing every call to a log file'),
      B('تشغيل الدالة في thread جديد', 'running the function in a new thread')
    ],
    t11: [
      B('الـ for loops', 'for loops'),
      B('عدة try/except للأخطاء', 'several try/except blocks for errors'),
      B('class فيها __init__ كثير', 'a class with many __init__ methods')
    ]
  },
  test: [
    {
      q: P('def make_counter():\n    n = 0\n    def step():\n        nonlocal n\n        n += 1\n        return n\n    return step\n\na = make_counter()\nb = make_counter()\na()\na()\nprint(a(), b())'),
      o: ['3 1', '3 4', '1 1', '3 3'], a: 0,
      why: B('كل نداء لـ make_counter ينشئ n جديدة، فـ a و b عدّادان منفصلان.', 'Each call to make_counter creates a new n, so a and b count separately.')
    },
    {
      q: P('def outer():\n    total = 0\n    def add():\n        total += 5\n    add()\n    print(total)\n\nouter()'),
      o: ['0', 'UnboundLocalError', '5', 'NameError: total'], a: 1,
      why: B('total += 5 يجعل total متغيراً محلياً داخل add، وليست له قيمة بعدُ. الحل nonlocal total.', 'total += 5 makes total local to add, and it has no value yet. The fix is nonlocal total.')
    },
    {
      q: P('funcs = []\nfor name in ["a", "b", "c"]:\n    funcs.append(lambda: name)\nprint(funcs[0]())'),
      o: ['a', 'b', 'c', 'NameError'], a: 2,
      why: B('الـ lambda تتذكر المتغير name نفسه لا قيمته، وآخر قيمة كانت c.', 'The lambda remembers the variable name, not its value, and the last value was c.')
    },
    {
      q: F('ما الذي يُكتب مكان ____ لكي يطبع الكود [10, 20, 30]؟', 'What fills ____ so the code prints [10, 20, 30]?', 'funcs = [lambda x, ____: x * i for i in range(1, 4)]\nprint([f(10) for f in funcs])'),
      o: ['i', 'x=i', '*i', 'i=i'], a: 3,
      why: B('القيمة الافتراضية i=i تُحسب وقت إنشاء كل lambda، فتحتفظ كل واحدة برقمها.', 'The default i=i is evaluated when each lambda is created, so each one keeps its own number.')
    },
    {
      q: P('def twice(f):\n    def w():\n        return f() * 2\n    return w\n\ndef bang(f):\n    def w():\n        return f() + "!"\n    return w\n\n@twice\n@bang\ndef word():\n    return "go"\n\nprint(word())'),
      o: ['go!go!', 'gogo!', 'gogo!!', 'go!'], a: 0,
      why: B('bang الأقرب للدالة تُطبَّق أولاً فتُخرج go!، ثم twice تكررها.', 'bang is closest to the function, so it applies first and gives go!, then twice repeats it.')
    },
    {
      q: F('أيّ سطر مكان ____ يجعل الكود يطبع add؟', 'Which line in place of ____ makes the code print add?', 'import functools\n\ndef log(func):\n    ____\n    def wrapper(*args):\n        return func(*args)\n    return wrapper\n\n@log\ndef add(a, b):\n    return a + b\n\nprint(add.__name__)'),
      o: ['functools.wraps(func)', '@functools.wraps(func)', '@functools.wraps(wrapper)', '@functools.cache'], a: 1,
      why: B('@functools.wraps(func) فوق wrapper ينسخ اسم الدالة الأصلية إليه. دون @ لا يكون للسطر أي تأثير.', '@functools.wraps(func) above wrapper copies the original name onto it. Without the @ the line has no effect.')
    },
    {
      q: P('seen = []\n\ndef source():\n    for n in [1, 2, 3]:\n        seen.append(n)\n        yield n\n\ndoubled = (n * 2 for n in source())\nfirst = next(doubled)\nprint(first, seen)'),
      o: ['2 [1, 2, 3]', '1 [1]', '2 [1]', '2 []'], a: 2,
      why: B('الـ pipeline كسول: next تسحب عنصراً واحداً فقط من المصدر.', 'The pipeline is lazy: next pulls only one item from the source.')
    },
    {
      q: P('def inner():\n    yield 1\n    yield 2\n\ndef outer():\n    yield from inner()\n    yield 3\n\nprint(list(outer()))'),
      o: ['[[1, 2], 3]', '[1, 3]', '[3, 1, 2]', '[1, 2, 3]'], a: 3,
      why: B('yield from يمرّر عناصر inner واحداً واحداً، وبعدها يكمل outer بـ 3.', 'yield from passes the items of inner one by one, then outer continues with 3.')
    },
    {
      q: P('nums = (n for n in range(4))\nprint(sum(nums), sum(nums))'),
      o: ['6 0', '6 6', '10 0', '6 None'], a: 0,
      why: B('الـ generator expression يُستهلك مرة واحدة: في المرة الثانية لا توجد عناصر فالمجموع 0.', 'A generator expression is consumed once: the second time there are no items, so the sum is 0.')
    },
    {
      q: F('أكمل اسم الميثود لكي يطبع الكود [3, 2, 1] [3, 2, 1]', 'Complete the method name so the code prints [3, 2, 1] [3, 2, 1]', 'class Countdown:\n    def __init__(self, n):\n        self.n = n\n    def ____(self):\n        for i in range(self.n, 0, -1):\n            yield i\n\nc = Countdown(3)\nprint(list(c), list(c))'),
      o: ['__next__', '__iter__', '__call__', '__getitem__'], a: 1,
      why: B('حين تكون __iter__ من نوع generator، تأخذ كل دورة iterator جديداً يبدأ من الأول.', 'When __iter__ is a generator, every loop gets a new iterator that starts from the beginning.')
    },
    {
      q: P('from functools import cache\n\ncalls = []\n\n@cache\ndef square(x):\n    calls.append(x)\n    return x * x\n\nsquare(2)\nsquare(3)\nsquare(2)\nprint(calls)'),
      o: ['[2, 3, 2]', '[4, 9]', '[2, 3]', '[2]'], a: 2,
      why: B('النداء الثالث square(2) جاء من الـ cache، فلم يعمل جسم الدالة.', 'The third call square(2) came from the cache, so the function body did not run.')
    },
    {
      q: B('لديك ملف log حجمه 5 جيجا وتحتاج أول 10 أسطر فيها ERROR. ماذا تفعل؟', 'You have a 5 GB log file and need the first 10 lines containing ERROR. What do you do?'),
      o: [
        B('تقرأ الملف كله بـ read() وتقسمه أسطراً وتفلتر', 'read the whole file with read(), split it and filter'),
        B('readlines() وبعدها list comprehension وتأخذ [:10]', 'call readlines(), build a filtered list and take [:10]'),
        B('ترتّب كل الأسطر أولاً ثم تستخدم groupby', 'sort all the lines first and then use groupby'),
        B('generator يفلتر الأسطر ومعه islice لأول 10', 'filter the lines with a generator and take 10 with islice')
      ], a: 3,
      why: B('الـ generator مع islice يقرأ سطراً سطراً ويتوقف حالما يجد 10.', 'A generator with islice reads line by line and stops as soon as it has 10.')
    }
  ]
};
