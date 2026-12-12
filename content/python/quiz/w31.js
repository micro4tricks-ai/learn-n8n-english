const B = (ar, en) => ({ ar, en });
const P = (code) => B('ماذا يطبع هذا الكود؟\n' + code, 'What does this code print?\n' + code);
const F = (ar, en, code) => B(ar + '\n' + code, en + '\n' + code);

module.exports = {
  options: {
    d1q0: [
      B('لأن البيانات الخام أصغر وأسرع في التقارير', 'raw data is smaller and faster for the daily reports'),
      B('حتى لا يستطيع المصدر حذف بياناته بعد ذلك', 'so that the source can no longer delete its records'),
      B('حتى لا نحتاج إلى كتابة مرحلة تحويل إطلاقاً', 'so that no transformation step is needed at all')
    ],
    d1q1: [
      B('قبل الاستخراج من المصدر', 'before extracting from the source'),
      B('في الذاكرة قبل التحميل', 'in memory, before loading'),
      B('داخل الـ API الخاص بالمصدر نفسه', 'inside the source system’s own API')
    ],
    d1q2: [
      B('يصبح الملف أطول وشكله أحسن', 'the file looks longer and nicer'),
      B('يعمل البرنامج أسرع تلقائياً', 'the program runs faster by itself'),
      B('لا نحتاج إلى كتابة اختبارات', 'no tests are needed afterwards')
    ],
    d2q0: [
      B('قبل الاستخراج', 'before the extraction starts'),
      B('بعد الاستخراج وقبل التحميل', 'after extracting, before loading'),
      B('مرة واحدة عند أول تشغيل فقط', 'only once, on the first run')
    ],
    d2q1: [
      B('نعم، دائماً صفوف مكررة', 'yes, it always duplicates rows'),
      B('لا، لأن الـ API يحذف المكرر', 'no, the API removes duplicates'),
      B('لا إذا كان التداخل أقل من ساعة', 'no, if the overlap is under an hour')
    ],
    d2q2: [
      B('معقد جداً في الكتابة', 'very complex to write'),
      B('يفوّت الصفوف المعدّلة', 'it misses changed rows'),
      B('يحتاج إلى حفظ آخر وقت نجاح', 'it needs a saved last-success time')
    ],
    d3q0: [
      B('يصبح البرنامج كله أسرع', 'the whole pipeline runs faster'),
      B('يقل عدد أسطر الملف', 'the file gets fewer lines'),
      B('لم تعد فيه صفوف مرفوضة', 'no rows are rejected any more')
    ],
    d3q1: [
      B('تحذف الصفوف التي سببت المشكلة', 'delete the rows that caused it'),
      B('تزيل الاختبار الذي يفشل', 'remove the failing test'),
      B('تصلّح الرقم في التقرير يدوياً', 'fix the number in the report by hand')
    ],
    d3q2: [
      B('كم مرة يُقرأ الصف', 'how often a row is read'),
      B('حجم كل صف', 'the size of each row'),
      B('من لديه صلاحية رؤية الصف', 'who is allowed to see a row')
    ],
    d4q0: [
      B('صفوف مكررة', 'duplicate rows'),
      B('خطأ في المرة الثانية', 'an error on the second run'),
      B('يُمسح اليوم القديم ولا يُحمَّل', 'the day is deleted and left empty')
    ],
    d4q1: [B('02:00 في اليوم نفسه', '02:00 the same day'), B('05:00 في اليوم نفسه', '05:00 the same day'), B('04:00 في اليوم نفسه', '04:00 the same day')],
    d4q2: [
      B('موعد ثابت للتقرير على أمل أن التحميل انتهى', 'a fixed report time, hoping the loads are done'),
      B('تشغّل التقرير يدوياً كل يوم', 'run the report by hand every day'),
      B('تشغّل التقرير قبل التحميلين', 'run the report before both loads')
    ],
    d5q0: [
      B('جيد، لا مشكلة', 'fine, no action needed'),
      B('أصبح الخط أسرع', 'the pipeline got faster'),
      B('احذف سجل التشغيل', 'clear the run history')
    ],
    d5q1: [
      B('يعمل أسرع', 'it runs faster'),
      B('لا تحتاج scheduler', 'no scheduler is needed'),
      B('لا تتكرر البيانات أبداً', 'data can never be duplicated')
    ],
    d5q2: [
      B('من كتب كل دالة', 'who wrote each function'),
      B('سعر السيرفر في الشهر', 'the monthly server price'),
      B('شكل كل صف خام', 'what each raw row looks like')
    ],
    t0: [B('load، extract، transform', 'load, extract, transform'), B('transform، extract، load', 'transform, extract, load'), B('extract، load، transform', 'extract, load, transform')],
    t1: [
      B('التقارير النهائية', 'the final reports'),
      B('كود التحويل', 'the transformation code'),
      B('البيانات بعد التنظيف فقط', 'only the cleaned data')
    ],
    t2: [
      B('كل البيانات كل مرة', 'all the data every time'),
      B('أول صفحة فقط', 'only the first page'),
      B('الصفوف المرفوضة فقط', 'only the rejected rows')
    ],
    t3: [
      B('تكرار الصفوف', 'duplicate rows'),
      B('البطء في التحميل', 'slow loading'),
      B('أخطاء النوع في التحويل', 'type errors in the transform')
    ],
    t4: [
      B('يكتب في القاعدة', 'writes to the database'),
      B('يقرأ الوقت الحالي', 'reads the current clock'),
      B('ينادي API كل مرة', 'calls an API each time')
    ],
    t5: [
      B('اختبار سرعة الدالة', 'a speed test of the function'),
      B('تشغيل الاختبارات بالتوازي', 'running tests in parallel'),
      B('قراءة المدخلات من لوحة المفاتيح', 'reading inputs from the keyboard')
    ],
    t6: [
      B('حجم الجدول', 'the table size'),
      B('ترتيب الأعمدة', 'the column order'),
      B('صلاحيات المستخدمين', 'user permissions')
    ],
    t7: [
      B('تكرر الصفوف', 'duplicates the rows'),
      B('ممنوعة تماماً', 'is forbidden'),
      B('ترمي IntegrityError', 'raises IntegrityError')
    ],
    t8: [
      B('cron لكل واحد بمواعيد تخمينية', 'a separate cron job each, with guessed times'),
      B('تشغّلهم يدوياً', 'running them by hand'),
      B('ملف واحد فيه time.sleep بينهما', 'one script with time.sleep between them')
    ],
    t9: [
      B('طبيعي', 'it is normal'),
      B('تُتجاهل', 'ignore it'),
      B('احذف تشغيل اليوم', 'delete today’s run')
    ],
    t10: [
      B('تحديد موعد الجدولة', 'setting the schedule time'),
      B('تحديد أعمدة التقرير', 'choosing report columns'),
      B('تحديد عدد الـ workers', 'setting the worker count')
    ],
    t11: [
      B('صحيح، هذا الأكثر أماناً', 'right, it is the safest'),
      B('لا فرق، النتيجة واحدة', 'it makes no difference'),
      B('صحيح، لأنه يمنع التكرار', 'right, it prevents duplicates')
    ]
  },
  test: [
    {
      q: P('def transform(rows):\n    good, bad = [], []\n    for r in rows:\n        try:\n            good.append(int(r))\n        except ValueError:\n            bad.append(r)\n    return good, bad\n\nprint(transform(["3", "x", "5"]))'),
      o: ["([3, 5], ['x'])", "([3, 'x', 5], [])", "(['3', '5'], ['x'])", "([3], ['x', '5'])"], a: 0,
      why: B('يوضع الصف الخاطئ في bad ويكمل الخط على الباقي.', 'The bad row goes into bad and the pipeline carries on with the rest.')
    },
    {
      q: P('import sqlite3\n\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE o (id INTEGER PRIMARY KEY, total INTEGER)")\nsql = """INSERT INTO o VALUES (?, ?)\nON CONFLICT(id) DO UPDATE SET total = excluded.total"""\ndef load(rows):\n    with db:\n        db.executemany(sql, rows)\n\nload([(1, 300), (2, 120)])\nload([(1, 300), (2, 125)])\nprint(db.execute("SELECT count(*), sum(total) FROM o").fetchone())'),
      o: ['(4, 845)', '(2, 425)', '(2, 420)', '(3, 545)'], a: 1,
      why: B('الـ upsert يحدّث المفاتيح نفسها: صفان فقط، والقيمة الأحدث 125.', 'The upsert updates the same keys: still two rows, with the newer value 125.')
    },
    {
      q: P('log = []\ntable = {}\n\ndef load(rows):\n    for r in rows:\n        log.append(r)\n        table[r["id"]] = r\n\nbatch = [{"id": 1}, {"id": 2}]\nload(batch)\nload(batch)\nprint(len(log), len(table))'),
      o: ['2 2', '4 4', '4 2', '2 4'], a: 2,
      why: B('الإضافة إلى list تكرر، لكن الحفظ بالمفتاح idempotent.', 'Appending to a list duplicates rows, while storing by key is idempotent.')
    },
    {
      q: P('from datetime import datetime, timedelta\n\nlast = datetime(2026, 10, 2, 0, 5)\nsince = last - timedelta(minutes=10)\nprint(since)'),
      o: ['2026-10-02 23:55:00', '2026-10-02 00:15:00', '2026-10-02 00:05:00', '2026-10-01 23:55:00'], a: 3,
      why: B('طرح 10 دقائق من 00:05 يعود إلى اليوم الذي قبله.', 'Subtracting 10 minutes from 00:05 goes back into the previous day.')
    },
    {
      q: P('from datetime import date, timedelta\n\nday = date(2026, 9, 29)\nend = date(2026, 10, 1)\nout = []\nwhile day <= end:\n    out.append(day.day)\n    day += timedelta(days=1)\nprint(out)'),
      o: ['[29, 30, 1]', '[29, 30]', '[29, 30, 31]', '[29, 1]'], a: 0,
      why: B('timedelta يتجاوز الشهر بشكل صحيح: سبتمبر 30 يوماً، و <= يشمل آخر يوم.', 'timedelta crosses the month correctly: September has 30 days, and <= includes the last day.')
    },
    {
      q: F('ما الذي يُكتب مكان ____ لكي يعدّ الـ backfill 3 أيام بما فيها الأخير؟', 'What fills ____ so the backfill counts 3 days, including the last one?', 'from datetime import date, timedelta\n\nday, end = date(2026, 9, 29), date(2026, 10, 1)\ncount = 0\nwhile day ____ end:\n    count += 1\n    day += timedelta(days=1)\nprint(count)'),
      o: ['<', '<=', '==', '>='], a: 1,
      why: B('< يتوقف قبل آخر يوم، و <= يشمله.', '< stops before the last day, while <= includes it.')
    },
    {
      q: P('def parse_total(s):\n    return round(float(s.replace(",", "").replace("EGP", "").strip()), 2)\n\nprint(parse_total("1,250.50 EGP"))'),
      o: ['1250', '1.25', '1250.5', 'ValueError'], a: 2,
      why: B('نحذف الفاصلة وكلمة EGP ثم نحوّل إلى رقم؛ الصفر الأخير لا يُطبع.', 'The comma and EGP are removed before converting; the trailing zero is not printed.')
    },
    {
      q: P('def clean_city(s):\n    s = s.strip().title()\n    return {"Cai": "Cairo", "Gizah": "Giza"}.get(s, s)\n\nprint(clean_city("  gIZAH "), clean_city("luxor"))'),
      o: ['Gizah Luxor', 'Giza luxor', 'Giza None', 'Giza Luxor'], a: 3,
      why: B('title تضبط الحروف، ثم يصلّح القاموس المعروف، وغير المعروف يبقى كما هو.', 'title fixes the case, the dictionary corrects known spellings, and unknown names stay as they are.')
    },
    {
      q: F('ما الذي يُكتب مكان ____ لكي يطبع الكود 14؟', 'What fills ____ so the code prints 14?', 'import argparse\nfrom datetime import date\n\np = argparse.ArgumentParser()\np.add_argument("--date", type=____)\nargs = p.parse_args(["--date", "2026-09-14"])\nprint(args.date.day)'),
      o: ['date.fromisoformat', 'str', 'date', 'date.fromtimestamp'], a: 0,
      why: B('date.fromisoformat يحوّل النص YYYY-MM-DD إلى تاريخ.', 'date.fromisoformat turns a YYYY-MM-DD string into a date.')
    },
    {
      q: B('أيّ سطر cron يشغّل الخط كل يوم الساعة 02:00 (بتوقيت السيرفر)؟', 'Which cron line runs the pipeline every day at 02:00 (server time)?'),
      o: ['2 0 * * *', '0 2 * * *', '* 2 * * *', '0 0 2 * *'], a: 1,
      why: B('الترتيب: دقيقة، ساعة، يوم الشهر، شهر، يوم الأسبوع.', 'The order is minute, hour, day of month, month, day of week.')
    },
    {
      q: B('تعطّل الخط عند الصفحة 40 من 80، وكل صفحة خام تُحفظ حالما تصل. ماذا تفعل؟', 'The pipeline fails at page 40 of 80, and each raw page is saved as soon as it arrives. What do you do?'),
      o: [
        B('تحذف الصفحات المحفوظة وتبدأ من الصفحة 1', 'delete the saved pages and start again from page 1'),
        B('تنفّذ load لـ 39 صفحة وتسجّل أن اليوم نجح', 'load 39 pages and record the day as successful'),
        B('تكمل الاستخراج من الصفحة 40', 'continue extracting from page 40'),
        B('تغيّر آخر وقت نجاح إلى الوقت الحالي', 'set the last success time to now')
      ], a: 2,
      why: B('الصفحات المحفوظة موجودة، فتكمل من مكان التوقف، ولا تسجّل نجاحاً قبل أن ينتهي كل شيء.', 'The saved pages are kept, so resume from where it stopped and do not record success until all is done.')
    },
    {
      q: P('def check(rows_in, rows_out, rejected, avg):\n    alerts = []\n    if rows_out == 0:\n        alerts.append("zero")\n    elif rows_out < avg / 2:\n        alerts.append("low")\n    if rejected / rows_in > 0.05:\n        alerts.append("rejects")\n    return alerts\n\nprint(check(1300, 1200, 100, 4700))'),
      o: ["['low']", "['rejects']", "['zero', 'rejects']", "['low', 'rejects']"], a: 3,
      why: B('1200 أقل من نصف 4700، و 100 من 1300 نحو 7.7% أي فوق 5%.', '1200 is below half of 4700, and 100 of 1300 is about 7.7%, above 5%.')
    }
  ]
};
