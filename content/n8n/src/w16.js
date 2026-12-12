// n8n week 16 — Python, pagination and large jobs (end of month 4).
const B = (ar, en) => ({ ar, en });
module.exports = {
  level: B('متوسط', 'Intermediate'),
  title: B('Python والـ Pagination والشغل الكبير', 'Python, pagination and large jobs'),
  goal: B('تستخدم Python إلى جانب n8n: أساسيات اللغة، وPython في Code node، وسكربتات وخدمة FastAPI صغيرة يستدعيها n8n، وتحضر آلاف السجلات بـ pagination، وتقسّم العمل الكبير من غير أن تنهار الذاكرة.',
          'Use Python alongside n8n: the language basics, Python in the Code node, scripts and a small FastAPI service that n8n calls, fetch thousands of records with pagination, and split large jobs without running out of memory.'),
  days: [
    { title: B('Python لمن يعمل في الأتمتة', 'Python for automators'),
      goal: B('تكتب Python بسيطاً: متغيّرات وأنواع وقوائم وقواميس وf-strings.', 'Write simple Python: variables, types, lists, dictionaries and f-strings.'),
      learn: [
        { h: B('الأساسيات', 'The basics'),
          p: B('لا يوجد let/const، والمسافات (indentation) هي التي تحدد البلوك وليست الأقواس، وTrue/False بحرف كبير، وNone بدلاً من null.', 'No let/const; indentation, not braces, defines blocks; True/False are capitalised; None instead of null.'),
          ex: 'name = "Ali"\nage = 30\nis_active = True\nif age >= 18:\n    print(f"{name} is an adult")' },
        { h: B('list وdict', 'list and dict'),
          p: B('list = [1, 2, 3] مثل array. dict = {"name": "Ali"} مثل object، وتقرأ بـ d["name"] أو d.get("name", "default").', 'list = [1, 2, 3], like an array. dict = {"name": "Ali"}, like an object; read with d["name"] or d.get("name", "default").'),
          ex: 'orders = [{"id": 1, "total": 50}, {"id": 2, "total": 120}]\nbig = [o for o in orders if o["total"] > 100]' },
        { h: B('JSON في Python', 'JSON in Python'),
          p: B('`import json` ← `json.loads(text)` من نص إلى dict، و`json.dumps(obj)` العكس. هذا ما تستخدمه عندما تتبادل البيانات مع n8n.', '`import json` → `json.loads(text)` turns text into a dict, `json.dumps(obj)` the reverse. That\'s what you use when exchanging data with n8n.'),
          ex: 'data = json.loads(\'{"a": 1}\')\nprint(json.dumps(data, ensure_ascii=False))' }
      ],
      practice: [
        B('ثبّت Python واكتب سكربتاً يطبع 5 أسطر عن طلبات.', 'Install Python and write a script that prints 5 lines about orders.'),
        B('اكتب list comprehension يفلتر الطلبات الكبيرة.', 'Write a list comprehension that filters large orders.'),
        B('اقرأ JSON من ملف واطبع حقلاً منه.', 'Read JSON from a file and print one field.'),
        B('حل 3 تمارين Python على Exercism.', 'Solve 3 Python exercises on Exercism.')
      ],
      words: ['variable', 'string / int / float / bool', 'f-string', 'list', 'dictionary'],
      read: ['lib:Python for Everybody', 'lib:The Python Tutorial (الرسمي)', { t: B('رحلة بايثون على الموقع', 'The Python journey on this site'), url: 'python.html#journey', what: B('إذا أردت التعمق: 24 أسبوع Python للأتمتة بأمثلة تعمل في الصفحة.', 'To go deeper: 24 weeks of Python for automation, with examples that run on the page.') }],
      challenge: B('اكتب سكربت Python يقرأ orders.json، ويحسب الإجمالي لكل عميل، ويكتب النتيجة في summary.json.', 'Write a Python script that reads orders.json, totals each customer\'s orders, and writes the result to summary.json.'),
      quiz: [
        { q: B('في Python يتحدد البلوك بـ:', 'In Python a block is defined by:'), o: ['indentation', 'curly braces', 'semicolons'], a: 0, why: B('المسافات.', 'The spaces.') },
        { q: B('null في Python اسمه:', 'null in Python is:'), o: ['None', 'null', 'nil'], a: 0, why: B('None.', 'None.') },
        { q: B('`d.get("x", 0)` إذا كان x غير موجود:', '`d.get("x", 0)` when x is missing:'), o: ['0', 'error', 'None always'], a: 0, why: B('القيمة الافتراضية.', 'The default value.') }
      ] },

    { title: B('الدوال والأخطاء في Python', 'Functions and errors in Python'),
      goal: B('تكتب دوال وتلتقط الأخطاء لكي لا ينهار السكربت.', 'Write functions and catch errors so the script doesn\'t crash.'),
      learn: [
        { h: B('الدوال', 'Functions'),
          p: B('`def name(arg, default=1):` وreturn. ويمكن إرسال الـ arguments بالاسم: `send(to="a@b.c", retries=3)`.', '`def name(arg, default=1):` and return. Arguments can be passed by name: `send(to="a@b.c", retries=3)`.'),
          ex: 'def net_price(price, tax=0.14):\n    return round(price * (1 + tax), 2)' },
        { h: B('try / except', 'try / except'),
          p: B('`try:` الكود، `except ValueError as e:` إذا حدث خطأ معيّن. لا تلتقط كل الأخطاء بـ except مجرد؛ حدد النوع.', '`try:` the code, `except ValueError as e:` for a specific error. Don\'t catch everything with a bare except; name the type.'),
          ex: 'try:\n    qty = int(row["qty"])\nexcept ValueError:\n    qty = 0' },
        { h: B('الـ exceptions الشائعة', 'Common exceptions'),
          p: B('KeyError (مفتاح غير موجود)، ValueError (قيمة خاطئة)، TypeError (نوع خاطئ)، FileNotFoundError، requests.exceptions.Timeout. اقرأ آخر سطر في الـ traceback.', 'KeyError (missing key), ValueError (bad value), TypeError (wrong type), FileNotFoundError, requests.exceptions.Timeout. Read the last line of the traceback.'),
          ex: 'KeyError: \'email\' → use row.get("email")' }
      ],
      practice: [
        B('اكتب 3 دوال بـ default arguments.', 'Write 3 functions with default arguments.'),
        B('أحِط تحويل الأرقام بـ try/except ValueError.', 'Wrap number conversion in try/except ValueError.'),
        B('أنشئ 3 أخطاء بنفسك (KeyError، TypeError، FileNotFoundError) واقرأ الـ traceback.', 'Cause 3 errors on purpose (KeyError, TypeError, FileNotFoundError) and read the traceback.'),
        B('اكتب دالة تنظّف صف CSV وترجع dict نظيفاً أو None.', 'Write a function that cleans a CSV row and returns a clean dict or None.')
      ],
      words: ['function', 'argument / parameter', 'return', 'exception', 'try / except'],
      read: ['lib:Automate the Boring Stuff with Python', 'lib:A Byte of Python'],
      challenge: B('اكتب سكربتاً يقرأ CSV «غير نظيف»، ويمرّ على كل صف بدالة تنظيف، ويكتب الصحيح في clean.csv والخاطئ في errors.csv مع السبب.', 'Write a script that reads a messy CSV, passes each row through a cleaning function, and writes good rows to clean.csv and bad ones to errors.csv with the reason.'),
      quiz: [
        { q: B('تعريف دالة في Python:', 'Defining a function in Python:'), o: ['def f(x):', 'function f(x) {', 'fn f(x) =>'], a: 0, why: B('def.', 'def.') },
        { q: B('`int("abc")` يرمي:', '`int("abc")` raises:'), o: ['ValueError', 'KeyError', 'TypeError'], a: 0, why: B('القيمة ليست رقماً.', 'Not a number.') },
        { q: B('except المجرد يلتقط كل شيء:', 'A bare except that catches everything:'), o: [B('يخفي الأخطاء، حدد النوع', 'hides errors; name the type'), B('ممتاز', 'excellent'), B('إجباري', 'required')], a: 0, why: B('حدد.', 'Be specific.') }
      ] },

    { title: B('Python مع n8n', 'Python with n8n'),
      goal: B('تشغّل Python في Code node، وتعرف متى تحتاج إلى سكربت أو خدمة خارجية.', 'Run Python in the Code node, and know when you need an outside script or service.'),
      learn: [
        { h: B('Python في Code node', 'Python in the Code node'),
          p: B('Code node فيه لغة Python: `_input.all()` يحضر الـ items، وترجع list من dicts فيها "json". المكتبات المتاحة محدودة، فلن تعمل كل pip package داخلها.', 'The Code node has a Python option: `_input.all()` gets the items and you return a list of dicts with "json". Available libraries are limited, so not every pip package works inside.'),
          ex: 'out = []\nfor item in _input.all():\n    out.append({"json": {"name": item.json["name"].upper()}})\nreturn out' },
        { h: B('سكربت خارجي', 'An outside script'),
          p: B('إذا احتجت إلى مكتبات (pandas، OCR…)، فأنشئ سكربتاً في virtual environment مع requirements.txt. على self-hosted: يشغّله Execute Command. والأنظف: خدمة صغيرة يتصل بها n8n بـ HTTP.', 'If you need libraries (pandas, OCR…), write a script in a virtual environment with requirements.txt. On self-hosted: Execute Command runs it. Cleaner: a small service that n8n calls over HTTP.'),
          ex: 'python -m venv .venv\n.venv\\Scripts\\activate   (Windows)\npip install -r requirements.txt' },
        { h: B('المكتبات', 'Libraries'),
          p: B('`pip install requests` يثبّت، و`import requests` يستخدم. وrequirements.txt فيه كل المكتبات بأرقام إصداراتها لكي يبني أي شخص نفس البيئة.', '`pip install requests` installs, `import requests` uses. requirements.txt lists every library with versions so anyone can rebuild the same environment.'),
          ex: 'requests==2.32.3\npandas==2.2.2' }
      ],
      practice: [
        B('اكتب Python Code node يحوّل الأسماء إلى حروف كبيرة.', 'Write a Python Code node that uppercases names.'),
        B('أنشئ venv وثبّت requests وأنشئ requirements.txt.', 'Create a venv, install requests and write requirements.txt.'),
        B('اكتب سكربتاً يحضر JSON من API ويطبعه.', 'Write a script that fetches JSON from an API and prints it.'),
        B('قارن: نفس المهمة في JS Code وPython Code وسكربت خارجي.', 'Compare the same job in a JS Code node, a Python Code node and an outside script.')
      ],
      words: ['module / import', 'library / package', 'pip', 'virtual environment (venv)', 'requirements.txt'],
      read: ['lib:Requests Docs', 'lib:n8n Docs: Code node'],
      challenge: B('أنشئ سكربت Python بـ pandas ينشئ تقريراً من CSV كبير، وn8n يشغّله (Execute Command إذا كان self-hosted، أو ترسل الملف إلى خدمة) ويرسل النتيجة.', 'Write a pandas script that builds a report from a large CSV, run it from n8n (Execute Command if self-hosted, or send the file to a service), and send the result.'),
      quiz: [
        { q: B('في Python Code node تحضر الـ items بـ:', 'In a Python Code node you get the items with:'), o: ['_input.all()', '$input.all()', 'items()'], a: 0, why: B('_ في Python.', '_ in Python.') },
        { q: B('محتاج pandas:', 'You need pandas:'), o: [B('سكربت أو خدمة خارج n8n', 'a script or service outside n8n'), B('Code node دائماً', 'always the Code node'), B('مستحيل', 'impossible')], a: 0, why: B('المكتبات محدودة داخله.', 'Libraries are limited inside.') },
        { q: B('requirements.txt فيه:', 'requirements.txt holds:'), o: [B('المكتبات وإصداراتها', 'libraries and their versions'), B('كلمات المرور', 'passwords'), B('الكود', 'the code')], a: 0, why: B('بيئة قابلة لإعادة البناء.', 'A reproducible environment.') }
      ] },

    { title: B('خدمة FastAPI صغيرة', 'A small FastAPI service'),
      goal: B('تنشئ API بـ Python، ويستدعيه n8n للعمل الثقيل أو المكتبات الخاصة.', 'Build an API in Python that n8n calls for heavy work or special libraries.'),
      learn: [
        { h: B('FastAPI في 10 أسطر', 'FastAPI in 10 lines'),
          p: B('FastAPI ينشئ API من دوال Python. تشغّله بـ uvicorn، وn8n يتصل به بـ HTTP Request مثل أي API.', 'FastAPI turns Python functions into an API. Run it with uvicorn, and n8n calls it with HTTP Request like any API.'),
          ex: 'from fastapi import FastAPI\napp = FastAPI()\n\n@app.post("/clean")\ndef clean(item: dict):\n    return {"name": item.get("name", "").strip().title()}\n\n# uvicorn main:app --port 8000' },
        { h: B('الـ logging', 'Logging'),
          p: B('`import logging` واطبع رسائل بمستويات (INFO، WARNING، ERROR) بدلاً من print. عندما يفشل شيء، يخبرك الـ log بما حدث.', '`import logging` and log messages with levels (INFO, WARNING, ERROR) instead of print. When something breaks, the log tells you what happened.'),
          ex: 'logging.basicConfig(level=logging.INFO)\nlogging.info("cleaned %s rows", n)' },
        { h: B('الشروط والتكرار', 'Conditions and loops'),
          p: B('`if / elif / else` و`for row in rows:` و`while`. نفس الأفكار التي في JavaScript بكتابة مختلفة.', '`if / elif / else`, `for row in rows:` and `while`. The same ideas as JavaScript, written differently.'),
          ex: 'for row in rows:\n    if row["total"] > 1000:\n        tier = "vip"\n    elif row["total"] > 100:\n        tier = "regular"\n    else:\n        tier = "small"' }
      ],
      practice: [
        B('ثبّت fastapi وuvicorn وأنشئ endpoint /health.', 'Install fastapi and uvicorn and create a /health endpoint.'),
        B('أنشئ endpoint /clean واستدعه من n8n.', 'Create a /clean endpoint and call it from n8n.'),
        B('أضف logging لكل طلب.', 'Add logging to every request.'),
        B('افتح /docs وشاهد التوثيق الذي أنشأه FastAPI تلقائياً.', 'Open /docs and see the documentation FastAPI generates.')
      ],
      words: ['FastAPI', 'logging', 'condition', 'loop',
        { t: 'uvicorn', m: B('السيرفر الذي يشغّل تطبيق FastAPI', 'the server that runs a FastAPI app'), ex: 'uvicorn main:app --port 8000' }],
      read: [{ t: 'FastAPI Tutorial', url: 'https://fastapi.tiangolo.com/tutorial/', what: B('اقرأ «First Steps» و«Request Body».', 'Read "First Steps" and "Request Body".') }, 'lib:Real Python'],
      challenge: B('أنشئ خدمة FastAPI فيها endpoint يستقبل نصاً عربياً ويرجع نسخة موحّدة للبحث (من غير تشكيل)، ويستخدمها n8n في workflow، ومعها Dockerfile بسيط.', 'Build a FastAPI service with an endpoint that takes Arabic text and returns a search-normalised version (no diacritics), use it from an n8n workflow, and add a simple Dockerfile.'),
      quiz: [
        { q: B('FastAPI يُشغَّل بـ:', 'FastAPI runs with:'), o: ['uvicorn', 'pip', 'npm'], a: 0, why: B('ASGI server.', 'An ASGI server.') },
        { q: B('n8n يتصل بخدمة FastAPI بـ:', 'n8n talks to a FastAPI service with:'), o: ['HTTP Request', 'Postgres', 'Gmail'], a: 0, why: B('API عادي.', 'A normal API.') },
        { q: B('بدلاً من print في خدمة:', 'Instead of print in a service:'), o: ['logging', 'input()', 'nothing'], a: 0, why: B('مستويات ورسائل منظمة.', 'Levels and structured messages.') }
      ] },

    { title: B('الـ pagination والشغل الكبير', 'Pagination and large jobs'),
      goal: B('تحضر آلاف السجلات من API، وتقسّم العمل الكبير حتى لا ينهار n8n.', 'Fetch thousands of records from an API, and split large jobs so n8n doesn\'t fall over.'),
      learn: [
        { h: B('أنواع الـ pagination', 'Kinds of pagination'),
          p: B('offset/page (`?page=2&limit=100`)، وcursor (`?cursor=abc` والرد يذكر next_cursor)، وlink (الرد فيه next URL). الـ cursor أثبت للبيانات التي تتغيّر.', 'offset/page (`?page=2&limit=100`), cursor (`?cursor=abc` with the response giving next_cursor), and link (the response contains the next URL). Cursors are more stable when data changes.'),
          ex: '{ "data": [...], "next_cursor": "eyJpZCI6MTAwfQ" }' },
        { h: B('Pagination في HTTP Request', 'Pagination in HTTP Request'),
          p: B('HTTP Request فيه Options ← Pagination: تحدد ما الذي تعدّله كل صفحة (parameter أو URL من الرد)، ومتى يتوقف (الرد فارغ أو لا يوجد next)، وحداً أقصى للطلبات.', 'HTTP Request has Options → Pagination: choose what changes each page (a parameter or a URL from the response), when to stop (an empty response or no next), and a maximum number of requests.'),
          ex: 'Pagination: Update a Parameter → page = {{ $pageCount + 1 }}\nComplete when: response is empty · Max requests: 100' },
        { h: B('العمل الكبير', 'Large jobs'),
          p: B('100 ألف سجل في تنفيذ واحد قد تُسقط الذاكرة. قسّم: workflow رئيسي يحضر IDs أو صفحات، ويرسل كل دفعة إلى sub-workflow (تتحرر الذاكرة بعد كل واحد)، وسجّل checkpoint لكي تكمل من مكانك إذا توقف.', '100,000 records in one execution can exhaust memory. Split it: a main workflow gets IDs or pages and sends each batch to a sub-workflow (memory is freed after each), and records a checkpoint so it can resume where it stopped.'),
          ex: 'Main: pages 1..500 → Execute Workflow (batch) per page\nCheckpoint: last_page in Postgres' }
      ],
      practice: [
        B('استخدم Pagination option في HTTP Request على API بـ page.', 'Use the Pagination option in HTTP Request on a page-based API.'),
        B('نفّذ cursor pagination (GitHub API مثلاً مع الـ link header أو API آخر).', 'Do cursor pagination (the GitHub API via its link header, or another API).'),
        B('ضع Max requests كحماية.', 'Set Max requests as a safeguard.'),
        B('صمم (على الورق) job لـ 50 ألف سجل مع sub-workflows وcheckpoint.', 'Design (on paper) a 50,000-record job with sub-workflows and a checkpoint.')
      ],
      words: [
        { t: 'offset pagination', m: B('صفحات برقم أو إزاحة (page / offset)', 'pages by number or offset (page / offset)'), ex: '?page=3&limit=100' },
        { t: 'cursor pagination', m: B('صفحات بعلامة من الرد السابق', 'pages using a marker from the previous response'), ex: '?cursor=abc123' },
        { t: 'Pagination (HTTP Request option)', m: B('إعداد يحضر كل الصفحات تلقائياً', 'a setting that fetches every page automatically'), ex: 'Complete when: no next' },
        { t: 'chunking', m: B('تقسيم العمل الكبير إلى قطع صغيرة', 'splitting a big job into small pieces'), ex: '500 pages → 500 sub-workflow runs' },
        { t: 'checkpoint', m: B('علامة محفوظة بآخر مكان وصلت إليه لكي تكمل منه', 'a saved marker of how far you got, to resume from'), ex: 'last_page = 237' }],
      read: ['lib:n8n Docs: HTTP Request node', 'lib:n8n Docs: Looping'],
      challenge: B('أنشئ «full sync» لـ API كبير (أو محاكاة): pagination، ومعالجة كل صفحة في sub-workflow، وcheckpoint في Postgres، وإذا أوقفته في المنتصف وشغّلته مرة أخرى يكمل من مكانه.', 'Build a "full sync" of a large API (or a simulation): pagination, each page processed in a sub-workflow, a checkpoint in Postgres, and if you stop it midway and restart, it resumes where it left off.'),
      quiz: [
        { q: B('البيانات تتغيّر وأنت تقلّب الصفحات:', 'Data changes while you page through it:'), o: ['cursor pagination', 'offset pagination', 'no pagination'], a: 0, why: B('أثبت.', 'More stable.') },
        { q: B('100 ألف سجل في تنفيذ واحد:', '100,000 records in one execution:'), o: [B('قسّم على sub-workflows', 'split into sub-workflows'), B('عادي', 'fine'), B('Wait أطول', 'a longer Wait')], a: 0, why: B('الذاكرة.', 'Memory.') },
        { q: B('checkpoint بيفيد في:', 'A checkpoint helps you:'), o: [B('تكمل من المكان الذي توقفت عنده', 'resume where you stopped'), B('تسرّع', 'go faster'), B('تشفّر', 'encrypt')], a: 0, why: B('استكمال.', 'Resuming.') }
      ] },

    { title: B('مراجعة الشهر الرابع والاختبار', 'Month 4 review and test'),
      goal: B('راجع الأسبوع والشهر كله، وسلّم مشروع الشهر، وأدِّ الاختبار. الأسبوع 17 يُفتح عندما تحصل على 70% أو أكثر.', 'Review the week and the whole month, hand in the month project, and take the test. Week 17 opens when you score 70% or more.'),
      review: [
        B('SQL وPostgres والتصميم والأمان (الأسبوع 13).', 'SQL, Postgres, design and safety (week 13).'),
        B('الملفات: CSV وExcel وPDF والتخزين (الأسبوع 14).', 'Files: CSV, Excel, PDF and storage (week 14).'),
        B('الـ scraping باحترام، والـ selectors، والمراقبة (الأسبوع 15).', 'Respectful scraping, selectors and monitoring (week 15).'),
        B('Python وFastAPI والـ pagination والعمل الكبير (الأسبوع 16).', 'Python, FastAPI, pagination and large jobs (week 16).')
      ],
      project: B('مشروع الشهر: «data platform» صغيرة: بيانات من API كبير بـ pagination وcheckpoint، ومن ملفات CSV/Excel تصل، ومن مصدر ويب مسموح، وكلها تُنظَّف (خدمة Python أو Code) وتدخل Postgres بـ schema وmigrations، مع تقرير أسبوعي XLSX وملخص على Telegram، ونسخة احتياطية. كل ذلك موثّق في Git.',
                 'Month project: a small "data platform": data from a large API with pagination and checkpoints, from incoming CSV/Excel files, and from a permitted web source, all cleaned (a Python service or Code) and loaded into Postgres with a schema and migrations, plus a weekly XLSX report, a Telegram summary, and a backup. Everything is documented in Git.'),
      test: [
        { q: B('تمنع SQL injection بـ:', 'Prevent SQL injection with:'), o: ['query parameters ($1)', 'longer queries', 'LIMIT'], a: 0, why: B('parameters.', 'Parameters.') },
        { q: B('العملاء الذين ليست لهم طلبات:', 'Customers without orders:'), o: ['LEFT JOIN … IS NULL', 'INNER JOIN', 'ORDER BY'], a: 0, why: B('LEFT.', 'LEFT.') },
        { q: B('للمال في Postgres:', 'For money in Postgres:'), o: ['NUMERIC', 'FLOAT', 'TEXT'], a: 0, why: B('دقيق.', 'Exact.') },
        { q: B('عربية مكسّرة في CSV مفتوح في Excel:', 'Broken Arabic in a CSV opened in Excel:'), o: ['UTF-8 BOM', 'semicolon', 'PDF'], a: 0, why: B('Excel.', 'Excel.') },
        { q: B('PDF مصوّر:', 'A scanned PDF:'), o: ['OCR', 'Extract From File only', 'regex'], a: 0, why: B('لا يوجد نص.', 'No text.') },
        { q: B('رابط من <a> في HTML node:', 'A link from <a> in the HTML node:'), o: ['Attribute href', 'Text', 'HTML'], a: 0, why: B('href.', 'href.') },
        { q: B('للموقع API رسمي:', 'The site has an official API:'), o: [B('استخدمه', 'use it'), B('scrape', 'scrape it'), B('تجاهله', 'ignore it')], a: 0, why: B('أكثر أماناً.', 'Safer.') },
        { q: B('Python block يتحدد بـ:', 'A Python block is defined by:'), o: ['indentation', '{ }', 'end'], a: 0, why: B('مسافات.', 'Spaces.') },
        { q: B('`int("x")` في Python:', '`int("x")` in Python:'), o: ['ValueError', 'None', '0'], a: 0, why: B('ليس رقماً.', 'Not a number.') },
        { q: B('pandas مع n8n:', 'pandas with n8n:'), o: [B('سكربت أو خدمة خارجية', 'an outside script or service'), B('داخل أي Code node', 'inside any Code node'), B('مستحيل', 'impossible')], a: 0, why: B('المكتبات محدودة داخله.', 'Limited libraries inside.') },
        { q: B('cursor pagination:', 'Cursor pagination:'), o: [B('الرد يعطي علامة الصفحة التالية', 'the response gives the next-page marker'), B('رقم صفحة ثابت', 'a fixed page number'), B('لا توجد صفحات', 'no pages')], a: 0, why: B('next_cursor.', 'next_cursor.') },
        { q: B('عمل كبير جداً في n8n:', 'A very large job in n8n:'), o: ['sub-workflows + checkpoint', 'one giant execution', 'more RAM only'], a: 0, why: B('تقسيم واستكمال.', 'Split and resume.') }
      ] }
  ]
};
