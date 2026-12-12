const B = (ar, en) => ({ ar, en });
const P = (code) => B('ماذا يطبع هذا الكود؟\n' + code, 'What does this code print?\n' + code);
const F = (ar, en, code) => B(ar + '\n' + code, en + '\n' + code);

module.exports = {
  options: {
    d1q0: ['uniqueness', 'freshness', 'consistency'],
    d1q1: [
      B('طبيعي تماماً', 'perfectly normal'),
      B('مشكلة uniqueness في الصفوف', 'a uniqueness problem in the rows'),
      B('مشكلة validity في القيم', 'a validity problem in the values')
    ],
    d1q2: [
      B('عشوائياً من المبرمج', 'by the developer’s random guess'),
      B('100% لكل بُعد دون نقاش', 'at 100% for every dimension'),
      B('بعد أن يظهر التقرير خاطئاً فقط', 'only after a report comes out wrong')
    ],
    d2q0: [
      B('توقّع لمبيعات الشهر القادم', 'a forecast of next month’s sales'),
      B('اختبار لسرعة التحميل', 'a test of how fast data loads'),
      B('قيمة افتراضية للخانة الفارغة', 'a default for empty cells')
    ],
    d2q1: [
      B('يتوقف عند أول خطأ', 'stops at the first error'),
      B('يؤجل الفحص حتى تقرأ البيانات', 'delays checking until you read the data'),
      B('يتجاهل الأخطاء', 'ignores the errors')
    ],
    d2q2: [
      B('يُحوَّل بشكل عادي', 'is transformed normally'),
      B('تذهب صفوفه إلى quarantine صفاً صفاً', 'is quarantined row by row'),
      B('يُنشر ومعه تحذير', 'is published with a warning')
    ],
    d3q0: [
      B('السيرفر جديد وسريع', 'a new, faster server'),
      B('تقرير الجودة طويل', 'a long quality report'),
      B('كتابة اختبارات كثيرة للتحويل', 'too many tests on the transform')
    ],
    d3q1: [
      B('تغيير غير مهم', 'an unimportant change'),
      B('تغيير minor لأن الاسم ثابت', 'a minor change, as the name is the same'),
      B('تغيير في الـ freshness فقط', 'only a change in freshness')
    ],
    d3q2: [
      B('يكمل بأرقام خاطئة', 'continue with wrong numbers'),
      B('يصلّح المصدر وحده', 'fix the source system by itself'),
      B('يتجاهل العمود الناقص ويكمّل', 'skip the missing column and go on')
    ],
    d4q0: [
      B('أسرع في الحساب', 'it is faster to compute'),
      B('يحذف القيم الشاذة وحده', 'it deletes the outliers by itself'),
      B('لا يحتاج أبداً إلى ترتيب البيانات', 'it never needs the data sorted')
    ],
    d4q1: [
      B('قريب من المتوسط', 'close to the mean'),
      B('أكبر من المتوسط 5 مرات', '5 times larger than the mean'),
      B('فيه 5 قيم ناقصة', 'there are 5 missing values')
    ],
    d4q2: [
      B('تُحذف فوراً', 'is deleted at once'),
      B('تُتجاهل', 'is ignored'),
      B('تتغيّر إلى قيمة المتوسط', 'is replaced by the mean')
    ],
    d5q0: [
      B('أوقف الخط كله', 'stop the whole pipeline'),
      B('احذفه دون تسجيل', 'delete it without logging'),
      B('حمّله بشكل عادي مع الباقي', 'load it along with the rest')
    ],
    d5q1: [
      B('المبرمج فقط', 'only the developer'),
      B('لا أحد، يُحفظ في ملف', 'nobody; it is saved to a file'),
      B('العملاء الموجودون في البيانات', 'the customers in the data')
    ],
    d5q2: [
      B('عزل صف صف ويكمل الباقي', 'quarantine rows one by one'),
      B('نتجاهل ونحمّل الملف', 'ignore it and load the file'),
      B('نولّد id عشوائياً لكل صف', 'invent a random id for each row')
    ],
    t0: [
      B('أعمدة ناقصة', 'missing columns'),
      B('قيم سالبة', 'negative values'),
      B('أنواع أعمدة خاطئة', 'wrong column types')
    ],
    t1: [
      B('pandas read_csv عادي مرة واحدة', 'one plain pandas read_csv call'),
      B('Excel', 'Excel'),
      B('df.copy() قبل أي حساب', 'df.copy() before any calculation')
    ],
    t2: ['float', 'text', 'real'],
    t3: [
      B('NOT NULL فوراً', 'NOT NULL at once'),
      B('جدول جديد وتحذف القديم', 'a new table, then drop the old one'),
      B('NOT NULL أولاً ثم backfill', 'NOT NULL first, then backfill')
    ],
    t4: [
      B('كل شيء في كل مرة', 'everything, every time'),
      B('ما يختاره المستخدم يدوياً', 'what a person picks by hand'),
      B('الصفوف التي فشلت في المرة الماضية فقط', 'only the rows that failed last time')
    ],
    t5: [
      B('تكرر', 'duplicates rows'),
      B('ممنوع', 'forbidden'),
      B('خطر على البيانات', 'risky for data')
    ],
    t6: [
      B('سرعة التحميل', 'how fast it loads'),
      B('حجم الملف', 'the size of the file'),
      B('نسبة القيم المكررة', 'the share of duplicates')
    ],
    t7: [
      B('كسولة ولا تفحص', 'skips the checks'),
      B('أول خطأ فقط', 'only the first error'),
      B('تفحص عينة من الصفوف فقط', 'checks only a sample of rows')
    ],
    t8: [
      B('مبرمجو الفريق فقط', 'only your developers'),
      B('السيرفر والمتصفح', 'server and browser'),
      B('قاعدة البيانات والـ index', 'a database and its index')
    ],
    t9: [
      B('نقل السيرفر إلى مكان آخر دون إعلان', 'moving servers without any notice'),
      B('نسخة احتياطية للجداول', 'a backup copy of the tables'),
      B('بطء الخط مع الوقت', 'the pipeline slowing down over time')
    ],
    t10: [
      B('قيمة ناقصة', 'a missing value'),
      B('قيمة مكررة', 'a duplicated value'),
      B('قيمة قريبة من المتوسط', 'a value close to the mean')
    ],
    t11: [
      B('حُذف', 'deleted for good'),
      B('حُمّل بشكل عادي', 'loaded anyway'),
      B('أُصلح تلقائياً وحُمِّل', 'auto-corrected and then loaded')
    ]
  },
  test: [
    {
      q: P('import pandas as pd\n\nphone = pd.Series(["010", None, "011", None, "012"])\nprint(float(phone.isna().mean()))'),
      o: ['0.4', '0.6', '2.0', '0.25'], a: 0,
      why: B('isna().mean() نسبة الناقص: 2 من 5 = 0.4، والاكتمال 0.6.', 'isna().mean() is the missing share: 2 of 5 is 0.4, so completeness is 0.6.')
    },
    {
      q: P('import pandas as pd\n\nids = pd.Series([1, 2, 2, 2, 3])\nprint(int(ids.duplicated().sum()), int(ids.duplicated(keep=False).sum()))'),
      o: ['3 3', '2 3', '2 2', '1 3'], a: 1,
      why: B('duplicated تترك أول ظهور فتعدّ 2، ومع keep=False تعدّ الثلاثة كلها.', 'duplicated skips the first occurrence, giving 2; keep=False marks all three.')
    },
    {
      q: P('import pandas as pd\n\ntotal = pd.Series([0, -5, 100000, 100001])\nprint(total.between(0, 100000).tolist())'),
      o: ['[False, False, False, False]', '[False, False, True, False]', '[True, False, True, False]', '[True, False, False, False]'], a: 2,
      why: B('between يشمل الحدّين كليهما: 0 و 100000 صحيحان.', 'between includes both ends, so 0 and 100000 pass.')
    },
    {
      q: P('import pandas as pd\n\nstatus = pd.Series(["paid", "Paid", "payed", "new"])\nprint(int(status.isin(["new", "paid", "shipped"]).sum()))'),
      o: ['1', '3', '4', '2'], a: 3,
      why: B('isin يقارن حرفاً حرفاً: "Paid" و "payed" ليستا في القائمة.', 'isin compares exactly: "Paid" and "payed" are not in the list.')
    },
    {
      q: P('expected = {"id", "total", "status"}\nheader = ["id", "amount", "status"]\nprint(sorted(expected - set(header)), sorted(set(header) - expected))'),
      o: ["['total'] ['amount']", "['amount'] ['total']", "['id', 'status'] []", "['total'] []"], a: 0,
      why: B('الفرق الأول هو الأعمدة الناقصة، والثاني الأعمدة الزائدة.', 'The first difference lists missing columns and the second lists unexpected ones.')
    },
    {
      q: P('import pandas as pd\n\ns = pd.Series([1, 2, 3, 4, 100])\nq1, q3 = s.quantile([0.25, 0.75])\nhigh = q3 + 1.5 * (q3 - q1)\nprint(s[s > high].tolist())'),
      o: ['[4, 100]', '[100]', '[]', '[1, 100]'], a: 1,
      why: B('q1 = 2 و q3 = 4 فالحد الأعلى 7، و 100 فقط فوقه.', 'q1 is 2 and q3 is 4, so the upper limit is 7 and only 100 is above it.')
    },
    {
      q: F('ما الذي يُكتب مكان ____ لكي يحسب z-score للقيمة 60 ويطبع 1.13؟', 'What fills ____ to compute the z-score of 60 and print 1.13?', 'import pandas as pd\n\ns = pd.Series([10, 20, 60])\nz = (60 - s.____()) / s.std()\nprint(round(float(z), 2))'),
      o: ['median', 'sum', 'mean', 'max'], a: 2,
      why: B('z-score = (القيمة − المتوسط mean) ÷ الانحراف المعياري.', 'The z-score is (value - mean) divided by the standard deviation.')
    },
    {
      q: P('import pandas as pd\n\ndf = pd.DataFrame({"id": [1, 2, 3], "total": [300, -5, 120]})\nbad = df["total"] < 0\nprint(df[~bad]["id"].tolist(), df[bad]["id"].tolist())'),
      o: ['[2] [1, 3]', '[1, 2, 3] [2]', '[300, 120] [-5]', '[1, 3] [2]'], a: 3,
      why: B('~bad هي الصفوف السليمة التي تُحمَّل، و bad تذهب للعزل.', '~bad selects the good rows to load, and bad rows go to quarantine.')
    },
    {
      q: P('import pandas as pd\n\ndf = pd.DataFrame({"total": [300, -5, 120, -1], "status": ["paid", "payed", "bad", "new"]})\nreasons = pd.Series("", index=df.index)\nreasons[df["total"] < 0] += "negative; "\nreasons[~df["status"].isin(["new", "paid"])] += "status; "\nprint(int((reasons != "").sum()))'),
      o: ['3', '4', '2', '5'], a: 0,
      why: B('الصف الذي فيه خطآن يُعدّ مرة واحدة؛ الصفوف الخاطئة 3.', 'A row with two problems is counted once, so three rows are bad.')
    },
    {
      q: B('المدينة مكتوبة "Cairo" و "cairo" و "CAI" في العمود نفسه. أيّ بُعد جودة متأثر؟', 'One column holds "Cairo", "cairo" and "CAI" for the same city. Which quality dimension is affected?'),
      o: ['completeness', 'consistency', 'uniqueness', 'freshness'], a: 1,
      why: B('consistency: يجب أن يُكتب الشيء نفسه بالشكل نفسه في كل مكان.', 'Consistency means the same thing is written the same way everywhere.')
    },
    {
      q: B('سيضيف المصدر عموداً اختيارياً channel على عقد v2. ماذا تفعل؟', 'The source will add an optional channel column to contract v2. What do you do?'),
      o: [
        B('v3 جديدة وتشغّل الإصدارين شهراً', 'a new v3 and a month of running both'),
        B('توقف الخط حتى يُحذف العمود', 'stop the pipeline until it is removed'),
        B('تغيير غير كاسر: v2.1', 'a non-breaking change: v2.1'),
        B('لا داعي لتسجيله في العقد', 'no need to record it in the contract')
      ], a: 2,
      why: B('العمود الاختياري لا يكسر المستهلكين، لكن يجب تسجيله في العقد بإصدار minor.', 'An optional column breaks no consumer, but it should still be recorded as a minor version.')
    },
    {
      q: B('عدد طلبات اليوم 5 أضعاف العادي (z = 4.2). ما أحسن تصرف؟', 'Today’s order count is 5 times the usual (z = 4.2). What is the best action?'),
      o: [
        B('تحذف الصفوف الزائدة فوراً', 'delete the extra rows at once'),
        B('تستبدل رقم اليوم بالمتوسط', 'replace today’s number with the average'),
        B('تزيل فحص الـ z-score حتى لا يزعجك', 'remove the z-score check to stop the noise'),
        B('تعلّم اليوم للمراجعة وتسأل صاحب البيانات', 'flag the day and ask the data owner')
      ], a: 3,
      why: B('الغريب لا يعني أنه خاطئ: قد تكون حملة إعلانية ناجحة، فيُراجع قبل أي قرار.', 'Unusual is not the same as wrong: it may be a successful campaign, so review it first.')
    }
  ]
};
