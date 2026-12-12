// Python week 26 — Context managers, dataclasses and typing in depth.
const B = (ar, en) => ({ ar, en });
const L = (h, p, ex, more) => Object.assign({ h, p, ex }, more || {});
const R = { run: 1 };
const T = { lang: 'text' };
const W = (t, ar, en, ex) => ({ t, m: B(ar, en), ex });
const Q = (q, o, a, why) => ({ q, o: o.map(x => B(x[0], x[1])), a, why });
module.exports = {
  level: B('محترف', 'Professional'),
  title: B('Context managers وdataclasses والـ typing بعمق', 'Context managers, dataclasses and typing in depth'),
  goal: B('تكتب كود بايثون متيناً ومقروءاً على مستوى المحترفين: context managers تنظّف وحدها، وdataclasses تتحقق من نفسها، وأنواع دقيقة بـ generics وProtocol، وفحص آلي بـ mypy.',
          'Write robust, readable Python at a professional level: context managers that clean up after themselves, dataclasses that validate themselves, precise types with generics and Protocol, and automatic checking with mypy.'),
  days: [
    { title: B('context managers بنفسك', 'Context managers by hand'),
      goal: B('تكتب with خاصة بك تنظّف حتى إذا حدث خطأ.', 'Write your own with-blocks that clean up even when errors happen.'),
      learn: [
        L(B('__enter__ و__exit__', '__enter__ and __exit__'),
          B('`with x as y:` تستدعي `x.__enter__()` (وتكون النتيجة y) وفي النهاية `x.__exit__(exc_type, exc, tb)` — **دائماً**، حتى إذا حدث خطأ. إذا أرجعت `__exit__` القيمة True، يُبتلع الخطأ (ونادراً ما يكون هذا ما تريده).', '`with x as y:` calls `x.__enter__()` (its result becomes y) and at the end `x.__exit__(exc_type, exc, tb)` — **always**, even when an error happens. If `__exit__` returns True, the error is swallowed (rarely what you want).'),
          'import time\n\nclass Timer:\n    def __enter__(self):\n        self.start = time.perf_counter()\n        return self\n    def __exit__(self, exc_type, exc, tb):\n        self.seconds = time.perf_counter() - self.start\n        print(f"took {self.seconds:.4f}s", "(with error)" if exc_type else "")\n        return False  # do not hide errors\n\nwith Timer():\n    sum(range(200_000))\ntry:\n    with Timer():\n        1 / 0\nexcept ZeroDivisionError:\n    print("error still raised")', R),
        L(B('@contextmanager', '@contextmanager'),
          B('أسهل: دالة generator بـ `@contextlib.contextmanager`: ما قبل `yield` = enter، وما بعده (في `finally`) = exit. مثالي لتغيير مؤقت (مجلد، إعداد) ثم إرجاعه.', 'Easier: a generator function with `@contextlib.contextmanager`: what comes before `yield` = enter, and what comes after (in `finally`) = exit. Ideal for a temporary change (folder, setting) and restoring it.'),
          'import os, tempfile\nfrom contextlib import contextmanager\n\n@contextmanager\ndef working_dir(path):\n    old = os.getcwd()\n    os.chdir(path)\n    try:\n        yield path\n    finally:\n        os.chdir(old)\n\nwith tempfile.TemporaryDirectory() as tmp:\n    with working_dir(tmp):\n        open("report.txt", "w").write("ok")\n        print(sorted(os.listdir(".")))\n    print("back:", os.getcwd() != tmp)', R),
        L(B('suppress وExitStack', 'suppress and ExitStack'),
          B('`suppress(FileNotFoundError)` يتجاهل خطأً معيّناً بوضوح (بدلاً من try/except/pass). و`ExitStack` يدير عدداً متغيراً من الـ context managers (مثلاً تفتح 10 ملفات حسب القائمة) ويغلقها كلها.', '`suppress(FileNotFoundError)` ignores a specific error explicitly (instead of try/except/pass). `ExitStack` manages a variable number of context managers (e.g. opening 10 files from a list) and closes them all.'),
          'import os\nfrom contextlib import suppress, ExitStack\n\nwith suppress(FileNotFoundError):\n    os.remove("does-not-exist.tmp")\nprint("no crash")\n\nnames = ["a.txt", "b.txt", "c.txt"]\nwith ExitStack() as stack:\n    files = [stack.enter_context(open(n, "w")) for n in names]\n    for f in files:\n        f.write("hello")\nprint(all(f.closed for f in files))', R)
      ],
      practice: [
        B('اكتب context manager يقيس الوقت ويسجّله في log.', 'Write a context manager that times a block and logs it.'),
        B('اكتب `@contextmanager` يغيّر متغير بيئة مؤقتاً.', 'Write a `@contextmanager` that temporarily changes an environment variable.'),
        B('استبدل try/except/pass لديك بـ suppress.', 'Replace a try/except/pass of yours with suppress.'),
        B('افتح عدداً متغيراً من الملفات بـ ExitStack.', 'Open a variable number of files with ExitStack.')
      ],
      words: [
        W('__enter__', 'الدالة التي تُستدعى في أول with', 'the method called at the start of a with block', '__enter__ returns the resource.'),
        W('__exit__', 'الدالة التي تُستدعى في آخر with حتى مع الخطأ', 'the method called at the end of with, even on error', '__exit__ closes the connection.'),
        W('contextmanager', 'decorator يحوّل generator إلى context manager', 'a decorator turning a generator into a context manager', 'Use contextmanager for quick helpers.'),
        W('suppress', 'تجاهل خطأ معيّن بوضوح', 'explicitly ignoring a specific error', 'suppress(FileNotFoundError) when deleting temp files.'),
        W('exitstack', 'إدارة عدد متغير من context managers', 'managing a variable number of context managers', 'ExitStack closes every opened file.')
      ],
      read: [{ lib: 'The Python Standard Library', what: B('اقرأ صفحة contextlib.', 'Read the contextlib page.') }, 'lib:Real Python Tutorials'],
      challenge: B('اكتب `@contextmanager` اسمه `transaction(conn)` لـ sqlite3: ينفّذ commit إذا سار كل شيء على ما يرام وrollback إذا حدث خطأ، وجرّبه بحالتين.', 'Write a `@contextmanager` called `transaction(conn)` for sqlite3: commit if all is well, roll back on error — and test both cases.'),
      quiz: [
        Q(B('__exit__ تُستدعى:', '__exit__ is called:'), [['دائماً، حتى مع الخطأ', 'always, even on error'], ['فقط إذا لم يحدث خطأ', 'only without errors'], ['أبدًا', 'never']], 0, B('هذا هو الهدف.', 'That is the point.')),
        Q(B('في @contextmanager الكود بعد yield:', 'In @contextmanager the code after yield:'), [['يُنفَّذ كـ exit (في finally)', 'runs as exit (in finally)'], ['لا يُنفَّذ', 'never runs'], ['قبل الـ with', 'runs before with']], 0, B('التنظيف.', 'Clean-up.')),
        Q(B('suppress أفضل من:', 'suppress is better than:'), [['try/except/pass', 'try/except/pass'], ['if', 'if'], ['for', 'for']], 0, B('أوضح.', 'Clearer.'))
      ] },

    { title: B('dataclasses متقدمة', 'Advanced dataclasses'),
      goal: B('تنشئ كائنات بيانات آمنة وسريعة تتحقق من نفسها.', 'Build data objects that are safe, fast and self-validating.'),
      learn: [
        L(B('frozen وsame-value', 'frozen and value equality'),
          B('`@dataclass(frozen=True)` يمنع التعديل بعد الإنشاء (**immutable**) — آمن للمشاركة ويمكن أن يكون مفتاح dict أو داخل set. إذا أردت أن «تعدّل»، فأنشئ نسخة بـ `dataclasses.replace`.', '`@dataclass(frozen=True)` forbids changes after creation (immutable) — safe to share, and usable as a dict key or in a set. To «change» it, make a copy with `dataclasses.replace`.'),
          'from dataclasses import dataclass, replace\n\n@dataclass(frozen=True)\nclass Money:\n    amount: int  # piasters\n    currency: str = "EGP"\n\nprice = Money(15000)\ntry:\n    price.amount = 1\nexcept Exception as e:\n    print(type(e).__name__)\nprint(replace(price, amount=20000), {price, Money(15000)})', R),
        L(B('__post_init__ للتحقق', '__post_init__ for validation'),
          B('`__post_init__` تُستدعى بعد الإنشاء — مكان التحقق والتنظيف: «الكمية موجبة»، «البريد lowercase». هكذا يستحيل إنشاء كائن خاطئ.', '`__post_init__` runs after creation — the place for checks and clean-up: «quantity is positive», «email is lowercase». It then becomes impossible to create an invalid object.'),
          'from dataclasses import dataclass, field\n\n@dataclass\nclass OrderLine:\n    sku: str\n    qty: int\n    price: int\n    tags: list[str] = field(default_factory=list)\n\n    def __post_init__(self):\n        self.sku = self.sku.strip().upper()\n        if self.qty <= 0:\n            raise ValueError(f"qty must be positive, got {self.qty}")\n\nprint(OrderLine(" tea-250 ", 2, 1500))\ntry:\n    OrderLine("TEA", 0, 1500)\nexcept ValueError as e:\n    print("Error:", e)', R),
        L(B('slots وorder', 'slots and order'),
          B('`slots=True` (بايثون 3.10+) يقلل الذاكرة ويمنع إضافة attributes بالخطأ (`line.qyt = 3` يُظهر خطأ). و`order=True` يضيف `<` و`>` حسب ترتيب الحقول — مفيد للفرز.', '`slots=True` (Python 3.10+) reduces memory and prevents adding attributes by mistake (`line.qyt = 3` raises an error). `order=True` adds `<` and `>` by field order — useful for sorting.'),
          'from dataclasses import dataclass\n\n@dataclass(slots=True, order=True)\nclass Task:\n    priority: int\n    name: str\n\ntasks = sorted([Task(3, "report"), Task(1, "invoice"), Task(2, "backup")])\nprint([t.name for t in tasks])\ntry:\n    tasks[0].prioirty = 5\nexcept AttributeError as e:\n    print("typo caught:", e)', R)
      ],
      practice: [
        B('أنشئ dataclass frozen للنقود وجرّب تعديله.', 'Make a frozen dataclass for money and try changing it.'),
        B('أضف __post_init__ يتحقق من 3 شروط.', 'Add a __post_init__ that checks 3 conditions.'),
        B('استخدم slots=True وأنشئ typo في اسم attribute.', 'Use slots=True and make a typo in an attribute name.'),
        B('رتّب المهام بـ order=True.', 'Sort tasks with order=True.')
      ],
      words: [
        W('frozen', 'dataclass لا يمكن تعديله بعد الإنشاء', 'a dataclass that cannot change after creation', 'Use frozen=True for value objects.'),
        W('__post_init__', 'دالة تعمل بعد إنشاء الـ dataclass', 'a method running after a dataclass is created', 'Validate inputs in __post_init__.'),
        W('slots', 'تخزين attributes ثابت أقل استهلاكاً للذاكرة', 'a fixed, memory-saving attribute layout', 'slots=True catches attribute typos.'),
        W('value object', 'كائن يُعرَّف بقيمته لا بهويته', 'an object defined by its value, not its identity', 'Money is a value object.'),
        W('dataclasses.replace', 'نسخة من dataclass بقيم مغيَّرة', 'a copy of a dataclass with some values changed', 'Use dataclasses.replace to change a frozen object.')
      ],
      read: [{ lib: 'dataclasses', what: B('اقرأ frozen وslots و__post_init__.', 'Read about frozen, slots and __post_init__.') }],
      challenge: B('صمّم نموذج طلب بـ dataclasses: `Money` (frozen)، `OrderLine` (تحقق في __post_init__)، `Order` (slots، مجموع محسوب)، وجرّب 6 حالات خاطئة يتم اكتشافها.', 'Design an order model with dataclasses: `Money` (frozen), `OrderLine` (checks in __post_init__), `Order` (slots, a computed total), and test 6 invalid cases that get caught.'),
      quiz: [
        Q(B('frozen=True يجعل الكائن:', 'frozen=True makes an object:'), [['لا يمكن تعديله', 'unchangeable'], ['أسرع دائماً', 'always faster'], ['مخفي', 'hidden']], 0, B('immutable.', 'Immutable.')),
        Q(B('التحقق من المدخلات مكانه:', 'Input checks belong in:'), [['__post_init__', '__post_init__'], ['__str__', '__str__'], ['__del__', '__del__']], 0, B('بعد الإنشاء.', 'After creation.')),
        Q(B('slots=True يكتشف:', 'slots=True catches:'), [['أخطاء كتابة أسماء attributes', 'attribute name typos'], ['أخطاء الشبكة', 'network errors'], ['القسمة على صفر', 'division by zero']], 0, B('لا attributes جديدة.', 'No new attributes.'))
      ] },

    { title: B('أنواع دقيقة', 'Precise types'),
      goal: B('تكتب type hints تصف الكود بدقة وتكتشف الأخطاء.', 'Write type hints that describe the code precisely and catch mistakes.'),
      learn: [
        L(B('Union وNone', 'Union and None'),
          B('`str | None` (**union type**) يعني أنه يمكن أن يُرجع نصاً أو None — وهذا يجبرك على التعامل مع الحالتين. استخدمها بدلاً من إرجاع "" أو -1 كعلامة. وفي الدوال: `def find(phone: str) -> Customer | None:`.', '`str | None` (a **union type**) means it may return text or None — and that forces you to handle both cases. Use it instead of returning "" or -1 as a signal. In functions: `def find(phone: str) -> Customer | None:`.'),
          'def find_email(customers: dict[str, str], name: str) -> str | None:\n    return customers.get(name)\n\nemail = find_email({"sara": "s@x.com"}, "omar")\nif email is None:\n    print("not found")\nelse:\n    print(email.upper())', R),
        L(B('Generics', 'Generics'),
          B('**generic** = نوع يحافظ على نوع ما بداخله: `def first(items: list[T]) -> T` يعني أنك إذا أعطيته list[int] أرجع int. بايثون 3.12 لديها شكل مختصر: `def first[T](items: list[T]) -> T:`. وفي الإصدارات الأقدم `TypeVar`.', 'A **generic** keeps the type of what it contains: `def first(items: list[T]) -> T` means give it list[int] and it returns int. Python 3.12 has a short form: `def first[T](items: list[T]) -> T:`. Older versions use `TypeVar`.'),
          'from typing import TypeVar\nT = TypeVar("T")\n\ndef first(items: list[T], default: T) -> T:\n    return items[0] if items else default\n\nprint(first([3, 1, 2], 0), first([], "none"))', R),
        L(B('Protocol: الكتابة بالشكل', 'Protocol: typing by shape'),
          B('**structural typing** بـ `Protocol`: «أي شيء فيه `send(text) -> bool` يصلح» دون وراثة. مثالي للـ notifiers: Telegram وEmail وFake للاختبار — كلها تطابق الـ Protocol نفسه.', '**Structural typing** with `Protocol`: «anything with `send(text) -> bool` will do», without inheritance. Ideal for notifiers: Telegram, Email and a Fake for tests — all match the same Protocol.'),
          'from typing import Protocol\n\nclass Notifier(Protocol):\n    def send(self, text: str) -> bool: ...\n\nclass FakeNotifier:\n    def __init__(self):\n        self.sent: list[str] = []\n    def send(self, text: str) -> bool:\n        self.sent.append(text)\n        return True\n\ndef alert(n: Notifier, msg: str) -> None:\n    n.send(f"[ALERT] {msg}")\n\nfake = FakeNotifier()\nalert(fake, "queue backlog 120")\nprint(fake.sent)', R)
      ],
      practice: [
        B('أضف `| None` إلى 3 دوال تُرجع قيمة قد لا تكون موجودة.', 'Add `| None` to 3 functions whose result may be missing.'),
        B('اكتب دالة generic بـ TypeVar.', 'Write a generic function with TypeVar.'),
        B('أنشئ Protocol لـ Notifier وclassين يطابقانه.', 'Write a Notifier Protocol and two classes matching it.'),
        B('استبدل قيم «العلامة» (-1، "") بـ None.', 'Replace «signal» values (-1, "") with None.')
      ],
      words: [
        W('union type', 'نوع يمكن أن يكون واحداً من أكثر من نوع', 'a type that may be one of several types', 'str | None is a union type.'),
        W('generic', 'نوع يحافظ على نوع ما بداخله', 'a type that preserves the type of its contents', 'first() is generic over T.'),
        W('typevar', 'متغير نوع للـ generics', 'a type variable for generics', 'Declare T with TypeVar.'),
        W('structural typing', 'التوافق بالشكل (الدوال) لا بالوراثة', 'compatibility by shape (methods), not inheritance', 'Protocol gives structural typing.'),
        W('optional value', 'قيمة يمكن أن تكون None', 'a value that may be None', 'Handle the optional value before using it.')
      ],
      read: ['lib:typing — Support for type hints', { lib: 'mypy documentation', what: B('اقرأ «Protocols and structural subtyping».', 'Read «Protocols and structural subtyping».') }],
      challenge: B('اكتب طبقة إشعارات typed: `Notifier` Protocol، وثلاثة تطبيقات (Telegram حقيقي اختياري، Email، Fake)، ودالة generic `retry_call[T]` تُرجع نوع الدالة نفسه.', 'Write a typed notifications layer: a `Notifier` Protocol, three implementations (optional real Telegram, Email, Fake), and a generic `retry_call[T]` returning the wrapped function’s type.'),
      quiz: [
        Q(B('`-> str | None` تقول:', '`-> str | None` says:'), [['يمكن أن تُرجع نصاً أو None', 'may return text or None'], ['نص دائماً', 'always text'], ['خطأ', 'an error']], 0, B('تعامل مع الاثنين.', 'Handle both.')),
        Q(B('Protocol يعمل بـ:', 'Protocol works by:'), [['الشكل (الدوال الموجودة)', 'shape (the methods present)'], ['الوراثة فقط', 'inheritance only'], ['الاسم', 'the name']], 0, B('structural.', 'Structural.')),
        Q(B('generic `first(list[int])` يُرجع:', 'generic `first(list[int])` returns:'), [['int', 'int'], ['list', 'list'], ['Any دائماً', 'always Any']], 0, B('يحافظ على النوع.', 'It keeps the type.'))
      ] },

    { title: B('mypy في العمل', 'mypy at work'),
      goal: B('تشغّل type checker يكتشف الأخطاء قبل أن يعمل الكود.', 'Run a type checker that catches mistakes before the code runs.'),
      learn: [
        L(B('أول تشغيل', 'The first run'),
          B('**type checker** مثل mypy يقرأ الـ hints ويُظهر الأخطاء دون أن يشغّل الكود: «Argument 1 has incompatible type»، «Item None has no attribute». ابدأ بـ `mypy src/`، ثم أضفه إلى الـ CI.', 'A **type checker** such as mypy reads the hints and reports mistakes without running the code: «Argument 1 has incompatible type», «Item None has no attribute». Start with `mypy src/`, then add it to CI.'),
          '$ mypy app/\napp/orders.py:14: error: Item "None" of "Customer | None" has no attribute "email"  [union-attr]\napp/orders.py:22: error: Argument 1 to "send" has incompatible type "int"; expected "str"  [arg-type]\nFound 2 errors in 1 file', T),
        L(B('خطوة بخطوة', 'Step by step'),
          B('**gradual typing**: لا يجب أن تكتب الأنواع للمشروع كله مرة واحدة. ابدأ بالأجزاء المهمة (الخدمات والنماذج)، وmypy يتجاهل افتراضياً الدوال التي بلا hints. ثم شدّد الإعدادات تدريجياً (`--strict` في النهاية).', '**Gradual typing**: you need not type the whole project at once. Start with the important parts (services and models); by default mypy skips functions without hints. Then tighten the settings gradually (`--strict` at the end).'),
          '# pyproject.toml\n[tool.mypy]\npython_version = "3.12"\nwarn_unused_ignores = true\n[[tool.mypy.overrides]]\nmodule = "app.services.*"\ndisallow_untyped_defs = true', T),
        L(B('reveal_type و# type: ignore', 'reveal_type and # type: ignore'),
          B('`reveal_type(x)` يجعل mypy يخبرك بنوع x كما فهمه — ممتاز للتعلّم والتشخيص. و`# type: ignore[code]` عندما تكون متأكداً أن mypy مخطئ — لكن مع كود الخطأ وتعليق يوضح السبب، ولا تكثر منه.', '`reveal_type(x)` makes mypy tell you what type it thinks x is — great for learning and diagnosing. `# type: ignore[code]` is for when you are sure mypy is wrong — but with the error code and a comment why, and sparingly.'),
          'customer = find("010…")\nreveal_type(customer)   # note: Revealed type is "Customer | None"\nlegacy.call(x)  # type: ignore[no-untyped-call]  # old library without stubs', T)
      ],
      practice: [
        B('شغّل mypy على مشروع بايثون من الرحلة.', 'Run mypy on a Python project from the journey.'),
        B('أصلح أول 5 أخطاء واكتب معنى كل واحد منها.', 'Fix the first 5 errors and write what each meant.'),
        B('استخدم reveal_type على 3 متغيرات.', 'Use reveal_type on 3 variables.'),
        B('أضف mypy إلى GitHub Actions.', 'Add mypy to GitHub Actions.')
      ],
      words: [
        W('type checker', 'أداة تفحص الأنواع دون تشغيل', 'a tool that checks types without running code', 'Run the type checker in CI.'),
        W('gradual typing', 'إضافة الأنواع إلى المشروع تدريجياً', 'adding types to a project step by step', 'Gradual typing starts with the services.'),
        W('reveal_type', 'أداة تعرض النوع الذي فهمه mypy', 'a helper showing the type mypy inferred', 'reveal_type showed Customer | None.'),
        W('type: ignore', 'تعليق يجعل mypy يتجاهل سطراً', 'a comment telling mypy to skip a line', 'Add the error code to every type: ignore.'),
        W('strict mode', 'إعداد صارم يطلب أنواعاً لكل شيء', 'a strict setting requiring types everywhere', 'Turn on strict mode for new modules.')
      ],
      read: ['lib:mypy documentation', 'lib:GitHub Actions: Building and testing Python'],
      challenge: B('اجعل مشروع بايثون من الرحلة «typed»: hints للنماذج والخدمات، وmypy بلا أخطاء على هذه الأجزاء، وإعدادات في pyproject، وmypy في CI.', 'Make a Python journey project «typed»: hints for models and services, mypy clean on those parts, settings in pyproject, and mypy in CI.'),
      quiz: [
        Q(B('mypy يجد الأخطاء:', 'mypy finds mistakes:'), [['دون أن يشغّل الكود', 'without running the code'], ['وقت التشغيل فقط', 'only at run time'], ['في الإنتاج', 'in production']], 0, B('ثابت.', 'Statically.')),
        Q(B('gradual typing:', 'Gradual typing:'), [['تبدأ بالأجزاء المهمة', 'start with the important parts'], ['كل شيء مرة واحدة', 'everything at once'], ['بدون أنواع', 'no types']], 0, B('تدريجي.', 'Gradual.')),
        Q(B('`# type: ignore` جيد:', 'A good `# type: ignore`:'), [['مع كود الخطأ والسبب', 'with the error code and a reason'], ['في كل سطر', 'on every line'], ['بدون سبب', 'with no reason']], 0, B('نادراً.', 'Rarely.'))
      ] },

    { title: B('حدود البيانات: Pydantic وdataclasses وEnum', 'Data boundaries: Pydantic, dataclasses and Enum'),
      goal: B('تعرف ماذا تستخدم وأين: تحقق عند الحدود، وأنواع خفيفة في الداخل.', 'Know which to use where: validation at the edges, light types inside.'),
      learn: [
        L(B('التحقق عند الحدود', 'Validate at the edges'),
          B('البيانات القادمة من الخارج (API، webhook، ملف) يمكن أن تكون أي شيء: تحقق منها عند **validation boundary** بـ Pydantic (أنواع، تحويل، رسائل خطأ واضحة). وداخل البرنامج استخدم dataclasses خفيفة تأكدت من سلامتها.', 'Data from outside (an API, a webhook, a file) can be anything: validate it at the **validation boundary** with Pydantic (types, conversion, clear error messages). Inside the program use light dataclasses you know are valid.'),
          'webhook JSON → Pydantic model (validate, convert "1500" → 1500) → domain dataclass → business logic', T),
        L(B('Enum للقيم الثابتة', 'Enum for fixed values'),
          B('حالات مثل `new/paid/shipped` لا تُكتب كنصوص في 20 مكاناً. `class Status(StrEnum)` يمنع الأخطاء الإملائية، ويتحول إلى نص عادي في JSON. والـ match يعمل معه جيداً.', 'Statuses like `new/paid/shipped` should not be strings typed in 20 places. `class Status(StrEnum)` prevents typos, and turns into a plain string in JSON. match works well with it.'),
          'from enum import StrEnum\n\nclass Status(StrEnum):\n    NEW = "new"\n    PAID = "paid"\n    SHIPPED = "shipped"\n\ns = Status("paid")\nprint(s, s == "paid", [x.value for x in Status])\ntry:\n    Status("payed")\nexcept ValueError as e:\n    print("typo caught:", e)', R),
        L(B('من الحد إلى الداخل', 'From the edge inwards'),
          B('مثال كامل بالمكتبة القياسية: دالة `parse_order(raw: dict) -> Order` تتحقق وتحوّل (كما يفعل Pydantic)، وتُرجع dataclass نظيفة أو تطلق خطأً واضحاً بكل المشكلات مرة واحدة.', 'A full example with the standard library: a `parse_order(raw: dict) -> Order` function validates and converts (as Pydantic would), returning a clean dataclass or raising a clear error listing every problem at once.'),
          'from dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Order:\n    id: int\n    total: int\n    phone: str\n\ndef parse_order(raw: dict) -> Order:\n    problems = []\n    try:\n        oid = int(raw.get("id", ""))\n    except ValueError:\n        problems.append("id must be a number"); oid = 0\n    total = raw.get("total")\n    if not isinstance(total, (int, float)) or total < 0:\n        problems.append("total must be a positive number")\n    phone = str(raw.get("phone", "")).strip()\n    if not phone.startswith("01") or len(phone) != 11:\n        problems.append("phone must look like 01xxxxxxxxx")\n    if problems:\n        raise ValueError("; ".join(problems))\n    return Order(oid, int(total), phone)\n\nprint(parse_order({"id": "7", "total": 300, "phone": "01012345678"}))\ntry:\n    parse_order({"id": "x", "total": -5, "phone": "123"})\nexcept ValueError as e:\n    print("Invalid:", e)', R)
      ],
      practice: [
        B('حدّد في مشروعك أين حدود البيانات (كل مدخل من الخارج).', 'Mark where your project’s data boundaries are (every outside input).'),
        B('أنشئ StrEnum للحالات واستبدل النصوص.', 'Create a StrEnum for statuses and replace the strings.'),
        B('اكتب parse function تُرجع كل المشكلات مرة واحدة.', 'Write a parse function that reports all problems at once.'),
        B('إذا كانت Pydantic مثبتة: أعد التحقق نفسه بـ BaseModel وقارن.', 'If Pydantic is installed: redo the same validation with BaseModel and compare.')
      ],
      words: [
        W('validation boundary', 'المكان الذي يتم فيه التحقق من البيانات الخارجية', 'the place where outside data is validated', 'The webhook handler is our validation boundary.'),
        W('domain model', 'كائنات تمثّل مفاهيم العمل التجاري', 'objects representing business concepts', 'Order is a domain model.'),
        W('parse, don\'t validate', 'حوّل البيانات إلى نوع موثوق بدلاً من الفحص المتكرر', 'turn data into a trusted type instead of re-checking it', 'Parse, don’t validate: return an Order.'),
        W('enum member', 'قيمة واحدة من Enum', 'one value of an Enum', 'Status.PAID is an enum member.'),
        W('typo-safe', 'محمي من أخطاء الكتابة', 'protected against spelling mistakes', 'StrEnum makes statuses typo-safe.')
      ],
      read: ['lib:Pydantic documentation', { lib: 'The Python Standard Library', what: B('اقرأ صفحة enum.', 'Read the enum page.') }],
      challenge: B('أنشئ طبقة حدود لـ webhook الطلبات: parse تُرجع dataclass أو كل المشكلات، وStatus كـ StrEnum، وmypy نظيف — واختبرها بـ 8 payloads (سليمة وخاطئة).', 'Build an edge layer for the orders webhook: a parser returning a dataclass or every problem, Status as a StrEnum, and clean mypy — test it with 8 payloads (valid and invalid).'),
      quiz: [
        Q(B('البيانات الخارجية يتم التحقق منها:', 'Outside data is validated:'), [['عند الحدود', 'at the boundary'], ['في كل دالة', 'in every function'], ['غير ضروري', 'never']], 0, B('مرة واحدة فقط.', 'Once.')),
        Q(B('StrEnum يمنع:', 'StrEnum prevents:'), [['أخطاء كتابة الحالات', 'typos in statuses'], ['الأخطاء الشبكية', 'network errors'], ['الذاكرة', 'memory use']], 0, B('typo-safe.', 'Typo-safe.')),
        Q(B('parse function الجيدة تُرجع:', 'A good parse function returns:'), [['كائناً نظيفاً أو كل المشكلات', 'a clean object or every problem'], ['أول مشكلة فقط', 'only the first problem'], ['None دائماً', 'always None']], 0, B('رسالة كاملة.', 'A full message.'))
      ] },

    { title: B('مراجعة الأسبوع ومشروعه', 'Week review and project'),
      goal: B('كود متين: موارد تُنظَّف، بيانات يُتحقق منها، وأنواع تُفحص.', 'Robust code: resources cleaned up, data validated, types checked.'),
      review: [
        B('__enter__/__exit__، @contextmanager، suppress وExitStack.', '__enter__/__exit__, @contextmanager, suppress and ExitStack.'),
        B('dataclasses: frozen، __post_init__، slots وorder.', 'Dataclasses: frozen, __post_init__, slots and order.'),
        B('| None، generics، وProtocol.', '| None, generics and Protocol.'),
        B('mypy والـ gradual typing وreveal_type.', 'mypy, gradual typing and reveal_type.'),
        B('التحقق عند الحدود وEnum والـ domain models.', 'Validation at the edges, Enum and domain models.')
      ],
      project: B('ابنِ «نواة طلبات» typed: parse عند الحد، وdataclasses (Money frozen، OrderLine بتحقق، Order بـ slots)، وStatus كـ StrEnum، وNotifier Protocol بثلاثة تطبيقات، وcontext manager للـ transaction في sqlite3، وmypy strict على الحزمة كلها في CI — مع اختبارات pytest.', 'Build a typed «orders core»: parsing at the edge, dataclasses (frozen Money, validated OrderLine, slotted Order), Status as a StrEnum, a Notifier Protocol with three implementations, a sqlite3 transaction context manager, and mypy strict on the whole package in CI — with pytest tests.'),
      test: [
        Q(B('with تضمن:', 'with guarantees:'), [['التنظيف حتى مع الخطأ', 'clean-up even on error'], ['السرعة', 'speed'], ['عدم وجود أخطاء', 'no errors']], 0, B('__exit__.', '__exit__.')),
        Q(B('__exit__ أرجعت True:', '__exit__ returned True:'), [['ابتُلع الخطأ', 'the error was swallowed'], ['تضاعف الخطأ', 'the error doubled'], ['لا أثر', 'no effect']], 0, B('نادراً ما تحتاجه.', 'Rarely wanted.')),
        Q(B('ExitStack لـ:', 'ExitStack is for:'), [['عدد متغير من context managers', 'a variable number of context managers'], ['ملف واحد', 'one file'], ['الأخطاء الشبكية', 'network errors']], 0, B('ديناميكي.', 'Dynamic.')),
        Q(B('تغيير dataclass frozen:', 'Changing a frozen dataclass:'), [['dataclasses.replace', 'dataclasses.replace'], ['setattr', 'setattr'], ['مستحيل تماماً', 'completely impossible']], 0, B('نسخة.', 'A copy.')),
        Q(B('slots=True:', 'slots=True:'), [['ذاكرة أقل ولا attributes جديدة', 'less memory and no new attributes'], ['أبطأ', 'slower'], ['frozen', 'frozen']], 0, B('اكتشاف typos.', 'Catches typos.')),
        Q(B('`Customer | None` يحتاج:', '`Customer | None` requires:'), [['التعامل مع None', 'handling None'], ['لا شيء', 'nothing'], ['try دائماً', 'always try']], 0, B('حالتين.', 'Two cases.')),
        Q(B('TypeVar لـ:', 'TypeVar is for:'), [['generics', 'generics'], ['المتغيرات العادية', 'normal variables'], ['البيئة', 'the environment']], 0, B('نوع متغير.', 'A type variable.')),
        Q(B('Protocol يسمح بـ:', 'Protocol allows:'), [['توافق دون وراثة', 'compatibility without inheritance'], ['وراثة متعددة إجبارية', 'forced multiple inheritance'], ['أسرع تشغيل', 'faster running']], 0, B('بالشكل.', 'By shape.')),
        Q(B('mypy مكانه أيضاً:', 'mypy also belongs in:'), [['CI', 'CI'], ['الإنتاج فقط', 'production only'], ['لا يوجد', 'nowhere']], 0, B('كل PR.', 'Every PR.')),
        Q(B('reveal_type:', 'reveal_type:'), [['يعرض النوع الذي فهمه mypy', 'shows the type mypy inferred'], ['يغيّر النوع', 'changes the type'], ['يشغّل الكود', 'runs the code']], 0, B('تشخيص.', 'Diagnosis.')),
        Q(B('Pydantic مكانه المثالي:', 'Pydantic’s ideal place:'), [['حدود البيانات الخارجية', 'outside data boundaries'], ['كل loop', 'every loop'], ['اللوج', 'logging']], 0, B('validation boundary.', 'The validation boundary.')),
        Q(B('Status("payed") مع StrEnum:', 'Status("payed") with a StrEnum:'), [['ValueError', 'a ValueError'], ['حالة جديدة', 'a new status'], ['None', 'None']], 0, B('اكتُشف typo.', 'Typo caught.'))
      ] }
  ]
};
