// Python week 31 — ETL pipelines and scheduling.
const B = (ar, en) => ({ ar, en });
const L = (h, p, ex, more) => Object.assign({ h, p, ex }, more || {});
const R = { run: 1 };
const T = { lang: 'text' };
const W = (t, ar, en, ex) => ({ t, m: B(ar, en), ex });
const Q = (q, o, a, why) => ({ q, o: o.map(x => B(x[0], x[1])), a, why });
module.exports = {
  level: B('محترف', 'Professional'),
  title: B('خطوط ETL والجدولة', 'ETL pipelines and scheduling'),
  goal: B('تبني خطوط بيانات تعمل كل يوم وحدها: استخراج تدريجي، وتحويل بدوال قابلة للاختبار، وتحميل idempotent، وجدولة مناسبة، ومراقبة بسجل تشغيل وتنبيهات وإعادة تشغيل لتواريخ قديمة.',
          'Build data pipelines that run every day by themselves: incremental extraction, transformations as testable functions, idempotent loading, the right scheduling, and monitoring with a run history, alerts and reruns for past dates.'),
  days: [
    { title: B('شكل خط البيانات', 'The shape of a pipeline'),
      goal: B('تصمّم خط ETL مقسّماً إلى مراحل واضحة.', 'Design an ETL pipeline split into clear stages.'),
      learn: [
        L(B('ETL وELT', 'ETL and ELT'),
          B('**ETL**: استخرج ← حوّل ← حمّل (تنظّف قبل التخزين). **ELT**: استخرج ← حمّل الخام ← حوّل داخل قاعدة البيانات بـ SQL (شائع مع DuckDB وPostgres). للمشاريع الصغيرة: احفظ الخام دائماً، وحوّل لاحقاً — لكي تستطيع إعادة التحويل.', '**ETL**: extract → transform → load (clean before storing). **ELT**: extract → load the raw data → transform inside the database with SQL (common with DuckDB and Postgres). For small projects: always keep the raw data and transform later — so you can redo the transformation.'),
          'extract  (API pages, files)  → raw/2026-10-03/orders.json\ntransform (clean, dedupe, types) → pure functions\nload     (upsert into Postgres) → orders table'),
        L(B('كل مرحلة دالة', 'Each stage a function'),
          B('اجعل كل مرحلة دالة مستقلة بمدخل ومخرج واضحين: `extract(day) -> list[dict]`، `transform(rows) -> list[Order]`، `load(orders) -> int`. هكذا تختبر كل واحدة وحدها، وتعيد مرحلة دون البقية.', 'Make each stage its own function with clear input and output: `extract(day) -> list[dict]`, `transform(rows) -> list[Order]`, `load(orders) -> int`. You can then test each alone and rerun one stage without the others.'),
          'def extract(day):\n    return [{"id": "1", "total": "300", "city": " giza "}, {"id": "2", "total": "x", "city": "Cairo"}]\n\ndef transform(rows):\n    good, bad = [], []\n    for r in rows:\n        try:\n            good.append({"id": int(r["id"]), "total": float(r["total"]), "city": r["city"].strip().title()})\n        except ValueError:\n            bad.append(r)\n    return good, bad\n\ndef load(rows, table):\n    for r in rows:\n        table[r["id"]] = r   # upsert by id\n    return len(rows)\n\ntable = {}\ngood, bad = transform(extract("2026-10-03"))\nprint("loaded", load(good, table), "rejected", len(bad), table)', R),
        L(B('منطقة الخام', 'The raw zone'),
          B('احفظ ما استخرجته كما هو في **staging area** (مجلد `raw/` بالتاريخ، أو جدول `raw_orders` بـ jsonb). إذا ظهر bug في التحويل، تصلحه وتعيد التحويل من الخام دون أن تطلب الـ API مرة أخرى.', 'Save what you extracted exactly as it was in a **staging area** (a dated `raw/` folder, or a `raw_orders` table with jsonb). If the transformation had a bug, fix it and rerun from the raw data without calling the API again.'),
          'raw/\n  2026-10-01/orders_p1.json\n  2026-10-01/orders_p2.json\n  2026-10-02/orders_p1.json', T)
      ],
      practice: [
        B('ارسم خط ETL لمصدر بيانات حقيقي لديك.', 'Draw an ETL pipeline for a real data source of yours.'),
        B('قسّمه إلى 3 دوال بمدخلات ومخرجات واضحة.', 'Split it into 3 functions with clear inputs and outputs.'),
        B('احفظ الخام في مجلد بالتاريخ.', 'Save the raw data in a dated folder.'),
        B('اكتب اختباراً لـ transform بصفوف سليمة وتالفة.', 'Write a test for transform with good and bad rows.')
      ],
      words: [
        W('etl', 'استخراج ثم تحويل ثم تحميل', 'extract, then transform, then load', 'The nightly ETL fills the orders table.'),
        W('elt', 'استخراج ثم تحميل الخام ثم تحويل في القاعدة', 'extract, load raw, then transform in the database', 'With DuckDB we prefer ELT.'),
        W('staging area', 'مكان حفظ البيانات الخام قبل التحويل', 'where raw data is kept before transformation', 'Keep every API page in the staging area.'),
        W('data pipeline', 'سلسلة خطوات تنقل البيانات وتجهّزها', 'a chain of steps moving and preparing data', 'The data pipeline runs at 2 a.m.'),
        W('rejected rows', 'صفوف رُفضت في التحويل', 'rows refused during transformation', 'Save rejected rows for review.')
      ],
      read: [{ lib: 'Architecture Patterns with Python', what: B('اقرأ الفكرة العامة لفصل الطبقات.', 'Read the general idea of separating layers.') }, 'lib:The Twelve-Factor App'],
      challenge: B('ابنِ خط ETL صغيراً لـ API عام (مثلاً JSONPlaceholder أو Open-Meteo): خام محفوظ بالتاريخ، وtransform نقية باختبارات، وload بـ upsert في sqlite، وطباعة عدد المحمَّل والمرفوض.', 'Build a small ETL pipeline for a public API (e.g. JSONPlaceholder or Open-Meteo): dated raw files, a pure, tested transform, an upsert load into sqlite, and printed counts of loaded and rejected rows.'),
      quiz: [
        Q(B('لماذا نحفظ الخام؟', 'Why keep the raw data?'), [['نعيد التحويل دون أن نطلب المصدر مرة أخرى', 'to redo the transform without calling the source again'], ['للزينة', 'for decoration'], ['غير ضروري', 'no need']], 0, B('staging.', 'Staging.')),
        Q(B('ELT يعني التحويل:', 'In ELT the transformation happens:'), [['داخل قاعدة البيانات بعد التحميل', 'inside the database after loading'], ['قبل الاستخراج', 'before extraction'], ['لا يوجد تحويل', 'never']], 0, B('SQL.', 'In SQL.')),
        Q(B('كل مرحلة دالة مستقلة من أجل:', 'Each stage as its own function so:'), [['أن تختبرها وتعيدها وحدها', 'you can test and rerun it alone'], ['الكود أطول', 'the code is longer'], ['أبطأ', 'it is slower']], 0, B('عزل.', 'Isolation.'))
      ] },

    { title: B('الاستخراج بالتدريج', 'Incremental extraction'),
      goal: B('تحضر الجديد فقط، دون أن تفوّت أو تكرر.', 'Fetch only what is new, without missing or repeating.'),
      learn: [
        L(B('كامل أم تدريجي', 'Full or incremental'),
          B('**full refresh**: تحضر كل البيانات في كل مرة (بسيط لكن بطيء ومكلف). **incremental load**: تحضر ما تغيّر منذ آخر مرة فقط، باستخدام `updated_since=آخر_وقت`. احفظ آخر وقت ناجح بعد التحميل لا قبله.', 'A **full refresh** fetches all the data every time (simple but slow and costly). An **incremental load** fetches only what changed since last time, using `updated_since=last_time`. Save the last successful time after loading, not before.'),
          'state = read_state()                     # {"last_success": "2026-10-02T02:00:00Z"}\nrows = api.get("/orders", params={"updated_since": state["last_success"]})\nload(transform(rows))\nwrite_state({"last_success": run_started_at})   # only after a successful load'),
        L(B('هامش أمان للتداخل', 'An overlap margin'),
          B('الساعات ليست دائماً متزامنة وقد تصل الأحداث متأخرة. اسحب من `آخر_وقت − 10 دقايق` (تداخل بسيط)، والتحميل الـ idempotent (upsert) يمنع التكرار. التداخل أفضل من أن تفوّت صفوفاً.', 'Clocks are not always in sync and events can arrive late. Fetch from `last_time − 10 minutes` (a small overlap), and the idempotent load (upsert) prevents duplicates. Overlap is better than missing rows.'),
          'from datetime import datetime, timedelta, timezone\nlast = datetime(2026, 10, 2, 2, 0, tzinfo=timezone.utc)\nsince = last - timedelta(minutes=10)\nprint("fetch updated_since =", since.isoformat())', R),
        L(B('صفحات وحدود', 'Pages and limits'),
          B('الاستخراج من API: loop على الصفحات (cursor أو page)، واحترم حد الطلبات (Retry-After والـ backoff من أسبوع 27)، واحفظ كل صفحة خام فور وصولها — إذا توقف الخط في الصفحة 40 تكمل من هناك.', 'Extracting from an API: loop over pages (cursor or page), respect the rate limit (Retry-After and backoff from week 27), and save each raw page as soon as it arrives — if the pipeline fails at page 40, you continue from there.'),
          'def pages(client, since):\n    cursor = None\n    while True:\n        r = client.get("/orders", params={"updated_since": since, "cursor": cursor}, timeout=20)\n        r.raise_for_status()\n        body = r.json()\n        yield body["data"]\n        cursor = body.get("next_cursor")\n        if not cursor:\n            break', T)
      ],
      practice: [
        B('أنشئ ملف state بآخر وقت ناجح.', 'Create a state file holding the last successful time.'),
        B('اسحب incremental بهامش 10 دقائق.', 'Pull incrementally with a 10-minute overlap.'),
        B('اكتب generator صفحات بـ cursor.', 'Write a page generator with a cursor.'),
        B('أوقف الخط في المنتصف وأكمل من آخر صفحة محفوظة.', 'Crash the pipeline mid-way and resume from the last saved page.')
      ],
      words: [
        W('full refresh', 'تحميل كل البيانات من البداية في كل مرة', 'reloading all the data from scratch each time', 'A full refresh takes 40 minutes.'),
        W('incremental load', 'تحميل الجديد فقط منذ آخر مرة', 'loading only what is new since last time', 'The incremental load takes 30 seconds.'),
        W('last success', 'آخر وقت نجح فيه التحميل', 'the time of the last successful load', 'Update last success after loading.'),
        W('overlap', 'تداخل بسيط حتى لا تفوّت شيئاً', 'a small overlap so nothing is missed', 'A 10-minute overlap catches late events.'),
        W('resume', 'تكمل من المكان الذي توقفت عنده', 'to continue from where you stopped', 'The pipeline can resume from page 40.')
      ],
      read: ['lib:Requests documentation', 'lib:HTTPX documentation'],
      challenge: B('حوّل خط الأسبوع إلى incremental: state بآخر نجاح، وتداخل 10 دقائق، وصفحات خام محفوظة، واستكمال بعد التوقف، وupsert يمنع التكرار — واختبره بتشغيلتين متتاليتين.', 'Make this week’s pipeline incremental: state with the last success, a 10-minute overlap, saved raw pages, resuming after a crash, and an upsert preventing duplicates — test it with two runs in a row.'),
      quiz: [
        Q(B('آخر وقت نجاح يُحفظ:', 'The last success time is saved:'), [['بعد التحميل الناجح', 'after a successful load'], ['قبل الاستخراج', 'before extraction'], ['غير ضروري', 'never']], 0, B('وإلا تفوّت صفوفاً.', 'Otherwise rows are missed.')),
        Q(B('هل يسبب التداخل تكراراً؟', 'Does the overlap cause duplicates?'), [['لا إذا كان التحميل upsert', 'not if the load is an upsert'], ['نعم دائماً', 'yes, always'], ['غير مهم', 'irrelevant']], 0, B('idempotent.', 'Idempotent.')),
        Q(B('full refresh عيبه:', 'A full refresh’s drawback:'), [['بطيء ومكلف', 'slow and costly'], ['معقد جداً', 'very complex'], ['يفوّت صفوفاً', 'it misses rows']], 0, B('كل شيء في كل مرة.', 'Everything each time.'))
      ] },

    { title: B('التحويل القابل للاختبار', 'Testable transformation'),
      goal: B('تكتب تحويلات نقية ومختبرة ومتتبعة.', 'Write pure, tested, traceable transformations.'),
      learn: [
        L(B('دوال نقية صغيرة', 'Small pure functions'),
          B('كل قاعدة تنظيف دالة صغيرة نقية: `clean_city`، `parse_total`، `normalize_phone`. والـ transform يركّبها. وهذا يجعل لكل قاعدة اختباراً بأمثلة غريبة، وتعدّل قاعدة دون أن تكسر البقية.', 'Each cleaning rule is a small pure function: `clean_city`, `parse_total`, `normalize_phone`. The transform composes them. Each rule then gets a test with odd examples, and you can change one rule without breaking the rest.'),
          'def clean_city(s: str) -> str:\n    s = s.strip().title()\n    return {"Cai": "Cairo", "Gizah": "Giza"}.get(s, s)\n\ndef parse_total(s: str) -> float:\n    return round(float(s.replace(",", "").replace("EGP", "").strip()), 2)\n\nrows = [{"city": " gizah ", "total": "1,250.50 EGP"}, {"city": "cai", "total": "90"}]\nprint([{"city": clean_city(r["city"]), "total": parse_total(r["total"])} for r in rows])', R),
        L(B('اختبارات بجدول', 'Table-driven tests'),
          B('اختبر كل قاعدة بجدول أمثلة (`pytest.mark.parametrize`): المدخل والمتوقع، ومنها الحالات الغريبة التي وجدتها في البيانات الحقيقية. كل bug في البيانات = سطر جديد في الجدول.', 'Test each rule with a table of examples (`pytest.mark.parametrize`): input and expected output, including the odd cases you found in real data. Every data bug = a new row in the table.'),
          '@pytest.mark.parametrize("raw, expected", [\n    (" gizah ", "Giza"), ("CAIRO", "Cairo"), ("cai", "Cairo"), ("Alex", "Alex"),\n])\ndef test_clean_city(raw, expected):\n    assert clean_city(raw) == expected', T),
        L(B('التتبّع (lineage)', 'Tracing (lineage)'),
          B('أضف إلى كل صف محمَّل: مصدره (`source_file`)، ووقت التشغيل (`run_id`)، وإصدار التحويل. عندما يظهر رقم خاطئ في تقرير، تعرف من أين جاء بالضبط وتعيد هذه الدفعة فقط.', 'Add to each loaded row: its source (`source_file`), the run time (`run_id`) and the transform version. When a number is wrong in a report, you know exactly where it came from and can rerun just that batch.'),
          '{"id": 1042, "total": 300.0, "source_file": "raw/2026-10-03/orders_p2.json",\n "run_id": "2026-10-03T02:00Z", "transform_version": "1.4"}', T)
      ],
      practice: [
        B('قسّم transform إلى 4 دوال قواعد صغيرة.', 'Split transform into 4 small rule functions.'),
        B('اكتب parametrize لكل قاعدة بـ 5 أمثلة.', 'Write a parametrize test for each rule with 5 examples.'),
        B('أضف source_file وrun_id للصفوف.', 'Add source_file and run_id to the rows.'),
        B('جد حالة غريبة في بيانات حقيقية وأضفها إلى الاختبار.', 'Find an odd case in real data and add it to the tests.')
      ],
      words: [
        W('pure transform', 'تحويل تعتمد نتيجته على مدخله فقط', 'a transformation whose result depends only on its input', 'A pure transform is easy to test.'),
        W('cleaning rule', 'قاعدة تنظيف لقيمة معيّنة', 'a rule for cleaning a particular value', 'Each cleaning rule has its own tests.'),
        W('table-driven test', 'اختبار يعمل على جدول أمثلة', 'a test that runs over a table of examples', 'A table-driven test covers ten spellings.'),
        W('lineage', 'تتبّع مصدر البيانات ومسارها', 'tracing where data came from and its path', 'Lineage shows the source file of each row.'),
        W('run id', 'معرّف لكل تشغيل للخط', 'an identifier for each pipeline run', 'Rows carry the run id.')
      ],
      read: ['lib:pytest documentation', { lib: 'Architecture Patterns with Python', what: B('اقرأ عن فصل منطق العمل التجاري.', 'Read about separating business logic.') }],
      challenge: B('أعد كتابة transform الخط بدوال نقية + 20 اختبار parametrize (منها 5 من بيانات حقيقية غريبة) + lineage لكل صف، وتأكد أن الاختبارات تعمل في CI.', 'Rewrite the pipeline’s transform as pure functions + 20 parametrised tests (5 from odd real data) + lineage on every row, and make sure the tests run in CI.'),
      quiz: [
        Q(B('ميزة قواعد التنظيف كدوال صغيرة:', 'The benefit of cleaning rules as small functions:'), [['لكل واحدة اختبار', 'each has its own test'], ['أقصر ملف', 'a shorter file'], ['أسرع دائماً', 'always faster']], 0, B('عزل.', 'Isolation.')),
        Q(B('أُصلح bug في البيانات:', 'A data bug was fixed:'), [['أضف حالته إلى جدول الاختبار', 'add its case to the test table'], ['انسَه', 'forget it'], ['احذف البيانات', 'delete the data']], 0, B('حتى لا يتكرر.', 'It will not return.')),
        Q(B('lineage يخبرك:', 'Lineage tells you:'), [['من أين جاء الصف', 'where a row came from'], ['حجم القاعدة', 'the database size'], ['اسم المبرمج', 'the developer’s name']], 0, B('تتبّع.', 'Tracing.'))
      ] },

    { title: B('التحميل والجدولة', 'Loading and scheduling'),
      goal: B('تحمّل بأمان وتشغّل الخط في موعده دون أن تتذكر.', 'Load safely and run the pipeline on time without remembering.'),
      learn: [
        L(B('تحميل idempotent', 'An idempotent load'),
          B('**idempotent load**: تشغيل اليوم نفسه مرتين = النتيجة نفسها. إما upsert بالمفتاح (`ON CONFLICT DO UPDATE`)، وإما «احذف بيانات هذا اليوم وحمّلها من جديد» داخل transaction واحدة. هكذا تكون إعادة التشغيل آمنة دائماً.', 'An **idempotent load**: running the same day twice = the same result. Either an upsert by key (`ON CONFLICT DO UPDATE`), or «delete that day’s data and reload» inside one transaction. Reruns are then always safe.'),
          'import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE orders (id INTEGER PRIMARY KEY, total REAL)")\ndef load(rows):\n    with db:\n        db.executemany("INSERT INTO orders (id, total) VALUES (?, ?) ON CONFLICT(id) DO UPDATE SET total = excluded.total", rows)\nload([(1, 300), (2, 120)])\nload([(1, 300), (2, 125)])   # rerun with one corrected value\nprint(db.execute("SELECT * FROM orders").fetchall())', R),
        L(B('اختيار الجدولة', 'Choosing a scheduler'),
          B('خيارات من البسيط إلى المعقد: cron أو Task Scheduler (سكربت على سيرفر)، و**APScheduler** داخل برنامج بايثون قيد التشغيل، وGitHub Actions `schedule` (بدون سيرفر)، وn8n Schedule يستدعي السكربت (Execute Command أو HTTP)، وأدوات **orchestration** مثل Prefect وDagster وAirflow عندما تكون الخطوط كثيرة ومترابطة.', 'Options from simple to complex: cron or Task Scheduler (a script on a server), **APScheduler** inside a running Python program, GitHub Actions `schedule` (no server), n8n Schedule calling the script (Execute Command or HTTP), and **orchestration** tools such as Prefect, Dagster and Airflow when pipelines are many and interdependent.'),
          '# crontab: every day at 02:00 Cairo time (server set to Africa/Cairo)\n0 2 * * * cd /srv/etl && .venv/bin/python -m etl.run >> logs/etl.log 2>&1\n\n# GitHub Actions (cron is UTC unless you give a timezone)\non:\n  schedule:\n    - cron: "0 2 * * *"\n      timezone: "Africa/Cairo"   # summer and winter; without it, 02:00 Cairo is 23:00 UTC in summer, 00:00 UTC in winter', T),
        L(B('اعتماديات بين المهام', 'Dependencies between tasks'),
          B('عندما يعتمد خط على خط آخر (التقرير بعد تحميل الطلبات والعملاء)، يكون الترتيب بالوقت هشّاً («التقرير الساعة 3 على أمل أن التحميل انتهى»). الأفضل: أن يستدعي الخط الأول الثاني عندما ينتهي، أو أداة تعرف **task dependency** (DAG).', 'When a pipeline depends on another (the report after loading orders and customers), ordering by time is fragile («the report at 3 hoping the load finished»). Better: the first pipeline triggers the next when done, or a tool that knows **task dependencies** (a DAG).'),
          'load_orders ─┐\n             ├─→ build_report → send_email\nload_customers┘\n(a DAG: build_report waits for both)', T)
      ],
      practice: [
        B('اجعل الـ load من نوع upsert وشغّله مرتين.', 'Make the load an upsert and run it twice.'),
        B('جدوِل الخط بـ cron أو Task Scheduler.', 'Schedule the pipeline with cron or Task Scheduler.'),
        B('جرّب GitHub Actions schedule لخط بسيط.', 'Try a GitHub Actions schedule for a simple pipeline.'),
        B('ارسم DAG لـ 4 مهام مترابطة.', 'Draw a DAG for 4 dependent tasks.')
      ],
      words: [
        W('idempotent load', 'تحميل لا أثر إضافياً لتكراره', 'a load whose repetition has no extra effect', 'An idempotent load makes reruns safe.'),
        W('apscheduler', 'مكتبة جدولة داخل برنامج بايثون', 'a scheduling library inside a Python program', 'APScheduler runs the job every hour.'),
        W('dag', 'رسم مهام موجّه بدون دوائر', 'a directed graph of tasks with no cycles', 'The DAG has four tasks.'),
        W('task dependency', 'مهمة يجب أن تنتظر مهمة أخرى', 'a task that must wait for another', 'The report has a task dependency on the load.'),
        W('prefect', 'أداة orchestration لخطوط بايثون', 'an orchestration tool for Python pipelines', 'Prefect retries failed tasks.')
      ],
      read: ['lib:crontab.guru', { lib: 'Windows Task Scheduler', what: B('اقرأ إنشاء مهمة يومية.', 'Read how to create a daily task.') }],
      challenge: B('جدوِل الخط يومياً (cron أو Task Scheduler أو GitHub Actions)، بتحميل idempotent، واجعله يستدعي خطوة «تقرير» بعد انتهائه بنجاح فقط.', 'Schedule the pipeline daily (cron, Task Scheduler or GitHub Actions), with an idempotent load, and have it trigger a «report» step only after it succeeds.'),
      quiz: [
        Q(B('تشغيل اليوم نفسه مرتين في idempotent load:', 'Running the same day twice with an idempotent load:'), [['النتيجة نفسها', 'the same result'], ['صفوف مكررة', 'duplicate rows'], ['خطأ', 'an error']], 0, B('upsert.', 'Upsert.')),
        Q(B('في الصيف، 02:00 القاهرة في cron بـ UTC:', 'In summer, 02:00 Cairo in a UTC cron:'), [['23:00 من اليوم السابق', '23:00 the day before'], ['02:00', '02:00'], ['05:00', '05:00']], 0, B('القاهرة +3 في الصيف (و+2 في الشتاء).', 'Cairo is UTC+3 in summer (+2 in winter).')),
        Q(B('تقرير بيعتمد على تحميلين:', 'A report depending on two loads:'), [['DAG أو تشغيل بعد النجاح', 'a DAG or triggering after success'], ['موعد ثابت وأمل', 'a fixed time and hope'], ['يدوي', 'manually']], 0, B('اعتماديات.', 'Dependencies.'))
      ] },

    { title: B('مراقبة الخطوط', 'Monitoring pipelines'),
      goal: B('تعرف كل يوم أن الخط عمل بشكل صحيح، وتعيد أي يوم بسهولة.', 'Know every day that the pipeline ran correctly, and rerun any day easily.'),
      learn: [
        L(B('سجل التشغيل', 'The run history'),
          B('جدول **run history**: run_id، التاريخ المعالَج، البداية، النهاية، الحالة، **rows in** و**rows out** والمرفوض، والخطأ إن وُجد. هذا يجيب عن «هل عمل الخط أمس؟ كم أحضر؟» في ثانية.', 'A **run history** table: run_id, the date processed, start, end, status, **rows in**, **rows out** and rejected, and the error if any. It answers «did the pipeline run yesterday? how many rows?» in a second.'),
          'runs(run_id, for_date, started_at, finished_at, status, rows_in, rows_out, rows_rejected, error)\n2026-10-03T02:00Z · 2026-10-02 · success · in 4,812 · out 4,790 · rejected 22'),
        L(B('تنبيهات بالأرقام', 'Alerts by numbers'),
          B('لا «فشل» فقط: نبّه إذا كان **rows out** صفراً، أو أقل من نصف المتوسط، أو المرفوض فوق 5%، أو لم ينتهِ الخط حتى الساعة 6. هذه «أعطال صامتة» (أسبوع 27 في رحلة n8n) — الخط «نجح» لكن البيانات ناقصة.', 'Not just «failed»: alert if **rows out** is zero, below half the average, rejected above 5%, or the pipeline has not finished by 6 a.m. These are «silent failures» (week 27 of the n8n journey) — the pipeline «succeeded» but data is missing.'),
          'avg = 4,700 rows/day\ntoday rows_out = 1,200 → < 50% of avg → alert "suspiciously low volume"\nrejected 9% → alert "rejection rate above 5%"', T),
        L(B('إعادة أيام سابقة', 'Rerunning past days'),
          B('**backfill date**: اجعل الخط يأخذ التاريخ كمعامل (`python -m etl.run --date 2026-09-14`) بدلاً من «اليوم» الثابت. وبما أن التحميل idempotent، تعيد أي يوم أو فترة (`--from --to`) عندما تصلح bug.', 'A **backfill date**: make the pipeline take the date as an argument (`python -m etl.run --date 2026-09-14`) instead of a hard-coded «today». Since the load is idempotent, you can rerun any day or range (`--from --to`) after fixing a bug.'),
          'import argparse\nfrom datetime import date, timedelta\np = argparse.ArgumentParser()\np.add_argument("--from", dest="start", type=date.fromisoformat)\np.add_argument("--to", dest="end", type=date.fromisoformat)\na = p.parse_args(["--from", "2026-09-28", "--to", "2026-10-01"])\nday = a.start\nwhile day <= a.end:\n    print("run pipeline for", day)\n    day += timedelta(days=1)', R)
      ],
      practice: [
        B('أنشئ جدول runs وسجّل فيه كل تشغيل.', 'Create a runs table and record every run in it.'),
        B('أنشئ 3 تنبيهات بالأرقام.', 'Create 3 number-based alerts.'),
        B('اجعل الخط يأخذ --date و--from/--to.', 'Make the pipeline accept --date and --from/--to.'),
        B('نفّذ backfill لأسبوع كامل.', 'Backfill a whole week.')
      ],
      words: [
        W('run history', 'سجل كل مرات تشغيل الخط', 'a record of every pipeline run', 'Check the run history each morning.'),
        W('rows in', 'عدد الصفوف الداخلة', 'the number of incoming rows', 'Rows in were 4,812.'),
        W('rows out', 'عدد الصفوف التي حُمّلت', 'the number of rows loaded', 'Rows out dropped to zero.'),
        W('backfill date', 'إعادة الخط لتاريخ سابق', 'rerunning the pipeline for a past date', 'Run a backfill date after the fix.'),
        W('volume alert', 'تنبيه إذا كانت كمية البيانات غريبة', 'an alert when the data volume looks odd', 'The volume alert fired at 6 a.m.')
      ],
      read: ['lib:logging HOWTO', { lib: 'The Twelve-Factor App', what: B('اقرأ «Logs» و«Admin processes».', 'Read «Logs» and «Admin processes».') }],
      challenge: B('أضف إلى الخط: جدول runs كاملاً، و3 تنبيهات بالأرقام على تليجرام أو البريد، وأوامر --date و--from/--to، ونفّذ backfill لشهر وتأكد أن الأرقام متطابقة.', 'Add to the pipeline: a complete runs table, 3 number-based alerts via Telegram or email, --date and --from/--to options, and backfill a month, checking the numbers match.'),
      quiz: [
        Q(B('نجح الخط لكن rows out = 0:', 'The pipeline succeeded but rows out = 0:'), [['عطل صامت؛ نبّه', 'a silent failure; alert'], ['كل شيء جيد', 'fine'], ['أسرع', 'faster']], 0, B('أرقام.', 'Numbers.')),
        Q(B('يأخذ الخط التاريخ كمعامل لكي:', 'The pipeline takes the date as an argument so:'), [['تعيد أي يوم', 'you can rerun any day'], ['يصبح أسرع', 'it is faster'], ['غير ضروري', 'no reason']], 0, B('backfill.', 'Backfills.')),
        Q(B('سجل التشغيل يجيب عن:', 'The run history answers:'), [['هل عمل؟ كم أحضر؟ متى؟', 'did it run? how many? when?'], ['من كتب الكود', 'who wrote the code'], ['السعر', 'the price']], 0, B('مراقبة.', 'Monitoring.'))
      ] },

    { title: B('مراجعة الأسبوع ومشروعه', 'Week review and project'),
      goal: B('خط بيانات يومي يعمل وحده ويخبرك إذا وُجدت مشكلة.', 'A daily data pipeline that runs by itself and tells you when something is wrong.'),
      review: [
        B('ETL وELT، المراحل كدوال، ومنطقة الخام.', 'ETL and ELT, stages as functions, and the raw zone.'),
        B('التحميل التدريجي، آخر نجاح، التداخل، والصفحات.', 'Incremental loads, the last success, overlap and pages.'),
        B('التحويل النقي، الاختبارات بجدول، وlineage.', 'Pure transformation, table-driven tests and lineage.'),
        B('التحميل idempotent والجدولة والاعتماديات.', 'Idempotent loading, scheduling and dependencies.'),
        B('سجل التشغيل، التنبيهات بالأرقام، والـ backfill.', 'The run history, number-based alerts and backfills.')
      ],
      project: B('ابني خط ETL يومي حقيقي (مثلًا طقس Open-Meteo لـ 5 مدن، أو طلبات API تجريبي): خام بالتاريخ، incremental بتداخل، transform نقي باختبارات، upsert في Postgres أو sqlite، جدولة، جدول runs، تنبيهات، وbackfill — مع README ورسمة DAG.', 'Build a real daily ETL pipeline (e.g. Open-Meteo weather for 5 cities, or a test API’s orders): dated raw data, incremental with overlap, a pure tested transform, upserts into Postgres or sqlite, scheduling, a runs table, alerts and backfills — with a README and a DAG diagram.'),
      test: [
        Q(B('ETL ترتيبه:', 'ETL’s order:'), [['extract، transform، load', 'extract, transform, load'], ['load، extract، transform', 'load, extract, transform'], ['transform، load', 'transform, load']], 0, B('اسمه.', 'Its name.')),
        Q(B('staging area فيها:', 'The staging area holds:'), [['البيانات الخام', 'the raw data'], ['التقارير', 'the reports'], ['الكود', 'the code']], 0, B('قبل التحويل.', 'Before transformation.')),
        Q(B('incremental load بيجيب:', 'An incremental load fetches:'), [['الجديد من آخر مرة', 'what is new since last time'], ['كل شيء', 'everything'], ['لا شيء', 'nothing']], 0, B('updated_since.', 'updated_since.')),
        Q(B('هامش التداخل بيمنع:', 'The overlap margin prevents:'), [['فوات صفوف متأخرة', 'missing late rows'], ['التكرار', 'duplicates'], ['البطء', 'slowness']], 0, B('والتكرار بيمنعه upsert.', 'Upsert prevents duplicates.')),
        Q(B('transform نقي:', 'A pure transform:'), [['نتيجته من مدخله فقط', 'depends only on its input'], ['يكتب في القاعدة', 'writes to the database'], ['يستدعي API', 'calls an API']], 0, B('سهل الاختبار.', 'Easy to test.')),
        Q(B('parametrize في pytest:', 'parametrize in pytest:'), [['اختبار بجدول أمثلة', 'a test over a table of examples'], ['اختبار سرعة', 'a speed test'], ['تثبيت', 'installing']], 0, B('حالات كثيرة.', 'Many cases.')),
        Q(B('lineage:', 'Lineage:'), [['مصدر كل صف', 'each row’s source'], ['اسم الجدول', 'the table name'], ['كلمة السر', 'the password']], 0, B('تتبّع.', 'Tracing.')),
        Q(B('إعادة يوم في idempotent load:', 'Rerunning a day with an idempotent load:'), [['آمنة', 'is safe'], ['تكرر الصفوف', 'duplicates rows'], ['ممنوعة', 'is forbidden']], 0, B('النتيجة نفسها.', 'Same result.')),
        Q(B('خطوط كثيرة مترابطة:', 'Many interdependent pipelines:'), [['أداة orchestration', 'an orchestration tool'], ['cron لكل واحد بمواعيد تخمينية', 'cron for each with guessed times'], ['يدوي', 'by hand']], 0, B('DAG.', 'A DAG.')),
        Q(B('rows out أقل من نص المتوسط:', 'Rows out below half the average:'), [['تنبيه', 'an alert'], ['طبيعي', 'normal'], ['تجاهل', 'ignore']], 0, B('عطل صامت.', 'A silent failure.')),
        Q(B('--from/--to في الخط لـ:', '--from/--to in the pipeline is for:'), [['backfill فترة', 'backfilling a range'], ['الجدولة', 'scheduling'], ['التصحيح الإملائي', 'spell-checking']], 0, B('إعادة.', 'Reruns.')),
        Q(B('آخر وقت نجاح يُحفظ قبل التحميل:', 'Saving the last success time before loading:'), [['خطأ؛ قد تفوّت بيانات', 'wrong; you may miss data'], ['صحيح', 'right'], ['غير مهم', 'irrelevant']], 0, B('بعده.', 'After it.'))
      ] }
  ]
};
