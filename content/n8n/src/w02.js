// n8n week 2 — Terminal, Git and JSON for automators.
const B = (ar, en) => ({ ar, en });
module.exports = {
  level: B('مبتدئ', 'Beginner'),
  title: B('الطرفية وGit وJSON لمن يعمل في الأتمتة', 'Terminal, Git and JSON for automators'),
  goal: B('تعمل من الطرفية بحرية (PowerShell أو Bash)، وتشغّل n8n وتحدّثه منها، وتحفظ الـ workflows في Git، وتقرأ وتكتب JSON دون أخطاء، وتختبر APIs بـ curl.',
          'Work comfortably in the terminal (PowerShell or Bash), run and update n8n from it, keep your workflows in Git, read and write JSON without errors, and test APIs with curl.'),
  days: [
    { title: B('الطرفية: تنقّل وشغّل', 'The terminal: moving around and running things'),
      goal: B('تتنقل بين المجلدات، وتنشئ الملفات وتحذفها، وتشغّل n8n والأوامر بأمان.', 'Move between folders, create and delete files, and run n8n and other commands safely.'),
      learn: [
        { h: B('الأوامر الأساسية', 'The basic commands'),
          p: B('`pwd` أين أنت، `ls` (أو `dir`) ما الموجود هنا، `cd folder` ادخل، `cd ..` ارجع، `mkdir` أنشئ مجلداً، `cat file` اقرأ ملفاً. الفكرة نفسها في PowerShell وBash مع اختلافات بسيطة.', '`pwd` where you are, `ls` (or `dir`) what is here, `cd folder` go in, `cd ..` go up, `mkdir` make a folder, `cat file` read a file. The same ideas work in PowerShell and Bash with small differences.'),
          ex: 'mkdir n8n-projects\ncd n8n-projects\nls\ncat notes.txt' },
        { h: B('تشغيل n8n من الطرفية', 'Running n8n from the terminal'),
          p: B('`npx n8n` يشغّل آخر نسخة دون تثبيت دائم، و`npm install -g n8n` يثبّتها. يجب أن تبقى الطرفية مفتوحة، و`Ctrl+C` يوقف n8n.', '`npx n8n` runs the latest version without a permanent install, and `npm install -g n8n` installs it. The terminal must stay open; `Ctrl+C` stops n8n.'),
          ex: 'node -v        # check Node.js is installed\nnpx n8n        # start n8n on http://localhost:5678\nCtrl+C         # stop it' },
        { h: B('متغيّرات البيئة', 'Environment variables'),
          p: B('n8n يُضبط بمتغيّرات البيئة. في PowerShell: `$env:GENERIC_TIMEZONE="Africa/Cairo"`، وفي Bash: `export GENERIC_TIMEZONE=Africa/Cairo`، ثم شغّل n8n في الطرفية نفسها.', 'n8n is configured with environment variables. In PowerShell: `$env:GENERIC_TIMEZONE="Africa/Cairo"`; in Bash: `export GENERIC_TIMEZONE=Africa/Cairo`; then start n8n in the same terminal.'),
          ex: '$env:GENERIC_TIMEZONE = "Africa/Cairo"   # PowerShell\nexport GENERIC_TIMEZONE=Africa/Cairo     # Bash\nnpx n8n' }
      ],
      practice: [
        B('أنشئ مجلد `n8n-projects` وداخله 3 مجلدات، وادخل واخرج منها بالأوامر فقط.', 'Create an `n8n-projects` folder with 3 folders inside, and move in and out of them using commands only.'),
        B('تأكد أن Node.js مثبت (`node -v`) وشغّل n8n بـ `npx n8n` وأوقفه بـ Ctrl+C.', 'Check Node.js is installed (`node -v`), start n8n with `npx n8n` and stop it with Ctrl+C.'),
        B('اضبط `GENERIC_TIMEZONE` على توقيتك وشغّل n8n، وتأكد أن `{{ $now }}` يُظهر الساعة الصحيحة.', 'Set `GENERIC_TIMEZONE` to your timezone, start n8n and check that `{{ $now }}` shows the right time.'),
        B('اكتب ملف `commands.md` فيه 10 أوامر وبجانب كل أمر ماذا يفعل.', 'Write a `commands.md` file with 10 commands and what each one does.')
      ],
      code: [
        { u: B('أوامر مكافئة', 'Equivalent commands'), p: 'Task            PowerShell            Bash\nlist files      Get-ChildItem (ls)    ls -la\nread a file     Get-Content f.txt     cat f.txt\nset a variable  $env:X="1"            export X=1\nclear screen    cls                   clear' }
      ],
      words: ['terminal', 'environment variable',
        { t: 'npx', m: B('يشغّل حزمة npm دون أن تثبّتها بشكل دائم', 'runs an npm package without installing it permanently'), ex: 'npx n8n' },
        { t: 'path', m: B('مسار ملف أو مجلد على الجهاز', 'the location of a file or folder on the computer'), ex: 'C:\\Users\\me\\n8n-projects' },
        { t: 'working directory', m: B('المجلد الذي تقف فيه الطرفية الآن', 'the folder the terminal is currently in'), ex: 'pwd shows the working directory.' }],
      read: ['lib:PowerShell 101 (Microsoft Learn)', { lib: 'explainshell', what: B('الصق فيه 3 أوامر Bash تستخدمها وانظر ماذا يفعل كل جزء.', 'Paste 3 Bash commands you use and see what each part does.') }],
      challenge: B('اكتب سكربتاً صغيراً (`start-n8n.ps1` أو `start-n8n.sh`) يضبط التوقيت ويشغّل n8n، وشغّله.', 'Write a small script (`start-n8n.ps1` or `start-n8n.sh`) that sets the timezone and starts n8n, and run it.'),
      quiz: [
        { q: B('ماذا يفعل `cd ..`؟', 'What does `cd ..` do?'), o: [B('يصعد مجلداً إلى الأعلى', 'goes up one folder'), B('يحذف المجلد', 'deletes the folder'), B('يعرض الملفات', 'lists the files')], a: 0, why: B('`..` = المجلد الأب.', '`..` = the parent folder.') },
        { q: B('كيف توقف n8n الذي يعمل في الطرفية؟', 'How do you stop n8n running in the terminal?'), o: ['Ctrl+C', 'Ctrl+S', B('تغلق المتصفح', 'close the browser')], a: 0, why: B('Ctrl+C يوقف البرنامج العامل.', 'Ctrl+C stops the running program.') },
        { q: B('في Bash، تنشئ متغيّر بيئة بـ:', 'In Bash you set an environment variable with:'), o: ['export X=1', '$env:X="1"', 'set-var X 1'], a: 0, why: B('`$env:` خاص بـ PowerShell.', '`$env:` is PowerShell.') }
      ] },

    { title: B('JSON بيدك', 'JSON by hand'),
      goal: B('تكتب JSON صحيحاً، وتجد الخطأ فيه، وتفهم الفرق بين object وarray، وكيف يراه n8n.', 'Write valid JSON, find mistakes in it, understand objects vs. arrays, and see how n8n reads it.'),
      learn: [
        { h: B('قواعد JSON', 'JSON rules'),
          p: B('المفاتيح والنصوص بين علامات تنصيص مزدوجة "، ولا فاصلة بعد آخر عنصر، والقيم: string أو number أو true/false أو null أو object {} أو array [].', 'Keys and strings use double quotes ", no comma after the last item, and values are a string, number, true/false, null, an object {} or an array [].'),
          ex: '{\n  "name": "Ali",\n  "age": 30,\n  "active": true,\n  "tags": ["vip", "cairo"],\n  "address": { "city": "Cairo" }\n}' },
        { h: B('أشهر 4 أخطاء', 'The four most common mistakes'),
          p: B('فاصلة زائدة في الآخر، علامات تنصيص مفردة \'، مفتاح دون تنصيص، وتعليقات // (JSON لا يحتوي على تعليقات).', 'A trailing comma, single quotes \', a key without quotes, and // comments (JSON has no comments).'),
          ex: '✗ { name: \'Ali\', }\n✓ { "name": "Ali" }' },
        { h: B('JSON داخل n8n', 'JSON inside n8n'),
          p: B('كل item في n8n هو object، والبيانات كلها array من items. يمكنك لصق JSON في Code node أو Edit Fields (JSON mode) أو في Pin Data.', 'Every n8n item is an object, and the data is an array of items. You can paste JSON into a Code node, Edit Fields (JSON mode) or Pin Data.'),
          ex: '[\n  { "json": { "name": "Ali" } },\n  { "json": { "name": "Sara" } }\n]' }
      ],
      practice: [
        B('اكتب بيدك JSON لعميل فيه اسم وإيميل وقائمة طلبات (كل طلب object).', 'Write JSON by hand for a customer with a name, an email and a list of orders (each order an object).'),
        B('أصلح 5 JSON خاطئة (ستجدها في قسم «انسخ واستخدم») وتأكد بـ JSONLint.', 'Fix 5 broken JSON snippets (in "Copy and use") and check them with JSONLint.'),
        B('الصق الـ JSON الخاص بك في Edit Fields بـ JSON mode، وشاهده في Table وJSON وSchema.', 'Paste your JSON into Edit Fields in JSON mode, and view it as Table, JSON and Schema.'),
        B('اقرأ بـ Expression قيمة داخل nested object: `{{ $json.address.city }}` وقيمة من array: `{{ $json.tags[0] }}`.', 'Read a nested value with an expression: `{{ $json.address.city }}`, and one from an array: `{{ $json.tags[0] }}`.')
      ],
      code: [
        { u: B('JSON فيه أخطاء تصلحها', 'Broken JSON to fix'), p: '{ "name": "Ali", }\n{ \'city\': \'Cairo\' }\n{ age: 30 }\n{ "items": [1, 2, 3,] }\n{ "ok": True }' }
      ],
      words: ['array / object', 'key / value',
        { t: 'JSON validator', m: B('أداة تخبرك هل الـ JSON صحيح أم فيه خطأ وأين', 'a tool that tells you whether JSON is valid and where the error is'), ex: 'Paste it into JSONLint before using it.' },
        { t: 'trailing comma', m: B('فاصلة زائدة بعد آخر عنصر، تُفسد JSON', 'an extra comma after the last item; it breaks JSON'), ex: '[1, 2, 3,]  ← trailing comma' },
        { t: 'JSON schema (shape)', m: B('شكل البيانات: المفاتيح وأنواعها', 'the shape of the data: the keys and their types'), ex: 'The Schema view shows the shape of each item.' }],
      read: ['lib:JSON.org', 'lib:JSONLint'],
      challenge: B('خذ response حقيقياً من أي API عام (JSONPlaceholder مثلاً)، واكتب لكل حقل مهم الـ Expression الذي يقرؤه في n8n.', 'Take a real response from any public API (JSONPlaceholder, for example) and write the n8n expression that reads each important field.'),
      quiz: [
        { q: B('أيّ JSON صحيح؟', 'Which JSON is valid?'), o: ['{ "a": 1, }', '{ "a": 1 }', "{ 'a': 1 }"], a: 1, why: B('دون فاصلة زائدة وبعلامات تنصيص مزدوجة.', 'No trailing comma, and double quotes.') },
        { q: B('كيف تقرأ أول tag في `{"tags":["vip","new"]}`؟', 'How do you read the first tag in `{"tags":["vip","new"]}`?'), o: ['{{ $json.tags[0] }}', '{{ $json.tags[1] }}', '{{ $json.tags.first }}'], a: 0, why: B('الـ array يبدأ من 0.', 'Arrays start at 0.') },
        { q: B('هل يسمح JSON بالتعليقات؟', 'Does JSON allow comments?'), o: [B('لا', 'No'), B('نعم، بـ //', 'Yes, with //'), B('نعم، بـ #', 'Yes, with #')], a: 0, why: B('JSON لا يحتوي على تعليقات إطلاقاً.', 'JSON has no comments at all.') }
      ] },

    { title: B('Git للـ workflows', 'Git for workflows'),
      goal: B('تنشئ repo للـ workflows الخاصة بك، وتحفظ كل workflow كملف JSON، وتنفّذ commit وpush.', 'Create a repo for your workflows, save each workflow as a JSON file, and commit and push.'),
      learn: [
        { h: B('لماذا Git مع n8n', 'Why Git with n8n'),
          p: B('لكي ترجع إلى نسخة قديمة إذا تلف شيء، وتعرف من غيّر ماذا، وتنقل workflows بين الأجهزة. كل workflow يُصدَّر كملف JSON (Download) ويُوضع في Git.', 'To go back to an old version when something breaks, see who changed what, and move workflows between machines. Each workflow exports as a JSON file (Download) that goes into Git.'),
          ex: 'workflows/\n  lead-alert.json\n  daily-report.json\nREADME.md' },
        { h: B('الدورة الأساسية', 'The basic cycle'),
          p: B('`git init` مرة واحدة، ثم في كل مرة: `git add` ← `git commit -m "…"` ← `git push`. و`git status` يخبرك ما الذي تغيّر، و`git log --oneline` التاريخ.', '`git init` once, then every time: `git add` → `git commit -m "…"` → `git push`. `git status` shows what changed and `git log --oneline` shows the history.'),
          ex: 'git init\ngit add workflows/lead-alert.json\ngit commit -m "Add lead alert workflow"\ngit push' },
        { h: B('لا تضع أسراراً في Git', 'Keep secrets out of Git'),
          p: B('ملف الـ workflow لا يحتوي على الـ credentials نفسها (يشير إليها بالاسم)، لكن قد يكون فيه URLs أو IDs حساسة. وملفات مثل `.env` يجب أن تكون في `.gitignore`.', 'An exported workflow doesn\'t contain the credentials themselves (it points to them by name), but it may hold sensitive URLs or IDs. Files like `.env` must go into `.gitignore`.'),
          ex: '# .gitignore\n.env\n*.sqlite\nnode_modules/' }
      ],
      practice: [
        B('أنشئ repo اسمه `my-n8n-workflows` على GitHub ونزّله على جهازك.', 'Create a repo called `my-n8n-workflows` on GitHub and clone it.'),
        B('صدّر 2 workflows من n8n (Download) وضعها في مجلد `workflows/` ونفّذ commit.', 'Export 2 workflows from n8n (Download), put them in a `workflows/` folder and commit.'),
        B('غيّر شيئاً في workflow وصدّره مرة أخرى، وانظر الفرق بـ `git diff`.', 'Change something in a workflow, export it again, and look at the difference with `git diff`.'),
        B('أنشئ `.gitignore` فيه `.env` وتأكد بـ `git status` أن الملف غير ظاهر.', 'Create a `.gitignore` with `.env` and check with `git status` that the file is not listed.')
      ],
      words: ['repository', 'commit', 'push / pull / clone', '.gitignore',
        { t: 'git diff', m: B('يعرض الفرق بين نسختين من الملفات', 'shows the difference between two versions of files'), ex: 'git diff workflows/lead-alert.json' }],
      read: ['lib:Pro Git', 'lib:Oh Shit, Git!?!', { t: B('وحدة مشتركة: Git', 'Shared module: Git'), url: 'modules.html#git', what: B('شرح الموضوع في مكان واحد: أمثلة وأخطاء شائعة وتمارين محلولة.', 'The topic in one place: examples, common mistakes and solved tasks.') }],
      challenge: B('أنشئ README للـ repo فيه جدول: اسم كل workflow، وماذا يفعل، والـ trigger الخاص به، والـ credentials التي يحتاجها.', 'Write a README for the repo with a table: each workflow\'s name, what it does, its trigger and the credentials it needs.'),
      quiz: [
        { q: B('الترتيب الصحيح:', 'The correct order:'), o: ['commit → add → push', 'add → commit → push', 'push → add → commit'], a: 1, why: B('تجهّز، تسجّل، ترفع.', 'Stage, record, upload.') },
        { q: B('هل ملف الـ workflow المصدَّر فيه كلمات المرور؟', 'Does an exported workflow contain the passwords?'), o: [B('لا، يشير إلى الـ credential بالاسم', 'No, it refers to the credential by name'), B('نعم دائماً', 'Yes, always'), B('نعم مشفّرة', 'Yes, encrypted')], a: 0, why: B('الـ credentials تبقى داخل n8n.', 'Credentials stay inside n8n.') },
        { q: B('ماذا يفعل `.gitignore`؟', 'What does `.gitignore` do?'), o: [B('يطلب من Git أن يتجاهل ملفات معينة', 'tells Git to ignore certain files'), B('يحذف الملفات', 'deletes files'), B('يخفي الـ repo', 'hides the repo')], a: 0, why: B('مثل .env وnode_modules.', 'Like .env and node_modules.') }
      ] },

    { title: B('curl واختبار الـ APIs', 'curl and testing APIs'),
      goal: B('ترسل طلبات HTTP من الطرفية بـ curl، وتستورد أمر curl في HTTP Request node.', 'Send HTTP requests from the terminal with curl, and import a curl command into the HTTP Request node.'),
      learn: [
        { h: B('curl في سطر', 'curl in one line'),
          p: B('`curl URL` = GET. `-X POST` نوع الطلب، `-H` header، `-d` body. وعلى Windows استخدم `curl.exe` لأن PowerShell عنده alias اسمه curl يفعل شيئاً آخر.', '`curl URL` = GET. `-X POST` sets the method, `-H` a header, `-d` the body. On Windows use `curl.exe`, because PowerShell has a different command aliased as curl.'),
          ex: 'curl.exe https://jsonplaceholder.typicode.com/users/1\ncurl.exe -X POST https://httpbin.org/post -H "Content-Type: application/json" -d "{\\"name\\":\\"Ali\\"}"' },
        { h: B('Import cURL', 'Import cURL'),
          p: B('في HTTP Request node يوجد زر Import cURL: الصق أي أمر curl من التوثيق وسيملأ الـ method والـ URL والـ headers والـ body وحده.', 'The HTTP Request node has an Import cURL button: paste any curl command from API docs and it fills in the method, URL, headers and body for you.'),
          ex: 'Docs: curl -H "Authorization: Bearer TOKEN" https://api.example.com/me\n→ HTTP Request: GET, URL, header Authorization' },
        { h: B('اقرأ الرد', 'Reading the response'),
          p: B('`curl -i` يعرض الـ status code والـ headers. والـ status أول ما تنظر إليه: 2xx نجاح، 4xx خطأ منك، 5xx خطأ من السيرفر.', '`curl -i` shows the status code and headers. The status is the first thing to check: 2xx is fine, 4xx is your mistake, 5xx is the server\'s.'),
          ex: 'HTTP/1.1 200 OK\nContent-Type: application/json' }
      ],
      practice: [
        B('نفّذ GET بـ curl إلى JSONPlaceholder وانظر الرد.', 'Make a GET request to JSONPlaceholder with curl and read the response.'),
        B('نفّذ POST إلى httpbin بـ body JSON وتأكد أنه أعاد إليك البيانات.', 'POST a JSON body to httpbin and see it echo your data back.'),
        B('خذ أمر curl من توثيق أي API ونفّذ له Import في HTTP Request node.', 'Take a curl command from any API\'s docs and import it into an HTTP Request node.'),
        B('أنشئ Webhook (Test URL) في n8n وأرسل إليه طلباً بـ curl.', 'Create a Webhook (test URL) in n8n and send it a request with curl.')
      ],
      words: [
        { t: 'Accept header', m: B('header يخبر السيرفر بالشكل الذي تريد به الرد', 'a header telling the server which response format you want'), ex: 'Accept: application/json' },
        { t: '-d (data)', m: B('في curl: الـ body الذي سيُرسل', 'in curl: the body to send'), ex: 'curl.exe -d "{\\"a\\":1}" …' },
        { t: '-i (include)', m: B('في curl: اعرض الـ status والـ headers مع الرد', 'in curl: show the status and headers with the response'), ex: 'curl.exe -i https://httpbin.org/get' },
        { t: 'echo endpoint', m: B('endpoint يعيد إليك ما أرسلته نفسه، مفيد للتجربة', 'an endpoint that sends back what you sent; useful for testing'), ex: 'httpbin.org/post echoes your request.' },
        { t: 'status line', m: B('أول سطر في الرد فيه الـ status code', 'the first line of a response, with the status code'), ex: 'HTTP/1.1 404 Not Found' }],
      read: ['lib:Everything curl', { lib: 'httpbin', what: B('جرّب /get و/post و/status/404 بـ curl.', 'Try /get, /post and /status/404 with curl.') }],
      challenge: B('أنشئ workflow فيه Webhook يستقبل POST ويرد بالبيانات نفسها + وقت الاستلام، واختبره بـ 3 أوامر curl مختلفة.', 'Build a workflow whose Webhook receives a POST and replies with the same data plus the time it arrived, and test it with 3 different curl commands.'),
      quiz: [
        { q: B('على Windows PowerShell تكتب:', 'In Windows PowerShell you type:'), o: ['curl.exe', 'curl-win', 'wget.ps'], a: 0, why: B('لأن curl وحدها alias لأمر آخر.', 'Because curl alone is an alias for another command.') },
        { q: B('`-H` في curl يضيف:', '`-H` in curl adds:'), o: ['a header', 'a host', 'a hash'], a: 0, why: B('H = header.', 'H = header.') },
        { q: B('ماذا يفعل Import cURL في n8n؟', 'What does Import cURL in n8n do?'), o: [B('يملأ إعدادات HTTP Request من أمر curl', 'fills HTTP Request settings from a curl command'), B('يثبّت curl', 'installs curl'), B('يحذف الـ headers', 'removes headers')], a: 0, why: B('يوفر الوقت ويقلل الأخطاء.', 'It saves time and avoids mistakes.') }
      ] },

    { title: B('تنظيم عملك', 'Organising your work'),
      goal: B('تنظّم الـ workflows بأسماء وtags وsticky notes، وتستخدم الـ templates والـ canvas بشكل صحيح.', 'Organise workflows with names, tags and sticky notes, and use templates and the canvas well.'),
      learn: [
        { h: B('التسمية', 'Naming'),
          p: B('اسم الـ workflow = ماذا يفعل: «Leads → Sheet + Telegram alert». واسم كل node = دوره: «Get new leads» وليس «HTTP Request3».', 'A workflow name says what it does: "Leads → Sheet + Telegram alert". Each node name says its role: "Get new leads", not "HTTP Request3".'),
          ex: 'Workflow: Daily sales report → Email\nNodes: Every day 8am · Get yesterday\'s orders · Sum totals · Send report' },
        { h: B('tags وsticky notes', 'Tags and sticky notes'),
          p: B('tags تجمّع الـ workflows (client-x، reports، prod). والـ sticky note على الـ canvas تشرح الجزء المعقد: لماذا، وماذا يحتاج، وإذا تعطل ماذا تفعل.', 'Tags group workflows (client-x, reports, prod). A sticky note on the canvas explains a tricky part: why, what it needs, and what to do if it fails.'),
          ex: 'Sticky note: "This sheet must have columns name, email, phone. Owner: Mahmoud."' },
        { h: B('الـ templates', 'Templates'),
          p: B('مكتبة n8n فيها آلاف الـ templates. خذ واحداً قريباً مما تريده، وافهمه node node، ثم عدّله. لا تشغّله على بيانات حقيقية قبل أن تفهمه.', 'n8n\'s library has thousands of templates. Take one close to what you need, understand it node by node, then adapt it. Don\'t run it on real data before you understand it.'),
          ex: 'n8n.io/workflows → search "telegram google sheets"' }
      ],
      practice: [
        B('غيّر أسماء كل الـ workflows والـ nodes عندك حسب القاعدة.', 'Rename all your workflows and nodes with the rule.'),
        B('أضف tags لكل workflow (نوعه والعميل والحالة).', 'Add tags to every workflow (type, client and status).'),
        B('ضع sticky note في أعقد workflow عندك تشرح 3 أشياء.', 'Add a sticky note to your most complex workflow explaining 3 things.'),
        B('استورد template من مكتبة n8n واكتب شرح كل node في جملة.', 'Import a template from the n8n library and explain each node in one sentence.')
      ],
      words: ['canvas', 'sticky note', 'tags', 'template', 'connection'],
      read: ['lib:n8n Workflow Templates', 'lib:n8n Docs: Keyboard shortcuts'],
      challenge: B('أنشئ «workflow index»: workflow واحد فيه sticky notes تشرح كل workflows عندك وروابطها، واحفظه في Git.', 'Build a "workflow index": one workflow whose sticky notes explain all your workflows with links to them, and save it in Git.'),
      quiz: [
        { q: B('أفضل اسم node:', 'The best node name:'), o: ['HTTP Request3', 'Get new orders from Shopify', 'node'], a: 1, why: B('يذكر دوره.', 'It states its role.') },
        { q: B('تُستخدم sticky note في:', 'A sticky note is used to:'), o: [B('شرح جزء من الـ workflow على الـ canvas', 'explain part of the workflow on the canvas'), B('تشغيل الـ workflow', 'run the workflow'), B('حفظ كلمات المرور', 'store passwords')], a: 0, why: B('توثيق داخل الـ canvas.', 'Documentation on the canvas.') },
        { q: B('قبل أن تشغّل template على بيانات حقيقية:', 'Before running a template on real data:'), o: [B('افهمه node node', 'understand it node by node'), B('تشغّله مباشرة', 'run it right away'), B('تحذف الـ nodes', 'delete the nodes')], a: 0, why: B('لكي لا تُفسد البيانات.', 'So you don\'t damage data.') }
      ] },

    { title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
      goal: B('راجع الأيام الخمسة، وسلّم مشروع الأسبوع، وخذ الاختبار الأسبوعي. الأسبوع 3 يُفتح عندما تحصل على 70% أو أكثر.', 'Review the five days, hand in the weekly project, and take the weekly test. Week 3 opens when you score 70% or more.'),
      review: [
        B('أوامر الطرفية، وتشغيل n8n، ومتغيّرات البيئة.', 'Terminal commands, running n8n, and environment variables.'),
        B('JSON: علامات تنصيص مزدوجة، دون فاصلة زائدة، object وarray.', 'JSON: double quotes, no trailing comma, objects and arrays.'),
        B('Git: add ← commit ← push، و.gitignore للأسرار.', 'Git: add → commit → push, and .gitignore for secrets.'),
        B('curl وImport cURL وقراءة الـ status.', 'curl, Import cURL and reading the status.'),
        B('التسمية والـ tags والـ sticky notes والـ templates.', 'Naming, tags, sticky notes and templates.')
      ],
      project: B('أنشئ repo «my-n8n-workflows» كاملاً: فيه 3 workflows مصدَّرة بأسماء واضحة، وREADME بجدول الـ workflows، و.gitignore، وسكربت يشغّل n8n بالتوقيت الصحيح، وملف `api-tests.md` فيه 5 أوامر curl جربتها على الـ Webhooks الخاصة بك.',
                 'Build a complete "my-n8n-workflows" repo: 3 exported workflows with clear names, a README with a workflow table, a .gitignore, a script that starts n8n with the right timezone, and an `api-tests.md` file with 5 curl commands you ran against your webhooks.'),
      test: [
        { q: B('ماذا يعرض `pwd`:', '`pwd` shows:'), o: [B('المجلد الحالي', 'the current folder'), B('كلمة المرور', 'the password'), B('الملفات', 'the files')], a: 0, why: B('print working directory.', 'print working directory.') },
        { q: B('ماذا يفعل `npx n8n`:', '`npx n8n`:'), o: [B('يشغّل n8n دون تثبيت دائم', 'runs n8n without a permanent install'), B('يحذف n8n', 'removes n8n'), B('يحدّث Node', 'updates Node')], a: 0, why: B('npx يشغّل حزمة مباشرة.', 'npx runs a package directly.') },
        { q: B('أيّ JSON صحيح؟', 'Which JSON is valid?'), o: ['{ "ok": true }', '{ "ok": True }', "{ ok: true }"], a: 0, why: B('true بحروف صغيرة والمفتاح بين "".', 'Lowercase true and a quoted key.') },
        { q: B('في `{"user":{"email":"a@b.c"}}` يُقرأ الإيميل:', 'In `{"user":{"email":"a@b.c"}}` the email is read with:'), o: ['{{ $json.user.email }}', '{{ $json.email }}', '{{ $json[user] }}'], a: 0, why: B('nested: user ثم email.', 'Nested: user, then email.') },
        { q: B('ماذا يخبرك `git status`:', '`git status` tells you:'), o: [B('ما الذي تغيّر ولم يُسجَّل بعد', 'what changed and isn\'t committed yet'), B('سرعة الإنترنت', 'internet speed'), B('كلمة المرور', 'the password')], a: 0, why: B('حالة الـ repo.', 'The state of the repo.') },
        { q: B('أين تضع `.env`؟', 'Where should `.env` go?'), o: [B('في .gitignore', 'in .gitignore'), B('في README', 'in the README'), B('في commit', 'in a commit')], a: 0, why: B('فيه أسرار.', 'It holds secrets.') },
        { q: B('معنى `curl -X POST`:', '`curl -X POST` means:'), o: [B('أرسل طلب POST', 'send a POST request'), B('احذف', 'delete'), B('اطبع', 'print')], a: 0, why: B('-X = method.', '-X = method.') },
        { q: B('معنى 500 Internal Server Error:', '500 Internal Server Error means:'), o: [B('مشكلة في السيرفر', 'a problem on the server'), B('الـ URL خاطئ', 'the URL is wrong'), B('لا توجد صلاحية', 'no permission')], a: 0, why: B('5xx = السيرفر.', '5xx = the server.') },
        { q: B('أفضل اسم workflow:', 'The best workflow name:'), o: ['My workflow 7', 'New invoices → Telegram alert', 'test'], a: 1, why: B('يذكر ماذا يفعل.', 'It says what it does.') },
        { q: B('تفيد tags في n8n في:', 'Tags in n8n help to:'), o: [B('تجميع وتصنيف الـ workflows', 'group and filter workflows'), B('تسريع التشغيل', 'speed up runs'), B('الأمان', 'security')], a: 0, why: B('تنظيم.', 'Organisation.') },
        { q: B('Download في n8n يصدّر الـ workflow كـ:', 'Download in n8n exports the workflow as:'), o: ['JSON', 'PDF', 'CSV'], a: 0, why: B('ملف JSON تضعه في Git.', 'A JSON file you can put in Git.') },
        { q: B('`GENERIC_TIMEZONE` يؤثر على:', '`GENERIC_TIMEZONE` affects:'), o: [B('التوقيت في Schedule و$now', 'the time used by Schedule and $now'), B('لغة n8n', 'n8n\'s language'), B('المنفذ', 'the port')], a: 0, why: B('لكي تصبح المواعيد صحيحة.', 'So schedules run at the right time.') }
      ] }
  ]
};
