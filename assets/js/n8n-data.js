// n8n page data. Texts with Arabic are {ar, en}; a plain string is shown as it is in both languages.
// Used by assets/js/n8n-app.js, errors.js, library.js and the build tools (tools/data.js).
// Add quiz questions at the end only: saved answers are stored by position.
window.N8N_DATA = (function(){
  // ---------- glossary (category, term, meaning, example) ----------
  var TERMS = [
    {
      c: {ar: 'n8n أساسيات', en: 'n8n basics'},
      w: 1,
      t: 'workflow',
      m: {ar: 'سير عمل — سلسلة نودات تنفّذ مهمة كاملة', en: 'A chain of nodes that performs a complete task'},
      ex: 'Webhook → Clean Data → Google Sheets → Telegram',
      s: 1
    },
    {
      c: {ar: 'n8n أساسيات', en: 'n8n basics'},
      w: 1,
      t: 'node',
      m: {ar: 'نود — خطوة واحدة داخل الـ Workflow', en: 'A single step inside a workflow'},
      ex: 'HTTP Request, IF, Edit Fields…',
      s: 1
    },
    {
      c: {ar: 'n8n أساسيات', en: 'n8n basics'},
      w: 1,
      t: 'trigger',
      m: {ar: 'محفّز — النود التي تبدأ تشغيل الـ Workflow', en: 'The node that starts a workflow run'},
      ex: 'Schedule Trigger: every day at 09:00',
      s: 1
    },
    {
      c: {ar: 'n8n أساسيات', en: 'n8n basics'},
      w: 1,
      t: 'connection',
      m: {ar: 'وصلة بين عقدتين تنقل البيانات', en: 'A link between two nodes that carries data'},
      ex: {ar: 'Get Rows ──▶ Filter (سهم بين عقدتين)', en: 'Get Rows ──▶ Filter (an arrow between two nodes)'}
    },
    {
      c: {ar: 'n8n أساسيات', en: 'n8n basics'},
      w: 1,
      t: 'canvas',
      m: {ar: 'لوحة الرسم التي تبني عليها الـ Workflow', en: 'The board where you build the workflow'},
      ex: {ar: 'المساحة التي تسحب فيها العقد وتوصّلها', en: 'The area where you drag nodes and connect them'}
    },
    {
      c: {ar: 'n8n أساسيات', en: 'n8n basics'},
      w: 1,
      t: 'execution',
      m: {ar: 'تشغيلة — مرة تنفيذ واحدة، ولها سجل', en: 'One run of a workflow, with its own log'},
      ex: 'Execution #1532 · Succeeded · 1.2s',
      s: 1
    },
    {
      c: {ar: 'n8n أساسيات', en: 'n8n basics'},
      w: 1,
      t: 'activate / publish',
      m: {ar: 'تفعيل — يجعل الـ Workflow يعمل وحده', en: 'Makes the workflow run on its own'},
      ex: {ar: 'Inactive → Active: الـ Schedule والـ Webhook يعملان وحدهما', en: 'Inactive → Active: Schedule and Webhook triggers run by themselves'}
    },
    {
      c: {ar: 'n8n أساسيات', en: 'n8n basics'},
      w: 1,
      t: 'test vs production',
      m: {ar: 'وضع التجربة مقابل التشغيل الفعلي', en: 'Test mode versus the live run'},
      ex: '/webhook-test/lead  vs  /webhook/lead',
      s: 1
    },
    {
      c: {ar: 'n8n أساسيات', en: 'n8n basics'},
      w: 1,
      t: 'export / import',
      m: {ar: 'تصدير / استيراد Workflow كملف JSON', en: 'Export / import a workflow as a JSON file'},
      ex: 'Download → workflow.json → Import from File',
      s: 1
    },
    {
      c: {ar: 'n8n أساسيات', en: 'n8n basics'},
      w: 3,
      t: 'credentials',
      m: {ar: 'بيانات الدخول المحفوظة مشفّرة', en: 'Saved login details, stored encrypted'},
      ex: {ar: 'Google Sheets OAuth2 account (مشفّرة)', en: 'Google Sheets OAuth2 account (encrypted)'},
      s: 3
    },
    {
      c: {ar: 'n8n أساسيات', en: 'n8n basics'},
      w: 4,
      t: 'template',
      m: {ar: 'قالب — Workflow جاهز من مكتبة n8n', en: 'A ready-made workflow from the n8n library'},
      ex: 'n8n.io/workflows → Use workflow'
    },
    {
      c: {ar: 'n8n أساسيات', en: 'n8n basics'},
      w: 12,
      t: 'sticky note',
      m: {ar: 'ملاحظة لاصقة على الـ canvas للتوثيق', en: 'A sticky note on the canvas for documentation'},
      ex: 'Shift+S → "This part cleans phone numbers"',
      s: 7
    },
    {
      c: 'Triggers',
      w: 1,
      t: 'Manual Trigger',
      m: {ar: 'تضغط Execute بيدك — للتجربة', en: 'You click Execute yourself — for testing'},
      ex: {ar: 'Execute workflow ▶ (للتجربة)', en: 'Execute workflow ▶ (for testing)'},
      s: 1
    },
    {c: 'Triggers', w: 1, t: 'Schedule Trigger', m: {ar: 'تشغيل على جدول زمني', en: 'Runs on a time schedule'}, ex: 'Cron: 0 9 * * 0-4', s: 3},
    {
      c: 'Triggers',
      w: 1,
      t: 'Webhook',
      m: {ar: 'رابط يستقبل طلبات ويشغّل الـ Workflow', en: 'A URL that receives requests and starts the workflow'},
      ex: 'POST https://n8n.me/webhook/lead',
      s: 1
    },
    {c: 'Triggers', w: 3, t: 'Google Sheets Trigger', m: {ar: 'يعمل عند إضافة صف جديد', en: 'Fires when a new row is added'}, ex: 'Trigger On: Row Added · Poll: every minute', s: 3},
    {
      c: 'Triggers',
      w: 3,
      t: 'polling',
      m: {ar: 'فحص دوري يسأل «هل من جديد؟» — عكس الـ Webhook', en: 'A periodic check asking “anything new?” — the opposite of a webhook'},
      ex: {ar: 'كل دقيقة: «هل من صف جديد؟»', en: 'Every minute: “any new row?”'},
      s: 3
    },
    {
      c: 'Triggers',
      w: 3,
      t: 'Telegram Trigger',
      m: {ar: 'يعمل عندما يستقبل البوت رسالة', en: 'Fires when the bot receives a message'},
      ex: 'Updates: message → {{ $json.message.text }}',
      s: 3
    },
    {c: 'Triggers', w: 9, t: 'Error Trigger', m: {ar: 'يعمل عندما يفشل Workflow آخر', en: 'Fires when another workflow fails'}, ex: '{{ $json.execution.error.message }}', s: 5},
    {c: {ar: 'بيانات', en: 'Data'}, w: 1, t: 'item', m: {ar: 'عنصر — سجل واحد من البيانات', en: 'A single record of data'}, ex: '{ "json": { "name": "Ali" } }', s: 1},
    {c: {ar: 'بيانات', en: 'Data'}, w: 1, t: 'field', m: {ar: 'حقل داخل الـ item (مثل name)', en: 'A field inside the item (like name)'}, ex: 'name, email, phone', s: 1},
    {
      c: {ar: 'بيانات', en: 'Data'},
      w: 1,
      t: 'expression',
      m: {ar: 'تعبير بين {{ }} يحسب قيمة ديناميكية', en: 'An expression between {{ }} that computes a dynamic value'},
      ex: '{{ $json.price * 1.14 }}',
      s: 1
    },
    {c: {ar: 'بيانات', en: 'Data'}, w: 2, t: 'key / value', m: {ar: 'مفتاح / قيمة', en: 'Key / value'}, ex: '"city": "Cairo"'},
    {
      c: {ar: 'بيانات', en: 'Data'},
      w: 2,
      t: 'array / object',
      m: {ar: 'مصفوفة (قائمة) / كائن (مجموعة حقول)', en: 'Array (a list) / object (a group of fields)'},
      ex: '[1,2,3]  /  { "a": 1 }'
    },
    {c: {ar: 'بيانات', en: 'Data'}, w: 2, t: 'nested', m: {ar: 'متداخل — شيء داخل شيء', en: 'Nested — one thing inside another'}, ex: '$json.address.geo.lat', s: 1},
    {
      c: {ar: 'بيانات', en: 'Data'},
      w: 3,
      t: 'mapping',
      m: {ar: 'ربط أعمدة الشيت بحقول البيانات', en: 'Linking sheet columns to data fields'},
      ex: 'Sheet column "Email" ← {{ $json.email }}',
      s: 3
    },
    {
      c: {ar: 'بيانات', en: 'Data'},
      w: 7,
      t: 'binary data',
      m: {ar: 'ملفات (صور/PDF) تُنقل كملف لا كنص', en: 'Files (images/PDF) that travel as files, not text'},
      ex: {ar: '$binary.data (PDF مرفق)', en: '$binary.data (an attached PDF)'}
    },
    {
      c: {ar: 'بيانات', en: 'Data'},
      w: 9,
      t: 'pin data',
      m: {ar: 'تثبيت بيانات تجريبية في عقدة', en: 'Pinning test data on a node'},
      ex: {ar: '📌 Output ثابت للتجربة', en: '📌 Fixed output for testing'},
      s: 1
    },
    {
      c: {ar: 'Nodes شائعة', en: 'Common nodes'},
      w: 1,
      t: 'Edit Fields (Set)',
      m: {ar: 'إضافة أو تعديل حقول', en: 'Add or edit fields'},
      ex: 'fullName = {{ $json.first }} {{ $json.last }}',
      s: 1
    },
    {
      c: {ar: 'Nodes شائعة', en: 'Common nodes'},
      w: 1,
      t: 'Respond to Webhook',
      m: {ar: 'يرد على من استدعى الـ Webhook', en: 'Replies to whoever called the webhook'},
      ex: 'Respond With: JSON · Code: 200',
      s: 1
    },
    {c: {ar: 'Nodes شائعة', en: 'Common nodes'}, w: 2, t: 'HTTP Request', m: {ar: 'يخاطب أي API', en: 'Calls any API'}, ex: 'GET https://api.github.com/users/n8n-io', s: 2},
    {
      c: {ar: 'Nodes شائعة', en: 'Common nodes'},
      w: 2,
      t: 'IF',
      m: {ar: 'شرط يقسم المسار إلى true وfalse', en: 'A condition that splits the path into true and false'},
      ex: '{{ $json.total }} > 1000 → true / false',
      s: 2
    },
    {
      c: {ar: 'Nodes شائعة', en: 'Common nodes'},
      w: 2,
      t: 'Filter',
      m: {ar: 'يُكمل فقط بالـ items التي تحقق الشرط', en: 'Continues only with the items that meet the condition'},
      ex: 'Keep items where status = "paid"',
      s: 2
    },
    {
      c: {ar: 'Nodes شائعة', en: 'Common nodes'},
      w: 2,
      t: 'Switch',
      m: {ar: 'يوزّع الـ items على أكثر من مسار', en: 'Routes items to more than one path'},
      ex: 'Rules: new | paid | refunded | fallback',
      s: 2
    },
    {c: {ar: 'Nodes شائعة', en: 'Common nodes'}, w: 2, t: 'Merge', m: {ar: 'دمج مسارين', en: 'Merges two paths'}, ex: 'Combine by Matching Fields: id = userId', s: 2},
    {
      c: {ar: 'Nodes شائعة', en: 'Common nodes'},
      w: 2,
      t: 'Sort / Limit',
      m: {ar: 'ترتيب / تحديد عدد الـ items', en: 'Sort / limit the number of items'},
      ex: 'Sort: amount desc → Limit: 5',
      s: 2
    },
    {c: {ar: 'Nodes شائعة', en: 'Common nodes'}, w: 2, t: 'Remove Duplicates', m: {ar: 'إزالة التكرار', en: 'Removes duplicates'}, ex: 'Compare: Selected Fields → email', s: 4},
    {
      c: {ar: 'Nodes شائعة', en: 'Common nodes'},
      w: 2,
      t: 'Aggregate',
      m: {ar: 'تجميع عدة items في item واحد', en: 'Combines several items into one'},
      ex: '10 items → 1 item { names: [...] }',
      s: 4
    },
    {
      c: {ar: 'Nodes شائعة', en: 'Common nodes'},
      w: 3,
      t: 'Append / Update Row',
      m: {ar: 'إضافة صف / تعديل صف', en: 'Add a row / update a row'},
      ex: 'Append or Update · match on: email',
      s: 3
    },
    {
      c: {ar: 'Nodes شائعة', en: 'Common nodes'},
      w: 4,
      t: 'Loop Over Items',
      m: {ar: 'المرور على الـ items على دفعات', en: 'Goes through items in batches'},
      ex: 'Batch Size: 10 → loop / done',
      s: 5
    },
    {
      c: {ar: 'Nodes شائعة', en: 'Common nodes'},
      w: 4,
      t: 'Wait',
      m: {ar: 'إيقاف مؤقت في منتصف الـ Workflow', en: 'Pauses in the middle of a workflow'},
      ex: 'Resume: After Time Interval · 2 seconds',
      s: 5
    },
    {
      c: {ar: 'Nodes شائعة', en: 'Common nodes'},
      w: 4,
      t: 'Execute Workflow',
      m: {ar: 'يستدعي Workflow آخر', en: 'Calls another workflow'},
      ex: 'Workflow: "Clean Phone" (sub-workflow)',
      s: 5
    },
    {
      c: {ar: 'Nodes شائعة', en: 'Common nodes'},
      w: 5,
      t: 'Code node',
      m: {ar: 'نود تكتب فيها JavaScript', en: 'A node where you write JavaScript'},
      ex: 'return $input.all().filter(i => i.json.ok);',
      s: 4
    },
    {c: {ar: 'Nodes شائعة', en: 'Common nodes'}, w: 5, t: 'Split Out', m: {ar: 'يفتح array إلى items منفصلة', en: 'Turns an array into separate items'}, ex: 'Field to Split Out: tags', s: 4},
    {c: {ar: 'Nodes شائعة', en: 'Common nodes'}, w: 5, t: 'Date & Time', m: {ar: 'عقدة للتعامل مع التواريخ', en: 'A node for working with dates'}, ex: 'Add to Date: 7 days', s: 4},
    {
      c: {ar: 'Nodes شائعة', en: 'Common nodes'},
      w: 6,
      t: 'Summarize',
      m: {ar: 'مجموع وعدد ومتوسط مع Group By', en: 'Sum, count and average with Group By'},
      ex: 'Sum amount · Group by city',
      s: 4
    },
    {
      c: {ar: 'Nodes شائعة', en: 'Common nodes'},
      w: 6,
      t: 'Compare Datasets',
      m: {ar: 'مقارنة مصدرين من البيانات', en: 'Compares two data sources'},
      ex: 'In A only / In B only / Same / Different'
    },
    {c: {ar: 'Nodes شائعة', en: 'Common nodes'}, w: 7, t: 'Extract From File', m: {ar: 'قراءة CSV/XLSX/PDF', en: 'Reads CSV/XLSX/PDF'}, ex: 'Operation: Extract From PDF'},
    {c: {ar: 'Nodes شائعة', en: 'Common nodes'}, w: 7, t: 'Convert to File', m: {ar: 'تحويل items لملف', en: 'Turns items into a file'}, ex: 'Operation: Convert to CSV'},
    {
      c: {ar: 'Nodes شائعة', en: 'Common nodes'},
      w: 7,
      t: 'HTML node',
      m: {ar: 'استخراج بيانات من HTML بـ selectors', en: 'Extracts data from HTML with selectors'},
      ex: 'CSS Selector: div.quote span.text'
    },
    {c: {ar: 'Nodes شائعة', en: 'Common nodes'}, w: 8, t: 'Postgres node', m: {ar: 'عقدة قاعدة بيانات PostgreSQL', en: 'PostgreSQL database node'}, ex: 'Execute Query: SELECT * FROM leads'},
    {
      c: {ar: 'API وربط', en: 'APIs and integrations'},
      w: 2,
      t: 'API',
      m: {ar: 'واجهة يتخاطب بها برنامج مع برنامج', en: 'An interface one program uses to talk to another'},
      ex: 'api.open-meteo.com/v1/forecast',
      s: 2
    },
    {c: {ar: 'API وربط', en: 'APIs and integrations'}, w: 2, t: 'endpoint', m: {ar: 'عنوان محدد في الـ API', en: 'A specific address in an API'}, ex: 'GET /v1/users/{id}', s: 2},
    {
      c: {ar: 'API وربط', en: 'APIs and integrations'},
      w: 2,
      t: 'GET / POST',
      m: {ar: 'طلب لجلب بيانات / لإرسال بيانات', en: 'A request to fetch data / to send data'},
      ex: 'GET /users  ·  POST /users { … }',
      s: 2
    },
    {
      c: {ar: 'API وربط', en: 'APIs and integrations'},
      w: 2,
      t: 'query parameter',
      m: {ar: 'قيمة في آخر الرابط بعد ؟', en: 'A value at the end of the URL after ?'},
      ex: '?page=2&limit=50',
      s: 2
    },
    {
      c: {ar: 'API وربط', en: 'APIs and integrations'},
      w: 2,
      t: 'status code',
      m: {ar: 'رمز حالة الرد (200، 404…)', en: 'The response status code (200, 404…)'},
      ex: '200 OK · 404 Not Found',
      s: 2
    },
    {
      c: {ar: 'API وربط', en: 'APIs and integrations'},
      w: 3,
      t: 'OAuth2',
      m: {ar: 'تسجيل دخول آمن يربط n8n بحسابك', en: 'Secure sign-in that connects n8n to your account'},
      ex: 'Sign in with Google → Allow',
      s: 3
    },
    {c: {ar: 'API وربط', en: 'APIs and integrations'}, w: 3, t: 'token', m: {ar: 'رمز دخول', en: 'An access token'}, ex: 'Bearer eyJhbGciOi…', s: 3},
    {c: {ar: 'API وربط', en: 'APIs and integrations'}, w: 3, t: 'Chat ID', m: {ar: 'رقم محادثة تيليجرام', en: 'A Telegram chat number'}, ex: 'message.chat.id = 123456789', s: 3},
    {c: {ar: 'API وربط', en: 'APIs and integrations'}, w: 4, t: 'API key', m: {ar: 'مفتاح يعرّف بك لدى الـ API', en: 'A key that identifies you to the API'}, ex: 'X-API-Key: sk_live_…', s: 2},
    {
      c: {ar: 'API وربط', en: 'APIs and integrations'},
      w: 4,
      t: 'header',
      m: {ar: 'معلومات إضافية تُرسل مع الطلب', en: 'Extra information sent with the request'},
      ex: 'Content-Type: application/json',
      s: 2
    },
    {
      c: {ar: 'API وربط', en: 'APIs and integrations'},
      w: 4,
      t: 'body',
      m: {ar: 'محتوى الطلب (JSON) في POST', en: 'The request content (JSON) in a POST'},
      ex: '{ "title": "Hi", "userId": 1 }',
      s: 2
    },
    {c: {ar: 'API وربط', en: 'APIs and integrations'}, w: 4, t: 'rate limit', m: {ar: 'حد أقصى لعدد الطلبات', en: 'A maximum number of requests'}, ex: '60 requests / minute', s: 5},
    {
      c: {ar: 'API وربط', en: 'APIs and integrations'},
      w: 4,
      t: 'pagination',
      m: {ar: 'تقسيم النتائج على صفحات', en: 'Splitting results across pages'},
      ex: '?page=1 → ?page=2 → … empty',
      s: 5
    },
    {
      c: {ar: 'API وربط', en: 'APIs and integrations'},
      w: 4,
      t: 'cURL',
      m: {ar: 'أمر لإرسال طلب — n8n يستورده', en: 'A command for sending a request — n8n can import it'},
      ex: 'curl -H "Authorization: Bearer X" https://…',
      s: 2
    },
    {c: {ar: 'أخطاء ونشر', en: 'Errors and deployment'}, w: 9, t: 'Retry On Fail', m: {ar: 'إعادة المحاولة تلقائيًا', en: 'Retry automatically'}, ex: 'Max Tries: 3 · Wait: 2000ms', s: 5},
    {
      c: {ar: 'أخطاء ونشر', en: 'Errors and deployment'},
      w: 9,
      t: 'On Error',
      m: {ar: 'إعداد يحدد ماذا يحدث إذا فشلت العقدة', en: 'A setting that decides what happens if the node fails'},
      ex: 'Continue (using error output)',
      s: 5
    },
    {
      c: {ar: 'أخطاء ونشر', en: 'Errors and deployment'},
      w: 9,
      t: 'Error Workflow',
      m: {ar: 'Workflow يُنفَّذ عندما يفشل آخر', en: 'A workflow that runs when another one fails'},
      ex: 'Settings → Error Workflow: "Error Alert"',
      s: 5
    },
    {
      c: {ar: 'أخطاء ونشر', en: 'Errors and deployment'},
      w: 9,
      t: 'Stop and Error',
      m: {ar: 'إيقاف متعمّد برسالة خطأ', en: 'A deliberate stop with an error message'},
      ex: 'Error Message: "Invalid email"',
      s: 5
    },
    {
      c: {ar: 'أخطاء ونشر', en: 'Errors and deployment'},
      w: 9,
      t: 'Executions log',
      m: {ar: 'سجل التشغيلات ونتائجها', en: 'The log of runs and their results'},
      ex: 'Executions → Filter: Error',
      s: 5
    },
    {
      c: {ar: 'أخطاء ونشر', en: 'Errors and deployment'},
      w: 10,
      t: 'self-hosted',
      m: {ar: 'يعمل على جهازك أو سيرفرك', en: 'Running on your own machine or server'},
      ex: {ar: 'docker compose up -d على VPS', en: 'docker compose up -d on a VPS'},
      s: 7
    },
    {
      c: {ar: 'أخطاء ونشر', en: 'Errors and deployment'},
      w: 10,
      t: 'n8n Cloud',
      m: {ar: 'النسخة المستضافة (مدفوعة بعد التجربة)', en: 'The hosted version (paid after the trial)'},
      ex: 'yourname.app.n8n.cloud',
      s: 7
    },
    {c: {ar: 'أخطاء ونشر', en: 'Errors and deployment'}, w: 10, t: 'VPS', m: {ar: 'سيرفر افتراضي مستأجر', en: 'A rented virtual server'}, ex: 'Hetzner / DigitalOcean · 2 vCPU · 4GB', s: 7},
    {c: 'Python', w: 3, t: 'variable', m: {ar: 'متغيّر — اسم يحمل قيمة', en: 'A name that holds a value'}, ex: 'name = "Ali"'},
    {c: 'Python', w: 3, t: 'string / int / float / bool', m: {ar: 'نص / صحيح / عشري / منطقي', en: 'Text / whole number / decimal / true-false'}, ex: '"Ali" · 30 · 9.5 · True'},
    {c: 'Python', w: 3, t: 'f-string', m: {ar: 'نص فيه متغيرات: f"Hi {name}"', en: 'Text with variables inside: f"Hi {name}"'}, ex: 'f"Total: {total:.2f}"'},
    {c: 'Python', w: 3, t: 'condition', m: {ar: 'شرط (if / elif / else)', en: 'A condition (if / elif / else)'}, ex: 'if age >= 18: ... else: ...'},
    {c: 'Python', w: 3, t: 'loop', m: {ar: 'حلقة تكرار (for / while)', en: 'A loop (for / while)'}, ex: 'for u in users: print(u["name"])'},
    {c: 'Python', w: 4, t: 'list', m: {ar: 'قائمة مرتبة', en: 'An ordered list'}, ex: 'emails = ["a@x.com", "b@x.com"]'},
    {c: 'Python', w: 4, t: 'dictionary', m: {ar: 'قاموس: مفتاح وقيمة', en: 'A dictionary: key and value'}, ex: 'user = {"name": "Ali", "age": 30}'},
    {c: 'Python', w: 4, t: 'function', m: {ar: 'دالة — كود بتستدعيه بالاسم', en: 'Code you call by name'}, ex: 'def clean(e): return e.strip().lower()'},
    {c: 'Python', w: 4, t: 'argument / parameter', m: {ar: 'وسيط / مُعامل', en: 'Argument / parameter'}, ex: 'def f(x) ← parameter · f(5) ← argument'},
    {c: 'Python', w: 4, t: 'return', m: {ar: 'إرجاع قيمة من دالة', en: 'Returning a value from a function'}, ex: 'return total'},
    {c: 'Python', w: 4, t: 'exception', m: {ar: 'استثناء — خطأ وقت التشغيل', en: 'An error at run time'}, ex: 'ValueError: invalid literal for int()'},
    {c: 'Python', w: 4, t: 'try / except', m: {ar: 'حاول، وإذا حدث خطأ فنفّذ البديل', en: 'Try it, and if an error happens run the fallback'}, ex: 'try: int(x)\nexcept ValueError: 0'},
    {c: 'Python', w: 7, t: 'library / package', m: {ar: 'مكتبة / حزمة جاهزة', en: 'A ready-made library / package'}, ex: 'requests, pandas, fastapi'},
    {c: 'Python', w: 7, t: 'pip', m: {ar: 'أداة تثبيت حزم Python', en: 'The Python package installer'}, ex: 'pip install requests'},
    {c: 'Python', w: 9, t: 'virtual environment (venv)', m: {ar: 'بيئة معزولة لحزم المشروع', en: 'An isolated environment for a project\'s packages'}, ex: 'python -m venv .venv'},
    {c: 'Python', w: 9, t: 'module / import', m: {ar: 'ملف Python تستورده', en: 'A Python file you import'}, ex: 'from utils import clean_email'},
    {c: 'Python', w: 9, t: 'logging', m: {ar: 'تسجيل رسائل التشغيل', en: 'Recording run-time messages'}, ex: 'logging.info("Fetched %d rows", n)'},
    {c: 'Python', w: 9, t: 'requirements.txt', m: {ar: 'قائمة الحزم المطلوبة', en: 'The list of required packages'}, ex: 'requests==2.32.3'},
    {c: 'Python', w: 11, t: 'FastAPI', m: {ar: 'إطار لبناء APIs بـ Python', en: 'A framework for building APIs in Python'}, ex: '@app.post("/clean")'},
    {c: 'JavaScript', w: 5, t: 'const / let', m: {ar: 'تعريف متغيّر ثابت / متغيّر', en: 'Declaring a constant / a variable'}, ex: 'const API = "…"; let count = 0;'},
    {c: 'JavaScript', w: 5, t: 'arrow function', m: {ar: 'دالة مختصرة: (a) => a * 2', en: 'A short function: (a) => a * 2'}, ex: 'const double = x => x * 2;'},
    {c: 'JavaScript', w: 5, t: 'template literal', m: {ar: 'نص بين backticks فيه ${var}', en: 'Text between backticks with ${var} inside'}, ex: '`Hello ${name}`'},
    {c: 'JavaScript', w: 5, t: 'array / object (JS)', m: {ar: 'مصفوفة / كائن في JavaScript', en: 'An array / object in JavaScript'}, ex: '[1, 2] · { id: 1 }'},
    {c: 'JavaScript', w: 5, t: 'map / filter / reduce', m: {ar: 'تحويل / تصفية / تجميع مصفوفة', en: 'Transform / filter / combine an array'}, ex: 'arr.map(x => x * 2)', s: 4},
    {c: 'JavaScript', w: 5, t: 'destructuring', m: {ar: 'فك حقول من كائن: const { a } = obj', en: 'Unpacking fields from an object: const { a } = obj'}, ex: 'const { name, email } = $json;'},
    {c: 'JavaScript', w: 5, t: 'spread', m: {ar: 'نسخ ودمج بـ ...', en: 'Copy and merge with ...'}, ex: '{ ...$json, status: "new" }', s: 4},
    {c: 'JavaScript', w: 5, t: 'optional chaining', m: {ar: 'قراءة آمنة: a?.b?.c', en: 'Safe access: a?.b?.c'}, ex: '$json.user?.address?.city', s: 4},
    {c: 'JavaScript', w: 6, t: 'throw', m: {ar: 'رمي خطأ متعمّد', en: 'Throwing an error on purpose'}, ex: 'throw new Error("email is required");'},
    {c: 'JavaScript', w: 6, t: 'async / await', m: {ar: 'تعامل مع عمليات تستغرق وقتاً', en: 'Handling operations that take time'}, ex: 'const r = await this.helpers.httpRequest({...});'},
    {c: 'Regex', w: 6, t: 'regex', m: {ar: 'التعبير النمطي — نمط للبحث في نص', en: 'A pattern for searching text'}, ex: '/01[0125]\\d{8}/', s: 4},
    {c: 'Regex', w: 6, t: 'quantifier', m: {ar: 'مُكمّم: + * ? {n}', en: 'Quantifier: + * ? {n}'}, ex: '\\d{3,5} · a+ · b*'},
    {c: 'Regex', w: 6, t: 'capture group', m: {ar: 'جزء ملتقط بأقواس ()', en: 'A part captured with parentheses ()'}, ex: '(\\d{4})-(\\d{2})'},
    {c: 'Regex', w: 6, t: 'flag', m: {ar: 'خيار (g = كل التطابقات، i = تجاهل الحالة)', en: 'An option (g = all matches, i = ignore case)'}, ex: '/abc/gi'},
    {c: {ar: 'HTML وويب', en: 'HTML and the web'}, w: 7, t: 'tag / element', m: {ar: 'وسم / عنصر في HTML', en: 'A tag / element in HTML'}, ex: '<a href="…">link</a>'},
    {c: {ar: 'HTML وويب', en: 'HTML and the web'}, w: 7, t: 'attribute', m: {ar: 'خاصية (id، class، href)', en: 'An attribute (id, class, href)'}, ex: 'class="price"'},
    {
      c: {ar: 'HTML وويب', en: 'HTML and the web'},
      w: 7,
      t: 'CSS selector',
      m: {ar: 'صيغة لاختيار عناصر من الصفحة', en: 'Syntax for selecting elements on a page'},
      ex: 'div.product > span.price'
    },
    {c: {ar: 'HTML وويب', en: 'HTML and the web'}, w: 7, t: 'scraping', m: {ar: 'سحب بيانات من صفحات ويب', en: 'Pulling data from web pages'}, ex: 'HTTP Request → HTML → Extract'},
    {
      c: {ar: 'HTML وويب', en: 'HTML and the web'},
      w: 7,
      t: 'robots.txt',
      m: {ar: 'ملف يحدد المسموح بسحبه', en: 'A file that says what you\'re allowed to scrape'},
      ex: 'Disallow: /admin'
    },
    {c: 'SQL', w: 8, t: 'table / row / column', m: {ar: 'جدول / صف / عمود', en: 'Table / row / column'}, ex: 'customers · row 5 · email'},
    {c: 'SQL', w: 8, t: 'query', m: {ar: 'استعلام', en: 'A query'}, ex: 'SELECT * FROM leads;'},
    {c: 'SQL', w: 8, t: 'SELECT / WHERE', m: {ar: 'اختيار أعمدة / شرط', en: 'Choose columns / a condition'}, ex: 'SELECT name FROM leads WHERE city = \'Cairo\';'},
    {c: 'SQL', w: 8, t: 'JOIN', m: {ar: 'ربط جدولين', en: 'Joining two tables'}, ex: 'orders JOIN customers ON c.id = o.customer_id'},
    {c: 'SQL', w: 8, t: 'GROUP BY', m: {ar: 'تجميع الصفوف', en: 'Grouping rows'}, ex: 'SELECT city, COUNT(*) … GROUP BY city'},
    {c: 'SQL', w: 8, t: 'primary key', m: {ar: 'مفتاح أساسي فريد لكل صف', en: 'A unique key for every row'}, ex: 'id SERIAL PRIMARY KEY'},
    {c: 'SQL', w: 8, t: 'foreign key', m: {ar: 'مفتاح خارجي يربط جدولين', en: 'A key that links two tables'}, ex: 'customer_id REFERENCES customers(id)'},
    {
      c: 'SQL',
      w: 8,
      t: 'SQL injection',
      m: {ar: 'ثغرة تحدث إذا لصقت مدخلات المستخدم في الاستعلام', en: 'A vulnerability that happens when you paste user input into a query'},
      ex: '\'; DROP TABLE users; --'
    },
    {c: {ar: 'Git وطرفية', en: 'Git and the terminal'}, w: 1, t: 'terminal', m: {ar: 'الطرفية — نافذة تنفيذ الأوامر', en: 'The window where you run commands'}, ex: 'PS C:\\Users\\me> '},
    {c: {ar: 'Git وطرفية', en: 'Git and the terminal'}, w: 1, t: 'repository', m: {ar: 'مستودع الكود', en: 'A code repository'}, ex: 'github.com/you/n8n-journey'},
    {c: {ar: 'Git وطرفية', en: 'Git and the terminal'}, w: 1, t: 'commit', m: {ar: 'حفظ نسخة من التعديلات', en: 'Saving a snapshot of your changes'}, ex: 'git commit -m "Add lead workflow"'},
    {
      c: {ar: 'Git وطرفية', en: 'Git and the terminal'},
      w: 1,
      t: 'branch / merge',
      m: {ar: 'فرع منفصل / دمج فرعين', en: 'A separate branch / merging two branches'},
      ex: 'git switch -c fix → git merge fix'
    },
    {
      c: {ar: 'Git وطرفية', en: 'Git and the terminal'},
      w: 1,
      t: 'push / pull / clone',
      m: {ar: 'رفع / سحب / نسخ مستودع', en: 'Upload / download / copy a repository'},
      ex: 'git push origin main'
    },
    {
      c: {ar: 'Git وطرفية', en: 'Git and the terminal'},
      w: 1,
      t: '.gitignore',
      m: {ar: 'ملف يحدد ما يتجاهله Git', en: 'A file that tells Git what to ignore'},
      ex: '.env\nnode_modules/'
    },
    {c: {ar: 'Git وطرفية', en: 'Git and the terminal'}, w: 10, t: 'SSH', m: {ar: 'دخول آمن لسيرفر من بعيد', en: 'Secure remote login to a server'}, ex: 'ssh root@203.0.113.10'},
    {c: {ar: 'Git وطرفية', en: 'Git and the terminal'}, w: 10, t: 'cron', m: {ar: 'جدولة أوامر على Linux', en: 'Scheduling commands on Linux'}, ex: '0 8 * * *', s: 3},
    {c: 'Docker', w: 10, t: 'image', m: {ar: 'قالب جاهز للتطبيق', en: 'A ready-made template of the app'}, ex: 'docker.n8n.io/n8nio/n8n', s: 7},
    {c: 'Docker', w: 10, t: 'container', m: {ar: 'نسخة عاملة من الـ image', en: 'A running copy of the image'}, ex: 'docker ps → n8n (Up 3 days)', s: 7},
    {c: 'Docker', w: 10, t: 'volume', m: {ar: 'تخزين يبقى بعد إغلاق الـ container', en: 'Storage that survives after the container stops'}, ex: 'n8n_data:/home/node/.n8n', s: 7},
    {c: 'Docker', w: 10, t: 'docker compose', m: {ar: 'تشغيل أكثر من container بملف واحد', en: 'Running several containers from one file'}, ex: 'docker compose up -d', s: 7},
    {c: 'Docker', w: 10, t: 'YAML', m: {ar: 'صيغة ملفات إعداد', en: 'A config file format'}, ex: 'ports:\n  - "5678:5678"'},
    {c: 'Docker', w: 10, t: 'environment variable', m: {ar: 'متغيّر إعداد خارج الكود', en: 'A setting kept outside the code'}, ex: 'GENERIC_TIMEZONE=Africa/Cairo', s: 7},
    {c: {ar: 'ذكاء اصطناعي', en: 'AI'}, w: 11, t: 'LLM', m: {ar: 'نموذج لغوي كبير', en: 'Large language model'}, ex: 'Claude, GPT, Gemini', s: 6},
    {
      c: {ar: 'ذكاء اصطناعي', en: 'AI'},
      w: 11,
      t: 'prompt',
      m: {ar: 'التعليمات التي تكتبها للنموذج', en: 'The instructions you write for the model'},
      ex: 'Summarize in 3 bullet points: {{ $json.text }}',
      s: 6
    },
    {c: {ar: 'ذكاء اصطناعي', en: 'AI'}, w: 11, t: 'Chat Model', m: {ar: 'عقدة تحدد أيّ نموذج', en: 'A node that picks which model to use'}, ex: 'Anthropic Chat Model', s: 6},
    {
      c: {ar: 'ذكاء اصطناعي', en: 'AI'},
      w: 11,
      t: 'Basic LLM Chain',
      m: {ar: 'عقدة ترسل prompt وتستقبل رداً', en: 'A node that sends a prompt and gets a reply'},
      ex: 'Prompt → Model → {{ $json.text }}',
      s: 6
    },
    {c: {ar: 'ذكاء اصطناعي', en: 'AI'}, w: 11, t: 'AI Agent', m: {ar: 'يقرر ويستخدم الأدوات وحده', en: 'Decides and uses tools on its own'}, ex: 'Agent + Tools + Memory', s: 6},
    {c: {ar: 'ذكاء اصطناعي', en: 'AI'}, w: 11, t: 'tool', m: {ar: 'أداة يستطيع الـ Agent استدعاءها', en: 'A tool the agent can call'}, ex: 'Calculator, HTTP Request Tool, Sheets Tool', s: 6},
    {c: {ar: 'ذكاء اصطناعي', en: 'AI'}, w: 11, t: 'structured output', m: {ar: 'رد بصيغة محددة (JSON)', en: 'A reply in a fixed format (JSON)'}, ex: '{ "category": "complaint" }', s: 6},
    {
      c: {ar: 'n8n أساسيات', en: 'n8n basics'},
      w: 1,
      s: 1,
      t: 'paired item',
      m: {ar: 'الربط بين الـ item الخارج والـ item الداخل الذي أنتجه', en: 'The link between an output item and the input item that produced it'},
      ex: '{{ $("Webhook").item.json.email }}'
    },
    {
      c: {ar: 'n8n أساسيات', en: 'n8n basics'},
      w: 1,
      s: 1,
      t: '$json',
      m: {ar: 'بيانات الـ item الحالي من العقدة السابقة', en: 'The current item\'s data from the previous node'},
      ex: '{{ $json.email }}'
    },
    {
      c: {ar: 'n8n أساسيات', en: 'n8n basics'},
      w: 1,
      s: 1,
      t: '$input',
      m: {ar: 'كل الـ items الداخلة للعقدة الحالية', en: 'All the items coming into the current node'},
      ex: '$input.all() · $input.first()'
    },
    {
      c: {ar: 'n8n أساسيات', en: 'n8n basics'},
      w: 1,
      s: 1,
      t: '$now / $today',
      m: {ar: 'الوقت الحالي / بداية اليوم كـ DateTime', en: 'The current time / the start of today as a DateTime'},
      ex: '{{ $today.toISODate() }}'
    },
    {
      c: {ar: 'n8n أساسيات', en: 'n8n basics'},
      w: 1,
      s: 1,
      t: 'parameter (node)',
      m: {ar: 'إعداد داخل العقدة مثل URL أو Operation', en: 'A setting inside the node, such as URL or Operation'},
      ex: 'Operation: Append Row'
    },
    {
      c: {ar: 'n8n أساسيات', en: 'n8n basics'},
      w: 1,
      s: 1,
      t: 'Fixed vs Expression',
      m: {ar: 'قيمة ثابتة مقابل قيمة محسوبة لكل item', en: 'A fixed value versus a value computed per item'},
      ex: 'Fixed: Cairo · Expression: {{ $json.city }}'
    },
    {
      c: {ar: 'n8n أساسيات', en: 'n8n basics'},
      w: 1,
      s: 1,
      t: 'Schema view',
      m: {ar: 'عرض أسماء الحقول وأنواعها، ومنه تسحب لأي Expression', en: 'Shows field names and types, and you can drag from it into any expression'},
      ex: 'drag "email" → {{ $json.email }}'
    },
    {
      c: {ar: 'API وربط', en: 'APIs and integrations'},
      w: 2,
      s: 2,
      t: 'HTTP method',
      m: {ar: 'نوع الطلب: GET وPOST وPUT وPATCH وDELETE', en: 'The request type: GET, POST, PUT, PATCH and DELETE'},
      ex: 'PATCH /users/5 { "city": "Giza" }'
    },
    {
      c: {ar: 'API وربط', en: 'APIs and integrations'},
      w: 2,
      s: 2,
      t: 'Bearer token',
      m: {ar: 'توكن يُرسل في Authorization header', en: 'A token sent in the Authorization header'},
      ex: 'Authorization: Bearer abc123'
    },
    {
      c: {ar: 'API وربط', en: 'APIs and integrations'},
      w: 2,
      s: 2,
      t: 'Header Auth',
      m: {ar: 'Credential تضع header ثابتاً في كل طلب', en: 'A credential that adds a fixed header to every request'},
      ex: 'Name: X-API-Key · Value: sk_…'
    },
    {
      c: {ar: 'API وربط', en: 'APIs and integrations'},
      w: 2,
      s: 2,
      t: 'Content-Type',
      m: {ar: 'يعرّف السيرفر بشكل الـ body', en: 'Tells the server the format of the body'},
      ex: 'application/json · multipart/form-data'
    },
    {
      c: {ar: 'API وربط', en: 'APIs and integrations'},
      w: 2,
      s: 2,
      t: 'Import cURL',
      m: {ar: 'لصق أمر curl من التوثيق فيملأ n8n العقدة', en: 'Paste a curl command from the docs and n8n fills in the node'},
      ex: 'HTTP Request → Import cURL'
    },
    {
      c: {ar: 'API وربط', en: 'APIs and integrations'},
      w: 2,
      s: 2,
      t: 'Fallback Output',
      m: {ar: 'مسار Switch للـ items التي لم تطابق أي قاعدة', en: 'A Switch path for items that matched no rule'},
      ex: 'Switch → Options → Fallback Output: Extra Output'
    },
    {
      c: {ar: 'API وربط', en: 'APIs and integrations'},
      w: 2,
      s: 2,
      t: 'Combine by Matching Fields',
      m: {ar: 'وضع في Merge ينفّذ join على حقل مشترك', en: 'A Merge mode that joins on a shared field'},
      ex: 'Input1.id = Input2.userId'
    },
    {
      c: {ar: 'API وربط', en: 'APIs and integrations'},
      w: 3,
      s: 3,
      t: 'Redirect URI',
      m: {ar: 'العنوان الذي تعيدك إليه جوجل بعد تسجيل الدخول', en: 'The address Google sends you back to after signing in'},
      ex: 'http://localhost:5678/rest/oauth2-credential/callback'
    },
    {
      c: {ar: 'API وربط', en: 'APIs and integrations'},
      w: 3,
      s: 3,
      t: 'scope',
      m: {ar: 'الصلاحيات التي تطلبها من الحساب', en: 'The permissions you request from the account'},
      ex: 'https://www.googleapis.com/auth/spreadsheets'
    },
    {
      c: {ar: 'Nodes شائعة', en: 'Common nodes'},
      w: 3,
      s: 3,
      t: 'Append or Update (upsert)',
      m: {ar: 'يعدّل إذا كان موجوداً ويضيف إذا لم يكن موجوداً', en: 'Updates if it exists, adds if it doesn\'t'},
      ex: 'Column to match on: email'
    },
    {
      c: {ar: 'Nodes شائعة', en: 'Common nodes'},
      w: 3,
      s: 3,
      t: 'Parse Mode',
      m: {ar: 'تنسيق رسالة تيليجرام: HTML أو Markdown', en: 'Telegram message formatting: HTML or Markdown'},
      ex: '<b>bold</b> · <i>italic</i>'
    },
    {
      c: {ar: 'n8n أساسيات', en: 'n8n basics'},
      w: 3,
      s: 3,
      t: 'Timezone',
      m: {ar: 'منطقة التوقيت للـ Workflow أو الـ instance', en: 'The time zone of the workflow or instance'},
      ex: 'Settings → Timezone: Africa/Cairo'
    },
    {
      c: {ar: 'Nodes شائعة', en: 'Common nodes'},
      w: 5,
      s: 4,
      t: 'Run Once for All Items',
      m: {ar: 'وضع Code يعمل مرة على كل الـ items', en: 'A Code mode that runs once over all items'},
      ex: 'const items = $input.all();'
    },
    {
      c: {ar: 'Nodes شائعة', en: 'Common nodes'},
      w: 5,
      s: 4,
      t: 'Run Once for Each Item',
      m: {ar: 'وضع Code يعمل لكل item وحده', en: 'A Code mode that runs for each item separately'},
      ex: 'return { json: { ...$json, ok: true } };'
    },
    {c: {ar: 'بيانات', en: 'Data'}, w: 5, s: 4, t: 'Luxon', m: {ar: 'مكتبة التواريخ داخل n8n', en: 'The date library inside n8n'}, ex: '$now.plus({ days: 1 }).toFormat("dd/MM")'},
    {c: {ar: 'بيانات', en: 'Data'}, w: 5, s: 4, t: 'ISO 8601', m: {ar: 'الشكل القياسي للتاريخ والوقت', en: 'The standard date and time format'}, ex: '2026-09-23T14:30:00+03:00'},
    {
      c: {ar: 'بيانات', en: 'Data'},
      w: 5,
      s: 4,
      t: 'data transformation functions',
      m: {ar: 'دوال n8n الجاهزة للنصوص والمصفوفات', en: 'n8n\'s built-in functions for strings and arrays'},
      ex: '.toTitleCase() · .sum() · .isEmail()'
    },
    {
      c: {ar: 'بيانات', en: 'Data'},
      w: 5,
      s: 4,
      t: 'normalize',
      m: {ar: 'توحيد شكل البيانات قبل المقارنة أو الحفظ', en: 'Making data consistent before comparing or saving it'},
      ex: '" Ali@X.com " → "ali@x.com"'
    },
    {
      c: {ar: 'بيانات', en: 'Data'},
      w: 5,
      s: 4,
      t: 'type casting',
      m: {ar: 'تحويل نوع لنوع (نص لرقم مثلاً)', en: 'Converting one type to another (text to number, for example)'},
      ex: 'Number("150") · String(20)'
    },
    {
      c: {ar: 'بيانات', en: 'Data'},
      w: 5,
      s: 4,
      t: 'null / undefined',
      m: {ar: 'لا توجد قيمة / الحقل غير موجود أصلاً', en: 'No value / the field doesn\'t exist at all'},
      ex: '$json.phone ?? "N/A"'
    },
    {
      c: {ar: 'أخطاء ونشر', en: 'Errors and deployment'},
      w: 9,
      s: 5,
      t: 'batch',
      m: {ar: 'دفعة: مجموعة items تُعالج معاً', en: 'A group of items processed together'},
      ex: 'Batch Size: 10'
    },
    {
      c: {ar: 'أخطاء ونشر', en: 'Errors and deployment'},
      w: 9,
      s: 5,
      t: 'sub-workflow',
      m: {ar: 'Workflow يُستدعى من Workflow آخر مثل الدالة', en: 'A workflow called from another workflow, like a function'},
      ex: {ar: 'Execute Workflow Trigger → … → رد', en: 'Execute Workflow Trigger → … → response'}
    },
    {
      c: {ar: 'أخطاء ونشر', en: 'Errors and deployment'},
      w: 9,
      s: 5,
      t: 'error output',
      m: {ar: 'مسار منفصل للـ items التي فشلت', en: 'A separate path for items that failed'},
      ex: 'On Error: Continue (using error output)'
    },
    {
      c: {ar: 'أخطاء ونشر', en: 'Errors and deployment'},
      w: 9,
      s: 5,
      t: 'validation',
      m: {ar: 'التحقق من صحة البيانات قبل استخدامها', en: 'Checking data is valid before using it'},
      ex: '{{ $json.email.isEmail() }}'
    },
    {
      c: {ar: 'أخطاء ونشر', en: 'Errors and deployment'},
      w: 9,
      s: 5,
      t: 'idempotent',
      m: {ar: 'تشغيله مرتين يعطي النتيجة نفسها من دون تكرار', en: 'Running it twice gives the same result with no duplicates'},
      ex: {ar: 'Upsert on email بدل Append', en: 'Upsert on email instead of Append'}
    },
    {
      c: {ar: 'أخطاء ونشر', en: 'Errors and deployment'},
      w: 9,
      s: 5,
      t: 'Debug in editor',
      m: {ar: 'تحميل بيانات تشغيلة قديمة في الـ Editor', en: 'Loading an old run\'s data into the editor'},
      ex: 'Executions → Debug in editor'
    },
    {
      c: {ar: 'أخطاء ونشر', en: 'Errors and deployment'},
      w: 9,
      s: 5,
      t: 'Always Output Data',
      m: {ar: 'العقدة تُخرج item فارغاً بدل إيقاف المسار', en: 'The node outputs an empty item instead of stopping the path'},
      ex: 'Settings → Always Output Data ✓'
    },
    {
      c: {ar: 'أخطاء ونشر', en: 'Errors and deployment'},
      w: 9,
      s: 5,
      t: 'Execute Once',
      m: {ar: 'العقدة تعمل على أول item فقط', en: 'The node runs on the first item only'},
      ex: 'Settings → Execute Once ✓'
    },
    {
      c: {ar: 'ذكاء اصطناعي', en: 'AI'},
      w: 11,
      s: 6,
      t: 'root node / sub-node',
      m: {ar: 'عقدة AI رئيسية وعقد تُوصَّل تحتها', en: 'A main AI node and the nodes connected under it'},
      ex: 'AI Agent ← Chat Model + Memory + Tools'
    },
    {
      c: {ar: 'ذكاء اصطناعي', en: 'AI'},
      w: 11,
      s: 6,
      t: 'system message',
      m: {ar: 'تعليمات ثابتة تحدد دور وسلوك الموديل', en: 'Fixed instructions that set the model\'s role and behavior'},
      ex: 'You are a polite support assistant…'
    },
    {
      c: {ar: 'ذكاء اصطناعي', en: 'AI'},
      w: 11,
      s: 6,
      t: 'temperature',
      m: {ar: 'درجة العشوائية: قليلة = دقة، عالية = إبداع', en: 'Randomness: low = precise, high = creative'},
      ex: {ar: '0.2 للتصنيف · 0.8 للكتابة', en: '0.2 for classification · 0.8 for writing'}
    },
    {
      c: {ar: 'ذكاء اصطناعي', en: 'AI'},
      w: 11,
      s: 6,
      t: 'tokens',
      m: {ar: 'وحدات النص التي يُحسب عليها السعر والحد', en: 'The units of text that price and limits are counted in'},
      ex: {ar: '~4 حروف إنجليزي ≈ 1 token', en: '~4 English characters ≈ 1 token'}
    },
    {
      c: {ar: 'ذكاء اصطناعي', en: 'AI'},
      w: 11,
      s: 6,
      t: 'context window',
      m: {ar: 'أقصى نص يستطيع الموديل رؤيته في طلب واحد', en: 'The most text the model can see in one request'},
      ex: 'prompt + history + response'
    },
    {
      c: {ar: 'ذكاء اصطناعي', en: 'AI'},
      w: 11,
      s: 6,
      t: 'memory',
      m: {ar: 'تجعل الـ Agent يتذكر المحادثة', en: 'Lets the agent remember the conversation'},
      ex: 'Simple Memory · Session Key = chat id'
    },
    {
      c: {ar: 'ذكاء اصطناعي', en: 'AI'},
      w: 11,
      s: 6,
      t: '$fromAI()',
      m: {ar: 'الموديل يملأ قيمة باراميتر Tool بنفسه', en: 'The model fills in a tool parameter by itself'},
      ex: '{{ $fromAI("email", "customer email") }}'
    },
    {
      c: {ar: 'ذكاء اصطناعي', en: 'AI'},
      w: 11,
      s: 6,
      t: 'Text Classifier',
      m: {ar: 'عقدة تصنّف النص إلى فئات وتُخرج مساراً لكل فئة', en: 'A node that sorts text into categories and outputs one path per category'},
      ex: 'complaint | question | order'
    },
    {
      c: {ar: 'ذكاء اصطناعي', en: 'AI'},
      w: 11,
      s: 6,
      t: 'Information Extractor',
      m: {ar: 'عقدة تُخرج حقولاً محددة من نص حر', en: 'A node that pulls specific fields out of free text'},
      ex: '{ invoice_no, amount, due_date }'
    },
    {
      c: {ar: 'ذكاء اصطناعي', en: 'AI'},
      w: 11,
      s: 6,
      t: 'Output Parser',
      m: {ar: 'يُجبر رد الموديل على مطابقة شكل محدد', en: 'Forces the model\'s reply to match a fixed shape'},
      ex: 'Structured Output Parser + JSON Schema'
    },
    {
      c: {ar: 'ذكاء اصطناعي', en: 'AI'},
      w: 11,
      s: 6,
      t: 'embeddings',
      m: {ar: 'تحويل النص إلى أرقام تعبّر عن معناه', en: 'Turning text into numbers that represent its meaning'},
      ex: '"refund policy" → [0.12, -0.4, …]'
    },
    {
      c: {ar: 'ذكاء اصطناعي', en: 'AI'},
      w: 11,
      s: 6,
      t: 'vector store',
      m: {ar: 'قاعدة تخزّن embeddings للبحث بالمعنى', en: 'A database that stores embeddings for search by meaning'},
      ex: 'Pinecone · Qdrant · Supabase'
    },
    {
      c: {ar: 'ذكاء اصطناعي', en: 'AI'},
      w: 11,
      s: 6,
      t: 'RAG',
      m: {ar: 'الموديل يبحث في مستنداتك قبل أن يجيب', en: 'The model searches your documents before answering'},
      ex: 'Question → Vector Store → Context → Answer'
    },
    {
      c: {ar: 'ذكاء اصطناعي', en: 'AI'},
      w: 11,
      s: 6,
      t: 'hallucination',
      m: {ar: 'الموديل يؤلّف معلومة شكلها صحيح وهي خاطئة', en: 'The model makes up information that looks right but is wrong'},
      ex: {ar: 'الحل: Tools + «If unsure, say so»', en: 'The fix: tools + “If unsure, say so”'}
    },
    {
      c: {ar: 'ذكاء اصطناعي', en: 'AI'},
      w: 11,
      s: 6,
      t: 'human in the loop',
      m: {ar: 'موافقة بشرية قبل خطوة مهمة', en: 'Human approval before an important step'},
      ex: 'Gmail → Send and Wait for Response'
    },
    {
      c: {ar: 'أخطاء ونشر', en: 'Errors and deployment'},
      w: 10,
      s: 7,
      t: 'N8N_ENCRYPTION_KEY',
      m: {ar: 'المفتاح الذي يشفّر الـ Credentials', en: 'The key that encrypts the credentials'},
      ex: 'N8N_ENCRYPTION_KEY=long-random-string'
    },
    {
      c: {ar: 'أخطاء ونشر', en: 'Errors and deployment'},
      w: 10,
      s: 7,
      t: 'WEBHOOK_URL',
      m: {ar: 'الرابط العام الذي يُنشئه n8n للـ Webhooks', en: 'The public URL n8n gives out for webhooks'},
      ex: 'WEBHOOK_URL=https://n8n.me/'
    },
    {
      c: {ar: 'أخطاء ونشر', en: 'Errors and deployment'},
      w: 10,
      s: 7,
      t: 'reverse proxy',
      m: {ar: 'سيرفر أمام n8n يدير الدومين وHTTPS', en: 'A server in front of n8n that handles the domain and HTTPS'},
      ex: 'Caddy · Nginx · Traefik'
    },
    {
      c: {ar: 'أخطاء ونشر', en: 'Errors and deployment'},
      w: 10,
      s: 7,
      t: 'SSL / HTTPS',
      m: {ar: 'تشفير الاتصال، ومطلوب للـ Webhooks والـ OAuth', en: 'Encrypts the connection; required for webhooks and OAuth'},
      ex: 'https:// + Let\'s Encrypt'
    },
    {
      c: {ar: 'أخطاء ونشر', en: 'Errors and deployment'},
      w: 10,
      s: 7,
      t: 'queue mode',
      m: {ar: 'تشغيل n8n بـ workers وRedis للحمل العالي', en: 'Running n8n with workers and Redis for heavy load'},
      ex: 'EXECUTIONS_MODE=queue'
    },
    {
      c: {ar: 'أخطاء ونشر', en: 'Errors and deployment'},
      w: 10,
      s: 7,
      t: 'execution pruning',
      m: {ar: 'مسح سجلات التشغيل القديمة تلقائيًا', en: 'Deleting old execution logs automatically'},
      ex: 'EXECUTIONS_DATA_MAX_AGE=168'
    },
    {
      c: {ar: 'أخطاء ونشر', en: 'Errors and deployment'},
      w: 10,
      s: 7,
      t: 'healthcheck',
      m: {ar: 'رابط يؤكد أن الخدمة تعمل', en: 'A URL that confirms the service is up'},
      ex: 'GET /healthz → {"status":"ok"}'
    },
    {
      c: {ar: 'n8n أساسيات', en: 'n8n basics'},
      w: 12,
      s: 7,
      t: 'tags',
      m: {ar: 'تصنيف الـ Workflows حتى تجدها', en: 'Labels for workflows so you can find them'},
      ex: 'sales · finance · production'
    },
    {
      c: {ar: 'n8n أساسيات', en: 'n8n basics'},
      w: 12,
      s: 7,
      t: 'n8n API',
      m: {ar: 'API لإدارة الـ Workflows والتشغيلات برمجياً', en: 'An API for managing workflows and executions in code'},
      ex: 'GET /api/v1/workflows · X-N8N-API-KEY'
    },
    {
      c: {ar: 'Nodes شائعة', en: 'Common nodes'},
      w: 12,
      s: 7,
      t: 'n8n Form Trigger',
      m: {ar: 'نموذج جاهز من n8n يشغّل الـ Workflow', en: 'A ready-made n8n form that starts the workflow'},
      ex: 'Form Fields: Name, Email, Service'
    },
    {
      c: {ar: 'Nodes شائعة', en: 'Common nodes'},
      w: 6,
      s: null,
      t: 'RSS Read',
      m: {ar: 'قراءة أخبار أو مقالات من رابط RSS', en: 'Reads news or articles from an RSS feed'},
      ex: 'URL: https://example.com/feed'
    },
    {
      c: {ar: 'Nodes شائعة', en: 'Common nodes'},
      w: 6,
      s: null,
      t: 'Gmail Trigger',
      m: {ar: 'يعمل مع كل إيميل جديد يطابق فلتراً', en: 'Fires on every new email that matches a filter'},
      ex: 'Search: subject:invoice has:attachment'
    },
    {
      c: {ar: 'Nodes شائعة', en: 'Common nodes'},
      w: 4,
      s: null,
      t: 'Remove Items Processed in Previous Executions',
      m: {ar: 'وضع في Remove Duplicates يتذكر ما عولج من قبل', en: 'A Remove Duplicates mode that remembers what was processed before'},
      ex: 'Value to Dedupe On: {{ $json.link }}'
    }
  ];

  // ---------- worked examples ----------
  var EXAMPLES = [
    {
      t: {ar: 'نموذج يسجّل العميل ويرسل تنبيهاً فورياً', en: 'A form that records the customer and sends an instant alert'},
      lvl: 1,
      cat: {ar: 'مبيعات', en: 'Sales'},
      use: {ar: 'أي عمل تجاري يأتيه عملاء من نموذج: عيادة، كورسات، عقارات.', en: 'Any business that gets customers through a form: a clinic, courses, real estate.'},
      flow: ['n8n Form Trigger', 'Edit Fields', 'Google Sheets', 'Telegram'],
      steps: [
        {ar: 'n8n Form Trigger بحقول: الاسم، الموبايل، الخدمة، ملاحظات', en: 'n8n Form Trigger with the fields: name, mobile, service, notes'},
        {ar: 'Edit Fields: نظّف الموبايل وأضف `received_at = {{ $now.toISO() }}` و`status = new`', en: 'Edit Fields: clean the mobile number and add `received_at = {{ $now.toISO() }}` and `status = new`'},
        {ar: 'Google Sheets ← Append Row في شيت Leads', en: 'Google Sheets → Append Row to the Leads sheet'},
        {ar: 'Telegram ← رسالة HTML للمبيعات فيها كل البيانات', en: 'Telegram → an HTML message to sales with all the details'}
      ],
      code: {ar: '<b>عميل جديد 🔔</b>\n{{ $json.name }} — {{ $json.phone }}\nالخدمة: {{ $json.service }}', en: '<b>New customer 🔔</b>\n{{ $json.name }} — {{ $json.phone }}\nService: {{ $json.service }}'},
      tip: {ar: 'أضف رداً على النموذج (Form Ending) برسالة شكر، حتى يتأكد العميل أن طلبه وصل.', en: 'Add a form reply (Form Ending) with a thank-you message so the customer knows the request arrived.'}
    },
    {
      t: {ar: 'تقرير طقس/أخبار يومي', en: 'A daily weather/news report'},
      lvl: 1,
      cat: {ar: 'تقارير', en: 'Reports'},
      use: {ar: 'أول Workflow مجدول: API مجاني ← رسالة كل صباح.', en: 'Your first scheduled workflow: a free API → a message every morning.'},
      flow: ['Schedule Trigger', 'HTTP Request', 'Edit Fields', 'Telegram'],
      steps: [
        {ar: 'Schedule: `0 8 * * *` وTimezone = Africa/Cairo', en: 'Schedule: `0 8 * * *` and Timezone = Africa/Cairo'},
        {ar: 'HTTP Request على Open-Meteo بـ `current=temperature_2m`', en: 'HTTP Request to Open-Meteo with `current=temperature_2m`'},
        {ar: 'Edit Fields يبني جملة: الحرارة والنصيحة (ternary)', en: 'Edit Fields builds a sentence: the temperature and some advice (ternary)'},
        {ar: 'Telegram يرسل الرسالة', en: 'Telegram sends the message'}
      ],
      code: {ar: '{{ $json.current.temperature_2m > 30\n   ? "حر النهارده 🔥 " + $json.current.temperature_2m + "°"\n   : "الجو لطيف 🌤 " + $json.current.temperature_2m + "°" }}', en: '{{ $json.current.temperature_2m > 30\n   ? "Hot today 🔥 " + $json.current.temperature_2m + "°"\n   : "Nice weather 🌤 " + $json.current.temperature_2m + "°" }}'},
      tip: {ar: 'بدّل الـ API بأي شيء: أسعار عملات، أو RSS أخبار، أو بيانات مبيعات من شيت.', en: 'Swap the API for anything: exchange rates, a news RSS feed, or sales data from a sheet.'}
    },
    {
      t: {ar: 'API صغيرة بـ Webhook وValidation', en: 'A small API with a webhook and validation'},
      lvl: 2,
      cat: 'Backend',
      use: {ar: 'موقع أو تطبيق يريد إرسال بيانات إلى n8n وينتظر رداً.', en: 'A website or app that wants to send data to n8n and wait for a reply.'},
      flow: ['Webhook (POST, Header Auth)', 'IF (valid?)', 'Postgres / Sheets', 'Respond to Webhook 200', 'Respond to Webhook 400'],
      steps: [
        {ar: 'Webhook: POST، Authentication = Header Auth، Respond = Using Respond to Webhook Node', en: 'Webhook: POST, Authentication = Header Auth, Respond = Using Respond to Webhook Node'},
        'IF: `{{ $json.body.email?.isEmail() && $json.body.name }}`',
        {ar: 'true: خزّن البيانات ← Respond 201 بـ `{ "ok": true }`', en: 'true: store the data → Respond 201 with `{ "ok": true }`'},
        {ar: 'false: Respond بـ Response Code 400 ورسالة الخطأ', en: 'false: Respond with Response Code 400 and the error message'}
      ],
      code: '{\n  "ok": false,\n  "error": "email and name are required",\n  "received": {{ JSON.stringify($json.body) }}\n}',
      tip: {ar: 'كل مسار يجب أن ينتهي بـ Respond to Webhook، وإلا سيظل مرسل الطلب منتظراً حتى الـ timeout.', en: 'Every path must end with Respond to Webhook, or the caller keeps waiting until it times out.'}
    },
    {
      t: {ar: 'تذكير فواتير متأخرة', en: 'Overdue invoice reminders'},
      lvl: 2,
      cat: {ar: 'مالية', en: 'Finance'},
      use: {ar: 'مكتب أو شركة صغيرة لديها فواتير في شيت وتحتاج إلى متابعة التحصيل.', en: 'An office or small company with invoices in a sheet that needs to chase payments.'},
      flow: ['Schedule (9 AM)', 'Google Sheets (Get Rows)', 'Filter (overdue)', 'Gmail', 'Google Sheets (Update)'],
      steps: [
        {ar: 'Get Rows من شيت Invoices (`status = unpaid`)', en: 'Get Rows from the Invoices sheet (`status = unpaid`)'},
        'Filter: `{{ $json.due_date.toDateTime() < $today }}`',
        {ar: 'Gmail: إيميل مهذب بالمبلغ وعدد أيام التأخير', en: 'Gmail: a polite email with the amount and the number of days overdue'},
        {ar: 'Update Row: `last_reminder = {{ $today.toISODate() }}` حتى لا يُرسل مرتين في اليوم نفسه', en: 'Update Row: `last_reminder = {{ $today.toISODate() }}` so it isn\'t sent twice on the same day'}
      ],
      code: 'Days late: {{ Math.floor($now.diff($json.due_date.toDateTime(), "days").days) }}\nAmount: {{ Number($json.amount).toLocaleString("en-US") }} EGP',
      tip: {ar: 'أضف شرط أن آخر تذكير كان منذ أكثر من 3 أيام، حتى لا تزعج العميل.', en: 'Add a condition that the last reminder was more than 3 days ago, so you don\'t annoy the customer.'}
    },
    {
      t: {ar: 'دمج جهات اتصال من مصدرين بدون تكرار', en: 'Merging contacts from two sources without duplicates'},
      lvl: 2,
      cat: {ar: 'بيانات', en: 'Data'},
      use: {ar: 'CRM وشيت قديم فيهما العملاء أنفسهم بأشكال مختلفة.', en: 'A CRM and an old sheet holding the same customers in different formats.'},
      flow: ['Sheets A', 'Sheets B', 'Code (normalize)', 'Compare Datasets', 'Sheets (Append new only)'],
      steps: [
        {ar: 'اقرأ المصدرين، ووحّد الإيميل (trim + lowercase) في كل منهما', en: 'Read both sources and normalize the email (trim + lowercase) in each'},
        {ar: 'Compare Datasets على `email`', en: 'Compare Datasets on `email`'},
        {ar: '«In B only» ← Append للمصدر A', en: '“In B only” → Append to source A'},
        {ar: '«Different» ← راجعها يدوياً أو Update', en: '“Different” → review by hand or Update'}
      ],
      code: 'return $input.all().map(i => ({ json: {\n  ...i.json,\n  email: String(i.json.email || "").trim().toLowerCase()\n}}));',
      tip: {ar: 'التوحيد قبل المقارنة هو السر، وإلا سيُحسب `Ali@x.com` و`ali@x.com ` شخصين.', en: 'Normalizing before comparing is the secret, or `Ali@x.com` and `ali@x.com ` count as two people.'}
    },
    {
      t: {ar: 'ملخص أخبار يومي بالـ AI على Telegram', en: 'A daily AI news digest on Telegram'},
      lvl: 2,
      cat: {ar: 'محتوى', en: 'Content'},
      use: {ar: 'صفحة أو قناة تحتاج إلى محتوى يومي ملخّص من مصادر ثابتة.', en: 'A page or channel that needs a daily summary from fixed sources.'},
      flow: ['Schedule', 'RSS Read', 'Remove Duplicates', 'Limit 5', 'Basic LLM Chain', 'Telegram'],
      steps: [
        {ar: 'RSS Read من موقع أخبار تقنية', en: 'RSS Read from a tech news site'},
        {ar: 'Remove Duplicates (Remove Items Processed in Previous Executions) على `link`، حتى لا يُرسل الخبر نفسه مرة أخرى', en: 'Remove Duplicates (Remove Items Processed in Previous Executions) on `link`, so the same story isn\'t sent twice'},
        {ar: 'Limit 5 ← LLM يلخّص كل خبر في سطرين بالعربية', en: 'Limit 5 → an LLM summarizes each story in two lines in Arabic'},
        {ar: 'Telegram يرسل الملخص مع الرابط', en: 'Telegram sends the summary with the link'}
      ],
      code: 'Summarize this article in 2 short Arabic sentences for a tech audience.\nTitle: {{ $json.title }}\nContent: {{ ($json.contentSnippet || "").slice(0, 1500) }}',
      tip: {ar: '«Remove Items Processed in Previous Executions» يتذكر ما أُرسل من قبل بين التشغيلات، وهذا أهم إعداد هنا.', en: '“Remove Items Processed in Previous Executions” remembers what was already sent across runs — the most important setting here.'}
    },
    {
      t: {ar: 'بوت دعم فني بالذكاء الاصطناعي', en: 'An AI customer-support bot'},
      lvl: 3,
      cat: 'AI',
      use: {ar: 'متجر أو خدمة ترد على الأسئلة نفسها كل يوم.', en: 'A shop or service that answers the same questions every day.'},
      flow: ['Telegram Trigger', 'Text Classifier', 'AI Agent + Sheets Tool', 'Google Sheets (Tickets)', 'Telegram Send'],
      steps: [
        'Text Classifier: question / complaint / order',
        {ar: 'question ← AI Agent بـ Tool قراءة شيت FAQ والأسعار، وSimple Memory بـ Session Key = chat id', en: 'question → AI Agent with a tool that reads the FAQ and price sheet, and Simple Memory with Session Key = chat id'},
        {ar: 'complaint ← Append في Tickets + تنبيه لك', en: 'complaint → Append to Tickets + an alert to you'},
        {ar: 'كل المسارات ← Telegram Send للعميل على `{{ $("Telegram Trigger").item.json.message.chat.id }}`', en: 'Every path → Telegram Send to the customer at `{{ $("Telegram Trigger").item.json.message.chat.id }}`'}
      ],
      code: 'Session Key: {{ $("Telegram Trigger").item.json.message.chat.id }}',
      tip: {ar: 'الـ Session Key يجب أن يكون مختلفاً لكل عميل، وإلا ستخلط الـ Memory محادثات الناس معاً.', en: 'The session key must be different for each customer, or the memory will mix people\'s conversations.'}
    },
    {
      t: {ar: 'استخراج بيانات الفواتير من الإيميل', en: 'Extracting invoice data from email'},
      lvl: 3,
      cat: 'AI',
      use: {ar: 'محاسب أو شركة تصلها فواتير كثيرة بالإيميل.', en: 'An accountant or company that receives lots of invoices by email.'},
      flow: ['Gmail Trigger', 'Filter (has attachment)', 'Extract From File (PDF)', 'Information Extractor', 'Google Sheets'],
      steps: [
        {ar: 'Gmail Trigger بفلتر `subject:invoice has:attachment` وفعّل Download Attachments', en: 'Gmail Trigger with the filter `subject:invoice has:attachment`, and enable Download Attachments'},
        'Extract From File ← PDF ← text',
        'Information Extractor: `vendor`, `invoice_no`, `amount`, `currency`, `due_date`',
        {ar: 'Append في شيت Invoices ولينك الإيميل', en: 'Append to the Invoices sheet with the email link'}
      ],
      code: 'Attributes:\nvendor      (string)  company that issued the invoice\ninvoice_no  (string)  invoice number\namount      (number)  total amount due\ndue_date    (date)    YYYY-MM-DD',
      tip: {ar: 'الـ PDF الممسوح ضوئياً (صورة) لا يحتوي على نص، ويحتاج إلى OCR أو موديل يقرأ الصور.', en: 'A scanned PDF (an image) has no text; it needs OCR or a model that reads images.'}
    },
    {
      t: {ar: 'Error Workflow مركزي', en: 'A central Error Workflow'},
      lvl: 2,
      cat: {ar: 'تشغيل', en: 'Operations'},
      use: {ar: 'أي شخص لديه أكثر من 3 Workflows تعمل.', en: 'Anyone running more than 3 workflows.'},
      flow: ['Error Trigger', 'Edit Fields', 'Telegram', 'Google Sheets (Error Log)'],
      steps: [
        {ar: 'Error Trigger ← Edit Fields يجمع: اسم الـ Workflow، وآخر عقدة، والرسالة، والرابط', en: 'Error Trigger → Edit Fields collects: the workflow name, the last node, the message and the link'},
        {ar: 'Telegram لك فوراً', en: 'Telegram to you, instantly'},
        {ar: 'Append في شيت Error Log لترى الأنماط', en: 'Append to an Error Log sheet so you can spot patterns'},
        {ar: 'اربطه من Settings الخاص بكل Workflow', en: 'Link it from every workflow\'s Settings'}
      ],
      code: '{{ $json.workflow.name }} failed at "{{ $json.execution.lastNodeExecuted }}"\n{{ $json.execution.error.message }}\n{{ $json.execution.url }}',
      tip: {ar: 'الـ Error Trigger لا يعمل عند التجربة اليدوية، يجب أن يكون الـ Workflow الأصلي مفعّلاً ويفشل في تشغيلة حقيقية.', en: 'The Error Trigger doesn\'t fire when you test by hand — the original workflow must be active and fail in a real run.'}
    },
    {
      t: {ar: 'مزامنة API بصفحات لقاعدة بيانات', en: 'Syncing a paginated API to a database'},
      lvl: 3,
      cat: {ar: 'بيانات', en: 'Data'},
      use: {ar: 'نقل بيانات من نظام (متجر، CRM) إلى قاعدة بيانات للتقارير.', en: 'Moving data from a system (a shop, a CRM) to a database for reporting.'},
      flow: ['Schedule', 'HTTP Request (Pagination)', 'Code (map)', 'Postgres (Upsert)', 'Telegram (summary)'],
      steps: [
        {ar: 'HTTP Request بـ Pagination: Update a Parameter in Each Request ← `page = {{ $pageCount + 1 }}`', en: 'HTTP Request with Pagination: Update a Parameter in Each Request → `page = {{ $pageCount + 1 }}`'},
        'Complete When: Response Is Empty',
        {ar: 'Code يوحّد الحقول لأعمدة الجدول', en: 'Code maps the fields to the table\'s columns'},
        {ar: 'Postgres ← Insert or Update على `id`', en: 'Postgres → Insert or Update on `id`'},
        {ar: 'رسالة فيها عدد الصفوف', en: 'A message with the number of rows'}
      ],
      code: 'Pagination → Parameters\n  Type: Query   Name: page   Value: {{ $pageCount + 1 }}\nPagination Complete When: Response Is Empty\nLimit Pages Fetched: ✓  Max Pages: 50',
      tip: {ar: 'ضع دائماً Max Pages كحماية، حتى لا يُدخلك API فيه bug في Loop لا نهاية له.', en: 'Always set Max Pages as a safety net, so a buggy API can\'t trap you in an endless loop.'}
    },
    {
      t: {ar: 'موافقة بشرية قبل التنفيذ', en: 'Human approval before execution'},
      lvl: 3,
      cat: {ar: 'تشغيل', en: 'Operations'},
      use: {ar: 'طلبات خصم أو صرف تحتاج إلى موافقة مدير قبل المتابعة.', en: 'Discount or payment requests that need a manager\'s approval before continuing.'},
      flow: ['Webhook / Form', 'Gmail (Send and Wait for Response)', 'IF (approved)', {ar: 'تنفيذ / رفض', en: 'Execute / reject'}],
      steps: [
        {ar: 'استقبل الطلب', en: 'Receive the request'},
        {ar: 'Gmail ← Operation: Send and Wait for Response ← Approval (موافقة/رفض)', en: 'Gmail → Operation: Send and Wait for Response → Approval (approve/reject)'},
        {ar: 'الـ Workflow يتوقف حتى يضغط المدير', en: 'The workflow pauses until the manager clicks'},
        {ar: 'IF على `{{ $json.data.approved }}` ← نفّذ أو أرسل رفضاً', en: 'IF on `{{ $json.data.approved }}` → execute, or send a rejection'}
      ],
      code: 'Subject: Approve discount for {{ $json.customer }}?\nAmount: {{ $json.discount }}%\nReason: {{ $json.reason }}',
      tip: {ar: 'الفكرة نفسها موجودة في Telegram وSlack (Send and Wait). جرّب ما يستخدمه فريقك.', en: 'The same idea exists in Telegram and Slack (Send and Wait). Use whatever your team uses.'}
    },
    {
      t: {ar: 'نسخة احتياطية للـ Workflows على GitHub', en: 'Backing up your workflows to GitHub'},
      lvl: 3,
      cat: {ar: 'تشغيل', en: 'Operations'},
      use: {ar: 'أي n8n في الإنتاج. إذا تعطل السيرفر، فعملك محفوظ.', en: 'Any n8n in production. If the server dies, your work is safe.'},
      flow: ['Schedule (weekly)', 'n8n node (Get Many Workflows)', 'Code', 'GitHub (Create/Edit File)'],
      steps: [
        {ar: 'أنشئ API Key من Settings ← n8n API واستخدمه في Credential عقدة n8n', en: 'Create an API key under Settings → n8n API and use it in the n8n node\'s credential'},
        'Get Many Workflows',
        {ar: 'Code: لكل Workflow اسم ملف `{{ name }}.json` والمحتوى JSON.stringify', en: 'Code: for each workflow, a file name `{{ name }}.json` with JSON.stringify as the content'},
        {ar: 'GitHub ← Edit File (أو Create) في repo خاص', en: 'GitHub → Edit File (or Create) in a private repo'}
      ],
      code: 'return $input.all().map(i => ({ json: {\n  path: `workflows/${i.json.name.replace(/[^\\w-]+/g, "_")}.json`,\n  content: JSON.stringify(i.json, null, 2)\n}}));',
      tip: {ar: 'اجعل الـ repo خاصاً (Private). قد تحتوي الـ Workflows على روابط Webhooks وتفاصيل داخلية.', en: 'Keep the repo private. Workflows may contain webhook URLs and internal details.'}
    }
  ];

  // ---------- error messages (shown on errors.html) ----------
  var ERRORS = [
    {
      c: 'n8n',
      m: 'Authorization failed - please check your credentials',
      a: {ar: 'الخدمة رفضت بيانات الدخول (401).', en: 'The service rejected the login details (401).'},
      cs: {ar: 'المفتاح أو الـ Token خطأ، أو منتهي، أو في الحقل الخطأ.', en: 'The key or token is wrong, expired, or in the wrong field.'},
      f: {ar: 'أعد إنشاء الـ Credential وجرّب Test.', en: 'Recreate the credential and click Test.'}
    },
    {
      c: 'n8n',
      m: 'Forbidden - perhaps check your credentials',
      a: {ar: 'الحساب معروف لكن ليست لديه صلاحية (403).', en: 'The account is known but has no permission (403).'},
      cs: {ar: 'الـ Sheet غير مُشارَك مع الحساب، أو الـ API غير مفعّل.', en: 'The sheet isn\'t shared with the account, or the API isn\'t enabled.'},
      f: {ar: 'شارك الملف مع الحساب المربوط وراجع الـ APIs المفعّلة.', en: 'Share the file with the connected account and check the enabled APIs.'}
    },
    {
      c: 'n8n',
      m: 'The resource you are requesting could not be found',
      a: {ar: 'ما تطلبه غير موجود (404).', en: 'What you asked for doesn\'t exist (404).'},
      cs: {ar: 'الرابط أو الـ ID خطأ، أو الملف حُذف.', en: 'The URL or ID is wrong, or the file was deleted.'},
      f: {ar: 'انسخ الـ ID من جديد وراجع الـ URL.', en: 'Copy the ID again and check the URL.'}
    },
    {
      c: 'n8n',
      m: 'Bad request - please check your parameters',
      a: {ar: 'الطلب نفسه فيه مشكلة (400).', en: 'The request itself has a problem (400).'},
      cs: {ar: 'حقل ناقص أو قيمة بشكل خاطئ أو JSON غير صحيح.', en: 'A missing field, a badly formatted value, or invalid JSON.'},
      f: {ar: 'افتح تفاصيل الخطأ، غالباً تخبرك بأيّ حقل.', en: 'Open the error details — they usually tell you which field.'}
    },
    {
      c: 'n8n',
      m: 'The service is receiving too many requests from you',
      a: {ar: 'تجاوزت حد الطلبات (429).', en: 'You hit the rate limit (429).'},
      cs: {ar: 'طلبات كثيرة متتالية من دون راحة.', en: 'Too many requests in a row without a pause.'},
      f: {ar: 'Loop Over Items بدفعات صغيرة + Wait، أو Retry On Fail.', en: 'Loop Over Items in small batches + Wait, or Retry On Fail.'}
    },
    {
      c: 'n8n',
      m: 'The service refused the connection - perhaps it is offline',
      a: {ar: 'لا أحد يستمع على هذا العنوان (ECONNREFUSED).', en: 'Nothing is listening at that address (ECONNREFUSED).'},
      cs: {ar: 'السيرفر متوقف، أو المنفذ خطأ، أو n8n Cloud يحاول الوصول إلى localhost على جهازك.', en: 'The server is down, the port is wrong, or n8n Cloud is trying to reach localhost on your machine.'},
      f: {ar: 'تأكد أن الخدمة تعمل ومتاحة من مكان n8n.', en: 'Make sure the service is running and reachable from where n8n runs.'}
    },
    {
      c: 'n8n',
      m: 'Error 400: redirect_uri_mismatch',
      a: {ar: 'جوجل تخبرك أن عنوان الرجوع غير مطابق.', en: 'Google is telling you the redirect address doesn\'t match.'},
      cs: {ar: 'الـ Redirect URL في Google Cloud مختلف عن الذي يستخدمه n8n.', en: 'The redirect URL in Google Cloud differs from the one n8n uses.'},
      f: {ar: 'انسخ الـ URL بالضبط من نافذة الـ Credential في n8n.', en: 'Copy the URL exactly from the credential window in n8n.'}
    },
    {
      c: 'n8n',
      m: 'Error 403: access_denied (app has not completed the Google verification process)',
      a: {ar: 'التطبيق في وضع تجريبي ولا يُسمح لأحد غيرك.', en: 'The app is in testing mode and no one else is allowed.'},
      cs: {ar: 'حسابك غير مضاف كـ Test user.', en: 'Your account isn\'t added as a Test user.'},
      f: {ar: 'OAuth consent screen ← Test users ← أضف إيميلك.', en: 'OAuth consent screen → Test users → add your email.'}
    },
    {
      c: 'n8n',
      m: 'The requested webhook "GET hello" is not registered.',
      a: {ar: 'الـ Webhook غير مسجّل الآن.', en: 'The webhook isn\'t registered right now.'},
      cs: {ar: 'استخدمت Test URL من دون Execute، أو Production URL والـ Workflow غير مفعّل.', en: 'You used the Test URL without Execute, or the Production URL while the workflow is inactive.'},
      f: {ar: 'اضغط Execute workflow وجرّب فوراً، أو فعّل الـ Workflow.', en: 'Click Execute workflow and try right away, or activate the workflow.'}
    },
    {
      c: 'n8n',
      m: 'Referenced node is unexecuted',
      a: {ar: 'الـ Expression يشير إلى عقدة لم تُشغَّل بعد.', en: 'The expression points to a node that hasn\'t run yet.'},
      cs: {ar: 'تجرّب عقدة من منتصف الـ Workflow من دون تشغيل ما قبلها.', en: 'You\'re testing a node in the middle of the workflow without running the ones before it.'},
      f: {ar: 'شغّل من البداية مرة، أو ثبّت (Pin) بيانات العقدة السابقة.', en: 'Run it from the start once, or pin the previous node\'s data.'}
    },
    {
      c: 'n8n',
      m: 'Referenced node doesn\'t exist',
      a: {ar: 'الـ Expression يشير إلى عقدة اسمها غير موجود.', en: 'The expression points to a node name that doesn\'t exist.'},
      cs: {ar: 'غيّرت اسم العقدة وتركت الاسم القديم في الـ Expression.', en: 'You renamed the node and left the old name in the expression.'},
      f: {ar: 'صحّح الاسم ليطابق اسم العقدة بالضبط.', en: 'Fix the name so it matches the node name exactly.'}
    },
    {
      c: 'n8n',
      m: 'Cannot read properties of undefined (reading \'name\')',
      a: {ar: 'تقرأ حقلاً من شيء غير موجود.', en: 'You\'re reading a field from something that doesn\'t exist.'},
      cs: {ar: 'الحقل الأب فارغ في بعض الـ items، أو المسار خطأ.', en: 'The parent field is empty in some items, or the path is wrong.'},
      f: {ar: 'استخدم `?.` مثل `$json.user?.name` أو تحقق بـ IF قبلها.', en: 'Use `?.` like `$json.user?.name`, or check with an IF first.'}
    },
    {
      c: 'n8n',
      m: 'Code doesn\'t return items properly',
      a: {ar: 'عقدة Code أرجعت شكل بيانات خاطئاً.', en: 'The Code node returned the wrong data shape.'},
      cs: {ar: 'أرجعت object أو نصاً بدل قائمة items.', en: 'It returned an object or a string instead of a list of items.'},
      f: {ar: 'أرجِع دائماً `[{ json: {...} }]`.', en: 'Always return `[{ json: {...} }]`.'}
    },
    {
      c: 'n8n',
      m: 'JSON parameter needs to be valid JSON',
      a: {ar: 'الـ Body مكتوب بشكل JSON خاطئ.', en: 'The body is written as invalid JSON.'},
      cs: {ar: 'فاصلة زائدة أو علامات تنصيص ناقصة أو Expression غير محاط بشكل صحيح.', en: 'An extra comma, missing quotes, or an expression that isn\'t wrapped correctly.'},
      f: {ar: 'الصق الـ JSON في validator، وضع الـ Expression داخل علامات التنصيص للنصوص.', en: 'Paste the JSON into a validator, and put expressions for text values inside quotes.'}
    },
    {
      c: 'Python',
      m: 'SyntaxError: invalid syntax',
      a: {ar: 'صياغة الكود خاطئة.', en: 'The code\'s syntax is wrong.'},
      cs: {ar: 'ينقص `:` أو قوس أو علامة تنصيص.', en: 'A missing `:`, bracket or quote.'},
      f: {ar: 'انظر إلى السطر الذي فوق السطر المذكور أيضاً.', en: 'Look at the line above the one mentioned too.'}
    },
    {
      c: 'Python',
      m: 'IndentationError: unexpected indent',
      a: {ar: 'المسافة البادئة خاطئة.', en: 'The indentation is wrong.'},
      cs: {ar: 'خلط بين spaces وtab أو مسافة زائدة.', en: 'Mixing spaces and tabs, or an extra space.'},
      f: {ar: 'استخدم 4 مسافات بشكل ثابت.', en: 'Use 4 spaces consistently.'}
    },
    {
      c: 'Python',
      m: 'NameError: name \'x\' is not defined',
      a: {ar: 'تستخدم اسماً لم تعرّفه بعد.', en: 'You\'re using a name you haven\'t defined yet.'},
      cs: {ar: 'كتبت الاسم خطأ أو استخدمته قبل تعريفه.', en: 'You misspelled the name or used it before defining it.'},
      f: {ar: 'راجع الإملاء وترتيب الكود.', en: 'Check the spelling and the order of the code.'}
    },
    {
      c: 'Python',
      m: 'TypeError: can only concatenate str (not "int") to str',
      a: {ar: 'تجمع نصاً مع رقم.', en: 'You\'re adding text to a number.'},
      cs: '`"a" + 1`',
      f: {ar: 'حوّل بـ `str()` أو استخدم f-string.', en: 'Convert with `str()` or use an f-string.'}
    },
    {
      c: 'Python',
      m: 'KeyError: \'city\'',
      a: {ar: 'المفتاح غير موجود في القاموس.', en: 'The key isn\'t in the dictionary.'},
      cs: {ar: 'كتبت اسم المفتاح خطأ أو أنه غير موجود في كل العناصر.', en: 'You misspelled the key, or it isn\'t in every element.'},
      f: {ar: 'استخدم `d.get("city")`.', en: 'Use `d.get("city")`.'}
    },
    {
      c: 'Python',
      m: 'IndexError: list index out of range',
      a: {ar: 'رقم فهرس أكبر من طول القائمة.', en: 'The index is larger than the list length.'},
      cs: {ar: 'القائمة أقصر من المتوقع.', en: 'The list is shorter than expected.'},
      f: {ar: 'تأكد من `len()` قبل الوصول إلى العنصر.', en: 'Check `len()` before reaching for the element.'}
    },
    {
      c: 'Python',
      m: 'ModuleNotFoundError: No module named \'requests\'',
      a: {ar: 'الحزمة غير مثبّتة.', en: 'The package isn\'t installed.'},
      cs: {ar: 'نسيت `pip install`، أو تشغّل خارج الـ venv.', en: 'You forgot `pip install`, or you\'re running outside the venv.'},
      f: {ar: 'فعّل الـ venv وثبّت الحزمة.', en: 'Activate the venv and install the package.'}
    },
    {
      c: 'Python',
      m: 'json.decoder.JSONDecodeError: Expecting value: line 1 column 1 (char 0)',
      a: {ar: 'ما تقرؤه ليس JSON صالحاً.', en: 'What you\'re reading isn\'t valid JSON.'},
      cs: {ar: 'الرد فارغ أو HTML بدل JSON.', en: 'The response is empty, or HTML instead of JSON.'},
      f: {ar: 'اطبع `r.text` وانظر إلى ما رجع فعلاً.', en: 'Print `r.text` and see what actually came back.'}
    },
    {
      c: 'JavaScript',
      m: 'TypeError: Cannot read properties of undefined (reading \'x\')',
      a: {ar: 'تقرأ حقلاً من undefined.', en: 'You\'re reading a field from undefined.'},
      cs: {ar: 'الكائن الأب غير موجود.', en: 'The parent object doesn\'t exist.'},
      f: {ar: 'استخدم `?.` أو تحقق قبلها.', en: 'Use `?.` or check it first.'}
    },
    {
      c: 'JavaScript',
      m: 'ReferenceError: x is not defined',
      a: {ar: 'متغيّر غير معرّف.', en: 'An undefined variable.'},
      cs: {ar: 'إملاء خاطئ أو خارج النطاق.', en: 'A typo, or it\'s out of scope.'},
      f: {ar: 'عرّفه بـ `const` قبل الاستخدام.', en: 'Declare it with `const` before using it.'}
    },
    {
      c: 'JavaScript',
      m: 'SyntaxError: Unexpected token',
      a: {ar: 'رمز غير متوقع في الصياغة.', en: 'An unexpected symbol in the syntax.'},
      cs: {ar: 'قوس أو فاصلة ناقصة أو زائدة.', en: 'A missing or extra bracket or comma.'},
      f: {ar: 'راجع الأقواس والفواصل حول السطر.', en: 'Check the brackets and commas around the line.'}
    },
    {
      c: 'JavaScript',
      m: 'Unexpected token \'<\', "<!DOCTYPE "... is not valid JSON',
      a: {ar: 'حاولت تحليل HTML كأنه JSON.', en: 'You tried to parse HTML as if it were JSON.'},
      cs: {ar: 'الـ API أرجع صفحة خطأ HTML.', en: 'The API returned an HTML error page.'},
      f: {ar: 'انظر إلى الـ status والرد الخام قبل `JSON.parse`.', en: 'Check the status and the raw response before `JSON.parse`.'}
    },
    {
      c: 'Git',
      m: 'fatal: not a git repository (or any of the parent directories): .git',
      a: {ar: 'هذا المجلد ليس repo.', en: 'This folder isn\'t a repo.'},
      cs: {ar: 'لم تشغّل `git init` أو أنت في مجلد خاطئ.', en: 'You didn\'t run `git init`, or you\'re in the wrong folder.'},
      f: {ar: '`git init` أو `cd` إلى المجلد الصحيح.', en: '`git init`, or `cd` into the right folder.'}
    },
    {
      c: 'Git',
      m: 'error: failed to push some refs',
      a: {ar: 'الـ push رُفض.', en: 'The push was rejected.'},
      cs: {ar: 'توجد تعديلات على GitHub ليست عندك.', en: 'There are changes on GitHub that you don\'t have.'},
      f: {ar: '`git pull` أولاً ثم `git push`.', en: '`git pull` first, then `git push`.'}
    },
    {
      c: 'Git',
      m: 'remote: Permission denied / Authentication failed',
      a: {ar: 'GitHub رفض الدخول.', en: 'GitHub refused the login.'},
      cs: {ar: 'بيانات الدخول أو الـ token خطأ.', en: 'The login details or token are wrong.'},
      f: {ar: 'استخدم GitHub Desktop أو `gh auth login` أو Personal Access Token.', en: 'Use GitHub Desktop, `gh auth login`, or a Personal Access Token.'}
    },
    {
      c: 'Docker',
      m: 'port is already allocated',
      a: {ar: 'المنفذ مستخدم.', en: 'The port is in use.'},
      cs: {ar: 'نسخة n8n أخرى تعمل على 5678.', en: 'Another n8n is running on 5678.'},
      f: {ar: 'أوقف الأولى (`docker ps` ثم `docker stop`) أو غيّر المنفذ.', en: 'Stop it first (`docker ps` then `docker stop`) or change the port.'}
    },
    {
      c: 'Docker',
      m: 'error during connect: ... dockerDesktopLinuxEngine ... cannot find the file specified',
      a: {ar: 'Docker Desktop لا يعمل.', en: 'Docker Desktop isn\'t running.'},
      cs: {ar: 'البرنامج مغلق أو ما زال يبدأ.', en: 'The app is closed or still starting.'},
      f: {ar: 'افتح Docker Desktop وانتظر حتى يقول Running.', en: 'Open Docker Desktop and wait until it says Running.'}
    },
    {
      c: 'SQL',
      m: 'ERROR: syntax error at or near "..."',
      a: {ar: 'صياغة الاستعلام خاطئة.', en: 'The query syntax is wrong.'},
      cs: {ar: 'فاصلة زائدة أو كلمة مفتاحية خاطئة.', en: 'An extra comma or a wrong keyword.'},
      f: {ar: 'راجع ما قبل المكان المذكور.', en: 'Check what comes just before the reported position.'}
    },
    {
      c: 'SQL',
      m: 'relation "customers" does not exist',
      a: {ar: 'الجدول غير موجود.', en: 'The table doesn\'t exist.'},
      cs: {ar: 'اسم خاطئ أو schema خاطئ أو لم يُنشأ.', en: 'Wrong name, wrong schema, or it was never created.'},
      f: {ar: 'راجع الاسم وشغّل `CREATE TABLE`.', en: 'Check the name and run `CREATE TABLE`.'}
    },
    {
      c: 'SQL',
      m: 'column "x" does not exist',
      a: {ar: 'العمود غير موجود.', en: 'The column doesn\'t exist.'},
      cs: {ar: 'إملاء خاطئ أو حالة أحرف (كبير/صغير).', en: 'A typo or letter case (upper/lower).'},
      f: {ar: 'راجع أسماء الأعمدة في الجدول.', en: 'Check the column names in the table.'}
    }
  ];

  // ---------- library (more entries: content/library/n8n.js) ----------
  var LIBRARY = [
    {
      c: 'n8n',
      t: 'n8n Docs: Data structure',
      url: 'https://docs.n8n.io/data/data-structure/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [1],
      why: {ar: 'الصفحة التي تشرح شكل الـ items والـ json والـ binary. أهم صفحة في التوثيق كله.', en: 'The page that explains the shape of items, json and binary. The most important page in the whole documentation.'},
      read: {ar: 'الصفحة كلها (10 دقائق). قارن الأمثلة بما تراه في Output عندك.', en: 'The whole page (10 minutes). Compare the examples with what you see in your own output.'}
    },
    {
      c: 'n8n',
      t: 'n8n Docs: Expressions',
      url: 'https://docs.n8n.io/code/expressions/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [1, 4],
      why: {ar: 'كيف تكتب Expressions، والمتغيرات الجاهزة مثل $json و$now و$input.', en: 'How to write expressions, and built-in variables like $json, $now and $input.'},
      read: {ar: 'Expressions ← ثم صفحة Built-in methods and variables.', en: 'Expressions → then the Built-in methods and variables page.'}
    },
    {
      c: 'n8n',
      t: 'n8n Course: Level 1',
      url: 'https://docs.n8n.io/courses/level-one/',
      type: {ar: 'كورس رسمي مجاني', en: 'Free official course'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [1, 2, 3],
      why: {ar: 'كورس n8n الرسمي بالنص والصور، وفيه مشروع كامل وشهادة (Badge) إذا أنهيته.', en: 'n8n\'s official course in text and screenshots, with a complete project and a badge when you finish.'},
      read: {ar: 'الفصول 1–4 في اليوم 1 و2، والباقي في اليوم 3.', en: 'Chapters 1–4 on days 1 and 2, and the rest on day 3.'}
    },
    {
      c: 'n8n',
      t: 'n8n Course: Level 2',
      url: 'https://docs.n8n.io/courses/level-two/',
      type: {ar: 'كورس رسمي مجاني', en: 'Free official course'},
      lang: 'EN',
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [4, 5],
      why: {ar: 'البيانات المعقدة، والدمج، ومعالجة الأخطاء، وAutomating a business workflow.', en: 'Complex data, merging, error handling, and automating a business workflow.'},
      read: {ar: 'Understanding data structures و Processing different data types في اليوم 4، وError handling في اليوم 5.', en: 'Understanding data structures and Processing different data types on day 4, and Error handling on day 5.'}
    },
    {
      c: 'n8n',
      t: 'n8n Docs: HTTP Request node',
      url: 'https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [2],
      why: {ar: 'كل إعدادات عقدة HTTP Request: Authentication، وPagination، وImport cURL.', en: 'Every HTTP Request node setting: Authentication, Pagination and Import cURL.'},
      read: {ar: 'Node parameters و Pagination.', en: 'Node parameters and Pagination.'}
    },
    {
      c: 'n8n',
      t: 'n8n Docs: Google credentials',
      url: 'https://docs.n8n.io/integrations/builtin/credentials/google/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [3],
      why: {ar: 'خطوات إعداد OAuth لجوجل خطوة بخطوة، وإذا تعثرت في redirect_uri أو Test users.', en: 'Step-by-step Google OAuth setup, and help if you get stuck on redirect_uri or Test users.'},
      read: {ar: 'OAuth2 single service ← افتحها بجانبك وأنت تقوم بالإعداد.', en: 'OAuth2 single service → keep it open beside you while you set up.'}
    },
    {
      c: 'n8n',
      t: 'n8n Docs: Schedule Trigger',
      url: 'https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [3],
      why: {ar: 'أنواع الجدولة وCron والـ Timezone.', en: 'Schedule types, cron and the time zone.'},
      read: {ar: 'Custom (Cron) و Common issues.', en: 'Custom (Cron) and Common issues.'}
    },
    {
      c: 'n8n',
      t: 'n8n Docs: Code node',
      url: 'https://docs.n8n.io/build/code-in-n8n/using-the-code-node',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [4],
      why: {ar: 'الوضعان، والمكتبات المتاحة، وكيف تُرجع البيانات بشكل صحيح.', en: 'The two modes, the available libraries, and how to return data correctly.'},
      read: {ar: 'الصفحة كلها + Code node cookbook.', en: 'The whole page + the Code node cookbook.'}
    },
    {
      c: 'n8n',
      t: 'n8n Docs: Data transformation functions',
      url: 'https://docs.n8n.io/code/builtin/data-transformation-functions/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [4],
      why: {ar: 'قائمة كاملة بالدوال الجاهزة للنصوص والأرقام والمصفوفات والتواريخ.', en: 'A full list of built-in functions for strings, numbers, arrays and dates.'},
      read: {ar: 'Strings و Arrays أولاً، والباقي مرجع.', en: 'Strings and Arrays first; the rest is reference.'}
    },
    {
      c: 'n8n',
      t: {ar: 'n8n Docs: Luxon (التواريخ)', en: 'n8n Docs: Luxon (dates)'},
      url: 'https://docs.n8n.io/code/cookbook/luxon/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [4],
      why: {ar: 'أمثلة جاهزة للتواريخ داخل n8n.', en: 'Ready-made date examples inside n8n.'},
      read: {ar: 'الصفحة كلها، وجرّب كل مثال في Edit Fields.', en: 'The whole page, and try every example in Edit Fields.'}
    },
    {
      c: 'n8n',
      t: 'n8n Docs: Looping',
      url: 'https://docs.n8n.io/flow-logic/looping/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [5],
      why: {ar: 'متى يكرّر n8n وحده ومتى تحتاج إلى Loop Over Items.', en: 'When n8n loops on its own and when you need Loop Over Items.'},
      read: {ar: 'الصفحة كلها، وخصوصًا Node exceptions.', en: 'The whole page, especially Node exceptions.'}
    },
    {
      c: 'n8n',
      t: 'n8n Docs: Error handling',
      url: 'https://docs.n8n.io/flow-logic/error-handling/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [5],
      why: {ar: 'Error Workflow وError Trigger وما البيانات التي تصلك.', en: 'Error Workflow, Error Trigger and the data you receive.'},
      read: {ar: 'الصفحة كلها.', en: 'The whole page.'}
    },
    {
      c: 'n8n',
      t: 'n8n Docs: Sub-workflows',
      url: 'https://docs.n8n.io/flow-logic/subworkflows/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [5],
      why: {ar: 'كيف تقسّم الـ Workflows وترسل وتستقبل البيانات بينها.', en: 'How to split workflows and pass data between them.'},
      read: {ar: 'Create a sub-workflow و Call a sub-workflow.', en: 'Create a sub-workflow and Call a sub-workflow.'}
    },
    {
      c: 'n8n',
      t: 'n8n Docs: Advanced AI',
      url: 'https://docs.n8n.io/advanced-ai/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [6],
      why: {ar: 'Chains وAgents وMemory وTools وRAG في n8n، مع Tutorial كامل.', en: 'Chains, agents, memory, tools and RAG in n8n, with a complete tutorial.'},
      read: {ar: 'Tutorial: Build an AI workflow ← ثم What is an agent و RAG.', en: 'Tutorial: Build an AI workflow → then What is an agent and RAG.'}
    },
    {
      c: 'n8n',
      t: 'n8n Docs: Docker installation',
      url: 'https://docs.n8n.io/hosting/installation/docker/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [7],
      why: {ar: 'التشغيل الرسمي بـ Docker وDocker Compose.', en: 'The official way to run it with Docker and Docker Compose.'},
      read: {ar: 'Starting n8n و Using with PostgreSQL و Updating.', en: 'Starting n8n, Using with PostgreSQL, and Updating.'}
    },
    {
      c: 'n8n',
      t: 'n8n Docs: Environment variables',
      url: 'https://docs.n8n.io/hosting/configuration/environment-variables/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'متقدم', en: 'Advanced'},
      days: [7],
      why: {ar: 'كل إعدادات n8n في الإنتاج.', en: 'Every n8n setting for production.'},
      read: {ar: 'Deployment و Executions و Timezone. الباقي مرجع وقت الحاجة.', en: 'Deployment, Executions and Timezone. The rest is reference for when you need it.'}
    },
    {
      c: 'n8n',
      t: 'n8n Docs: Webhook node',
      url: 'https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [1],
      why: {ar: 'الفرق بين Test URL وProduction URL، وطرق الرد، والمصادقة على الـ Webhook.', en: 'The difference between the Test URL and Production URL, how to respond, and webhook authentication.'},
      read: {ar: 'Node parameters و Webhook URLs و Respond.', en: 'Node parameters, Webhook URLs and Respond.'}
    },
    {
      c: 'n8n',
      t: 'n8n Docs: Built-in methods and variables',
      url: 'https://docs.n8n.io/build/code-in-n8n/use-built-in-shortcuts',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [1, 4],
      why: {ar: 'كل المتغيرات الجاهزة مثل $json و$input و$node و$execution و$vars في مكان واحد.', en: 'Every built-in variable, like $json, $input, $node, $execution and $vars, in one place.'},
      read: {ar: 'Current node input و Output of other nodes و Date and time.', en: 'Current node input, Output of other nodes, and Date and time.'}
    },
    {
      c: 'n8n',
      t: 'n8n Docs: Splitting with conditionals',
      url: 'https://docs.n8n.io/flow-logic/splitting/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [2],
      why: {ar: 'متى تستخدم IF ومتى Switch، وكيف تتوزع الـ items على المسارات.', en: 'When to use IF and when to use Switch, and how items are routed to branches.'},
      read: {ar: 'الصفحة كلها (10 دقائق).', en: 'The whole page (10 minutes).'}
    },
    {
      c: 'n8n',
      t: 'n8n Docs: Merging data',
      url: 'https://docs.n8n.io/flow-logic/merging/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [2],
      why: {ar: 'أوضاع Merge كلها: Append وCombine by fields وBy position وSQL Query.', en: 'Every Merge mode: Append, Combine by fields, By position and SQL Query.'},
      read: {ar: 'الصفحة كلها، وجرّب كل وضع على بيانات صغيرة.', en: 'The whole page, and try each mode on a small dataset.'}
    },
    {
      c: 'n8n',
      t: 'n8n Docs: Credentials',
      url: 'https://docs.n8n.io/credentials/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [3],
      why: {ar: 'كيف تضيف وتشارك وتحمي الـ Credentials، ومصادقة HTTP العامة.', en: 'How to add, share and protect credentials, plus generic HTTP authentication.'},
      read: {ar: 'Add and edit credentials و Credential sharing.', en: 'Add and edit credentials, and Credential sharing.'}
    },
    {
      c: 'n8n',
      t: 'n8n Docs: Google Sheets node',
      url: 'https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.googlesheets/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [3],
      why: {ar: 'كل عمليات الشيت: Get وAppend وUpdate وAppend or Update وDelete.', en: 'Every sheet operation: Get, Append, Update, Append or Update, and Delete.'},
      read: {ar: 'Operations و Common issues.', en: 'Operations and Common issues.'}
    },
    {
      c: 'n8n',
      t: 'n8n Docs: Telegram node',
      url: 'https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.telegram/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [3],
      why: {ar: 'إرسال الرسائل والصور والأزرار، والمشاكل الشائعة مع الـ Trigger.', en: 'Sending messages, photos and buttons, plus common Trigger issues.'},
      read: {ar: 'Message operations و Common issues.', en: 'Message operations and Common issues.'}
    },
    {
      c: 'n8n',
      t: 'n8n Docs: Gmail node',
      url: 'https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.gmail/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [3],
      why: {ar: 'إرسال وقراءة الإيميلات والـ Labels والـ Drafts.', en: 'Sending and reading emails, labels and drafts.'},
      read: 'Message operations.'
    },
    {
      c: 'n8n',
      t: 'n8n Docs: AI Agent node',
      url: 'https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [6],
      why: {ar: 'إعدادات الـ Agent: System Message والأدوات والـ Memory والـ Output Parser.', en: 'Agent settings: System Message, tools, memory and the Output Parser.'},
      read: {ar: 'Node parameters و Common issues.', en: 'Node parameters and Common issues.'}
    },
    {
      c: 'n8n',
      t: 'n8n Docs: Securing n8n',
      url: 'https://docs.n8n.io/hosting/securing/overview/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'متقدم', en: 'Advanced'},
      days: [7],
      why: {ar: 'SSL والمصادقة وإغلاق ما لا تحتاج إليه قبل أن تفتح n8n على الإنترنت.', en: 'SSL, authentication, and locking down what you don\'t need before exposing n8n to the internet.'},
      read: {ar: 'Set up SSL و Disable the API و Security audit.', en: 'Set up SSL, Disable the API, and Security audit.'}
    },
    {
      c: 'n8n',
      t: 'n8n Public API',
      url: 'https://docs.n8n.io/api/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'متقدم', en: 'Advanced'},
      days: [7],
      why: {ar: 'تتحكم في n8n نفسه بالكود: تجلب الـ Workflows وتشغّلها وتنشئ Backup.', en: 'Control n8n itself with code: fetch workflows, run them and make backups.'},
      read: {ar: 'Authentication و API reference.', en: 'Authentication and API reference.'}
    },
    {
      c: 'n8n',
      t: 'n8n Docs: Keyboard shortcuts',
      url: 'https://docs.n8n.io/keyboard-shortcuts/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [1],
      why: {ar: 'اختصارات لوحة المفاتيح التي تسرّع عملك في المحرر.', en: 'Keyboard shortcuts that speed up your work in the editor.'},
      read: {ar: 'اطبعها أو احفظ أول 10.', en: 'Print them, or memorise the first 10.'}
    },
    {
      c: 'n8n',
      t: 'n8n Release notes',
      url: 'https://docs.n8n.io/release-notes/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'n8n يتحدّث كل أسبوع تقريباً. هنا تعرف ما الذي تغيّر قبل أن تحدّث.', en: 'n8n ships updates almost every week. This is where you see what changed before you upgrade.'},
      read: {ar: 'اقرأ ملخص آخر إصدار قبل أي تحديث للسيرفر.', en: 'Read the summary of the latest release before any server upgrade.'}
    },
    {
      c: 'n8n',
      t: 'n8n Blog',
      url: 'https://blog.n8n.io/',
      type: {ar: 'مقالات', en: 'Articles'},
      lang: 'EN',
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'دروس وحالات استخدام حقيقية من فريق n8n.', en: 'Tutorials and real use cases from the n8n team.'},
      read: {ar: 'مقال في الأسبوع في موضوع تتعلمه.', en: 'One article a week on the topic you\'re learning.'}
    },
    {
      c: 'n8n',
      t: 'n8n YouTube',
      url: 'https://www.youtube.com/@n8n-io',
      type: {ar: 'فيديوهات', en: 'Videos'},
      lang: 'EN',
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'القناة الرسمية: كورسات للمبتدئين والمتقدمين وشرح المميزات الجديدة.', en: 'The official channel: beginner and advanced courses, and walkthroughs of new features.'},
      read: {ar: 'قائمة Beginner Course أولاً.', en: 'The Beginner Course playlist first.'}
    },
    {
      c: 'n8n',
      t: 'n8n on GitHub',
      url: 'https://github.com/n8n-io/n8n',
      type: {ar: 'كود مفتوح', en: 'Open source'},
      lang: 'EN',
      lvl: {ar: 'متقدم', en: 'Advanced'},
      days: [],
      why: {ar: 'كود n8n نفسه، والـ Issues التي فيها حلول لمشاكل كثيرة.', en: 'The n8n source code itself, and Issues with fixes for many problems.'},
      read: {ar: 'ابحث في Issues عن رسالة الخطأ إذا لم تجد في المنتدى حلاً.', en: 'Search Issues for your error message if the forum has no answer.'}
    },
    {
      c: 'n8n',
      t: 'Self-hosted AI Starter Kit',
      url: 'https://github.com/n8n-io/self-hosted-ai-starter-kit',
      type: {ar: 'قالب جاهز', en: 'Ready-made template'},
      lang: 'EN',
      lvl: {ar: 'متقدم', en: 'Advanced'},
      days: [],
      why: {ar: 'Docker Compose رسمي فيه n8n وموديل AI محلي وقاعدة Vector، كله على جهازك.', en: 'An official Docker Compose setup with n8n, a local AI model and a vector database, all on your machine.'},
      read: {ar: 'README وجرّبه بعد أن تنهي أسبوع Docker.', en: 'The README; try it after you finish the Docker week.'}
    },
    {
      c: 'n8n',
      t: 'n8n Workflow Templates',
      url: 'https://n8n.io/workflows/',
      type: {ar: 'مكتبة أمثلة', en: 'Example library'},
      lang: 'EN',
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [2, 6, 7],
      why: {ar: 'آلاف الـ Workflows الجاهزة. أفضل طريقة تتعلم بها كيف يبني المحترفون.', en: 'Thousands of ready-made workflows. The best way to learn how professionals build.'},
      read: {ar: 'كل يوم: افتح Template واحداً في موضوع اليوم نفسه، واستورده، واقرأ كل عقدة فيه.', en: 'Every day: open one template on the day\'s topic, import it, and read every node in it.'}
    },
    {
      c: 'n8n',
      t: 'n8n Community Forum',
      url: 'https://community.n8n.io/',
      type: {ar: 'منتدى', en: 'Forum'},
      lang: 'EN',
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'أي خطأ ستقابله غالباً سأل عنه أحد قبلك.', en: 'Whatever error you hit, someone has probably asked about it before.'},
      read: {ar: 'الصق رسالة الخطأ بالإنجليزية كاملة في البحث.', en: 'Paste the full English error message into the search.'}
    },
    {
      c: 'JavaScript',
      t: 'Eloquent JavaScript',
      url: 'https://eloquentjavascript.net/',
      type: {ar: 'كتاب مجاني', en: 'Free book'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [4],
      why: {ar: 'من أشهر كتب JavaScript، ومتاح كاملاً أونلاين مجاناً من المؤلف.', en: 'One of the best-known JavaScript books, available in full online for free from the author.'},
      read: {ar: 'الفصول 1–5: القيم، والدوال، وData Structures، وHigher-order functions (map/filter/reduce).', en: 'Chapters 1–5: values, functions, data structures and higher-order functions (map/filter/reduce).'}
    },
    {
      c: 'JavaScript',
      t: 'The Modern JavaScript Tutorial',
      url: 'https://javascript.info/',
      type: {ar: 'كتاب تفاعلي مجاني', en: 'Free interactive book'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ → متقدم', en: 'Beginner → advanced'},
      days: [4],
      why: {ar: 'شرح منظم جداً بأمثلة وتمارين بعد كل درس.', en: 'Very well-organized explanations with examples and exercises after every lesson.'},
      read: {ar: 'Part 1: الفصول 2 و4 و5 (Fundamentals، Objects، Data types). وابدأ بصفحة Array methods.', en: 'Part 1: chapters 2, 4 and 5 (Fundamentals, Objects, Data types). Start with the Array methods page.'}
    },
    {
      c: 'JavaScript',
      t: 'javascript.info: Array methods',
      url: 'https://javascript.info/array-methods',
      type: {ar: 'درس', en: 'Lesson'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [4],
      why: {ar: 'map وfilter وreduce وsort وfind بالتفصيل، وهي 80% من عمل Code node.', en: 'map, filter, reduce, sort and find in detail — 80% of Code node work.'},
      read: {ar: 'الصفحة كلها + التمارين في الآخر.', en: 'The whole page + the exercises at the end.'}
    },
    {
      c: 'JavaScript',
      t: 'MDN JavaScript Guide',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'المرجع الأدق لأي دالة أو مفهوم في JavaScript.', en: 'The most accurate reference for any JavaScript function or concept.'},
      read: {ar: 'مرجع: ابحث فيه عن أي دالة لا تفهمها.', en: 'Reference: look up any function you don\'t understand.'}
    },
    {
      c: 'JavaScript',
      t: 'You Don\'t Know JS Yet',
      url: 'https://github.com/getify/You-Dont-Know-JS',
      type: {ar: 'سلسلة كتب مجانية', en: 'Free book series'},
      lang: 'EN',
      lvl: {ar: 'متقدم', en: 'Advanced'},
      days: [],
      why: {ar: 'عندما تريد أن تفهم JavaScript من الداخل: scope وclosures والـ objects.', en: 'For when you want to understand JavaScript from the inside: scope, closures and objects.'},
      read: {ar: 'بعد الـ 12 أسبوع: Get Started ← Scope & Closures.', en: 'After the 12 weeks: Get Started → Scope & Closures.'}
    },
    {
      c: 'JavaScript',
      t: 'MDN JavaScript Reference',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference',
      type: {ar: 'مرجع رسمي', en: 'Official reference'},
      lang: 'EN',
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [4],
      why: {ar: 'صفحة لكل دالة: Array وString وObject وDate وJSON، بأمثلة تجرّبها.', en: 'A page for every function: Array, String, Object, Date and JSON, with examples to try.'},
      read: {ar: 'Standard built-in objects ← Array و String.', en: 'Standard built-in objects → Array and String.'}
    },
    {
      c: 'JavaScript',
      t: 'Luxon Docs',
      url: 'https://moment.github.io/luxon/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [4],
      why: {ar: 'مكتبة التواريخ التي يستخدمها n8n في $now و$today.', en: 'The date library n8n uses for $now and $today.'},
      read: {ar: 'A quick tour و Formatting.', en: 'A quick tour and Formatting.'}
    },
    {
      c: 'JavaScript',
      t: 'freeCodeCamp Curriculum',
      url: 'https://www.freecodecamp.org/learn/',
      type: {ar: 'كورس تفاعلي مجاني', en: 'Free interactive course'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'آلاف التمارين الصغيرة في JavaScript وPython، وشهادات مجانية.', en: 'Thousands of small exercises in JavaScript and Python, with free certifications.'},
      read: {ar: 'JavaScript Algorithms and Data Structures: جزء Basic JavaScript.', en: 'JavaScript Algorithms and Data Structures: the Basic JavaScript part.'}
    },
    {
      c: 'JavaScript',
      t: 'Exercism: JavaScript',
      url: 'https://exercism.org/tracks/javascript',
      type: {ar: 'تمارين مجانية', en: 'Free exercises'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'تمارين تُصحَّح آلياً، ويمكنك طلب مراجعة من مرشد متطوع.', en: 'Auto-graded exercises, and you can ask a volunteer mentor for a review.'},
      read: {ar: 'تمرين أو اثنان في اليوم بعد الأسبوع المكثّف.', en: 'One or two exercises a day after the intensive week.'}
    },
    {
      c: 'Python',
      t: 'Automate the Boring Stuff with Python',
      url: 'https://automatetheboringstuff.com/',
      type: {ar: 'كتاب مجاني', en: 'Free book'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'كتاب أتمتة بـ Python، أي عقلية n8n نفسها لكن بالكود. متاح كاملاً أونلاين.', en: 'A book about automation with Python — the same mindset as n8n, but in code. Available in full online.'},
      read: {ar: 'الفصول 1–6 (الأساسيات) في الأسبوع 3–4 من خطة الـ 12، و«Web Scraping» و«JSON/CSV» في الأسبوع 7.', en: 'Chapters 1–6 (the basics) in weeks 3–4 of the 12-week plan, and “Web Scraping” and “JSON/CSV” in week 7.'}
    },
    {
      c: 'Python',
      t: 'Python for Everybody',
      url: 'https://www.py4e.com/book',
      type: {ar: 'كتاب + كورس مجاني', en: 'Free book + course'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'كتاب وفيديوهات Dr. Chuck، ومناسب جداً إذا كانت أول لغة لك.', en: 'Dr. Chuck\'s book and videos — a great fit if this is your first language.'},
      read: {ar: 'الفصول 1–10، ثم 12 (Networked programs) و13 (Web services / JSON).', en: 'Chapters 1–10, then 12 (Networked programs) and 13 (Web services / JSON).'}
    },
    {
      c: 'Python',
      t: 'Think Python (3rd edition)',
      url: 'https://greenteapress.com/wp/think-python-3rd-edition/',
      type: {ar: 'كتاب مجاني', en: 'Free book'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'يعلّمك أن تفكر مثل المبرمج لا أن تحفظ Syntax فقط.', en: 'Teaches you to think like a programmer, not just memorize syntax.'},
      read: {ar: 'الفصول 1–11 على مدار أسابيع Python في الخطة.', en: 'Chapters 1–11 across the Python weeks of the plan.'}
    },
    {
      c: 'Python',
      t: {ar: 'The Python Tutorial (الرسمي)', en: 'The Python Tutorial (official)'},
      url: 'https://docs.python.org/3/tutorial/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'التوثيق الرسمي، ومختصر ودقيق.', en: 'The official docs — concise and precise.'},
      read: {ar: 'الأقسام 3–8 و10 (Standard Library).', en: 'Sections 3–8 and 10 (Standard Library).'}
    },
    {
      c: 'Python',
      t: 'CS50P: Introduction to Programming with Python',
      url: 'https://cs50.harvard.edu/python/',
      type: {ar: 'كورس مجاني', en: 'Free course'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'كورس هارفارد المجاني لـ Python بفيديوهات ومسائل وشهادة مجانية.', en: 'Harvard\'s free Python course, with videos, problem sets and a free certificate.'},
      read: {ar: 'محاضرة في الأسبوع مع أسابيع Python في الخطة.', en: 'One lecture a week alongside the Python weeks of the plan.'}
    },
    {
      c: 'Python',
      t: 'A Byte of Python',
      url: 'https://python.swaroopch.com/',
      type: {ar: 'كتاب مجاني', en: 'Free book'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'كتاب قصير وبسيط جداً، مناسب إذا أردت إنهاء الأساسيات بسرعة.', en: 'A short, very simple book — good if you want to get through the basics fast.'},
      read: {ar: 'من Basics حتى Data Structures.', en: 'From Basics to Data Structures.'}
    },
    {
      c: 'Python',
      t: 'Beyond the Basic Stuff with Python',
      url: 'https://inventwithpython.com/beyond/',
      type: {ar: 'كتاب مجاني', en: 'Free book'},
      lang: 'EN',
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'الخطوة بعد Automate the Boring Stuff: كود نظيف، وأخطاء شائعة، وأدوات.', en: 'The step after Automate the Boring Stuff: clean code, common mistakes and tools.'},
      read: {ar: 'بعد الـ 12 أسبوع: Code formatting و Common Python gotchas.', en: 'After the 12 weeks: Code formatting and Common Python gotchas.'}
    },
    {
      c: 'Python',
      t: 'Python Standard Library',
      url: 'https://docs.python.org/3/library/',
      type: {ar: 'مرجع رسمي', en: 'Official reference'},
      lang: 'EN',
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'مرجع كل المكتبات التي تأتي مع Python: json وcsv وdatetime وre وpathlib.', en: 'Reference for every library that ships with Python: json, csv, datetime, re and pathlib.'},
      read: {ar: 'json و csv و datetime وقت الحاجة.', en: 'json, csv and datetime when you need them.'}
    },
    {
      c: 'Python',
      t: 'Requests Docs',
      url: 'https://requests.readthedocs.io/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'أشهر مكتبة Python لاستدعاء الـ APIs، وهي ما تفعله HTTP Request في n8n.', en: 'The most popular Python library for calling APIs — the same thing HTTP Request does in n8n.'},
      read: {ar: 'Quickstart (20 دقيقة).', en: 'Quickstart (20 minutes).'}
    },
    {
      c: 'Python',
      t: 'Real Python',
      url: 'https://realpython.com/',
      type: {ar: 'مقالات', en: 'Articles'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ → متقدم', en: 'Beginner → advanced'},
      days: [],
      why: {ar: 'مقالات ودروس Python مفصلة لكل موضوع تقريبًا.', en: 'Detailed Python articles and tutorials on almost every topic.'},
      read: {ar: 'ابحث عن الموضوع الذي تتعلمه (مثلاً: python requests).', en: 'Search for the topic you\'re learning (e.g. python requests).'}
    },
    {
      c: 'Python',
      t: 'Exercism: Python',
      url: 'https://exercism.org/tracks/python',
      type: {ar: 'تمارين مجانية', en: 'Free exercises'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'تمارين Python تُصحَّح آلياً مع مراجعة من مرشدين.', en: 'Auto-graded Python exercises with mentor reviews.'},
      read: {ar: 'تمرين في اليوم في أسابيع Python.', en: 'One exercise a day during the Python weeks.'}
    },
    {
      c: {ar: 'HTTP وJSON', en: 'HTTP & JSON'},
      t: 'MDN: An overview of HTTP',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview',
      type: {ar: 'توثيق', en: 'Documentation'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [2],
      why: {ar: 'أوضح شرح لكيفية عمل الطلب والرد.', en: 'The clearest explanation of how requests and responses work.'},
      read: {ar: 'الصفحة كلها (15 دقيقة).', en: 'The whole page (15 minutes).'}
    },
    {
      c: {ar: 'HTTP وJSON', en: 'HTTP & JSON'},
      t: 'MDN: HTTP status codes',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status',
      type: {ar: 'مرجع', en: 'Reference'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [2],
      why: {ar: 'معنى كل status code.', en: 'What every status code means.'},
      read: {ar: 'اقرأ 2xx و4xx جيداً، والباقي مرجع.', en: 'Read 2xx and 4xx carefully; the rest is reference.'}
    },
    {
      c: {ar: 'HTTP وJSON', en: 'HTTP & JSON'},
      t: 'JSON.org',
      url: 'https://www.json.org/json-en.html',
      type: {ar: 'مواصفة رسمية', en: 'Official specification'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [1],
      why: {ar: 'الصفحة الرسمية لصيغة JSON بالرسومات.', en: 'The official JSON page, with diagrams.'},
      read: {ar: 'الرسومات فقط (5 دقائق)، وستفهم لماذا يرفض JSON الفاصلة الزائدة.', en: 'Just the diagrams (5 minutes) — you\'ll see why JSON rejects a trailing comma.'}
    },
    {
      c: {ar: 'HTTP وJSON', en: 'HTTP & JSON'},
      t: 'crontab.guru',
      url: 'https://crontab.guru/',
      type: {ar: 'أداة', en: 'Tool'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [3],
      why: {ar: 'تكتب Cron فيشرحه لك بالإنجليزية مباشرة.', en: 'Type a cron expression and it explains it in plain English right away.'},
      read: {ar: 'جرّب فيه كل الـ Cron الموجود في اليوم 3.', en: 'Try every cron from day 3 in it.'}
    },
    {
      c: {ar: 'HTTP وJSON', en: 'HTTP & JSON'},
      t: 'MDN: Structuring content with HTML',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content',
      type: {ar: 'كورس مجاني', en: 'Free course'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'أساس HTML من أجل الـ Scraping وإيميلات HTML.', en: 'HTML basics for scraping and HTML emails.'},
      read: {ar: 'الوحدات الأولى حتى Lists وLinks.', en: 'The first modules, up to Lists and Links.'}
    },
    {
      c: {ar: 'HTTP وJSON', en: 'HTTP & JSON'},
      t: 'CSS Diner',
      url: 'https://flukeout.github.io/',
      type: {ar: 'لعبة تعليمية', en: 'Learning game'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'تتعلم CSS selectors وأنت تلعب، ومفيدة لعقدة HTML.', en: 'Learn CSS selectors while you play — handy for the HTML node.'},
      read: {ar: 'المراحل 1–20.', en: 'Levels 1–20.'}
    },
    {
      c: {ar: 'HTTP وJSON', en: 'HTTP & JSON'},
      t: 'MDN: HTTP request methods',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods',
      type: {ar: 'مرجع', en: 'Reference'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [2],
      why: {ar: 'GET وPOST وPUT وPATCH وDELETE: ما يفعله كل واحد.', en: 'GET, POST, PUT, PATCH and DELETE: what each one does.'},
      read: {ar: 'الصفحة الرئيسية + GET و POST.', en: 'The main page + GET and POST.'}
    },
    {
      c: {ar: 'HTTP وJSON', en: 'HTTP & JSON'},
      t: 'Postman Learning Center',
      url: 'https://learning.postman.com/',
      type: {ar: 'توثيق ودروس', en: 'Docs and tutorials'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [2],
      why: {ar: 'تجرّب أي API قبل أن تبنيه في n8n، وتفهم المصادقة والـ Headers.', en: 'Try any API before you build it in n8n, and understand auth and headers.'},
      read: 'Getting started ← Sending your first request.'
    },
    {
      c: {ar: 'HTTP وJSON', en: 'HTTP & JSON'},
      t: 'Everything curl',
      url: 'https://everything.curl.dev/',
      type: {ar: 'كتاب مجاني', en: 'Free book'},
      lang: 'EN',
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [2],
      why: {ar: 'الكتاب الرسمي لـ curl من مؤلفه. مفيد لأن n8n يستورد أوامر cURL.', en: 'The official curl book by its author. Useful because n8n imports cURL commands.'},
      read: {ar: 'HTTP with curl ← Method و Post و Headers.', en: 'HTTP with curl → Method, Post and Headers.'}
    },
    {
      c: {ar: 'HTTP وJSON', en: 'HTTP & JSON'},
      t: 'JSONPlaceholder',
      url: 'https://jsonplaceholder.typicode.com/',
      type: {ar: 'API تجريبي', en: 'Test API'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [2],
      why: {ar: 'API مجاني ببيانات وهمية تتدرب عليه من دون تسجيل.', en: 'A free API with fake data to practise on, no sign-up needed.'},
      read: {ar: 'Resources و Routes: جرّب كل واحد في HTTP Request.', en: 'Resources and Routes: try each one in HTTP Request.'}
    },
    {
      c: {ar: 'HTTP وJSON', en: 'HTTP & JSON'},
      t: 'httpbin',
      url: 'https://httpbin.org/',
      type: {ar: 'API تجريبي', en: 'Test API'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [2, 5],
      why: {ar: 'يعيد إليك الطلب الذي أرسلته كما هو، ويُرجع أي status code تطلبه لتجرّب الأخطاء.', en: 'Echoes back the request you sent, and returns any status code you ask for so you can test errors.'},
      read: {ar: '/anything و /status/500 و /delay/5.', en: '/anything, /status/500 and /delay/5.'}
    },
    {
      c: {ar: 'HTTP وJSON', en: 'HTTP & JSON'},
      t: 'Webhook.site',
      url: 'https://webhook.site/',
      type: {ar: 'أداة', en: 'Tool'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [1],
      why: {ar: 'رابط مؤقت يستقبل أي طلب ويعرض لك محتواه. ممتاز لتختبر به ما يرسله n8n.', en: 'A temporary URL that captures any request and shows its contents. Great for testing what n8n sends.'},
      read: {ar: 'افتحه وأرسل إليه من HTTP Request وانظر إلى الـ Body والـ Headers.', en: 'Open it, send to it from HTTP Request, and look at the body and headers.'}
    },
    {
      c: {ar: 'HTTP وJSON', en: 'HTTP & JSON'},
      t: 'Public APIs',
      url: 'https://github.com/public-apis/public-apis',
      type: {ar: 'قائمة مجانية', en: 'Free list'},
      lang: 'EN',
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [2],
      why: {ar: 'مئات الـ APIs المجانية مقسمة حسب الموضوع، لتجد بيانات لمشاريعك.', en: 'Hundreds of free APIs grouped by topic, so you can find data for your projects.'},
      read: {ar: 'اختر API من غير Auth وابنِ عليه Workflow.', en: 'Pick an API with no auth and build a workflow on it.'}
    },
    {
      c: {ar: 'HTTP وJSON', en: 'HTTP & JSON'},
      t: 'JSONLint',
      url: 'https://jsonlint.com/',
      type: {ar: 'أداة', en: 'Tool'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [1],
      why: {ar: 'يخبرك أين الخطأ بالضبط في JSON.', en: 'Tells you exactly where the mistake in your JSON is.'},
      read: {ar: 'الصق أي JSON لا يعمل وانظر إلى السطر الذي فيه المشكلة.', en: 'Paste any broken JSON and see the line with the problem.'}
    },
    {
      c: 'SQL',
      t: 'SQLBolt',
      url: 'https://sqlbolt.com/',
      type: {ar: 'دروس تفاعلية', en: 'Interactive lessons'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'تكتب SQL في المتصفح وترى النتيجة مباشرة.', en: 'Write SQL in the browser and see the result instantly.'},
      read: {ar: 'الدروس 1–12 في الأسبوع 8 من الخطة.', en: 'Lessons 1–12 in week 8 of the plan.'}
    },
    {
      c: 'SQL',
      t: 'Select Star SQL',
      url: 'https://selectstarsql.com/',
      type: {ar: 'كتاب تفاعلي مجاني', en: 'Free interactive book'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'كتاب SQL كامل على بيانات حقيقية، وتحل داخل الصفحة.', en: 'A full SQL book on real data, where you solve exercises right in the page.'},
      read: {ar: 'بعد SQLBolt، الكتاب كله.', en: 'After SQLBolt, the whole book.'}
    },
    {
      c: 'SQL',
      t: {ar: 'PostgreSQL Tutorial (الرسمي)', en: 'PostgreSQL Tutorial (official)'},
      url: 'https://www.postgresql.org/docs/current/tutorial.html',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'Postgres هي القاعدة التي يستخدمها n8n في الإنتاج، وستتعامل معها كثيراً.', en: 'Postgres is the database n8n uses in production, and you\'ll work with it a lot.'},
      read: {ar: 'Part I: The SQL Language (الفصول 2 و3).', en: 'Part I: The SQL Language (chapters 2 and 3).'}
    },
    {
      c: 'SQL',
      t: 'SQLZoo',
      url: 'https://sqlzoo.net/',
      type: {ar: 'دروس تفاعلية', en: 'Interactive lessons'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'تمارين SQL متدرجة على بيانات حقيقية، وفيها JOIN كثير.', en: 'Graded SQL exercises on real data, with lots of JOINs.'},
      read: {ar: 'SELECT basics حتى JOIN.', en: 'SELECT basics through JOIN.'}
    },
    {
      c: 'SQL',
      t: 'PostgreSQL Exercises',
      url: 'https://pgexercises.com/',
      type: {ar: 'تمارين مجانية', en: 'Free exercises'},
      lang: 'EN',
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'تمارين على Postgres تحديداً، من البسيط إلى الـ Aggregates والـ Window functions.', en: 'Exercises on Postgres specifically, from simple queries to aggregates and window functions.'},
      read: 'Simple SQL Queries ← Joins ← Aggregation.'
    },
    {
      c: {ar: 'Git وLinux', en: 'Git & Linux'},
      t: 'Pro Git',
      url: 'https://git-scm.com/book/en/v2',
      type: {ar: 'كتاب مجاني', en: 'Free book'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ → متقدم', en: 'Beginner → advanced'},
      days: [],
      why: {ar: 'الكتاب الرسمي لـ Git، ومتاح مجاناً على موقع Git.', en: 'The official Git book, free on the Git website.'},
      read: {ar: 'الفصول 1–3 (Getting Started، Basics، Branching) في الأسبوع 1 من الخطة.', en: 'Chapters 1–3 (Getting Started, Basics, Branching) in week 1 of the plan.'}
    },
    {
      c: {ar: 'Git وLinux', en: 'Git & Linux'},
      t: 'Learn Git Branching',
      url: 'https://learngitbranching.js.org/',
      type: {ar: 'تفاعلي', en: 'Interactive'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'تتعلم Git بالرسم وأنت تكتب الأوامر.', en: 'Learn Git visually while you type the commands.'},
      read: {ar: 'Main: Introduction Sequence كلها.', en: 'Main: the whole Introduction Sequence.'}
    },
    {
      c: {ar: 'Git وLinux', en: 'Git & Linux'},
      t: 'The Linux Command Line',
      url: 'https://linuxcommand.org/tlcl.php',
      type: {ar: 'كتاب مجاني (PDF)', en: 'Free book (PDF)'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [7],
      why: {ar: 'مرجع أوامر لينكس، وستحتاج إليه عندما تستضيف n8n على VPS.', en: 'A reference for Linux commands — you\'ll need it when you host n8n on a VPS.'},
      read: {ar: 'Part 1 (الفصول 1–10) قبل أن تدخل أي سيرفر.', en: 'Part 1 (chapters 1–10) before you log in to any server.'}
    },
    {
      c: {ar: 'Git وLinux', en: 'Git & Linux'},
      t: 'GitHub Skills',
      url: 'https://skills.github.com/',
      type: {ar: 'كورسات تفاعلية مجانية', en: 'Free interactive courses'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'كورسات GitHub الرسمية داخل repo حقيقي: أول repo وPull Request وMarkdown وGitHub Pages.', en: 'GitHub\'s official courses inside a real repo: your first repo, pull requests, Markdown and GitHub Pages.'},
      read: 'Introduction to GitHub ← Communicate using Markdown.'
    },
    {
      c: {ar: 'Git وLinux', en: 'Git & Linux'},
      t: 'GitHub Docs: Get started',
      url: 'https://docs.github.com/en/get-started',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'التوثيق الرسمي لـ GitHub: الحساب والـ repos والمصادقة.', en: 'GitHub\'s official docs: your account, repos and authentication.'},
      read: 'Quickstart ← Hello World.'
    },
    {
      c: {ar: 'Git وLinux', en: 'Git & Linux'},
      t: 'Oh Shit, Git!?!',
      url: 'https://ohshitgit.com/',
      type: {ar: 'دليل', en: 'Guide'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'حلول سريعة لأشهر الأخطاء في Git (commit خطأ، branch خطأ، وهكذا).', en: 'Quick fixes for the most common Git mistakes (wrong commit, wrong branch, and so on).'},
      read: {ar: 'اقرأها مرة، وارجع إليها وقت المشكلة.', en: 'Read it once, and come back when something goes wrong.'}
    },
    {
      c: {ar: 'Git وLinux', en: 'Git & Linux'},
      t: 'PowerShell 101 (Microsoft Learn)',
      url: 'https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/00-introduction',
      type: {ar: 'كتاب رسمي مجاني', en: 'Free official book'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'كتاب Microsoft الرسمي لـ PowerShell، الطرفية التي على ويندوز.', en: 'Microsoft\'s official PowerShell book — the terminal on Windows.'},
      read: {ar: 'الفصول 1–3.', en: 'Chapters 1–3.'}
    },
    {
      c: {ar: 'Git وLinux', en: 'Git & Linux'},
      t: 'Linux Journey',
      url: 'https://linuxjourney.com/',
      type: {ar: 'دروس مجانية', en: 'Free lessons'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [7],
      why: {ar: 'دروس لينكس قصيرة ومرتبة بتمارين.', en: 'Short, well-ordered Linux lessons with exercises.'},
      read: {ar: 'Grasshopper: Command Line و Text-Fu.', en: 'Grasshopper: Command Line and Text-Fu.'}
    },
    {
      c: {ar: 'Git وLinux', en: 'Git & Linux'},
      t: 'explainshell',
      url: 'https://explainshell.com/',
      type: {ar: 'أداة', en: 'Tool'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [7],
      why: {ar: 'تلصق أي أمر لينكس فيشرح لك كل جزء فيه.', en: 'Paste any Linux command and it explains every part of it.'},
      read: {ar: 'جرّب فيه أي أمر Docker أو لينكس قبل أن تشغّله على السيرفر.', en: 'Try any Docker or Linux command in it before you run it on the server.'}
    },
    {
      c: 'Docker',
      t: 'Docker for Beginners (Docker Curriculum)',
      url: 'https://docker-curriculum.com/',
      type: {ar: 'دليل مجاني', en: 'Free guide'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [7],
      why: {ar: 'شرح Docker من الصفر بمثال عملي.', en: 'Docker from zero with a hands-on example.'},
      read: {ar: 'Introduction و Getting Started و Docker Compose.', en: 'Introduction, Getting Started and Docker Compose.'}
    },
    {
      c: 'Docker',
      t: 'Docker Docs: Get started',
      url: 'https://docs.docker.com/get-started/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [7],
      why: {ar: 'التوثيق الرسمي: images وcontainers وvolumes.', en: 'The official docs: images, containers and volumes.'},
      read: 'Docker concepts: The basics.'
    },
    {
      c: 'Docker',
      t: 'Docker Compose Docs',
      url: 'https://docs.docker.com/compose/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [7],
      why: {ar: 'ملف docker-compose.yml بالتفصيل: services وvolumes وnetworks وenv.', en: 'The docker-compose.yml file in detail: services, volumes, networks and env.'},
      read: {ar: 'How Compose works و Quickstart.', en: 'How Compose works and Quickstart.'}
    },
    {
      c: 'Docker',
      t: 'Play with Docker',
      url: 'https://labs.play-with-docker.com/',
      type: {ar: 'معمل أونلاين', en: 'Online lab'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [7],
      why: {ar: 'سيرفر Docker مجاني في المتصفح لمدة 4 ساعات، تجرّب من دون أن تثبّت شيئاً.', en: 'A free Docker server in your browser for 4 hours — try things without installing anything.'},
      read: {ar: 'أنشئ Instance وشغّل n8n بأمر docker run.', en: 'Create an instance and start n8n with docker run.'}
    },
    {
      c: 'Docker',
      t: 'Caddy Docs',
      url: 'https://caddyserver.com/docs/',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [7],
      why: {ar: 'أسهل Reverse Proxy يُعدّ HTTPS وحده أمام n8n على الـ VPS.', en: 'The easiest reverse proxy; it sets up HTTPS for n8n on your VPS automatically.'},
      read: 'Getting Started ← Reverse proxy quick-start.'
    },
    {
      c: 'Regex',
      t: 'RegexOne',
      url: 'https://regexone.com/',
      type: {ar: 'دروس تفاعلية', en: 'Interactive lessons'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [4],
      why: {ar: 'Regex خطوة بخطوة بتمارين.', en: 'Regex step by step, with exercises.'},
      read: {ar: 'الدروس 1–10 (ساعة واحدة).', en: 'Lessons 1–10 (one hour).'}
    },
    {
      c: 'Regex',
      t: 'regex101',
      url: 'https://regex101.com/',
      type: {ar: 'أداة', en: 'Tool'},
      lang: 'EN',
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [4],
      why: {ar: 'تجرّب أي نمط فيشرح لك كل جزء فيه.', en: 'Try any pattern and it explains every part of it.'},
      read: {ar: 'اختر Flavor = ECMAScript (JavaScript) ليطابق n8n.', en: 'Choose Flavor = ECMAScript (JavaScript) so it matches n8n.'}
    },
    {
      c: 'Regex',
      t: 'Regular-Expressions.info',
      url: 'https://www.regular-expressions.info/',
      type: {ar: 'مرجع', en: 'Reference'},
      lang: 'EN',
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'أشمل مرجع Regex مجاني.', en: 'The most complete free Regex reference.'},
      read: {ar: 'Quick Start ← ثم مرجع.', en: 'Quick Start → then use it as a reference.'}
    },
    {
      c: 'Regex',
      t: 'MDN: Regular expressions',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions',
      type: {ar: 'توثيق', en: 'Documentation'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [4],
      why: {ar: 'Regex في JavaScript تحديداً، وهو ما تكتبه في Code node والـ Expressions.', en: 'Regex in JavaScript specifically — the same thing you write in the Code node and expressions.'},
      read: {ar: 'Writing a regular expression pattern و Using regular expressions.', en: 'Writing a regular expression pattern and Using regular expressions.'}
    },
    {
      c: 'Regex',
      t: 'Python Regex HOWTO',
      url: 'https://docs.python.org/3/howto/regex.html',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'Regex في Python بمكتبة re.', en: 'Regex in Python with the re module.'},
      read: {ar: 'Simple Patterns و Using Regular Expressions.', en: 'Simple Patterns and Using Regular Expressions.'}
    },
    {
      c: 'AI',
      t: 'Anthropic: Prompt engineering',
      url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [6],
      why: {ar: 'قواعد كتابة Prompt واضح: الدور، والأمثلة، وشكل الرد.', en: 'The rules for writing a clear prompt: role, examples and reply format.'},
      read: {ar: 'Be clear and direct و Use examples و Prefill / structured output.', en: 'Be clear and direct, Use examples, and Prefill / structured output.'}
    },
    {
      c: 'AI',
      t: 'Prompt Engineering Interactive Tutorial',
      url: 'https://github.com/anthropics/prompt-eng-interactive-tutorial',
      type: {ar: 'كورس مجاني', en: 'Free course'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [6],
      why: {ar: 'كورس Prompting عملي من Anthropic بتمارين.', en: 'A hands-on prompting course from Anthropic, with exercises.'},
      read: {ar: 'الفصول 1–6 في اليوم 6، والباقي بعد الأسبوع.', en: 'Chapters 1–6 on day 6, and the rest after the week.'}
    },
    {
      c: 'AI',
      t: 'Anthropic Courses',
      url: 'https://github.com/anthropics/courses',
      type: {ar: 'كورسات مجانية', en: 'Free courses'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [6],
      why: {ar: 'كورسات Anthropic الرسمية: أساسيات الـ API، والـ Prompting، والـ Tool use.', en: 'Anthropic\'s official courses: API fundamentals, prompting and tool use.'},
      read: 'Anthropic API fundamentals ← Tool use.'
    },
    {
      c: 'AI',
      t: 'OpenAI: Prompt engineering guide',
      url: 'https://platform.openai.com/docs/guides/prompt-engineering',
      type: {ar: 'توثيق رسمي', en: 'Official docs'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [6],
      why: {ar: 'نصائح Prompting من OpenAI، ومفيدة إذا كنت تستخدم موديلات OpenAI في n8n.', en: 'Prompting tips from OpenAI, useful if you use OpenAI models in n8n.'},
      read: {ar: 'الصفحة كلها.', en: 'The whole page.'}
    },
    {
      c: 'AI',
      t: 'Prompt Engineering Guide',
      url: 'https://www.promptingguide.ai/',
      type: {ar: 'دليل مجاني', en: 'Free guide'},
      lang: 'EN',
      lvl: {ar: 'مبتدئ → متقدم', en: 'Beginner → advanced'},
      days: [6],
      why: {ar: 'دليل مجتمعي شامل لكل تقنيات الـ Prompting والـ Agents والـ RAG.', en: 'A comprehensive community guide to prompting techniques, agents and RAG.'},
      read: {ar: 'Introduction و Prompting Techniques.', en: 'Introduction and Prompting Techniques.'}
    },
    {
      c: 'AI',
      t: 'Hugging Face LLM Course',
      url: 'https://huggingface.co/learn/llm-course',
      type: {ar: 'كورس مجاني', en: 'Free course'},
      lang: 'EN',
      lvl: {ar: 'متوسط → متقدم', en: 'Intermediate → Advanced'},
      days: [],
      why: {ar: 'إذا أحببت أن تفهم الموديلات من الداخل: Transformers وTokenizers والـ Fine-tuning.', en: 'If you want to understand models from the inside: Transformers, tokenizers and fine-tuning.'},
      read: {ar: 'بعد الـ 12 أسبوع: الفصل 1.', en: 'After the 12 weeks: chapter 1.'}
    },
    {
      c: 'AI',
      t: 'Google Machine Learning Crash Course',
      url: 'https://developers.google.com/machine-learning/crash-course',
      type: {ar: 'كورس مجاني', en: 'Free course'},
      lang: 'EN',
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'أساسيات تعلم الآلة من Google بفيديوهات وتمارين تفاعلية.', en: 'Machine learning fundamentals from Google, with videos and interactive exercises.'},
      read: {ar: 'بعد الـ 12 أسبوع، إذا أحببت أن تتعمق.', en: 'After the 12 weeks, if you want to go deeper.'}
    },
    {
      c: {ar: 'عربي', en: 'Arabic'},
      t: {ar: 'موسوعة حسوب', en: 'Hsoub Wiki'},
      url: 'https://wiki.hsoub.com/',
      type: {ar: 'توثيق مترجم', en: 'Translated docs'},
      lang: {ar: 'عربي', en: 'Arabic'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'توثيق مترجم إلى العربية لـ JavaScript وPython وSQL وHTML وCSS وغيرها.', en: 'Documentation translated into Arabic for JavaScript, Python, SQL, HTML, CSS and more.'},
      read: {ar: 'افتحها بجانب المرجع الإنجليزي عندما تحتاج إلى توضيح بالعربية.', en: 'Keep it open next to the English reference when you need an explanation in Arabic.'}
    },
    {
      c: {ar: 'عربي', en: 'Arabic'},
      t: {ar: 'موسوعة حسوب: JavaScript', en: 'Hsoub Wiki: JavaScript'},
      url: 'https://wiki.hsoub.com/JavaScript',
      type: {ar: 'توثيق مترجم', en: 'Translated docs'},
      lang: {ar: 'عربي', en: 'Arabic'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [4],
      why: {ar: 'دوال المصفوفات والنصوص بالعربية.', en: 'Array and string methods in Arabic.'},
      read: {ar: 'Array و String ← map وfilter وreduce.', en: 'Array and String → map, filter and reduce.'}
    },
    {
      c: {ar: 'عربي', en: 'Arabic'},
      t: {ar: 'موسوعة حسوب: Python', en: 'Hsoub Wiki: Python'},
      url: 'https://wiki.hsoub.com/Python',
      type: {ar: 'توثيق مترجم', en: 'Translated docs'},
      lang: {ar: 'عربي', en: 'Arabic'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'مرجع Python بالعربية.', en: 'A Python reference in Arabic.'},
      read: {ar: 'الأنواع الأساسية، والقوائم، والقواميس.', en: 'Basic types, lists and dictionaries.'}
    },
    {
      c: {ar: 'عربي', en: 'Arabic'},
      t: {ar: 'موسوعة حسوب: SQL', en: 'Hsoub Wiki: SQL'},
      url: 'https://wiki.hsoub.com/SQL',
      type: {ar: 'توثيق مترجم', en: 'Translated docs'},
      lang: {ar: 'عربي', en: 'Arabic'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'أوامر SQL بالعربية.', en: 'SQL commands in Arabic.'},
      read: {ar: 'SELECT و WHERE و JOIN و GROUP BY.', en: 'SELECT, WHERE, JOIN and GROUP BY.'}
    },
    {
      c: {ar: 'عربي', en: 'Arabic'},
      t: {ar: 'كتب أكاديمية حسوب المجانية', en: 'Hsoub Academy free books'},
      url: 'https://academy.hsoub.com/files/',
      type: {ar: 'كتب مجانية', en: 'Free books'},
      lang: {ar: 'عربي', en: 'Arabic'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'كتب برمجة مجانية بالعربية (PDF) في Python وJavaScript ولينكس وقواعد البيانات وغيرها.', en: 'Free programming books in Arabic (PDF) on Python, JavaScript, Linux, databases and more.'},
      read: {ar: 'ابحث عن كتاب Python أو JavaScript أو لينكس، ونزّله كمرجع عربي بجانب الإنجليزي.', en: 'Look for the Python, JavaScript or Linux book and download it as an Arabic companion to the English sources.'}
    },
    {
      c: {ar: 'عربي', en: 'Arabic'},
      t: {ar: 'أكاديمية حسوب: مقالات البرمجة', en: 'Hsoub Academy: programming articles'},
      url: 'https://academy.hsoub.com/programming/',
      type: {ar: 'مقالات', en: 'Articles'},
      lang: {ar: 'عربي', en: 'Arabic'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'آلاف المقالات والدروس المترجمة والمكتوبة بالعربية في كل لغات البرمجة.', en: 'Thousands of articles and tutorials written or translated into Arabic, covering every programming language.'},
      read: {ar: 'ابحث عن موضوع اليوم بالعربية بعد أن تقرأه بالإنجليزية.', en: 'Look up the day\'s topic in Arabic after reading it in English.'}
    },
    {
      c: {ar: 'عربي', en: 'Arabic'},
      t: 'Elzero Web School',
      url: 'https://www.youtube.com/@ElzeroWebSchool',
      type: {ar: 'فيديوهات', en: 'Videos'},
      lang: {ar: 'عربي', en: 'Arabic'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'من أشهر القنوات العربية: كورسات كاملة في JavaScript وPython وGit وHTML/CSS.', en: 'One of the best-known Arabic channels: full courses in JavaScript, Python, Git and HTML/CSS.'},
      read: {ar: 'قائمة JavaScript أو Python: فيديو أو اثنان في اليوم مع أسبوع اللغة.', en: 'The JavaScript or Python playlist: one or two videos a day during that language\'s week.'}
    },
    {
      c: {ar: 'عربي', en: 'Arabic'},
      t: {ar: 'محارة تك (ITI)', en: 'Maharatech (ITI)'},
      url: 'https://maharatech.gov.eg/',
      type: {ar: 'كورسات مجانية', en: 'Free courses'},
      lang: {ar: 'عربي', en: 'Arabic'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'منصة معهد تكنولوجيا المعلومات المصري: كورسات برمجة مجانية بالعربية وشهادات.', en: 'The Egyptian Information Technology Institute\'s platform: free programming courses in Arabic, with certificates.'},
      read: {ar: 'ابحث عن Python أو JavaScript أو Linux.', en: 'Search for Python, JavaScript or Linux.'}
    },
    {
      c: {ar: 'عربي', en: 'Arabic'},
      t: {ar: 'إدراك', en: 'Edraak'},
      url: 'https://www.edraak.org/',
      type: {ar: 'كورسات مجانية', en: 'Free courses'},
      lang: {ar: 'عربي', en: 'Arabic'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'منصة كورسات عربية مجانية، وفيها مسارات برمجة ومهارات رقمية.', en: 'A free Arabic course platform, with programming and digital skills tracks.'},
      read: {ar: 'قسم التكنولوجيا والبرمجة.', en: 'The Technology and Programming section.'}
    },
    {
      c: {ar: 'عربي', en: 'Arabic'},
      t: {ar: 'سطر', en: 'Satr'},
      url: 'https://satr.codes/',
      type: {ar: 'كورسات مجانية', en: 'Free courses'},
      lang: {ar: 'عربي', en: 'Arabic'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'منصة عربية مجانية لتعلم البرمجة بمسارات في Python وJavaScript والويب.', en: 'A free Arabic platform for learning to code, with Python, JavaScript and web tracks.'},
      read: {ar: 'مسار Python أو JavaScript للمبتدئين.', en: 'The beginner Python or JavaScript track.'}
    }
  ];

  return {TERMS: TERMS, EXAMPLES: EXAMPLES, ERRORS: ERRORS, LIBRARY: LIBRARY};
})();
