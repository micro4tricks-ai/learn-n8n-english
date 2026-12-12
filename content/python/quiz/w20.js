const B = (ar, en) => ({ ar, en });
const C = (ar, en, code) => B(ar + '\n' + code, en + '\n' + code);
const WHAT = (code) => C('ماذا يطبع هذا الكود؟', 'What does this code print?', code);
const AP = 'import argparse\np = argparse.ArgumentParser()\n';
const MPL = 'import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\n';
module.exports = {
  options: {
    d1q0: ['plt.show()', 'ax.save("a.png")', 'fig.save_png("a.png")'],
    d1q1: [B('pie فيه 12 شريحة', 'a pie with 12 slices'), B('رقم واحد كبير للمجموع', 'one big total number'), B('سحابة كلمات بأسماء الشهور', 'a word cloud of month names')],
    d1q2: ['fig.savefig("a.png", dpi=600)', 'fig.tight_layout()', 'savefig(encoding="utf-8-sig")'],
    d2q0: [B('pie فيه 8 شرائح', 'a pie with 8 slices'), B('خط واحد يصل بين الفروع الثمانية', 'one line joining the 8 branches'), B('scatter لأسماء الفروع', 'a scatter of branch names')],
    d2q1: ['"Chart 1"', '"Revenue data"', '"Bar chart of all values"'],
    d2q2: ['file://chart.png', 'https://chart.png', '<img file="chart.png">'],
    d3q0: ['2026-02-29', '2026-02-31', 'ValueError'],
    d3q1: [B('وقت محلي naive', 'naive local time'), B('نص بأي شكل', 'text in any shape'), B('وقت محلي وبجانبه كلمة Cairo', 'local time plus the word Cairo')],
    d3q2: [B('الخادم بطيء اليوم ومتأخر في كل شيء', 'the server is slow and late with everything'), B('cron يخطئ دائماً بساعتين', 'cron is always two hours off'), B('مواعيد n8n لا تكون مضبوطة أصلاً', 'n8n schedules are never exact')],
    d4q0: [B('يحتاج إلى قيمة بعده مثل true', 'needs a value after it, like true'), B('يطبع المساعدة ويخرج', 'prints the help and exits'), B('True من البداية وFalse إذا كُتب', 'is True by default, False when given')],
    d4q1: [B('يجب أن تنشئ option اسمه -h بنفسك', 'you must add an -h option yourself'), B('argparse يضيف --version فقط', 'argparse only adds --version for you'), B('تحتاج إلى مكتبة أخرى غير argparse', 'it needs a second library besides argparse')],
    d4q2: [B('تُقبل ومعها تحذير فقط', 'is accepted with only a warning'), B('تُستبدل بها القيمة الافتراضية', 'is silently replaced by the default'), B('تصبح None داخل args', 'becomes None inside args')],
    d5q0: [B('8 دقائق بعد كل ساعة', '8 minutes past every hour'), B('8 صباحاً في أول يوم من كل شهر', '08:00 on the first of each month'), B('كل 8 ساعات يوم الاثنين', 'every 8 hours on Mondays')],
    d5q1: [B('لكي يبدأ python أسرع دون أن يبحث', 'so python starts faster, without searching'), B('cron لا يستطيع تشغيل أي برنامج مثبّت داخل virtual environment', 'cron cannot run any program that is installed inside a virtual environment'), B('هذا مجرد شكل منظم ولا يؤثر على التشغيل', 'it is only tidy style and changes nothing')],
    d5q2: [B('الأخطاء داخل السكربت', 'errors inside the script'), B('يكبر ملف السجل كثيراً', 'the log file growing too big'), B('يقرأ شخص آخر الكود', 'other users reading the script')],
    t0: [B('ملف الصورة المحفوظة', 'the saved image file'), B('البيانات التي ترسمها', 'the data being drawn'), B('نافذة الرسم كلها', 'the whole figure window')],
    t1: [B('يرتّب الأعمدة حسب الطول', 'sorts the bars by height'), B('يلوّن كل عمود بلون', 'colours each bar differently'), B('يسمّي المحور x والمحور y', 'names the x and y axes')],
    t2: [B('خط يصل بين الفئات', 'a line joining them'), B('scatter للفئات', 'a scatter of categories'), B('pie آخر أصغر', 'a second, smaller pie')],
    t3: ['31', '29', '1'],
    t4: ['timezone("Africa/Cairo")', 'ZoneInfo("Cairo")', 'datetime.now(tz="Africa/Cairo")'],
    t5: ['aware', 'UTC', 'frozen'],
    t6: [B('اختياري وله قيمة افتراضية', 'optional, with a default'), B('flag دون قيمة', 'a flag without a value'), B('اسم أمر فرعي', 'a subcommand name')],
    t7: [B('يشغّل التقرير دون طباعة', 'runs the report without printing'), B('يطلق خطأ ويخرج بالكود 2', 'fails and exits with code 2'), B('يعرض آخر مرات التشغيل', 'lists the previous runs')],
    t8: [B('كل يوم الساعة 15', 'daily at 15:00'), B('يوم 15 من كل شهر', 'on day 15 of each month'), B('كل 15 ساعة', 'every 15 hours')],
    t9: [B('يبدأ السكربت أسرع من هذا المجلد', 'the script starts faster from there'), B('يخفي كلمة المرور عن باقي المستخدمين', 'it hides the password from other users'), B('يختار الـ venv الصحيح تلقائياً', 'it picks the right venv by itself')],
    t10: [B('print على الشاشة', 'print() to the screen'), B('متغير في الذاكرة', 'a variable in memory'), B('رقم إصدار بايثون', 'the Python version number')],
    t11: ['Webhook + Set node', 'Manual Trigger + Code node', 'Schedule Trigger + Set node']
  },
  test: [
    { q: WHAT('from datetime import date, timedelta\nprint(date(2026, 1, 31) + timedelta(days=1))'),
      o: ['2026-01-32', '2026-02-01', '2026-01-31', '2026-02-28'], a: 1, why: B('`timedelta` تنتقل إلى أول الشهر التالي بشكل صحيح.', '`timedelta` rolls over into the next month correctly.') },
    { q: WHAT('from datetime import date, timedelta\ntoday = date(2026, 3, 15)\nprint(today.replace(day=1) - timedelta(days=1))'),
      o: ['2026-03-14', '2026-03-01', '2026-02-28', '2026-02-15'], a: 2, why: B('أول الشهر ناقص يوم = آخر يوم في الشهر الماضي.', 'The first of the month minus one day is the last day of the previous month.') },
    { q: WHAT('from datetime import datetime\ngap = datetime(2026, 1, 2, 12) - datetime(2026, 1, 1, 18)\nprint(gap.total_seconds() / 3600)'),
      o: ['18.0', '6.0', '30.0', '42.0'], a: 0, why: B('من 18:00 إلى 12:00 في اليوم التالي = 18 ساعة.', 'From 18:00 to 12:00 the next day is 18 hours.') },
    { q: WHAT('from datetime import date\nprint(date(2026, 10, 1).strftime("%d/%m/%Y"))'),
      o: ['10/01/2026', '1/10/26', '2026/10/01', '01/10/2026'], a: 3, why: B('`%d` اليوم و`%m` الشهر برقمين، و`%Y` السنة كاملة.', '`%d` is the day and `%m` the month, both two digits; `%Y` is the full year.') },
    { q: WHAT(AP + 'p.add_argument("--top", default=5)\nargs = p.parse_args(["--top", "3"])\nprint(args.top * 2)'),
      o: ['6', '33', '10', 'TypeError'], a: 1, why: B('من دون `type=int` القيمة نص، و"3" * 2 = "33".', 'Without `type=int` the value is a string, and "3" * 2 is "33".') },
    { q: C('أكمل الفراغ حتى يصبح --dry-run flag دون قيمة:', 'Fill the blank so that --dry-run is a flag with no value:', AP + 'p.add_argument("--dry-run", action="____")\nprint(p.parse_args(["--dry-run"]).dry_run)'),
      o: ['flag', 'store', 'store_true', 'store_false'], a: 2, why: B('`store_true` تعطي True عندما يُكتب الـ flag، و`store_false` العكس.', '`store_true` gives True when the flag is written; `store_false` does the opposite.') },
    { q: C('أكمل الفراغ حتى تقرأ قيمة --dry-run:', 'Fill the blank to read the value of --dry-run:', AP + 'p.add_argument("--dry-run", action="store_true")\nargs = p.parse_args([])\nprint(args.____)'),
      o: ['dry_run', 'dry-run', 'dryrun', 'dry'], a: 0, why: B('argparse يحوّل `-` في الاسم إلى `_`.', 'argparse turns `-` in the name into `_`.') },
    { q: WHAT(AP + 'p.add_argument("month")\np.add_argument("--fmt", choices=["csv", "json"], default="csv")\ntry:\n    p.parse_args(["2026-09", "--fmt", "pdf"])\nexcept SystemExit as e:\n    print("exit", e.code)'),
      o: ['exit 0', 'exit 1', 'exit pdf', 'exit 2'], a: 3, why: B('argparse يرفض القيمة ويخرج بالكود 2 (خطأ استخدام).', 'argparse rejects the value and exits with code 2, a usage error.') },
    { q: C('أكمل الفراغ حتى ترسم أعمدة:', 'Fill the blank to draw a bar chart:', MPL + 'ax.____(["a", "b"], [3, 5])\nprint(len(ax.patches))'),
      o: ['bars', 'bar', 'column', 'barplot'], a: 1, why: B('الدالة اسمها `ax.bar`، وترسم مستطيلاً لكل قيمة.', 'The method is `ax.bar`; it draws one rectangle per value.') },
    { q: WHAT(MPL + 'ax.plot([1, 2, 3], [4, 5, 6])\nax.plot([1, 2, 3], [1, 1, 1])\nprint(len(ax.lines))'),
      o: ['6', '3', '2', '1'], a: 2, why: B('كل استدعاء لـ `plot` يضيف خطاً واحداً على الرسم نفسه.', 'Each call to `plot` adds one line to the same chart.') },
    { q: B('أي سطر cron يعمل كل يوم الساعة 9:30؟', 'Which cron line runs every day at 9:30?'),
      o: ['9 30 * * *', '* 9 30 * *', '30 9 * * 1', '30 9 * * *'], a: 3, why: B('الترتيب: دقيقة، ساعة، يوم، شهر، يوم الأسبوع. و`30 9 * * 1` يوم الاثنين فقط.', 'The order is minute, hour, day, month, weekday. `30 9 * * 1` runs only on Mondays.') },
    { q: B('توقف السكربت فجأة وترك job.lock. كيف لا يبقى متعطلاً إلى الأبد؟', 'A job was killed and left job.lock behind. How do you stop it blocking every later run?'),
      o: [B('تتجاهل القفل إذا كان أقدم من مدة معقولة', 'ignore the lock if it is older than a set time'), B('تحذف القفل من الأساس وتترك التشغيلين معاً', 'remove locking and let two runs overlap'), B('تنشئ القفل داخل متغير في الذاكرة', 'keep the lock in a variable in memory'), B('تزيد عدد مرات التشغيل في cron', 'make cron start the job more often')], a: 0, why: B('`stale_after` يعتبر القفل القديم ميتاً. المتغير في الذاكرة لا يراه تشغيل آخر.', '`stale_after` treats an old lock as dead. A variable in memory is invisible to another run.') },
    { q: WHAT('from datetime import datetime, timezone, timedelta\ncairo = timezone(timedelta(hours=2))\nmeeting = datetime(2026, 1, 15, 15, 0, tzinfo=cairo)\nprint(meeting.astimezone(timezone.utc).hour)'),
      o: ['15', '13', '17', '2'], a: 1, why: B('UTC متأخر عن القاهرة بساعتين في الشتاء، فتصبح 15:00 هي 13:00.', 'UTC is two hours behind this +02:00 zone, so 15:00 becomes 13:00.') }
  ]
};
