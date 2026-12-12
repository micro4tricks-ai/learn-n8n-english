const B = (ar, en) => ({ ar, en });
const P = (code) => B('الكود ده بيطبع إيه؟\n' + code, 'What does this code print?\n' + code);
const F = (ar, en, code) => B(ar + '\n' + code, en + '\n' + code);

module.exports = {
  options: {
    d1q0: [
      B('عشان البيانات الخام أصغر وأسرع في التقارير', 'raw data is smaller and faster for the daily reports'),
      B('عشان المصدر ميقدرش يمسح بياناته بعد كده', 'so that the source can no longer delete its records'),
      B('عشان مانحتاجش نكتب مرحلة تحويل خالص', 'so that no transformation step is needed at all')
    ],
    d1q1: [
      B('قبل الاستخراج من المصدر', 'before extracting from the source'),
      B('في الذاكرة قبل التحميل', 'in memory, before loading'),
      B('جوه الـ API بتاع المصدر نفسه', 'inside the source system’s own API')
    ],
    d1q2: [
      B('الملف يبقى أطول وشكله أحسن', 'the file looks longer and nicer'),
      B('البرنامج يشتغل أسرع تلقائيًا', 'the program runs faster by itself'),
      B('مانحتاجش نكتب اختبارات', 'no tests are needed afterwards')
    ],
    d2q0: [
      B('قبل الاستخراج', 'before the extraction starts'),
      B('بعد الاستخراج وقبل التحميل', 'after extracting, before loading'),
      B('مرة واحدة أول تشغيل بس', 'only once, on the first run')
    ],
    d2q1: [
      B('أيوه، دايمًا صفوف مكررة', 'yes, it always duplicates rows'),
      B('لأ، لأن الـ API بيشيل المكرر', 'no, the API removes duplicates'),
      B('لأ لو التداخل أقل من ساعة', 'no, if the overlap is under an hour')
    ],
    d2q2: [
      B('معقد جدًا في الكتابة', 'very complex to write'),
      B('بيفوّت الصفوف المتعدّلة', 'it misses changed rows'),
      B('محتاج نحفظ آخر وقت نجاح', 'it needs a saved last-success time')
    ],
    d3q0: [
      B('البرنامج كله بيبقى أسرع', 'the whole pipeline runs faster'),
      B('عدد سطور الملف بيقل', 'the file gets fewer lines'),
      B('مبقاش فيه صفوف مرفوضة', 'no rows are rejected any more')
    ],
    d3q1: [
      B('تمسح الصفوف اللي عملت المشكلة', 'delete the rows that caused it'),
      B('تشيل الاختبار اللي بيفشل', 'remove the failing test'),
      B('تصلّح الرقم في التقرير بإيدك', 'fix the number in the report by hand')
    ],
    d3q2: [
      B('الصف بيتقري كام مرة', 'how often a row is read'),
      B('حجم كل صف', 'the size of each row'),
      B('مين عنده صلاحية يشوف الصف', 'who is allowed to see a row')
    ],
    d4q0: [
      B('صفوف مكررة', 'duplicate rows'),
      B('خطأ في المرة التانية', 'an error on the second run'),
      B('اليوم القديم بيتمسح ومايتحملش', 'the day is deleted and left empty')
    ],
    d4q1: [B('02:00 في نفس اليوم', '02:00 the same day'), B('05:00 في نفس اليوم', '05:00 the same day'), B('04:00 في نفس اليوم', '04:00 the same day')],
    d4q2: [
      B('ميعاد ثابت للتقرير على أمل التحميل خلص', 'a fixed report time, hoping the loads are done'),
      B('تشغّل التقرير بإيدك كل يوم', 'run the report by hand every day'),
      B('تشغّل التقرير قبل التحميلين', 'run the report before both loads')
    ],
    d5q0: [
      B('تمام، مفيش مشكلة', 'fine, no action needed'),
      B('الخط بقى أسرع', 'the pipeline got faster'),
      B('امسح سجل التشغيل', 'clear the run history')
    ],
    d5q1: [
      B('يشتغل أسرع', 'it runs faster'),
      B('ماتحتاجش scheduler', 'no scheduler is needed'),
      B('البيانات متتكررش أبدًا', 'data can never be duplicated')
    ],
    d5q2: [
      B('مين كتب كل دالة', 'who wrote each function'),
      B('سعر السيرفر في الشهر', 'the monthly server price'),
      B('شكل كل صف خام', 'what each raw row looks like')
    ],
    t0: [B('load، extract، transform', 'load, extract, transform'), B('transform، extract، load', 'transform, extract, load'), B('extract، load، transform', 'extract, load, transform')],
    t1: [
      B('التقارير النهائية', 'the final reports'),
      B('كود التحويل', 'the transformation code'),
      B('البيانات بعد التنضيف بس', 'only the cleaned data')
    ],
    t2: [
      B('كل البيانات كل مرة', 'all the data every time'),
      B('أول صفحة بس', 'only the first page'),
      B('الصفوف المرفوضة بس', 'only the rejected rows')
    ],
    t3: [
      B('تكرار الصفوف', 'duplicate rows'),
      B('البطء في التحميل', 'slow loading'),
      B('أخطاء النوع في التحويل', 'type errors in the transform')
    ],
    t4: [
      B('بيكتب في القاعدة', 'writes to the database'),
      B('بيقرا الوقت الحالي', 'reads the current clock'),
      B('بينادي API كل مرة', 'calls an API each time')
    ],
    t5: [
      B('اختبار سرعة الدالة', 'a speed test of the function'),
      B('تشغيل الاختبارات بالتوازي', 'running tests in parallel'),
      B('قراية المدخلات من الكيبورد', 'reading inputs from the keyboard')
    ],
    t6: [
      B('حجم الجدول', 'the table size'),
      B('ترتيب الأعمدة', 'the column order'),
      B('صلاحيات المستخدمين', 'user permissions')
    ],
    t7: [
      B('بتكرر الصفوف', 'duplicates the rows'),
      B('ممنوعة خالص', 'is forbidden'),
      B('بترمي IntegrityError', 'raises IntegrityError')
    ],
    t8: [
      B('cron لكل واحد بمواعيد متخمّنة', 'a separate cron job each, with guessed times'),
      B('تشغّلهم بإيدك', 'running them by hand'),
      B('ملف واحد فيه time.sleep بينهم', 'one script with time.sleep between them')
    ],
    t9: [
      B('طبيعي', 'it is normal'),
      B('تتجاهل', 'ignore it'),
      B('امسح تشغيل اليوم', 'delete today’s run')
    ],
    t10: [
      B('تحديد ميعاد الجدولة', 'setting the schedule time'),
      B('تحديد أعمدة التقرير', 'choosing report columns'),
      B('تحديد عدد الـ workers', 'setting the worker count')
    ],
    t11: [
      B('صح، ده الأأمن', 'right, it is the safest'),
      B('مش فارق، النتيجة واحدة', 'it makes no difference'),
      B('صح، لأنه بيمنع التكرار', 'right, it prevents duplicates')
    ]
  },
  test: [
    {
      q: P('def transform(rows):\n    good, bad = [], []\n    for r in rows:\n        try:\n            good.append(int(r))\n        except ValueError:\n            bad.append(r)\n    return good, bad\n\nprint(transform(["3", "x", "5"]))'),
      o: ["([3, 5], ['x'])", "([3, 'x', 5], [])", "(['3', '5'], ['x'])", "([3], ['x', '5'])"], a: 0,
      why: B('الصف الغلط بيتحط في bad والخط بيكمّل على الباقي.', 'The bad row goes into bad and the pipeline carries on with the rest.')
    },
    {
      q: P('import sqlite3\n\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE o (id INTEGER PRIMARY KEY, total INTEGER)")\nsql = """INSERT INTO o VALUES (?, ?)\nON CONFLICT(id) DO UPDATE SET total = excluded.total"""\ndef load(rows):\n    with db:\n        db.executemany(sql, rows)\n\nload([(1, 300), (2, 120)])\nload([(1, 300), (2, 125)])\nprint(db.execute("SELECT count(*), sum(total) FROM o").fetchone())'),
      o: ['(4, 845)', '(2, 425)', '(2, 420)', '(3, 545)'], a: 1,
      why: B('الـ upsert بيحدّث نفس المفاتيح: صفين بس، والقيمة الأحدث 125.', 'The upsert updates the same keys: still two rows, with the newer value 125.')
    },
    {
      q: P('log = []\ntable = {}\n\ndef load(rows):\n    for r in rows:\n        log.append(r)\n        table[r["id"]] = r\n\nbatch = [{"id": 1}, {"id": 2}]\nload(batch)\nload(batch)\nprint(len(log), len(table))'),
      o: ['2 2', '4 4', '4 2', '2 4'], a: 2,
      why: B('الإضافة لـ list بتكرر، لكن الحفظ بالمفتاح idempotent.', 'Appending to a list duplicates rows, while storing by key is idempotent.')
    },
    {
      q: P('from datetime import datetime, timedelta\n\nlast = datetime(2026, 10, 2, 0, 5)\nsince = last - timedelta(minutes=10)\nprint(since)'),
      o: ['2026-10-02 23:55:00', '2026-10-02 00:15:00', '2026-10-02 00:05:00', '2026-10-01 23:55:00'], a: 3,
      why: B('طرح 10 دقايق من 00:05 بيرجع لليوم اللي قبله.', 'Subtracting 10 minutes from 00:05 goes back into the previous day.')
    },
    {
      q: P('from datetime import date, timedelta\n\nday = date(2026, 9, 29)\nend = date(2026, 10, 1)\nout = []\nwhile day <= end:\n    out.append(day.day)\n    day += timedelta(days=1)\nprint(out)'),
      o: ['[29, 30, 1]', '[29, 30]', '[29, 30, 31]', '[29, 1]'], a: 0,
      why: B('timedelta بيعدّي الشهر صح: سبتمبر 30 يوم، و <= بيشمل آخر يوم.', 'timedelta crosses the month correctly: September has 30 days, and <= includes the last day.')
    },
    {
      q: F('إيه اللي يتكتب مكان ____ عشان الـ backfill يعدّ 3 أيام بما فيهم الأخير؟', 'What fills ____ so the backfill counts 3 days, including the last one?', 'from datetime import date, timedelta\n\nday, end = date(2026, 9, 29), date(2026, 10, 1)\ncount = 0\nwhile day ____ end:\n    count += 1\n    day += timedelta(days=1)\nprint(count)'),
      o: ['<', '<=', '==', '>='], a: 1,
      why: B('< بيقف قبل آخر يوم، و <= بيشمله.', '< stops before the last day, while <= includes it.')
    },
    {
      q: P('def parse_total(s):\n    return round(float(s.replace(",", "").replace("EGP", "").strip()), 2)\n\nprint(parse_total("1,250.50 EGP"))'),
      o: ['1250', '1.25', '1250.5', 'ValueError'], a: 2,
      why: B('بنشيل الفاصلة وكلمة EGP وبعدين نحوّل لرقم؛ الصفر الأخير مش بيتطبع.', 'The comma and EGP are removed before converting; the trailing zero is not printed.')
    },
    {
      q: P('def clean_city(s):\n    s = s.strip().title()\n    return {"Cai": "Cairo", "Gizah": "Giza"}.get(s, s)\n\nprint(clean_city("  gIZAH "), clean_city("luxor"))'),
      o: ['Gizah Luxor', 'Giza luxor', 'Giza None', 'Giza Luxor'], a: 3,
      why: B('title بتظبط الحروف، وبعدين القاموس بيصلّح المعروف، وغير المعروف بيفضل زي ما هو.', 'title fixes the case, the dictionary corrects known spellings, and unknown names stay as they are.')
    },
    {
      q: F('إيه اللي يتكتب مكان ____ عشان الكود يطبع 14؟', 'What fills ____ so the code prints 14?', 'import argparse\nfrom datetime import date\n\np = argparse.ArgumentParser()\np.add_argument("--date", type=____)\nargs = p.parse_args(["--date", "2026-09-14"])\nprint(args.date.day)'),
      o: ['date.fromisoformat', 'str', 'date', 'date.fromtimestamp'], a: 0,
      why: B('date.fromisoformat بيحوّل النص YYYY-MM-DD لتاريخ.', 'date.fromisoformat turns a YYYY-MM-DD string into a date.')
    },
    {
      q: B('أنهي سطر cron بيشغّل الخط كل يوم الساعة 02:00 (بتوقيت السيرفر)؟', 'Which cron line runs the pipeline every day at 02:00 (server time)?'),
      o: ['2 0 * * *', '0 2 * * *', '* 2 * * *', '0 0 2 * *'], a: 1,
      why: B('الترتيب: دقيقة، ساعة، يوم الشهر، شهر، يوم الأسبوع.', 'The order is minute, hour, day of month, month, day of week.')
    },
    {
      q: B('الخط وقع عند الصفحة 40 من 80، وكل صفحة خام بتتحفظ أول ما توصل. تعمل إيه؟', 'The pipeline fails at page 40 of 80, and each raw page is saved as soon as it arrives. What do you do?'),
      o: [
        B('تمسح الصفحات المحفوظة وتبدأ من الصفحة 1', 'delete the saved pages and start again from page 1'),
        B('تعمل load لـ 39 صفحة وتسجّل إن اليوم نجح', 'load 39 pages and record the day as successful'),
        B('تكمّل الاستخراج من الصفحة 40', 'continue extracting from page 40'),
        B('تغيّر آخر وقت نجاح للوقت الحالي', 'set the last success time to now')
      ], a: 2,
      why: B('الصفحات المحفوظة موجودة، فتكمّل من مكان الوقفة، ومتسجّلش نجاح قبل ما كله يخلص.', 'The saved pages are kept, so resume from where it stopped and do not record success until all is done.')
    },
    {
      q: P('def check(rows_in, rows_out, rejected, avg):\n    alerts = []\n    if rows_out == 0:\n        alerts.append("zero")\n    elif rows_out < avg / 2:\n        alerts.append("low")\n    if rejected / rows_in > 0.05:\n        alerts.append("rejects")\n    return alerts\n\nprint(check(1300, 1200, 100, 4700))'),
      o: ["['low']", "['rejects']", "['zero', 'rejects']", "['low', 'rejects']"], a: 3,
      why: B('1200 أقل من نص 4700، و 100 من 1300 حوالي 7.7% يعني فوق 5%.', '1200 is below half of 4700, and 100 of 1300 is about 7.7%, above 5%.')
    }
  ]
};
