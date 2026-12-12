const B = (ar, en) => ({ ar, en });
const P = (code) => B('الكود ده بيطبع إيه؟\n' + code, 'What does this code print?\n' + code);
const F = (ar, en, code) => B(ar + '\n' + code, en + '\n' + code);

module.exports = {
  options: {
    d1q0: [
      B('الجدول الشمال فيه مفتاح متكرر', 'the left table has a duplicated key'),
      B('فيه مفتاح في الشمال ملوش مقابل في اليمين', 'a left key has no match on the right'),
      B('عدد الأعمدة في الجدولين مختلف', 'the tables have different column counts')
    ],
    d1q1: [
      B('الصف من اليمين بس', 'the row is only on the right'),
      B('المفتاح موجود في الاتنين', 'the key is in both tables'),
      B('المفتاح متكرر في الشمال', 'the key is duplicated on the left')
    ],
    d1q2: [
      B('مفتاح في الشمال ملوش مقابل', 'a left key with no match'),
      B('left merge دايمًا بيزوّد صفوف', 'a left merge always adds rows'),
      B('قيم NaN في أعمدة اليمين', 'NaN values in the right columns')
    ],
    d2q0: ['long format', 'tidy format', 'JSON Lines'],
    d2q1: [
      B('يجمع الشهور في عمود total واحد', 'sums the months into one total'),
      B('rows ← columns (transpose)', 'rows ↔ columns (transpose)'),
      B('بيدمج جدولين', 'two tables → one')
    ],
    d2q2: [
      B('صف لكل مجموعة', 'one row per group'),
      B('رقم واحد للجدول كله', 'one number for the whole table'),
      B('الصفوف اللي بتحقق الشرط بس', 'only the rows that pass a condition')
    ],
    d3q0: [
      'df.apply(lambda r: r.a * r.b, axis=1)',
      B('for loop على df.iterrows()', 'a for loop over df.iterrows()'),
      'df.apply(lambda c: c * 2)'
    ],
    d3q1: ['float64', 'object', 'datetime64'],
    d3q2: [
      B('read_csv عادي وبعدين head()', 'plain read_csv, then head()'),
      B('astype("category") بعد ما تقراه كله', 'astype("category") after loading it all'),
      B('تفتحه في Excel وتقسمه', 'open it in Excel and split it')
    ],
    d4q0: [
      B('مجموع آخر 7 قيم', 'the sum of the last 7 values'),
      B('متوسط كل 7 صفوف من غير تداخل', 'one mean per separate block of 7 rows'),
      B('متوسط أول 7 قيم لكل الصفوف', 'the mean of the first 7 values everywhere')
    ],
    d4q1: [B('dropna() على كل البيانات', 'dropna() on the whole data'), 'rolling(7)', 'interpolate()'],
    d4q2: [
      B('بالتوقيت المحلي من غير zone', 'local time without a zone'),
      B('كنص بالشكل dd/mm', 'as dd/mm text'),
      B('بتوقيت السيرفر أيًّا كان', 'in whatever zone the server uses')
    ],
    d5q0: [
      B('أول ما تنادي scan_csv', 'as soon as scan_csv is called'),
      B('عند كل filter', 'at every filter step'),
      B('لما تنادي explain()', 'when you call explain()')
    ],
    d5q1: [
      B('تشغيل سيرفر ويب للملفات', 'serve the files over a web server'),
      B('رسم charts من CSV', 'draw charts from CSV files'),
      B('تعديل ملفات Excel بالماكرو', 'edit Excel files with macros')
    ],
    d5q2: [
      B('مقروء أكتر في Notepad', 'easier to read in Notepad'),
      B('أكبر بس أسهل في التعديل', 'larger but easier to edit'),
      B('نفس الحجم والسرعة', 'same size and speed')
    ],
    t0: [
      B('قيم NaN بعد الدمج', 'NaN values after a merge'),
      B('دمج جدولين بأعمدة مختلفة', 'merging different columns'),
      B('المفاتيح اللي ملهاش مقابل', 'keys that have no match')
    ],
    t1: ['_source', '_both', '_row'],
    t2: ['wide', 'pivot', 'crosstab'],
    t3: [
      B('يشيل الصفوف الفاضية', 'drops empty rows'),
      B('يرتّب من الأكبر للأصغر', 'sorts from high to low'),
      B('يملا NaN بصفر', 'fills NaN with zero')
    ],
    t4: [
      B('أسرع من العمليات المتجهة', 'faster than vectorised'),
      B('بيستخدم كل الـ cores لوحده', 'uses all CPU cores by itself'),
      B('بنفس سرعة df["a"] * df["b"]', 'as fast as df["a"] * df["b"]')
    ],
    t5: [
      B('وقت كتابة الكود', 'the time spent typing'),
      B('ذاكرة للأرقام العشرية المختلفة', 'memory for unique decimals'),
      B('أخطاء الدمج', 'merge errors')
    ],
    t6: [
      B('read_csv عادي للملف كله مرة واحدة', 'one plain read_csv of the whole file'),
      B('Excel بعد تغيير الامتداد', 'Excel, after renaming the extension'),
      B('df.apply على الملف كله', 'df.apply over the whole file')
    ],
    t7: [
      B('متوسط آخر 7 أيام', 'the average of the last 7 days'),
      B('الفرق بالأرقام بين اليوم وامبارح بس', 'the plain difference from yesterday'),
      B('مجموع آخر 7 أيام', 'the sum of the last 7 days')
    ],
    t8: [
      B('بتوقيت جهاز كل مستخدم', 'in each user’s device zone'),
      B('بتوقيت القاهرة من غير zone', 'in Cairo time with no zone'),
      B('كنص زي 1/10', 'as text like 1/10')
    ],
    t9: ['df["total"].sum()', 'df.total.apply(sum)', 'df.groupby("total").sum()'],
    t10: [
      B('يشرح الكود بالعربي', 'explains the code in words'),
      B('يطبع أول 5 صفوف', 'prints the first 5 rows'),
      B('يشغّل الاستعلام ويقيس وقته', 'runs the query and times it')
    ],
    t11: [
      B('قاعدة بيانات محتاجة سيرفر منفصل', 'a database that needs its own server'),
      B('خدمة سحابية بس', 'a cloud service only'),
      B('مكتبة رسم', 'a plotting library')
    ]
  },
  test: [
    {
      q: P('import pandas as pd\n\norders = pd.DataFrame({"cust": ["c1", "c2"]})\ncust = pd.DataFrame({"cust": ["c1", "c1", "c2"], "city": ["A", "B", "C"]})\nprint(len(orders.merge(cust, on="cust", how="left")))'),
      o: ['3', '2', '4', '5'], a: 0,
      why: B('c1 متكرر مرتين في اليمين فصفّه في الشمال بيتضاعف: 2 + 1 = 3.', 'c1 appears twice on the right, so its left row is doubled: 2 + 1 = 3.')
    },
    {
      q: P('import pandas as pd\n\nleft = pd.DataFrame({"id": [1, 2]})\nright = pd.DataFrame({"id": [2, 3]})\nm = left.merge(right, on="id", how="outer", indicator=True)\nprint(m["_merge"].tolist())'),
      o: ["['right_only', 'both', 'left_only']", "['left_only', 'both', 'right_only']", "['both', 'both', 'both']", "['left_only', 'both']"], a: 1,
      why: B('الـ outer بيحتفظ بكل المفاتيح: 1 شمال بس، 2 في الاتنين، 3 يمين بس.', 'An outer merge keeps every key: 1 is left only, 2 is in both, 3 is right only.')
    },
    {
      q: P('import pandas as pd\n\nwide = pd.DataFrame({"product": ["tea", "coffee"], "Jan": [1, 2], "Feb": [3, 4], "Mar": [5, 6]})\nlong = wide.melt(id_vars="product")\nprint(long.shape)'),
      o: ['(2, 4)', '(6, 4)', '(6, 3)', '(3, 6)'], a: 2,
      why: B('منتجين × 3 شهور = 6 صفوف، و 3 أعمدة: product و variable و value.', 'Two products times three months is 6 rows, with 3 columns: product, variable and value.')
    },
    {
      q: P('import pandas as pd\n\ndf = pd.DataFrame({"city": ["G", "G", "C"], "total": [100, 300, 50]})\nprint(df.groupby("city")["total"].transform("sum").tolist())'),
      o: ['[400, 50]', '[50, 400]', '[100, 400, 50]', '[400, 400, 50]'], a: 3,
      why: B('transform بيرجّع قيمة لكل صف أصلي: مجموع مدينة الصف نفسه.', 'transform returns one value per original row: the total of that row’s city.')
    },
    {
      q: F('إيه اللي يتكتب مكان ____ عشان يطبع [1, 2] (عدد الطلبات لكل مدينة)؟', 'What fills ____ so it prints [1, 2] (number of orders per city)?', 'import pandas as pd\n\ndf = pd.DataFrame({"city": ["G", "G", "C"], "total": [100, 300, 50]})\nr = df.groupby("city").agg(orders=("total", ____))\nprint(r["orders"].tolist())'),
      o: ['"count"', '"sum"', '"max"', '"first"'], a: 0,
      why: B('"count" بيعد الصفوف في كل مجموعة، والمدن مرتّبة C ثم G.', '"count" counts the rows in each group, and the cities are ordered C then G.')
    },
    {
      q: P('import numpy as np\nimport pandas as pd\n\ns = pd.Series([100, 500, 300])\nprint(np.where(s > 300, "big", "small").tolist())'),
      o: ["['small', 'big', 'big']", "['small', 'big', 'small']", "['big', 'small', 'big']", "['big']"], a: 1,
      why: B('np.where بيختار لكل قيمة: 300 مش أكبر من 300 فتبقى small.', 'np.where chooses per value: 300 is not greater than 300, so it is small.')
    },
    {
      q: P('import pandas as pd\n\ns = pd.Series([3, 6, 9, 12])\nprint(s.rolling(3).mean().tolist())'),
      o: ['[3.0, 4.5, 6.0, 9.0]', '[6.0, 9.0]', '[nan, nan, 6.0, 9.0]', '[nan, 4.5, 7.5, 10.5]'], a: 2,
      why: B('النافذة محتاجة 3 قيم، فأول صفّين NaN، وبعدها متوسط كل 3.', 'The window needs 3 values, so the first two rows are NaN, then each mean of 3.')
    },
    {
      q: F('إيه اللي يتكتب مكان ____ عشان يطبع [5, 0, 3]؟', 'What fills ____ so it prints [5, 0, 3]?', 'import pandas as pd\n\ns = pd.Series([5, 3], index=pd.to_datetime(["2026-10-01", "2026-10-03"]))\nprint(s.____.tolist())'),
      o: ['asfreq("D")', 'fillna(0)', 'resample("D").mean()', 'asfreq("D", fill_value=0)'], a: 3,
      why: B('asfreq("D") بتضيف اليوم الناقص، و fill_value=0 بيملاه بصفر بدل NaN.', 'asfreq("D") adds the missing day, and fill_value=0 fills it with zero instead of NaN.')
    },
    {
      q: P('import pandas as pd\n\ns = pd.Series([100, 110, 99])\nprint(s.pct_change().round(2).tolist())'),
      o: ['[nan, 0.1, -0.1]', '[nan, 10.0, -11.0]', '[nan, 0.1, -0.01]', '[0.0, 0.1, -0.1]'], a: 0,
      why: B('pct_change نسبة التغيّر عن القيمة اللي قبلها ككسر: ‎+0.1 ثم -0.1، وأول قيمة NaN.', 'pct_change is the change from the previous value as a fraction: +0.1 then -0.1, and the first is NaN.')
    },
    {
      q: P('import pandas as pd\n\ndf = pd.DataFrame({"city": ["G", "G", "C"], "total": [3, 1, 2]})\np = df.pivot_table(index="city", values="total", aggfunc="sum", margins=True)\nprint(p.index.tolist(), p["total"].tolist())'),
      o: ["['C', 'G'] [2, 4]", "['C', 'G', 'All'] [2, 4, 6]", "['G', 'C', 'All'] [4, 2, 6]", "['C', 'G', 'All'] [1, 2, 3]"], a: 1,
      why: B('الـ pivot بيرتّب المدن، و margins=True بيضيف صف All بالإجمالي.', 'The pivot sorts the cities, and margins=True adds an All row with the total.')
    },
    {
      q: B('كتبت pl.scan_csv("big.csv").filter(pl.col("total") > 0) من غير collect(). حصل إيه؟', 'You write pl.scan_csv("big.csv").filter(pl.col("total") > 0) with no collect(). What has happened?'),
      o: [
        B('اتقرا الملف كله ورجع DataFrame مفلتر', 'the whole file was read into a filtered DataFrame'),
        B('Polars رمت خطأ لأن collect ناقصة', 'Polars raised an error for the missing collect'),
        B('اتعملت خطة بس، ولسه مفيش بيانات اتعالجت', 'only a plan was built; no data is processed yet'),
        B('اتفلتر أول chunk من الملف بس', 'only the first chunk of the file was filtered')
      ], a: 2,
      why: B('scan_csv بيرجّع LazyFrame، والتنفيذ الفعلي بيحصل عند collect().', 'scan_csv returns a LazyFrame, and the real work happens at collect().')
    },
    {
      q: B('بتحلّل ملف CSV حجمه 3 جيجا كل يوم. أنهي تحويل يصغّره ويسرّع القراية؟', 'You analyse a 3 GB CSV every day. Which conversion makes it smaller and faster to read?'),
      o: [
        B('تحوّله لـ Excel (.xlsx)', 'convert it to Excel (.xlsx)'),
        B('تحوّله لـ JSON', 'convert it to JSON'),
        B('تقسمه لملف لكل صف', 'split it into one file per row'),
        B('تحوّله لـ Parquet', 'convert it to Parquet')
      ], a: 3,
      why: B('Parquet صيغة أعمدة مضغوطة: بتقرا الأعمدة اللي محتاجها بس.', 'Parquet is a compressed column format, so you read only the columns you need.')
    }
  ]
};
