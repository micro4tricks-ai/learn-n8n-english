// n8n week 1 — the intensive hour (weeks 1–12 are 3 hours a day). Merged into the week by tools/build_weeks.js.
const B = (ar, en) => ({ ar, en });
const L = (h, p, ex) => ({ h, p, ex });
const Q = (q, o, a, why) => ({ q, o, a, why });
module.exports = { days: [
  {
    practice: [B('شغّل نود HTTP Request على `https://jsonplaceholder.typicode.com/users` وثبّت الخرج، ثم عدّل البيانات المثبّتة بيدك (غيّر اسماً) وشاهد النودز التي بعده.', 'Run an HTTP Request node on `https://jsonplaceholder.typicode.com/users`, pin the output, then edit the pinned data by hand (change a name) and watch the next nodes.'),
      B('افتح Executions وقارن بين تشغيل بالبيانات المثبّتة وتشغيل من دونها: ما الفرق في الوقت؟', 'Open Executions and compare a run with pinned data and one without: what is the difference in time?')],
    quiz: [Q(B('علام تؤثر البيانات المثبّتة؟', 'What does pinned data affect?'), [B('التشغيل التجريبي فقط', 'test runs only'), B('كل التشغيلات', 'every run'), B('الـ API نفسه', 'the API itself')], 0, B('في الإنتاج يستدعي النود الـ API كالمعتاد.', 'In production the node calls the API as usual.'))] },
  { learn: [L(B('عائلات أكواد الحالة (status codes)', 'Families of status codes'),
      B('الرقم الأول يخبرك بالحكاية: **2xx** نجح (200 تم، 201 أُنشئ)، **3xx** انتقل إلى مكان آخر، **4xx** الخطأ عندك (400 طلب خاطئ، 401 غير مسجّل، 403 ممنوع، 404 غير موجود، 429 طلبات كثيرة)، **5xx** الخطأ عند السيرفر. في 4xx أصلح طلبك؛ وفي 429 و5xx يمكن أن تعيد المحاولة بعد قليل.',
        'The first digit tells the story: **2xx** success (200 OK, 201 created), **3xx** moved elsewhere, **4xx** your mistake (400 bad request, 401 not authenticated, 403 forbidden, 404 not found, 429 too many), **5xx** the server’s mistake. For 4xx fix your request; for 429 and 5xx you can retry later.'),
      '200 OK            → use the data\n401 Unauthorized  → check the credential\n404 Not Found     → check the URL / id\n429 Too Many      → wait, then retry\n503 Unavailable   → retry with a delay')],
    practice: [B('جرّب في HTTP Request: `https://httpbin.org/status/404` و`/status/429` و`/status/503` وشاهد رسالة الخطأ في كل مرة.', 'Try in HTTP Request: `https://httpbin.org/status/404`, `/status/429` and `/status/503` and read the error each time.'),
      B('أنشئ جدولاً صغيراً: الكود ← معناه ← ماذا تفعل، لـ 8 أكواد.', 'Make a small table: code → meaning → what to do, for 8 codes.')],
    quiz: [Q(B('الكود 429 معناه:', 'Status 429 means:'), [B('طلبات كثيرة؛ انتظر وأعد', 'too many requests; wait and retry'), B('الصفحة غير موجودة', 'page not found'), B('نجح', 'success')], 0, B('Too Many Requests.', 'Too Many Requests.'))] },
  { learn: [L(B('الـ Credentials: مكان الأسرار', 'Credentials: where secrets live'),
      B('أي مفتاح أو توكن يوضع في **Credentials** لا في خانات النود ولا في Code node. n8n يشفّرها، ولا تظهر عندما تصدّر أو تشارك الـ workflow. وإذا تغيّر المفتاح، تغيّره في مكان واحد فتأخذه كل الـ workflows.',
        'Any key or token goes into **Credentials**, not into node fields or a Code node. n8n encrypts them, and they are not included when you export or share a workflow. When a key changes, you update it in one place and every workflow picks it up.'),
      '✗ HTTP Request → Header: Authorization: Bearer abc123…\n✓ HTTP Request → Authentication: Generic → Header Auth → (credential "My API")')],
    practice: [B('صدّر workflow فيه credential إلى ملف JSON وافتحه: تأكد من أن السر نفسه غير موجود.', 'Export a workflow that uses a credential to a JSON file and open it: check the secret itself is not there.'),
      B('سمِّ الـ credentials بنظام: `خدمة – حساب – بيئة` (مثلاً `Telegram – support bot – test`).', 'Name credentials with a pattern: `service – account – environment` (e.g. `Telegram – support bot – test`).')],
    quiz: [Q(B('أين تضع الـ API key؟', 'Where do you put an API key?'), [B('في Credentials', 'in Credentials'), B('في Code node', 'in a Code node'), B('في اسم النود', 'in the node name')], 0, B('مشفّرة ولا تُصدَّر.', 'Encrypted and not exported.'))] },
  { learn: [L(B('وضعين للـ Code node', 'The two Code node modes'),
      B('**Run Once for All Items**: الكود يعمل مرة واحدة، تأخذ كل العناصر بـ `$input.all()` وترجع array. **Run Once for Each Item**: الكود يعمل لكل عنصر، تقرأ `$json` وترجع object واحداً. الأول للتجميع والفرز، والثاني للتعديل البسيط على كل عنصر.',
        '**Run Once for All Items**: the code runs once; get every item with `$input.all()` and return an array. **Run Once for Each Item**: the code runs per item; read `$json` and return one object. The first is for totals and sorting, the second for simple per-item changes.'),
      '// All Items\nconst total = $input.all().reduce((s, i) => s + i.json.price, 0);\nreturn [{ json: { total } }];\n\n// Each Item\nreturn { json: { ...$json, price_egp: $json.price * 50 } };')],
    practice: [B('بالعناصر الـ 5 نفسها: احسب المجموع في وضع All Items، وأضف حقلاً جديداً لكل عنصر في وضع Each Item.', 'With the same 5 items: compute the total in All Items mode, and add a new field to each item in Each Item mode.'),
      B('أخطئ عمداً: أرجع object في وضع All Items وشاهد رسالة الخطأ.', 'Make a deliberate mistake: return an object in All Items mode and read the error.')],
    quiz: [Q(B('في وضع Each Item تقرأ العنصر بـ:', 'In Each Item mode you read the item with:'), [B('`$json`', '`$json`'), B('`$input.all()`', '`$input.all()`'), B('`items[99]`', '`items[99]`')], 0, B('كل تشغيل = عنصر واحد.', 'Each run = one item.'))] },
  { learn: [L(B('Retry on Fail وOn Error', 'Retry on Fail and On Error'),
      B('في **Settings** الخاصة بأي نود: **Retry On Fail** يعيد المحاولة (مثلاً 3 مرات كل 5 ثوانٍ) — مفيد لأخطاء الشبكة و429 و5xx. و**On Error** يحدد ماذا يحدث إذا فشل في النهاية: يوقف الـ workflow، أو يكمل، أو يكمل ويخرج الخطأ في مخرج منفصل تتعامل معه.',
        'In any node’s **Settings**: **Retry On Fail** tries again (e.g. 3 times, 5 seconds apart) — useful for network errors, 429 and 5xx. **On Error** decides what happens if it still fails: stop the workflow, continue, or continue and send the error to a separate output you can handle.'),
      'HTTP Request → Settings\n  Retry On Fail: on   Max Tries: 3   Wait Between Tries: 5000 ms\n  On Error: Continue (using error output)\n      ├─ success → Google Sheets\n      └─ error   → Telegram alert')],
    practice: [B('على `https://httpbin.org/status/503` فعّل Retry 3 مرات وشاهد في Executions أنه حاول 3 مرات.', 'On `https://httpbin.org/status/503` enable 3 retries and check in Executions that it tried 3 times.'),
      B('اجعل On Error = error output، ووصّل مخرج الخطأ بنود Edit Fields يكتب رسالة مفهومة.', 'Set On Error to the error output, and connect it to an Edit Fields node that writes a clear message.')],
    quiz: [Q(B('مع أي خطأ يفيد Retry؟', 'Retry helps with which error?'), [B('503 من السيرفر', 'a 503 from the server'), B('400 طلب خاطئ', 'a 400 bad request'), B('401 مفتاح خاطئ', 'a 401 wrong key')], 0, B('الأخطاء المؤقتة فقط.', 'Only temporary errors.'))] },
  { review: [B('⚡ تثبيت البيانات، وأكواد الحالة، والـ Credentials.', '⚡ Pinned data, status codes and credentials.'),
      B('⚡ وضعا الـ Code node، وRetry on Fail ومخرج الخطأ: أنشئ workflow صغيراً يجمعها كلها.', '⚡ The two Code node modes, Retry on Fail and the error output: build a small workflow that uses them all.')] }
] };
