const B = (ar, en) => ({ ar, en });
const P = (code) => B('الكود ده بيطبع إيه؟\n' + code, 'What does this code print?\n' + code);
const F = (ar, en, code) => B(ar + '\n' + code, en + '\n' + code);

module.exports = {
  options: {
    d1q0: [
      B('الاختبارات بتشتغل أسرع بكتير', 'tests run much faster'),
      B('مبتحتاجش pyproject.toml', 'no pyproject.toml is needed'),
      B('الاختبارات بتقرا الملفات اللي جنبها على طول', 'tests import the files lying next to them')
    ],
    d1q1: [
      B('بيعمل wheel في dist/', 'builds a wheel in dist/'),
      B('بيثبّت نسخة ثابتة محتاجة إعادة تثبيت', 'installs a frozen copy you must reinstall'),
      B('بيحدّث كل المكتبات المتثبتة', 'upgrades every installed library')
    ],
    d1q2: [
      B('ملف اختبار', 'a test file'),
      B('ملف .py في فولدر scripts/', 'a .py file in a scripts/ folder'),
      B('مهمة تتنفّذ وقت التثبيت', 'a task that runs at install time')
    ],
    d2q0: [
      B('أرشيف الكود المصدري (.tar.gz)', 'the source archive (.tar.gz)'),
      B('بيئة افتراضية جاهزة', 'a ready-made virtual environment'),
      B('ملف فيه قايمة المكتبات', 'a file listing libraries')
    ],
    d2q1: ['2.0.0', '1.4.3', '1.4.2.1'],
    d2q2: [
      B('في كل ملف .py', 'in every .py file'),
      B('في pyproject و __init__ و README', 'in pyproject, __init__ and the README'),
      B('في اسم الفولدر', 'in the folder name')
    ],
    d3q0: [
      B('تسريع البرنامج', 'making the program faster'),
      B('حماية المدخلات', 'securing the inputs'),
      B('قراية المدخلات من ملف تلقائيًا', 'reading inputs from a file by itself')
    ],
    d3q1: ['stdout', 'stdin', 'argv'],
    d3q2: [
      B('نجاح', 'success'),
      B('اتطبع سطر واحد', 'one line was printed'),
      B('البرنامج لسه شغّال', 'the program is still running')
    ],
    d4q0: ['GitHub Pages', 'Docker Hub', 'npm registry'],
    d4q1: [
      B('كتابة الاختبارات', 'writing the tests'),
      B('كتابة الـ README', 'writing a README'),
      B('تغيير رقم الإصدار مع كل نشر', 'bumping the version on each publish')
    ],
    d4q2: [
      B('docstring الدالة الأولى', 'the first docstring'),
      B('ملف LICENSE', 'the LICENSE file'),
      B('رسايل الـ commits', 'the commit messages')
    ],
    d5q0: [
      B('امسحها في patch على طول', 'delete it in a patch'),
      B('سيبها للأبد ومتقولش حاجة', 'keep it forever and say nothing'),
      B('غيّر اسمها في minor من غير تحذير', 'rename it in a minor with no warning')
    ],
    d5q1: [
      B('أحدث إصدار بس على كل الأنظمة', 'only the newest version, on every system'),
      B('التوثيق على كل نظام', 'the docs on every system'),
      B('إصدار واحد على Linux', 'a single version on Linux')
    ],
    d5q2: [
      B('التحذير يتكرر مرتين', 'the warning is shown twice'),
      B('التحذير بيتحوّل لـ error', 'the warning becomes an error'),
      B('التحذير يشاور على سطر warnings.warn', 'the warning points to the warn() line')
    ],
    t0: [
      B('تعمل متغير global من جوه دالة', 'creating a global variable inside a function'),
      B('استيراد متغير من ملف تاني', 'importing a variable from another file'),
      B('تمنع تعديل المتغير', 'blocking changes to a variable')
    ],
    t1: [
      B('class فيه __call__ بس', 'a class with only __call__'),
      B('طبقة wrapper واحدة', 'a single wrapper layer'),
      B('lambda بدل def', 'a lambda instead of def')
    ],
    t2: [
      B('التجهيز', 'the set-up'),
      B('مش بيتنفّذ', 'code that never runs'),
      B('جسم بلوك with', 'the with block body')
    ],
    t3: [
      B('أسرع بكتير', 'is much faster'),
      B('ملوش حقول', 'has no fields'),
      B('مينفعش تعمل منه نسختين', 'allows only one instance')
    ],
    t4: [
      B('وراثة إجبارية', 'forced inheritance'),
      B('فحص الأنواع وقت التشغيل', 'type checks while the program runs'),
      B('توافق باسم الـ class', 'matching by class name')
    ],
    t5: ['ThreadPoolExecutor', 'asyncio.gather', 'threading.Lock'],
    t6: [
      B('يقفل البرنامج', 'exits the program'),
      B('يحدد وقت لكل مهمة', 'limits the time of each task'),
      B('يشغّل المهام على أكتر من core', 'spreads tasks over CPU cores')
    ],
    t7: [
      B('الفيروسات', 'viruses'),
      B('البطء وقت التشغيل', 'slow code at run time'),
      B('المكتبات القديمة جوه الحزمة', 'outdated libraries in the package')
    ],
    t8: [
      B('أرشيف المصدر', 'a source archive'),
      B('ملف إعدادات CI', 'a CI settings file'),
      B('بيئة virtual متضغوطة', 'a zipped virtual environment')
    ],
    t9: ['[project.commands]', '[build-system]', '[project.dependencies]'],
    t10: [
      B('نشر يدوي من جهازك', 'publishing by hand from your PC'),
      B('حفظ token في كود الـ repo', 'keeping the token inside the repo code'),
      B('نشر على TestPyPI بس', 'publishing to TestPyPI only')
    ],
    t11: [
      B('حذف فوري', 'immediate deletion'),
      B('تغيير اسمها من غير ما تقول', 'renaming it silently'),
      B('ترمي RuntimeError لما تتنادى', 'raise RuntimeError when it is called')
    ]
  },
  test: [
    {
      q: P('import argparse\n\np = argparse.ArgumentParser()\np.add_argument("numbers", nargs="+")\np.add_argument("--strict", action="store_true")\nargs = p.parse_args(["1", "2"])\nprint(args.numbers, args.strict)'),
      o: ["['1', '2'] False", "['1', '2'] True", '[1, 2] False', "['1', '2'] None"], a: 0,
      why: B('المدخلات بتفضل نصوص، و store_true قيمتها False لو الخيار ما اتكتبش.', 'Inputs stay strings, and a store_true option is False when you do not pass it.')
    },
    {
      q: P('from packaging.version import Version\n\nprint("1.10.0" > "1.9.3", Version("1.10.0") > Version("1.9.3"))'),
      o: ['True True', 'False True', 'False False', 'True False'], a: 1,
      why: B('مقارنة النصوص حرف حرف فـ "1" أصغر من "9"، لكن Version بتقارن الأرقام.', 'String comparison goes character by character, so "1" is less than "9", while Version compares numbers.')
    },
    {
      q: P('def main(argv):\n    bad = [n for n in argv if not n.isdigit()]\n    return 1 if bad else 0\n\nprint(main(["12", "x"]), main([]))'),
      o: ['0 0', '1 1', '1 0', '0 1'], a: 2,
      why: B('"x" مش أرقام فالأول بيرجّع 1، والليستة الفاضية مفيهاش غلط فبترجّع 0.', '"x" is not digits, so the first call returns 1; the empty list has nothing bad, so 0.')
    },
    {
      q: P('import warnings\n\ndef old():\n    warnings.warn("use new()", DeprecationWarning, stacklevel=2)\n    return 5\n\nwith warnings.catch_warnings(record=True) as w:\n    warnings.simplefilter("always")\n    x = old()\nprint(x, len(w), w[0].category.__name__)'),
      o: ['None 1 DeprecationWarning', '5 2 DeprecationWarning', '5 1 UserWarning', '5 1 DeprecationWarning'], a: 3,
      why: B('التحذير مش بيوقف الدالة: بترجّع 5، وبيتسجّل تحذير واحد من نوع DeprecationWarning.', 'A warning does not stop the function: it returns 5 and one DeprecationWarning is recorded.')
    },
    {
      q: P('import warnings\n\nwarnings.simplefilter("error")\ntry:\n    warnings.warn("old", DeprecationWarning)\n    print("A")\nexcept DeprecationWarning:\n    print("B")'),
      o: ['B', 'A', 'A B', 'old'], a: 0,
      why: B('فلتر "error" بيحوّل التحذير لـ exception؛ مفيد في الاختبارات عشان تمسك الدوال القديمة.', 'The "error" filter turns a warning into an exception, which helps tests catch deprecated calls.')
    },
    {
      q: P('from importlib.metadata import version, PackageNotFoundError\n\ntry:\n    v = version("no-such-package-xyz-123")\nexcept PackageNotFoundError:\n    v = "0.0.0+local"\nprint(v)'),
      o: ['None', '0.0.0+local', '0.1.0', 'ModuleNotFoundError'], a: 1,
      why: B('الحزمة مش متثبتة فـ version بترمي PackageNotFoundError والكود بيحط القيمة البديلة.', 'The package is not installed, so version raises PackageNotFoundError and the fallback is used.')
    },
    {
      q: F('إيه اللي يتكتب مكان ____ عشان الكود يطبع [\'a\', \'b\']؟', "What fills ____ so the code prints ['a', 'b']?", 'import argparse\n\np = argparse.ArgumentParser()\np.add_argument("numbers", nargs=____)\nargs = p.parse_args(["a", "b"])\nprint(args.numbers)'),
      o: ['"?"', '1', '"+"', 'None'], a: 2,
      why: B('nargs="+" معناها مدخل واحد أو أكتر، وبتتجمّع في list.', 'nargs="+" means one or more values, collected into a list.')
    },
    {
      q: B('أنهي سطر تحت [project.scripts] يعمل أمر اسمه egypt-phone يشغّل main في egypt_phone/cli.py؟', 'Which line under [project.scripts] creates an egypt-phone command that runs main in egypt_phone/cli.py?'),
      o: [
        'egypt-phone = "egypt_phone.cli.main"',
        'egypt_phone.cli:main = "egypt-phone"',
        'egypt-phone = "egypt_phone/cli.py:main()"',
        'egypt-phone = "egypt_phone.cli:main"'
      ], a: 3,
      why: B('الشكل: اسم الأمر = "الموديول:الدالة"، بنقطة بين الأجزاء ونقطتين قبل الدالة.', 'The form is command = "module:function", with dots between module parts and a colon before the function.')
    },
    {
      q: B('حزمتك إصدارها 2.3.1 وغيّرت اسم دالة أساسية بشكل يكسر كود المستخدمين. الإصدار الجاي؟', 'Your package is at 2.3.1 and you rename a core function, which breaks user code. What is the next version?'),
      o: ['3.0.0', '2.4.0', '2.3.2', '3.3.1'], a: 0,
      why: B('أي تغيير بيكسر التوافق = major، والأجزاء اللي بعده بترجع صفر.', 'A breaking change bumps the major number and resets the others to zero.')
    },
    {
      q: B('نشرت 0.2.0 على PyPI واكتشفت bug. تعمل إيه؟', 'You published 0.2.0 to PyPI and then found a bug. What do you do?'),
      o: [
        B('ترفع ملف مصلّح بنفس الرقم 0.2.0 فوق القديم', 'upload a fixed file as 0.2.0 over the old one'),
        B('تصلّحه وتنشر 0.2.1', 'fix it and publish 0.2.1'),
        B('تمسح 0.2.0 وترفعه تاني بنفس الاسم', 'delete 0.2.0 and upload the same filename again'),
        B('تعدّل الكود على GitHub بس', 'change the code on GitHub only')
      ], a: 1,
      why: B('PyPI مش بيسمح بإعادة استخدام نفس الرقم أو اسم الملف، فالإصلاح بيبقى patch جديد.', 'PyPI does not let you reuse a version filename, so the fix ships as a new patch release.')
    },
    {
      q: B('قبل النشر: إزاي تتأكد إن ملف بيانات موجود فعلًا جوه الـ wheel؟', 'Before publishing, how do you confirm that a data file is really inside the wheel?'),
      o: [
        B('تبص على فولدر src/ على جهازك', 'look in the src/ folder on your machine'),
        B('تشغّل الاختبارات بعد pip install -e .', 'run the tests after pip install -e .'),
        'python -m zipfile -l dist/yourfile.whl',
        B('تقرا pyproject.toml', 'read pyproject.toml')
      ], a: 2,
      why: B('الـ wheel ملف zip، فعرض محتوياته بيوريك بالظبط إيه اللي هيوصل للمستخدم.', 'A wheel is a zip file, so listing it shows exactly what users will receive.')
    },
    {
      q: P('def to_e164(raw):\n    digits = "".join(c for c in raw if c.isdigit())\n    if digits.startswith("0") and len(digits) == 11:\n        return "+20" + digits[1:]\n    return None\n\nprint(to_e164("010 1234-5678"))'),
      o: ['+2001012345678', '+20 10 1234-5678', 'None', '+201012345678'], a: 3,
      why: B('الدالة بتشيل أي حاجة مش رقم، وبعدين تشيل الصفر الأول وتضيف +20.', 'It drops everything that is not a digit, then replaces the leading 0 with +20.')
    }
  ]
};
