const B = (ar, en) => ({ ar, en });
const P = (code) => B('الكود ده بيطبع إيه؟\n' + code, 'What does this code print?\n' + code);
const F = (ar, en, code) => B(ar + '\n' + code, en + '\n' + code);

module.exports = {
  options: {
    d1q0: ['global', 'enclosing', 'outer'],
    d1q1: ['0, 1, 2', '3, 3, 3', '0, 0, 0'],
    d1q2: [
      B('دالة بتتقفل بعد أول نداء ومينفعش تتنادى تاني', 'a function that closes after one call and cannot run again'),
      B('دالة بتنسخ كل المتغيرات الـ global جواها وقت تعريفها', 'a function that copies every global variable into itself when defined'),
      B('بلوك with بيقفل الملف لوحده لما يخلص', 'a with block that closes the file automatically when it ends')
    ],
    d2q0: [
      B('الدالة بترمي TypeError أول ما تناديها', 'the function raises TypeError as soon as you call it'),
      B('الـ decorator بيتطبق بس الـ wrapper مش بيشتغل', 'the decorator is applied but the wrapper never runs'),
      B('قيمة الرجوع بتضيع', 'the return value is lost')
    ],
    d2q1: [
      B('دالة واحدة بتستلم func و times مع بعض', 'one function that receives func and times together'),
      B('for loop حوالين سطر def من غير أي دالة', 'a for loop around the def line, outside any function'),
      B('class بيورث من functools.wraps', 'a class that inherits from functools.wraps')
    ],
    d2q2: ['b(a(f))', 'a(f)(b)', 'a(b)(f)'],
    d3q0: [
      B('تحويل العناصر لـ dictionary الأول', 'turning the items into a dictionary'),
      B('شيل المكرر', 'removing duplicates'),
      B('ترتيب بمفتاح غير مفتاح التجميع', 'sorting by a key other than the grouping one')
    ],
    d3q1: [
      B('كل العناصر بتتحمّل الأول عشان تستخدمها تاني', 'all items are loaded first so you can reuse them'),
      B('كل مرحلة بتشتغل في thread لوحدها بالتوازي', 'each stage runs in its own thread in parallel'),
      B('تقدر تلف عليه كذا مرة من الأول', 'you can loop over it again and again')
    ],
    d3q2: [
      B('يسلّم الـ generator الداخلي نفسه كعنصر واحد', 'yields the inner generator object itself as one item'),
      B('يخرج من الدالة الخارجية بأول عنصر داخلي', 'returns from the outer function with the first inner item'),
      B('يسلّم list واحدة فيها الكل', 'yields one list holding all items')
    ],
    d4q0: ['GeneratorExit', 'StopAsyncIteration', 'EndOfIteration'],
    d4q1: [
      B('تبدأ تاني من أول عنصر', 'starts again from the first item'),
      B('بترمي StopIteration لما تديها لـ list()', 'raises StopIteration when given to list()'),
      B('بتفضل تدي آخر عنصر بس', 'keeps giving only its last item')
    ],
    d4q2: [
      B('__next__ بترجّع list', '__next__ that returns a list'),
      B('__len__ فيها return', '__len__ with a return'),
      B('__str__ فيها for', '__str__ with a for loop')
    ],
    d5q0: [
      B('دوال بتبعت إيميل كل مرة', 'functions that send an email each time'),
      B('دوال عشوائية', 'random functions'),
      B('دوال بتاخد list كمدخل', 'functions that take a list as an argument')
    ],
    d5q1: [
      B('نوع كل المدخلات مع بعض', 'the types of all the arguments together'),
      B('قيمة أول مدخل', 'the value of the first argument'),
      B('الـ return type hint بتاع الدالة', 'the return type hint of the function')
    ],
    d5q2: [
      B('مع كل قراية', 'on every read'),
      B('مرة واحدة وقت إنشاء الـ object', 'once, when the object is created'),
      B('مرة واحدة للـ class كله ومشتركة بين الـ objects', 'once for the whole class, shared by all objects')
    ],
    t0: [
      B('متغيرات المكان اللي بتتنادى منه', 'variables from where it is called'),
      B('القيمة اللي رجّعتها آخر مرة', 'the value it returned on its last call'),
      B('نسخ من القيم وقت الـ import بس', 'copies of the values made at import time')
    ],
    t1: [
      B('ناديت الدالة الداخلية مرتين', 'you called the inner function twice'),
      B('نسيت return', 'you forgot return'),
      B('المتغير الخارجي متعرّف بـ 0', 'the outer variable starts at 0')
    ],
    t2: [
      B('حط جسم اللوب في try/except', 'wrap the loop body in try/except'),
      B('استخدم list comprehension بدل for', 'use a list comprehension instead of a for loop'),
      B('ضيف nonlocal i جوه الـ lambda', 'add nonlocal i inside the lambda')
    ],
    t3: [
      B('سرعة الدالة الأصلية', 'the speed of the original function'),
      B('المتغيرات المحلية بين النداءات', 'the local variables between calls'),
      B('قيمة الرجوع من آخر نداء', 'the return value from the last call')
    ],
    t4: [
      B('بتاخد دالة وترجّع class', 'takes a function and returns a class'),
      B('بتاخد دالة وترجّع نتيجتها على طول', 'takes a function and returns its result at once'),
      B('بتعمل decorators كتير من ملف واحد', 'creates many decorators from one file')
    ],
    t5: [
      B('سطور الكود', 'lines of code'),
      B('وقت المعالج دايمًا', 'processor time, always'),
      B('الهارد', 'disk')
    ],
    t6: [
      B('يرتّب الـ iterator', 'sorts an iterator'),
      B('يشيل عناصر من الـ list الأصلية', 'removes items from the source list'),
      B('يوصّل iterator ورا التاني', 'joins two iterators one after another')
    ],
    t7: [
      B('بيرمي ValueError', 'raises ValueError'),
      B('بيرتّب العناصر بالمفتاح قبل ما يجمّعها', 'sorts the items by key before grouping them'),
      B('بيلمّ كل عناصر المفتاح في مجموعة واحدة', 'collects all items of a key into one group')
    ],
    t8: [B('__next__ بترجّع False', '__next__ returns False'), 'GeneratorExit', 'StopAsyncIteration'],
    t9: [
      B('__next__ بترجّع self كل مرة', '__next__ returns self on every call'),
      B('__iter__ بترجّع نفس الـ iterator المستهلك', '__iter__ returns the same used-up iterator'),
      B('فيها __len__ جنب __next__', 'it defines __len__ next to __next__')
    ],
    t10: [
      B('حفظ الكود المصدري للدوال', 'storing the source code of functions'),
      B('تسجيل كل نداء في ملف log', 'writing every call to a log file'),
      B('تشغيل الدالة في thread جديد', 'running the function in a new thread')
    ],
    t11: [
      B('الـ for loops', 'for loops'),
      B('كذا try/except للأخطاء', 'several try/except blocks for errors'),
      B('class فيها __init__ كتير', 'a class with many __init__ methods')
    ]
  },
  test: [
    {
      q: P('def make_counter():\n    n = 0\n    def step():\n        nonlocal n\n        n += 1\n        return n\n    return step\n\na = make_counter()\nb = make_counter()\na()\na()\nprint(a(), b())'),
      o: ['3 1', '3 4', '1 1', '3 3'], a: 0,
      why: B('كل نداء لـ make_counter بيعمل n جديدة، فـ a و b عدّادين منفصلين.', 'Each call to make_counter creates a new n, so a and b count separately.')
    },
    {
      q: P('def outer():\n    total = 0\n    def add():\n        total += 5\n    add()\n    print(total)\n\nouter()'),
      o: ['0', 'UnboundLocalError', '5', 'NameError: total'], a: 1,
      why: B('total += 5 بيخلّي total متغير محلي جوه add، وملوش قيمة لسه. الحل nonlocal total.', 'total += 5 makes total local to add, and it has no value yet. The fix is nonlocal total.')
    },
    {
      q: P('funcs = []\nfor name in ["a", "b", "c"]:\n    funcs.append(lambda: name)\nprint(funcs[0]())'),
      o: ['a', 'b', 'c', 'NameError'], a: 2,
      why: B('الـ lambda فاكرة المتغير name نفسه مش قيمته، وآخر قيمة كانت c.', 'The lambda remembers the variable name, not its value, and the last value was c.')
    },
    {
      q: F('إيه اللي يتكتب مكان ____ عشان الكود يطبع [10, 20, 30]؟', 'What fills ____ so the code prints [10, 20, 30]?', 'funcs = [lambda x, ____: x * i for i in range(1, 4)]\nprint([f(10) for f in funcs])'),
      o: ['i', 'x=i', '*i', 'i=i'], a: 3,
      why: B('القيمة الافتراضية i=i بتتحسب وقت إنشاء كل lambda، فكل واحدة بتحتفظ برقمها.', 'The default i=i is evaluated when each lambda is created, so each one keeps its own number.')
    },
    {
      q: P('def twice(f):\n    def w():\n        return f() * 2\n    return w\n\ndef bang(f):\n    def w():\n        return f() + "!"\n    return w\n\n@twice\n@bang\ndef word():\n    return "go"\n\nprint(word())'),
      o: ['go!go!', 'gogo!', 'gogo!!', 'go!'], a: 0,
      why: B('bang الأقرب للدالة بتتطبق الأول فتطلّع go!، وبعدين twice بتكررها.', 'bang is closest to the function, so it applies first and gives go!, then twice repeats it.')
    },
    {
      q: F('أنهي سطر مكان ____ يخلّي الكود يطبع add؟', 'Which line in place of ____ makes the code print add?', 'import functools\n\ndef log(func):\n    ____\n    def wrapper(*args):\n        return func(*args)\n    return wrapper\n\n@log\ndef add(a, b):\n    return a + b\n\nprint(add.__name__)'),
      o: ['functools.wraps(func)', '@functools.wraps(func)', '@functools.wraps(wrapper)', '@functools.cache'], a: 1,
      why: B('@functools.wraps(func) فوق wrapper بينسخ اسم الدالة الأصلية عليه. من غير @ السطر ملوش أي تأثير.', '@functools.wraps(func) above wrapper copies the original name onto it. Without the @ the line has no effect.')
    },
    {
      q: P('seen = []\n\ndef source():\n    for n in [1, 2, 3]:\n        seen.append(n)\n        yield n\n\ndoubled = (n * 2 for n in source())\nfirst = next(doubled)\nprint(first, seen)'),
      o: ['2 [1, 2, 3]', '1 [1]', '2 [1]', '2 []'], a: 2,
      why: B('الـ pipeline كسول: next بتسحب عنصر واحد بس من المصدر.', 'The pipeline is lazy: next pulls only one item from the source.')
    },
    {
      q: P('def inner():\n    yield 1\n    yield 2\n\ndef outer():\n    yield from inner()\n    yield 3\n\nprint(list(outer()))'),
      o: ['[[1, 2], 3]', '[1, 3]', '[3, 1, 2]', '[1, 2, 3]'], a: 3,
      why: B('yield from بيعدّي عناصر inner واحد واحد، وبعدها outer بيكمل بـ 3.', 'yield from passes the items of inner one by one, then outer continues with 3.')
    },
    {
      q: P('nums = (n for n in range(4))\nprint(sum(nums), sum(nums))'),
      o: ['6 0', '6 6', '10 0', '6 None'], a: 0,
      why: B('الـ generator expression بيتستهلك مرة واحدة: المرة التانية مفيش عناصر فالمجموع 0.', 'A generator expression is consumed once: the second time there are no items, so the sum is 0.')
    },
    {
      q: F('اكمل اسم الميثود عشان الكود يطبع [3, 2, 1] [3, 2, 1]', 'Complete the method name so the code prints [3, 2, 1] [3, 2, 1]', 'class Countdown:\n    def __init__(self, n):\n        self.n = n\n    def ____(self):\n        for i in range(self.n, 0, -1):\n            yield i\n\nc = Countdown(3)\nprint(list(c), list(c))'),
      o: ['__next__', '__iter__', '__call__', '__getitem__'], a: 1,
      why: B('لما __iter__ تبقى generator، كل لفة بتاخد iterator جديد يبدأ من الأول.', 'When __iter__ is a generator, every loop gets a new iterator that starts from the beginning.')
    },
    {
      q: P('from functools import cache\n\ncalls = []\n\n@cache\ndef square(x):\n    calls.append(x)\n    return x * x\n\nsquare(2)\nsquare(3)\nsquare(2)\nprint(calls)'),
      o: ['[2, 3, 2]', '[4, 9]', '[2, 3]', '[2]'], a: 2,
      why: B('النداء التالت square(2) جه من الـ cache، فجسم الدالة ما اشتغلش.', 'The third call square(2) came from the cache, so the function body did not run.')
    },
    {
      q: B('عندك ملف log حجمه 5 جيجا ومحتاج أول 10 سطور فيها ERROR. تعمل إيه؟', 'You have a 5 GB log file and need the first 10 lines containing ERROR. What do you do?'),
      o: [
        B('تقرا الملف كله بـ read() وتقسمه سطور وتفلتر', 'read the whole file with read(), split it and filter'),
        B('readlines() وبعدها list comprehension وتاخد [:10]', 'call readlines(), build a filtered list and take [:10]'),
        B('ترتّب كل السطور الأول وبعدين تستخدم groupby', 'sort all the lines first and then use groupby'),
        B('generator بيفلتر السطور ومعاه islice لأول 10', 'filter the lines with a generator and take 10 with islice')
      ], a: 3,
      why: B('الـ generator مع islice بيقرا سطر سطر وبيقف أول ما يلاقي 10.', 'A generator with islice reads line by line and stops as soon as it has 10.')
    }
  ]
};
