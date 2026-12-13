// Reference sections of python.html: a link to the cheat sheets (on sheets.html), automation projects (lessons) and the
// common errors with their fixes (cards). Section types are in assets/js/sections.js; texts are {ar, en}.
(function(){

SECTIONS.add({
  page: 'python', id: 'sheets', order: 3, type: 'sheetlink', track: 'python',
  title: { ar: 'ملخصات للطباعة', en: 'Printable cheat sheets' }, nav: { ar: 'الملخصات', en: 'Cheat sheets' }
});

SECTIONS.add({
  page: 'python', id: 'projects', order: 4, type: 'lessons', kind: 'pj',
  title: { ar: 'مشاريع أتمتة جاهزة للتنفيذ', en: 'Automation projects to build' }, nav: { ar: 'المشاريع', en: 'Projects' },
  desc: { ar: 'أفكار مشاريع حقيقية من أعمال الشركات الصغيرة، كل منها بخطواته والمهارات التي يستخدمها ورقم الأسبوع الذي تعلمتها فيه. نفّذها بعد الرحلة أو معها، وضع أفضلها في الـ portfolio.', en: 'Real project ideas from small-business work, each with its steps, the skills it uses and the week you learned them. Build them after the journey or alongside it, and put the best in your portfolio.' },
  items: [
    { id: 'p-downloads', min: 90, t: { ar: 'منظّم مجلد التنزيلات', en: 'A downloads-folder organiser' },
      body: { ar: 'سكربت يرتّب أي مجلد حسب نوع الملف والسنة، ويكشف المكرر بالـ hash، ويعمل بـ dry run أولاً.\n\n**الخطوات:** 1. قواعد في `rules.toml`. 2. مرور بـ `rglob`. 3. نقل بـ `shutil.move` مع رقم إذا كان الاسم موجوداً. 4. لوج وتقرير JSON. 5. جدولة أسبوعية.\n\n**المهارات:** الأسابيع 8 و9 و20.', en: 'A script that sorts any folder by file type and year, detects duplicates by hash, and runs as a dry run first.\n\n**Steps:** 1. Rules in `rules.toml`. 2. Walk with `rglob`. 3. Move with `shutil.move`, adding a number when a name exists. 4. A log and a JSON report. 5. A weekly schedule.\n\n**Skills:** weeks 8, 9 and 20.' },
      'try': { ar: 'ابدأ بـ 20 ملف تجربة أُنشئت بسكربت.', en: 'Start with 20 test files created by a script.' } },
    { id: 'p-excel-merge', min: 120, t: { ar: 'دمج تقارير الفروع في Excel واحد', en: 'Merging branch reports into one Excel file' },
      body: { ar: 'كل فرع يرسل Excel بشكل مختلف قليلاً. الأداة تقرأ الكل، وتوحّد الأعمدة، وتنظّف الأرقام والتواريخ، وتُخرج ملفاً منسّقاً بشيت ملخص وشيت مشاكل.\n\n**المهارات:** الأسابيع 10 و11 و19.', en: 'Every branch sends a slightly different Excel file. The tool reads them all, unifies the columns, cleans numbers and dates, and produces a formatted file with a summary sheet and a problems sheet.\n\n**Skills:** weeks 10, 11 and 19.' },
      'try': { ar: 'أنشئ 5 ملفات فروع بأعمدة مختلفة قليلاً واختبر.', en: 'Create 5 branch files with slightly different columns and test.' } },
    { id: 'p-invoices', min: 180, t: { ar: 'فواتير PDF عربية بالإيميل', en: 'Arabic PDF invoices by email' },
      body: { ar: 'من شيت الطلبات إلى فاتورة PDF لكل عميل بلوجو وQR وخط عربي، وإيميل HTML بالفاتورة، وسجل إرسال يمنع التكرار.\n\n**المهارات:** الأسابيع 11 و12 و17.', en: 'From the orders sheet to a PDF invoice per customer with a logo, a QR and an Arabic font, an HTML email with the invoice attached, and a send log preventing duplicates.\n\n**Skills:** weeks 11, 12 and 17.' },
      'try': { ar: 'شغّله dry run بملفات .eml قبل أي إرسال.', en: 'Run it as a dry run with .eml files before sending anything.' } },
    { id: 'p-price-watch', min: 180, t: { ar: 'مراقب أسعار منافسين', en: 'A competitor price watcher' },
      body: { ar: 'سحب مسؤول (robots وتأخير وcache) لأسعار منتجات، ومقارنة باللقطة السابقة، وتنبيه Telegram بالتغيير المهم فقط، وتقرير HTML برسم.\n\n**المهارات:** الأسابيع 13 و15 و16.', en: 'Responsible collection (robots, delays and a cache) of product prices, comparison with the last snapshot, a Telegram alert only for meaningful changes, and an HTML report with a chart.\n\n**Skills:** weeks 13, 15 and 16.' },
      'try': { ar: 'تمرّن على books.toscrape.com أولاً.', en: 'Practise on books.toscrape.com first.' } },
    { id: 'p-monthly-report', min: 240, t: { ar: 'التقرير الشهري الآلي', en: 'The automatic monthly report' },
      body: { ar: 'أول كل شهر 8 صباحاً: يقرأ المبيعات، ويحلّل بـ pandas، ويرسم، ويُخرج Excel وPDF، ويرسل إيميل وTelegram بسطر خلاصة.\n\n**المهارات:** الأسابيع 18 و19 و20.', en: 'At 08:00 on the first of each month: read the sales, analyse with pandas, draw charts, produce Excel and PDF, and send an email plus a one-line Telegram summary.\n\n**Skills:** weeks 18, 19 and 20.' },
      'try': { ar: 'اجعل الشهر افتراضياً «الشهر الماضي» بتوقيت القاهرة.', en: 'Default to «last month» in Cairo time.' } },
    { id: 'p-leads', min: 150, t: { ar: 'استقبال عملاء محتملين من نموذج', en: 'Capturing leads from a form' },
      body: { ar: 'صفحة هبوط بنموذج (HTML/CSS/JS) → n8n Webhook → تنظيف الموبايل والإيميل عن طريق API بلغة بايثون → شيت وCRM → رسالة ترحيب.\n\n**المهارات:** الأسابيع 10 و14 و15 و21.', en: 'A landing page with a form (HTML/CSS/JS) → an n8n Webhook → phone and email cleaning through a Python API → a sheet and a CRM → a welcome message.\n\n**Skills:** weeks 10, 14, 15 and 21.' },
      'try': { ar: 'فعّل CORS للدومين الخاص بك فقط.', en: 'Enable CORS for your domain only.' } },
    { id: 'p-inbox-ai', min: 240, t: { ar: 'تصنيف رسائل العملاء بالـ AI', en: 'Classifying customer messages with AI' },
      body: { ar: 'إخفاء البيانات الحساسة → استخراج `Ticket` منظم بـ Pydantic → SQLite → الأولوية العالية لـ n8n وTelegram → eval بـ 30 رسالة يثبت الجودة.\n\n**المهارات:** الأسابيع 10 و18 و21 و23.', en: 'Hide sensitive data → extract a structured `Ticket` with Pydantic → SQLite → high priority to n8n and Telegram → a 30-message eval proving quality.\n\n**Skills:** weeks 10, 18, 21 and 23.' },
      'try': { ar: 'ابدأ بنموذج وهمي (mock) والاختبارات قبل المفتاح.', en: 'Start with a fake model (mock) and tests before using a key.' } },
    { id: 'p-mcp', min: 150, t: { ar: 'MCP server لبيانات عملك', en: 'An MCP server for your work data' },
      body: { ar: 'سيرفر يعرض للمساعد أدوات قراءة (مبيعات، طلبات، مخزون) وresource بالجداول، وأداة كتابة واحدة بموافقة إنسان. توصّله بـ Claude Desktop أو Claude Code أو n8n.\n\n**المهارات:** الأسابيع 18 و23.', en: 'A server offering the assistant read tools (sales, orders, stock), a resource describing the tables, and one writing tool behind human approval. Connect it to Claude Desktop, Claude Code or n8n.\n\n**Skills:** weeks 18 and 23.' },
      'try': { ar: 'جرّبه بالـ MCP Inspector قبل التوصيل.', en: 'Test it with the MCP Inspector before connecting it.' } },
    { id: 'p-backup', min: 90, t: { ar: 'نسخ احتياطي آلي بتنبيه', en: 'Automatic backups with alerts' },
      body: { ar: 'zip يومي لمجلدات مهمة + pg_dump، والاحتفاظ بآخر 14، ونسخة في مكان آخر، وتنبيه عند الفشل، واختبار استرجاع شهري.\n\n**المهارات:** الأسابيع 8 و9 و20 و24.', en: 'A daily zip of important folders + pg_dump, keeping the last 14, a copy elsewhere, an alert on failure, and a monthly restore test.\n\n**Skills:** weeks 8, 9, 20 and 24.' },
      'try': { ar: 'نفّذ استرجاعاً فعلياً مرة واحدة على الأقل.', en: 'Do at least one real restore.' } },
    { id: 'p-dashboard', min: 180, t: { ar: 'لوحة مبيعات تفاعلية', en: 'An interactive sales dashboard' },
      body: { ar: 'Python يُنتج `data.json` كل ساعة، وصفحة ثابتة (GitHub Pages أو السيرفر) ترسم بـ Chart.js وفيها بحث وفلاتر.\n\n**المهارات:** الأسابيع 14 و15 و19.', en: 'Python writes `data.json` every hour, and a static page (GitHub Pages or the server) draws it with Chart.js, with search and filters.\n\n**Skills:** weeks 14, 15 and 19.' },
      'try': { ar: 'تأكد أنه لا يوجد أي مفتاح سري في الصفحة.', en: 'Make sure there is no secret key in the page.' } }
  ]
});

function E(id, cat, msg, ar, en, fixAr, fixEn, code){
  return { id: id, cat: cat, t: { ar: msg, en: msg }, body: { ar: ar + '\n\n**الحل:** ' + fixAr, en: en + '\n\n**Fix:** ' + fixEn }, code: code || '' };
}
SECTIONS.add({
  page: 'python', id: 'errors', order: 5, type: 'viewlink', view: 'errors', track: 'python', kind: 'e',
  title: { ar: 'رسائل أخطاء ستقابلها', en: 'Error messages you will meet' }, nav: { ar: 'الأخطاء', en: 'Errors' },
  desc: { ar: 'أشهر أخطاء Python والأدوات المحيطة بها: معناها، وسببها الغالب، والحل، ومثال. اقرأ **آخر سطر** في الـ traceback أولاً.', en: 'The commonest errors in Python and its tools: what they mean, the usual cause, the fix and an example. Read the **last line** of the traceback first.' },
  searchHint: { ar: 'KeyError، encoding، 429…', en: 'KeyError, encoding, 429…' },
  cats: [{ id: 'py', t: { ar: 'Python', en: 'Python' } }, { id: 'files', t: { ar: 'الملفات والبيانات', en: 'Files and data' } }, { id: 'web', t: { ar: 'الويب والـ APIs', en: 'Web and APIs' } }, { id: 'env', t: { ar: 'البيئة والأدوات', en: 'Environment and tools' } }],
  items: [
    E('name', 'py', "NameError: name 'x' is not defined", 'استخدمت اسماً لا يعرفه Python.', 'You used a name Python does not know.', 'صحّح الكتابة، أو عرّف المتغير قبل استخدامه، أو نفّذ import.', 'Fix the spelling, define the variable before using it, or add the import.', 'totl = 5\nprint(total)   # NameError: total'),
    E('type', 'py', 'TypeError: can only concatenate str (not "int") to str', 'تجمع نصاً مع رقم.', 'You are adding text and a number.', 'حوّل بـ `str()` أو استخدم f-string.', 'Convert with `str()` or use an f-string.', 'print("Items: " + str(3))\nprint(f"Items: {3}")'),
    E('value', 'py', "ValueError: invalid literal for int() with base 10: 'abc'", 'النص ليس رقماً صحيحاً.', 'The text is not a whole number.', 'نظّف النص أو تحقق بـ `isdigit()` أو التقط ValueError.', 'Clean the text, check with `isdigit()` or catch ValueError.', 'try:\n    qty = int(text)\nexcept ValueError:\n    qty = None'),
    E('index', 'py', 'IndexError: list index out of range', 'فهرس خارج القائمة (غالباً قائمة فارغة).', 'An index outside the list (often an empty list).', 'تأكد من `len()` أو استخدم `items[-1] if items else None`.', 'Check `len()` or use `items[-1] if items else None`.', 'last = items[-1] if items else None'),
    E('key', 'py', "KeyError: 'phone'", 'المفتاح غير موجود في الـ dict.', 'The key is not in the dict.', 'استخدم `d.get("phone")` أو تأكد بـ `in`.', 'Use `d.get("phone")` or check with `in`.', 'phone = customer.get("phone", "-")'),
    E('attr-none', 'py', "AttributeError: 'NoneType' object has no attribute 'lower'", 'القيمة None (دالة أرجعت None أو re.search لم يجد شيئاً).', 'The value is None (a function returned None or re.search found nothing).', 'افحص None قبل الاستخدام.', 'Check for None before using it.', 'm = re.search(r"\\d+", text)\nnumber = m.group() if m else None'),
    E('indent', 'py', 'IndentationError: unexpected indent', 'المسافات في أول السطر غير مضبوطة.', 'The leading spaces are inconsistent.', '4 مسافات لكل مستوى، ولا تخلط بين Tab والمسافات.', 'Use 4 spaces per level and never mix tabs and spaces.', ''),
    E('zero', 'py', 'ZeroDivisionError: division by zero', 'قسمة على صفر (غالباً متوسط قائمة فارغة).', 'Division by zero (often the average of an empty list).', 'افحص المقام الأول.', 'Check the divisor first.', 'avg = total / count if count else 0'),
    E('recursion', 'py', 'RecursionError: maximum recursion depth exceeded', 'دالة تنادي نفسها دون نهاية.', 'A function calls itself with no end.', 'ضع شرط توقف، أو حوّلها إلى حلقة.', 'Add a stop condition or turn it into a loop.', ''),
    E('fnf', 'files', "FileNotFoundError: [Errno 2] No such file or directory: 'data.csv'", 'الملف ليس في هذا المسار (غالباً المجلد الحالي مختلف).', 'The file is not at that path (often the current folder differs).', 'اطبع `Path.cwd()`، واستخدم مسار كامل أو `Path(__file__).parent / "data.csv"`.', 'Print `Path.cwd()` and use a full path or `Path(__file__).parent / "data.csv"`.', 'from pathlib import Path\nDATA = Path(__file__).parent / "data.csv"'),
    E('unicode', 'files', "UnicodeDecodeError: 'utf-8' codec can't decode byte 0xe1", 'الملف ليس UTF-8 (ملفات عربية قديمة غالباً cp1256).', 'The file is not UTF-8 (old Arabic files are often cp1256).', 'جرّب `encoding="cp1256"` أو `utf-8-sig`، واكتب دائماً بـ UTF-8.', 'Try `encoding="cp1256"` or `utf-8-sig`, and always write UTF-8.', 'text = path.read_text(encoding="cp1256")'),
    E('perm', 'files', "PermissionError: [Errno 13] Permission denied: 'report.xlsx'", 'الملف مفتوح في Excel أو لا توجد صلاحية.', 'The file is open in Excel or you lack permission.', 'أغلق الملف، أو احفظ باسم جديد بالتاريخ.', 'Close the file, or save under a new dated name.', ''),
    E('json', 'files', 'json.decoder.JSONDecodeError: Expecting property name enclosed in double quotes', 'النص ليس JSON سليماً (علامات مفردة أو فاصلة زائدة).', 'The text is not valid JSON (single quotes or a trailing comma).', 'صحّح المصدر، أو اطبع أول 200 حرف وانظر إلى المشكلة.', 'Fix the source, or print the first 200 characters to see the problem.', ''),
    E('csv-blank', 'files', 'Blank lines between CSV rows on Windows', 'فتحت الملف للكتابة من دون `newline=""`.', 'You opened the file for writing without `newline=""`.', 'افتح بـ `open(p, "w", newline="", encoding="utf-8")`.', 'Open it with `open(p, "w", newline="", encoding="utf-8")`.', ''),
    E('setting-copy', 'files', 'SettingWithCopyWarning (pandas)', 'تعدّل جزءاً من DataFrame قد يكون نسخة.', 'You are changing a slice of a DataFrame that may be a copy.', 'استخدم `.loc[...]` أو `.copy()` بعد الفلترة.', 'Use `.loc[...]` or `.copy()` after filtering.', 'cairo = df[df.city == "Cairo"].copy()\ncairo["vip"] = cairo.total > 5000'),
    E('integrity', 'files', 'sqlite3.IntegrityError: UNIQUE constraint failed: customers.email', 'تُدخل قيمة موجودة في عمود UNIQUE.', 'You are inserting a value that already exists in a UNIQUE column.', 'استخدم upsert (`ON CONFLICT DO UPDATE`) أو افحص أولاً.', 'Use an upsert (`ON CONFLICT DO UPDATE`) or check first.', ''),
    E('conn', 'web', 'requests.exceptions.ConnectionError: Max retries exceeded', 'لا يوجد اتصال أو العنوان خطأ أو السيرفر متعطل.', 'No connection, a wrong address, or the server is down.', 'تأكد من الـ URL والإنترنت، وأعد المحاولة بـ backoff.', 'Check the URL and the network, and retry with backoff.', ''),
    E('timeout', 'web', 'requests.exceptions.ReadTimeout', 'السيرفر لم يرد في الوقت المحدد.', 'The server did not answer in time.', 'زِد timeout قليلاً وأعد المحاولة للأخطاء المؤقتة فقط.', 'Raise the timeout a little and retry temporary errors only.', 'r = requests.get(url, timeout=(5, 30))'),
    E('401', 'web', '401 Unauthorized', 'المفتاح أو التوكن ناقص أو خاطئ أو انتهت صلاحيته.', 'The key or token is missing, wrong or expired.', 'تأكد من اسم الـ header (Bearer أم X-API-Key) والقيمة في .env.', 'Check the header name (Bearer or X-API-Key) and the value in .env.', ''),
    E('429', 'web', '429 Too Many Requests', 'أرسلت طلبات أسرع من المسموح.', 'You sent requests faster than allowed.', 'انتظر `Retry-After`، وقلّل السرعة (Semaphore أو sleep).', 'Wait for `Retry-After` and slow down (a Semaphore or sleep).', ''),
    E('422', 'web', '422 Unprocessable Entity (FastAPI)', 'البيانات التي أرسلتها غير مطابقة للموديل.', 'The data you sent does not match the model.', 'اقرأ `detail` ففيه مكان كل خطأ بالضبط.', 'Read `detail`: it points at each error exactly.', ''),
    E('cors', 'web', 'Blocked by CORS policy: No Access-Control-Allow-Origin header', 'الصفحة تقرأ رداً من دومين آخر لا يسمح بها.', 'The page reads a response from another domain that does not allow it.', 'اسمح بالدومين في السيرفر (CORSMiddleware أو Allowed Origins في n8n).', 'Allow the domain on the server (CORSMiddleware or Allowed Origins in n8n).', ''),
    E('ssl', 'web', 'SSLError: CERTIFICATE_VERIFY_FAILED', 'شهادة الموقع غير موثوقة على جهازك (أو شبكة شركة).', 'The site’s certificate is not trusted on your machine (or a corporate network).', 'حدّث `certifi`، ولا تستخدم `verify=False` إلا للتجربة المحلية.', 'Update `certifi`, and never use `verify=False` except for local testing.', ''),
    E('module', 'env', "ModuleNotFoundError: No module named 'requests'", 'الحزمة غير مثبّتة في البيئة التي تعمل.', 'The package is not installed in the active environment.', 'فعّل الـ venv الصحيح، وثبّت بـ `python -m pip install requests`.', 'Activate the right venv and install with `python -m pip install requests`.', ''),
    E('not-recognized', 'env', "'python' is not recognized as an internal or external command", 'Python ليس على الـ PATH في Windows.', 'Python is not on PATH on Windows.', 'استخدم `py`، أو أعد التثبيت وعلّم «Add to PATH».', 'Use `py`, or reinstall with «Add to PATH» ticked.', ''),
    E('ps-policy', 'env', 'Activate.ps1 cannot be loaded because running scripts is disabled', 'PowerShell يمنع تشغيل السكربتات.', 'PowerShell blocks running scripts.', '`Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` مرة واحدة.', 'Run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once.', ''),
    E('port', 'env', 'OSError: [Errno 98] Address already in use', 'البورت مستخدم من برنامج آخر (أو نسخة تعمل من سيرفرك).', 'The port is used by another program (or a running copy of your server).', 'أغلق النسخة القديمة أو غيّر البورت.', 'Stop the old copy or change the port.', ''),
    E('docker-localhost', 'env', 'Connection refused to localhost from inside Docker', 'localhost داخل الـ container هو الـ container نفسه.', 'localhost inside a container is the container itself.', 'استخدم اسم الخدمة في compose أو `host.docker.internal`.', 'Use the compose service name or `host.docker.internal`.', '')
  ]
});
})();
