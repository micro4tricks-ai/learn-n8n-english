const B = (ar, en) => ({ ar, en });
const P = (code) => B('ماذا يطبع هذا الكود؟\n' + code, 'What does this code print?\n' + code);
const F = (ar, en, code) => B(ar + '\n' + code, en + '\n' + code);

module.exports = {
  options: {
    d1q0: [
      B('إذا انتهى البلوك دون أي خطأ فقط', 'only if the block ends without errors'),
      B('إذا حدث خطأ داخل البلوك فقط', 'only if an error happens'),
      B('عندما يُمسح الـ object من الذاكرة', 'when the object is deleted from memory')
    ],
    d1q1: [
      B('يُنفَّذ قبل أن يبدأ بلوك with', 'runs before the with block starts'),
      B('يُتجاهل لأن yield يُنهي الدالة', 'is skipped because yield ends it'),
      B('يُنفَّذ فقط إذا رمى بلوك with خطأ', 'runs only if the with block raises')
    ],
    d1q2: ['try/finally/pass', 'except: raise', 'if/else/pass'],
    d2q0: [
      B('أسرع بكثير في القراءة', 'much faster to read'),
      B('مخفي ولا يمكن قراءته من الخارج', 'hidden from code outside the class'),
      B('لا يمكن أن تنشئ منه إلا نسخة واحدة', 'limited to a single instance')
    ],
    d2q1: ['__str__', '__eq__', '__class_getitem__'],
    d2q2: [
      B('أخطاء أنواع القيم', 'wrong value types'),
      B('القيم السالبة في الأرقام', 'negative numbers in int fields'),
      B('تعديل قيمة attribute موجود', 'changes to an existing attribute')
    ],
    d3q0: [
      B('تُرجع نصاً دائماً', 'always returns text'),
      B('قد تُرجع نصاً أو ترمي exception', 'may return text or raise an error'),
      B('تُرجع الاثنين معاً في tuple', 'returns both of them in a tuple')
    ],
    d3q1: [
      B('الوراثة من class الـ Protocol فقط', 'inheriting from the Protocol class only'),
      B('اسم الـ class', 'the class name'),
      B('تسجيل الـ class في registry', 'registering the class in a registry')
    ],
    d3q2: ['list[int]', 'str', 'object'],
    d4q0: [
      B('وقت التشغيل فقط', 'only at run time'),
      B('بعد أن يشغّل كل الـ tests', 'after running all the tests'),
      B('وقت تنفيذ Python لـ import الملف', 'when Python imports the file')
    ],
    d4q1: [
      B('تكتب كل الأنواع مرة واحدة', 'type the whole project at once'),
      B('تحذف الأنواع واحداً واحداً', 'remove the hints little by little'),
      B('تبدأ بـ --strict من أول يوم', 'turn on --strict from day one')
    ],
    d4q2: [
      B('في أول كل ملف دون كود', 'at the top of each file, with no code'),
      B('على كل سطر فيه import', 'on every import line'),
      B('وحده دون كود الخطأ ولا سبب', 'bare, with no error code and no reason')
    ],
    d5q0: [
      B('داخل كل دالة تستخدمها', 'inside every function that uses it'),
      B('وقت حفظها في الداتابيز فقط', 'only when saving it'),
      B('غير ضروري إذا كانت من API', 'nowhere, if it comes from an API')
    ],
    d5q1: [
      B('أخطاء الشبكة', 'network errors'),
      B('إضافة حالة جديدة إلى الـ Enum', 'adding a new status to the Enum'),
      B('مقارنة الحالة بنص', 'comparing a status with a string')
    ],
    d5q2: [
      B('أول مشكلة فقط', 'only the first problem'),
      B('None إذا كان أي حقل خاطئاً', 'None if any field is wrong'),
      B('الـ dict الخام نفسه كما جاء', 'the same raw dict it was given')
    ],
    t0: [
      B('أن الكود سيصبح أسرع', 'faster code inside the block'),
      B('أنه لن يحدث خطأ', 'that no error happens'),
      B('أن الخطأ سيُكتم ولن يظهر', 'that errors are always hidden')
    ],
    t1: [
      B('رُمي الخطأ بـ raise مرة أخرى', 'the error is raised again'),
      B('نُفِّذ البلوك من البداية', 'the block is run again'),
      B('تُنادى __enter__ مرة ثانية', '__enter__ is called once more')
    ],
    t2: [
      B('فتح ملف واحد فقط', 'opening exactly one file'),
      B('تجاهل نوع خطأ معيّن', 'ignoring one kind of error'),
      B('تحويل generator إلى context manager', 'turning a generator into a context manager')
    ],
    t3: [
      'setattr(obj, "qty", 5)',
      B('تغيّر القيمة مباشرة', 'assign the field'),
      B('لا يمكن إنشاء نسخة معدّلة', 'no modified copy is possible')
    ],
    t4: [
      B('يصبح الكائن غير قابل للتعديل إطلاقاً', 'the object becomes fully read-only'),
      B('مقارنة وترتيب تلقائي', 'automatic ordering'),
      B('تُفحص أنواع القيم وقت التشغيل', 'field types are checked at run time')
    ],
    t5: [
      B('لا شيء إضافياً', 'no extra code at all'),
      B('try/except حول كل استخدام', 'try/except around every use'),
      B('تنشئ copy للـ object', 'copying the object')
    ],
    t6: [
      B('المتغيرات العادية', 'normal variables'),
      B('متغيرات البيئة', 'environment variables'),
      B('تغيير نوع متغير وقت التشغيل', 'converting a value at run time')
    ],
    t7: [
      B('وراثة إجبارية من الـ Protocol', 'forced inheritance from it'),
      B('تشغيل أسرع للدوال', 'faster method calls'),
      B('منع أي class من إضافة methods', 'blocking classes from adding methods')
    ],
    t8: [
      B('الإنتاج فقط', 'production only'),
      B('داخل الكود وقت التشغيل', 'inside the running program'),
      B('في ملف requirements.txt فقط', 'requirements.txt and nowhere else')
    ],
    t9: [
      B('يغيّر نوع المتغير', 'changes the type of the variable'),
      B('يطبع قيمة المتغير', 'prints the value'),
      B('يتأكد من النوع وقت التشغيل', 'checks the type at run time')
    ],
    t10: [
      B('داخل كل loop في البرنامج', 'inside every loop of the program'),
      B('في كود اللوج', 'in logging code'),
      B('بدلاً من كل dataclass داخلية', 'in place of every internal dataclass')
    ],
    t11: [
      B('حالة جديدة اسمها payed', 'a new member named payed'),
      B('تُرجع None', 'the value None'),
      'KeyError'
    ]
  },
  test: [
    {
      q: P('log = []\n\nclass Session:\n    def __enter__(self):\n        log.append("in")\n        return "data"\n    def __exit__(self, exc_type, exc, tb):\n        log.append("out")\n        return False\n\nwith Session() as x:\n    log.append(x)\nprint(log)'),
      o: ["['in', 'data', 'out']", "['in', 'out', 'data']", "['data', 'in', 'out']", "['in', 'data']"], a: 0,
      why: B('__enter__ أولاً وتصبح نتيجتها x، ثم البلوك، ثم __exit__.', '__enter__ runs first and its result becomes x, then the block, then __exit__.')
    },
    {
      q: P('class Quiet:\n    def __enter__(self):\n        return self\n    def __exit__(self, exc_type, exc, tb):\n        return True\n\nwith Quiet():\n    int("abc")\n    print("A", end=" ")\nprint("B")'),
      o: ['A B', 'B', 'ValueError', 'A'], a: 1,
      why: B('الخطأ يوقف البلوك قبل print("A")، و True تبتلعه فيكمل الكود بعد with.', 'The error stops the block before print("A"), and True swallows it, so the code continues after with.')
    },
    {
      q: P('from contextlib import contextmanager\nlog = []\n\n@contextmanager\ndef tag():\n    log.append("open")\n    yield\n    log.append("close")\n\ntry:\n    with tag():\n        1 / 0\nexcept ZeroDivisionError:\n    pass\nprint(log)'),
      o: ["['open', 'close']", '[]', "['open']", "['close']"], a: 2,
      why: B('دون try/finally يظهر الخطأ عند yield، ولا يُنفَّذ السطر الذي بعده.', 'Without try/finally the error is raised at yield, so the line after it never runs.')
    },
    {
      q: F('أيّ اسم مكان ____ يجعل الكود يطبع ok؟', 'Which name in place of ____ makes the code print ok?', 'from contextlib import suppress, closing, contextmanager, ExitStack\n\ndata = {}\nwith ____(KeyError):\n    del data["x"]\nprint("ok")'),
      o: ['closing', 'ExitStack', 'contextmanager', 'suppress'], a: 3,
      why: B('suppress(KeyError) يتجاهل KeyError بشكل صريح ويكمل بعد البلوك.', 'suppress(KeyError) explicitly ignores KeyError and continues after the block.')
    },
    {
      q: P('from dataclasses import dataclass, replace\n\n@dataclass(frozen=True)\nclass Product:\n    name: str\n    price: int\n\na = Product("tea", 10)\nb = replace(a, price=12)\nprint(a.price, b.price, b.name)'),
      o: ['10 12 tea', '12 12 tea', '10 10 tea', 'FrozenInstanceError'], a: 0,
      why: B('replace ينشئ نسخة جديدة بالقيمة الجديدة، والأصل كما هو.', 'replace builds a new copy with the new value and leaves the original unchanged.')
    },
    {
      q: P('from dataclasses import dataclass\n\n@dataclass\nclass Point:\n    x: int\n    y: int\n\na = Point(1, 2)\nb = Point(1, 2)\nprint(a == b, a is b)'),
      o: ['True True', 'True False', 'False False', 'False True'], a: 1,
      why: B('dataclass تقارن القيم بـ ==، لكنهما ما زالا كائنين مختلفين.', 'A dataclass compares values with ==, but they are still two different objects.')
    },
    {
      q: F('ما الذي يُكتب مكان ____ لكي يطبع الكود []؟', 'What fills ____ so the code prints []?', 'from dataclasses import dataclass, field\n\n@dataclass\nclass Item:\n    tags: list[str] = ____\n\na = Item()\na.tags.append("x")\nb = Item()\nprint(b.tags)'),
      o: ['[]', 'field(default_factory=[])', 'field(default_factory=list)', 'field(default=[])'], a: 2,
      why: B('default_factory ينشئ list جديدة لكل كائن، و [] كقيمة افتراضية ترمي ValueError.', 'default_factory creates a new list for each object, while a [] default raises ValueError.')
    },
    {
      q: P('from dataclasses import dataclass\n\n@dataclass\nclass User:\n    email: str\n    def __post_init__(self):\n        self.email = self.email.strip().lower()\n\nprint(User("  Sara@X.com ").email)'),
      o: ['Sara@X.com', 'SARA@X.COM', 'sara@X.com', 'sara@x.com'], a: 3,
      why: B('__post_init__ تعمل بعد الإنشاء فتحذف المسافات وتصغّر كل الحروف.', '__post_init__ runs after creation, so it trims the spaces and lowercases every letter.')
    },
    {
      q: P('from dataclasses import dataclass\n\n@dataclass(order=True)\nclass Task:\n    priority: int\n    name: str\n\ntasks = sorted([Task(2, "b"), Task(1, "z"), Task(1, "a")])\nprint([t.name for t in tasks])'),
      o: ["['a', 'z', 'b']", "['z', 'a', 'b']", "['a', 'b', 'z']", "['b', 'z', 'a']"], a: 0,
      why: B('order=True يقارن الحقول بالترتيب: priority أولاً، وإذا تساوت فـ name.', 'order=True compares fields in order: priority first, then name when they tie.')
    },
    {
      q: P('from enum import StrEnum\n\nclass Status(StrEnum):\n    NEW = "new"\n    PAID = "paid"\n\nprint(Status.PAID == "paid", Status("new").name)'),
      o: ['False NEW', 'True NEW', 'True new', 'False new'], a: 1,
      why: B('عضو StrEnum هو نص أيضاً فالمقارنة True، و name هو اسم العضو NEW.', 'A StrEnum member is also a string, so the comparison is True, and name is the member name NEW.')
    },
    {
      q: P('from dataclasses import dataclass\n\n@dataclass\nclass Line:\n    qty: int\n\nline = Line("3")\nprint(line.qty * 2)'),
      o: ['6', 'TypeError', '33', 'ValueError'], a: 2,
      why: B('الـ dataclass لا تتحقق من الـ type hints ولا تحوّل القيم: بقي `qty` النص "3"، وضرب النص في 2 يكرّره.', 'A dataclass does not check type hints or convert values: `qty` stays the text "3", and multiplying text by 2 repeats it.')
    },
    {
      q: B('دالة تبحث عن عميل برقم الهاتف وقد لا تجده. أيّ تعريف أدق؟', 'A function looks up a customer by phone and may find nothing. Which signature is the most accurate?'),
      o: [
        'def find(phone: str) -> Customer:',
        'def find(phone: str) -> None:',
        'def find(phone: str) -> Customer & None:',
        'def find(phone: str) -> Customer | None:'
      ], a: 3,
      why: B('Customer | None يقول الحقيقة ويُجبر من ينادي على التعامل مع None.', 'Customer | None tells the truth and forces the caller to handle None.')
    }
  ]
};
