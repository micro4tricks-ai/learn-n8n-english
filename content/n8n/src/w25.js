// n8n week 25 — Design patterns and workflow architecture.
const B = (ar, en) => ({ ar, en });
const L = (h, p, ex) => ({ h, p, ex });
const W = (t, ar, en, ex) => ({ t, m: B(ar, en), ex });
const Q = (q, o, a, why) => ({ q, o: o.map(x => B(x[0], x[1])), a, why });
module.exports = {
  level: B('محترف', 'Professional'),
  title: B('أنماط التصميم ومعمارية الـ workflows', 'Design patterns and workflow architecture'),
  goal: B('تتوقف عن بناء workflow واحد عملاق، وتصمّم أنظمة من أجزاء صغيرة واضحة: أنماط جاهزة، وsub-workflows كخدمات، وإعدادات في مكان واحد، وطوابير بين الأجزاء، وتوثيق للمعمارية.',
          'Stop building one giant workflow and design systems from small, clear parts: ready patterns, sub-workflows as services, settings in one place, queues between parts, and architecture documentation.'),
  days: [
    { title: B('الأنماط الأساسية', 'The core patterns'),
      goal: B('تعرف 5 أنماط تتكرر في كل نظام أتمتة وتختار المناسب.', 'Know 5 patterns that repeat in every automation system and pick the right one.'),
      learn: [
        L(B('الخط المستقيم (pipeline)', 'The pipeline'),
          B('تريجر ← تحقق ← معالجة ← إخراج. أبسط الأنماط وأوضحها. كل خطوة تؤدي شيئاً واحداً واسمها يدل عليه. معظم الـ workflows يجب أن تبدأ هكذا، ولا تُعقَّد إلا لسبب.', 'Trigger → validate → process → output. The simplest and clearest pattern. Each step does one thing and its name says what. Most workflows should start like this and only get complex for a reason.'),
          'Webhook → Validate input → Enrich customer → Save to DB → Notify'),
        L(B('الموزّع (router)', 'The router'),
          B('مدخل واحد تصل إليه أنواع مختلفة (طلب، شكوى، استفسار)، وSwitch يوزّع كل نوع على sub-workflow مخصص. ويبقى الموزّع نفسه صغيراً: يقرر فقط، ولا يعالج.', 'One entry receives different kinds of input (order, complaint, question), and a Switch routes each kind to a dedicated sub-workflow. The router itself stays small: it decides, it does not process.'),
          'Inbox trigger → Classify → Switch\n  order     → [Handle order]\n  complaint → [Handle complaint]\n  other     → [Human review]'),
        L(B('المنسّق والعمّال (orchestrator/workers)', 'Orchestrator and workers'),
          B('workflow «منسّق» يقسم العمل الكبير إلى قطع ويرسل كل قطعة إلى sub-workflow «عامل»، ويجمع النتائج. مفيد عندما يكون العمل طويلاً أو يتكرر على عناصر كثيرة، ويجعل اختبار كل عامل وحده سهلاً.', 'An «orchestrator» workflow splits big work into pieces, sends each to a «worker» sub-workflow, and collects the results. Useful when the work is long or repeats over many items, and it keeps each worker easy to test alone.'),
          'Orchestrator: get 500 invoices → split in batches of 50\n  → Execute Workflow [Process batch] ×10 → merge results → report')
      ],
      practice: [
        B('ارسم 3 workflows لديك وحدد النمط الذي يسير عليه كل واحد.', 'Draw 3 of your workflows and say which pattern each follows.'),
        B('حوّل workflow فيه Switch كبير إلى موزّع صغير + sub-workflows.', 'Turn a workflow with a big Switch into a small router + sub-workflows.'),
        B('اكتب لكل نمط: متى تستخدمه ومتى لا (سطرين).', 'Write for each pattern: when to use it and when not to (two lines).'),
        B('صمّم على الورق نظام فواتير بنمط المنسّق والعمّال.', 'Design on paper an invoice system using orchestrator/workers.')
      ],
      words: [
        W('pipeline', 'خطوات متتابعة تسلّم كل واحدة ما بعدها', 'steps in a row, each handing over to the next', 'A pipeline: trigger, validate, process, output.'),
        W('router', 'جزء يوزّع المدخلات على الأجزاء المناسبة', 'a part that sends inputs to the right handlers', 'The router only decides; it never processes.'),
        W('orchestrator', 'workflow ينظّم عمل workflows أخرى', 'a workflow that coordinates other workflows', 'The orchestrator collects the workers’ results.'),
        W('worker workflow', 'workflow ينفّذ قطعة واحدة من العمل', 'a workflow that does one piece of the work', 'Each worker workflow processes one batch.'),
        W('design pattern', 'حل متكرر لمشكلة تتكرر', 'a reusable solution to a recurring problem', 'The router is a common design pattern.')
      ],
      read: ['lib:n8n Docs: Sub-workflows', { lib: 'n8n Workflow Templates', what: B('افتح 3 قوالب كبيرة وحدد النمط في كل واحد.', 'Open 3 big templates and identify the pattern in each.') }],
      challenge: B('خذ أكبر workflow لديك وارسم له نسخة جديدة بنمطين على الأقل (موزّع + عمّال)، من دون أن تغيّر نتيجته.', 'Take your biggest workflow and draw a new version using at least two patterns (router + workers), without changing its result.'),
      quiz: [
        Q(B('المفترض أن الموزّع (router):', 'A router should:'), [['يقرر ويوزّع فقط', 'only decide and route'], ['يعالج كل شيء', 'process everything'], ['يخزّن البيانات', 'store the data']], 0, B('المعالجة في الأجزاء المخصصة.', 'Processing lives in the dedicated parts.')),
        Q(B('عمل كبير على 500 عنصر يناسبه:', 'Big work on 500 items suits:'), [['منسّق وعمّال', 'orchestrator and workers'], ['نود Code واحدة ضخمة', 'one huge Code node'], ['تشغيل يدوي', 'manual runs']], 0, B('قطع صغيرة سهلة الاختبار.', 'Small pieces that are easy to test.')),
        Q(B('أبسط نمط تبدأ به:', 'The simplest pattern to start with:'), [['الخط المستقيم', 'the pipeline'], ['المنسّق', 'the orchestrator'], ['الطابور', 'the queue']], 0, B('لا تعقّد إلا لسبب.', 'Only add complexity for a reason.'))
      ] },

    { title: B('الـ sub-workflows كخدمات', 'Sub-workflows as services'),
      goal: B('تبني مكتبة sub-workflows تُستدعى من أي مكان بعقد واضح.', 'Build a library of sub-workflows callable from anywhere with a clear contract.'),
      learn: [
        L(B('خدمة صغيرة = sub-workflow', 'A small service = a sub-workflow'),
          B('بدلاً من أن يكرر كل workflow «أرسل رسالة تليجرام» أو «ابحث عن العميل»، أنشئ sub-workflow واحداً لكل خدمة: `svc: notify`، `svc: find customer`، `svc: format phone`. يصبح الإصلاح في مكان واحد.', 'Instead of every workflow repeating «send a Telegram message» or «find the customer», build one sub-workflow per service: `svc: notify`, `svc: find customer`, `svc: format phone`. Fixes then happen in one place.'),
          'svc: notify (channel, text, priority)\nsvc: find customer (phone | email) → { found, customer }\nsvc: format phone (raw) → { ok, phone_e164 }'),
        L(B('المدخلات المحددة', 'Defined inputs'),
          B('في **When Executed by Another Workflow** حدّد المدخلات (الاسم والنوع) بدلاً من «accept all data». هكذا يرى المستدعي الخانات أمامه، وتظهر الأخطاء مبكراً. وأرجع دائماً الشكل نفسه: `{ ok, data, error }`.', 'In **When Executed by Another Workflow**, define the inputs (name and type) instead of «accept all data». Callers then see the fields in front of them, and mistakes show early. Always return the same shape: `{ ok, data, error }`.'),
          'Input data mode: Define using fields below\n  phone: string\n  country: string (default "EG")\nReturn: { ok: true, data: {...} } | { ok: false, error: "..." }'),
        L(B('الإصدارات من دون أن تكسر', 'Versions without breaking'),
          B('إذا احتجت إلى تغيير عقد خدمة تغييراً يكسرها، فلا تغيّر القديمة: أنشئ `svc: notify v2`، وانقل المستدعين واحداً واحداً، ثم احذف القديمة. واكتب في وصف كل خدمة من يستخدمها.', 'If a service’s contract must change in a breaking way, do not edit the old one: create `svc: notify v2`, move the callers one by one, then retire the old one. Write in each service’s description who uses it.'),
          'svc: notify      (used by: Orders, Bookings)  → deprecated\nsvc: notify v2   (adds attachments)           → new callers')
      ],
      practice: [
        B('استخرج 3 أشياء متكررة لديك إلى 3 sub-workflows خدمات.', 'Extract 3 repeated things of yours into 3 service sub-workflows.'),
        B('حدّد المدخلات بالاسم والنوع في كل واحد.', 'Define the inputs by name and type in each.'),
        B('اجعل كل خدمة تُرجع `{ ok, data, error }`.', 'Make each service return `{ ok, data, error }`.'),
        B('أنشئ tag باسم `service` وصفحة توثيق قصيرة بقائمة الخدمات.', 'Create a `service` tag and a short docs page listing the services.')
      ],
      words: [
        W('service', 'جزء صغير يقدّم وظيفة واحدة لبقية النظام', 'a small part offering one function to the rest of the system', 'svc: notify is a service.'),
        W('callee', 'الـ workflow الذي يُستدعى', 'the workflow being called', 'The callee returns { ok, data }.'),
        W('deprecated', 'ما زال يعمل لكنه سيُزال، لا تستخدمه في الجديد', 'still working but being retired; do not use it in new work', 'notify v1 is deprecated.'),
        W('response shape', 'الشكل الثابت للرد', 'the fixed form of a reply', 'Every service has the same response shape.'),
        W('reuse', 'تستخدم الجزء نفسه في أكثر من مكان', 'to use the same part in more than one place', 'Reuse the phone formatter everywhere.')
      ],
      read: ['lib:n8n Docs: Execute Workflow', { lib: 'n8n Docs: Sub-workflows', what: B('اقرأ جزء تحديد المدخلات (input data mode).', 'Read the part on defining inputs (input data mode).') }],
      challenge: B('ابنِ 3 خدمات بمدخلات محددة وشكل رد ثابت، واجعل workflowين مختلفين يستخدمانها، وأصلح خطأ في خدمة واحدة وتأكد أن الاثنين استفادا.', 'Build 3 services with defined inputs and a fixed response shape, use them from two different workflows, fix a bug in one service and check both benefit.'),
      quiz: [
        Q(B('لماذا تحدد المدخلات بدلاً من accept all data؟', 'Why define inputs instead of accept all data?'), [['تظهر الأخطاء مبكراً ويرى المستدعي الخانات', 'mistakes show early and callers see the fields'], ['أسرع في التشغيل', 'it runs faster'], ['لا يوجد فرق', 'no difference']], 0, B('عقد واضح.', 'A clear contract.')),
        Q(B('تريد تغيير عقد خدمة تغييراً يكسرها:', 'You must change a service contract in a breaking way:'), [['أنشئ v2 وانقل المستدعين تدريجياً', 'make v2 and move callers gradually'], ['عدّل القديمة مباشرة', 'edit the old one directly'], ['احذفها', 'delete it']], 0, B('من دون كسر ما يعمل.', 'Without breaking what works.')),
        Q(B('شكل الرد الموحد مفيد لأن:', 'A shared response shape helps because:'), [['المستدعي يتعامل مع كل الخدمات بالطريقة نفسها', 'callers handle every service the same way'], ['يقلل الـ nodes', 'it reduces nodes'], ['يخفي الأخطاء', 'it hides errors']], 0, B('كود واحد للتعامل.', 'One way of handling.'))
      ] },

    { title: B('الإعدادات والحالة', 'Configuration and state'),
      goal: B('تُخرج القيم الثابتة من داخل النودز، وتحفظ الحالة بين التشغيلات بشكل صحيح.', 'Move fixed values out of nodes and keep state between runs correctly.'),
      learn: [
        L(B('الإعدادات في مكان واحد', 'Settings in one place'),
          B('الأرقام وعناوين البريد والمعرّفات (sheet id، chat id، نسبة الضريبة) لا تُكتب داخل 20 نود. ضعها في workflow إعدادات (`svc: config`) أو جدول (Data Table أو شيت) وضع الأسرار في **credentials**. هكذا تغيّرها مرة واحدة. (`$env` لن يعمل إلا إذا سمح الخادم: n8n 2 يمنعه افتراضياً.)', 'Numbers, emails and IDs (sheet id, chat id, tax rate) should not be typed into 20 nodes. Put them in a settings workflow (`svc: config`), a table (a Data Table or a sheet), with secrets in **credentials**. Change them once. (`$env` works only if the server allows it: n8n 2 blocks it by default.)'),
          '✗ chat id typed in 12 Telegram nodes\n✓ svc: config → { alerts_chat: "...", vat: 0.14, sheet_id: "..." }\n✓ {{ $("svc: config").first().json.alerts_chat }}'),
        L(B('الحالة بين التشغيلات', 'State between runs'),
          B('هل تحتاج إلى تذكّر «آخر ID عولج» أو «آخر وقت»؟ الخيارات: `$getWorkflowStaticData(\'global\')` (بسيط، يُحفظ مع الـ workflow في التشغيلات الحقيقية فقط)، أو جدول في قاعدة بيانات (أوضح وأكثر أماناً إذا كان أكثر من workflow يحتاجه). لا تعتمد على الذاكرة بين تشغيلين.', 'Need to remember «the last processed ID» or «the last time»? Options: `$getWorkflowStaticData(\'global\')` (simple, saved with the workflow in production runs only), or a table in a database (clearer and safer if several workflows need it). Never rely on memory between two runs.'),
          "const state = $getWorkflowStaticData('global');\nconst since = state.lastId ?? 0;\n// … process items with id > since …\nstate.lastId = Math.max(since, ...$input.all().map(i => i.json.id));"),
        L(B('feature flags', 'Feature flags'),
          B('خانة في الإعدادات مثل `send_whatsapp: false` تتيح لك إيقاف جزء من النظام من دون تعديل الـ workflow: IF على الـ flag قبل هذا الجزء. مفيدة لتجربة شيء جديد على عميل واحد، أو لإيقاف قناة فيها مشكلة بسرعة.', 'A settings field like `send_whatsapp: false` lets you switch off part of the system without editing the workflow: an IF on the flag before that part. Useful for trying something new with one client, or quickly shutting a channel that has a problem.'),
          'config: { send_whatsapp: false, new_pricing_for: ["clinic-7"] }\nIF {{ $("Config").first().json.send_whatsapp }} → WhatsApp')
      ],
      practice: [
        B('ابحث عن كل القيم الثابتة المكررة في workflows لديك وانقلها إلى مكان واحد.', 'Find every repeated fixed value in your workflows and move it to one place.'),
        B('أنشئ `svc: config` يُرجع الإعدادات، واستدعه في أول 2 workflows.', 'Build `svc: config` returning the settings, and call it at the start of 2 workflows.'),
        B('احفظ آخر ID عولج بـ static data وجرّب تشغيلين.', 'Store the last processed ID in static data and test two runs.'),
        B('أضف flag يوقف الإشعارات واختبره.', 'Add a flag that turns notifications off and test it.')
      ],
      words: [
        W('configuration', 'الإعدادات التي تتحكم في سلوك النظام', 'the settings that control how a system behaves', 'Keep configuration out of the nodes.'),
        W('static data', 'بيانات صغيرة تُحفظ مع الـ workflow بين التشغيلات', 'small data saved with a workflow between runs', 'Store lastId in static data.'),
        W('feature flag', 'مفتاح تشغيل/إيقاف لجزء من النظام', 'an on/off switch for part of a system', 'Turn the WhatsApp feature flag off.'),
        W('hard-coded', 'قيمة مكتوبة داخل الكود أو النود مباشرة', 'a value typed directly into code or a node', 'The chat id is hard-coded in 12 nodes.'),
        W('single source of truth', 'مكان واحد هو المرجع لقيمة', 'one place that is the reference for a value', 'The config table is the single source of truth.')
      ],
      read: ['lib:n8n Docs: Environment variables', { lib: 'n8n Docs: Built-in methods and variables', what: B('ابحث عن getWorkflowStaticData واقرأ ملاحظاته.', 'Find getWorkflowStaticData and read its notes.') }],
      challenge: B('اجمع كل إعدادات مشروع كامل في مكان واحد، وأضف flag لكل قناة إرسال، واجعل الحالة (آخر عنصر) في جدول بدلاً من static data إذا كان أكثر من workflow يستخدمها.', 'Gather all settings of one project in one place, add a flag per sending channel, and keep the state (last item) in a table instead of static data if several workflows use it.'),
      quiz: [
        Q(B('static data تُحفظ في:', 'Static data is saved in:'), [['التشغيلات الحقيقية (لا اليدوية)', 'production runs (not manual ones)'], ['كل تشغيل', 'every run'], ['ولا مرة واحدة', 'never']], 0, B('التجربة اليدوية لا تحفظها.', 'Manual test runs do not save it.')),
        Q(B('أنسب مكان لـ API key:', 'The best place for an API key:'), [['n8n credential', 'an n8n credential'], ['workflow الإعدادات العادي', 'the plain settings workflow'], ['اسم النود', 'the node name']], 0, B('الأسرار لا توضع في الإعدادات العادية.', 'Secrets do not go in plain settings.')),
        Q(B('feature flag مفيد لأنه:', 'A feature flag helps to:'), [['يوقف جزءاً من دون تعديل الـ workflow', 'switch part off without editing the workflow'], ['يسرّع النظام', 'speed up the system'], ['يحفظ البيانات', 'store data']], 0, B('تحكم سريع.', 'Quick control.'))
      ] },

    { title: B('الطوابير والفصل بين الأجزاء', 'Queues and decoupling'),
      goal: B('تستقبل بسرعة وتعالج على مهل، من دون أن يضيع شيء إذا تعطّل جزء.', 'Receive quickly and process at your own pace, without losing anything if a part goes down.'),
      learn: [
        L(B('استقبل ← طابور ← عالج', 'Receive → queue → process'),
          B('الـ webhook يستقبل الحدث ويحفظه في **طابور** (جدول Postgres فيه status، أو Redis، أو RabbitMQ) ويرد بـ 200 فوراً. ويسحب workflow آخر من الطابور ويعالج. إذا تعطّلت المعالجة، تنتظر الأحداث في الطابور ولا تضيع.', 'The webhook receives, saves the event in a **queue** (a Postgres table with a status, Redis, or RabbitMQ) and answers 200 at once. Another workflow pulls from the queue and processes. If processing goes down, events wait in the queue instead of being lost.'),
          'Webhook → INSERT INTO events (payload, status) VALUES (…, \'new\') → 200\nSchedule (1 min) → SELECT … WHERE status = \'new\' LIMIT 50 → process → status = \'done\''),
        L(B('طابور بسيط في جدول', 'A simple table-based queue'),
          B('جدول `events(id, payload jsonb, status, attempts, created_at)`. يأخذ العامل دفعة `status = \'new\'`، ويعلّمها `processing`، ويعالجها، ويضعها `done` أو `failed` ويزيد `attempts`. بعد 5 محاولات تذهب إلى dead letter. مع Postgres استخدم `FOR UPDATE SKIP LOCKED` إذا كان هناك أكثر من عامل.', 'A table `events(id, payload jsonb, status, attempts, created_at)`. The worker takes a batch with `status = \'new\'`, marks it `processing`, handles it, then sets `done` or `failed` and increases `attempts`. After 5 attempts it goes to the dead letter. With Postgres use `FOR UPDATE SKIP LOCKED` if there are several workers.'),
          "UPDATE events SET status = 'processing'\nWHERE id IN (SELECT id FROM events WHERE status = 'new'\n             ORDER BY id LIMIT 50 FOR UPDATE SKIP LOCKED)\nRETURNING id, payload;"),
        L(B('متى تحتاج إلى طابور', 'When you need a queue'),
          B('عندما: تأتي الأحداث على دفعات كبيرة فجأة، أو تكون المعالجة بطيئة (AI، PDF)، أو يكون للخدمة التي بعدك حد للطلبات، أو لا يجوز أن يضيع أي حدث. إذا كان الـ workflow صغيراً وبسيطاً، فالطابور تعقيد زائد.', 'When: events arrive in sudden big bursts, processing is slow (AI, PDF), the next service has a rate limit, or no event may ever be lost. For a small simple workflow, a queue is extra complexity.'),
          'burst of 2,000 form posts in 5 min → queue → steady 50/min to the CRM')
      ],
      practice: [
        B('أنشئ جدول events في Postgres (أو Supabase) وwebhook يحفظ فيه فقط.', 'Create an events table in Postgres (or Supabase) and a webhook that only saves into it.'),
        B('أنشئ عاملاً يعمل كل دقيقة، يأخذ 10 ويعالجها ويعلّم الحالة.', 'Build a worker that runs every minute, takes 10, processes and marks the status.'),
        B('أوقف العامل وأرسل 30 حدثاً، ثم شغّله وتأكد أنه لحق بها كلها.', 'Stop the worker and send 30 events, then start it and see it catch up on all of them.'),
        B('أضف عمود attempts وdead letter بعد 3 إخفاقات.', 'Add an attempts column and a dead letter after 3 failures.')
      ],
      words: [
        W('message queue', 'طابور يحفظ الرسائل حتى تُعالج', 'a line that holds messages until they are processed', 'Put each webhook event in a message queue.'),
        W('decouple', 'تفصل جزأين ليعمل كل واحد وحده', 'to separate two parts so each works on its own', 'A queue decouples receiving from processing.'),
        W('burst', 'كمية كبيرة تأتي فجأة في وقت قصير', 'a large amount arriving suddenly in a short time', 'The queue absorbs the burst.'),
        W('skip locked', 'تتخطى الصفوف التي يمسكها عامل آخر', 'skipping rows another worker has locked', 'SKIP LOCKED lets two workers share the queue.'),
        W('backlog', 'العمل المتراكم الذي لم يُعالج بعد', 'work piled up and not yet processed', 'The worker cleared the backlog in ten minutes.')
      ],
      read: ['lib:n8n Docs: Postgres node', { t: 'PostgreSQL: SELECT … FOR UPDATE SKIP LOCKED', url: 'https://www.postgresql.org/docs/current/sql-select.html#SQL-FOR-UPDATE-SHARE', what: B('اقرأ فقرة SKIP LOCKED فقط.', 'Read only the SKIP LOCKED paragraph.') }],
      challenge: B('ابنِ نظام استقبال طلبات بطابور في جدول: webhook سريع، عامل بدفعات، حالات (new/processing/done/failed)، محاولات، وdead letter، وجرّبه بـ 200 طلب دفعة واحدة.', 'Build an order intake system with a table queue: a fast webhook, a batch worker, statuses (new/processing/done/failed), attempts and a dead letter, and test it with 200 orders at once.'),
      quiz: [
        Q(B('ميزة الطابور الأساسية:', 'The main benefit of a queue:'), [['لا تضيع الأحداث إذا تعطّلت المعالجة', 'events are not lost if processing goes down'], ['كود أقل', 'less code'], ['من دون قاعدة بيانات', 'no database']], 0, B('تنتظر في الطابور.', 'They wait in the queue.')),
        Q(B('`FOR UPDATE SKIP LOCKED` مفيد لما:', '`FOR UPDATE SKIP LOCKED` helps when:'), [['أكثر من عامل يسحب من الطابور نفسه', 'several workers pull from the same queue'], ['عامل واحد فقط', 'there is one worker'], ['لا يوجد جدول', 'there is no table']], 0, B('كل عامل يأخذ صفوفاً مختلفة.', 'Each worker gets different rows.')),
        Q(B('workflow صغير بـ 5 أحداث في اليوم:', 'A small workflow with 5 events a day:'), [['غالباً لا يحتاج إلى طابور', 'probably needs no queue'], ['يجب استخدام RabbitMQ', 'must use RabbitMQ'], ['يجب وجود 3 عمّال', 'needs 3 workers']], 0, B('لا تعقّد من دون سبب.', 'No complexity without a reason.'))
      ] },

    { title: B('توثيق المعمارية', 'Documenting the architecture'),
      goal: B('أي شخص (أو أنت بعد 6 أشهر) يفهم النظام في 10 دقائق.', 'Anyone (or you in 6 months) understands the system in 10 minutes.'),
      learn: [
        L(B('رسمة النظام', 'The system diagram'),
          B('مربعات للأجزاء (workflows، قواعد بيانات، خدمات خارجية) وأسهم لاتجاه البيانات، ومكتوب على كل سهم ما الذي ينتقل. أداة نصية مثل Mermaid تُحفظ في Git بجانب الـ workflows وتُحدَّث بسهولة.', 'Boxes for the parts (workflows, databases, outside services) and arrows for the direction of data, with what flows written on each arrow. A text tool like Mermaid lives in Git next to the workflows and is easy to update.'),
          'flowchart LR\n  Form -->|booking| Intake[Intake webhook]\n  Intake -->|event| Q[(events table)]\n  Q --> Worker[Booking worker]\n  Worker -->|reminder| Telegram'),
        L(B('صفحة لكل workflow', 'A page per workflow'),
          B('في الوصف أو README قصير: ماذا يفعل (سطر)، التريجر والجدولة، المدخلات والمخرجات، الخدمات التي يستخدمها، من المسؤول، وماذا يحدث إذا فشل. هذا يوفّر ساعات وقت الأعطال.', 'In the description or a short README: what it does (one line), trigger and schedule, inputs and outputs, services it uses, who owns it, and what happens if it fails. This saves hours during incidents.'),
          'Booking worker · every minute\nIn: events (status new) · Out: Telegram reminders, bookings table\nUses: svc: notify, svc: format phone · Owner: Mahmoud\nOn failure: Error workflow → #alerts'),
        L(B('سجل القرارات (ADR)', 'Decision records (ADR)'),
          B('عندما تتخذ قراراً مهماً (طابور في Postgres بدلاً من Redis مثلاً)، اكتب صفحة قصيرة: السياق، القرار، البدائل التي رفضتها ولماذا، والنتائج. بعد سنة لن يسأل أحد «لماذا فعلنا هذا؟».', 'When you make an important decision (a Postgres queue instead of Redis, for example), write a short page: the context, the decision, the alternatives you rejected and why, and the consequences. A year later nobody asks «why did we do this?».'),
          'ADR-003: Queue in Postgres\nContext: 2k events/day, Postgres already running\nDecision: table queue with SKIP LOCKED\nRejected: Redis (one more service to run)\nConsequence: simple ops; revisit above 50k/day')
      ],
      practice: [
        B('ارسم نظام مشروعك بـ Mermaid واحفظه في Git.', 'Draw your project’s system in Mermaid and save it in Git.'),
        B('اكتب صفحة لكل workflow بهذه الخانات.', 'Write a page for each workflow with these fields.'),
        B('اكتب ADR واحداً لقرار اتخذته هذا الأسبوع.', 'Write one ADR for a decision you made this week.'),
        B('أعطِ التوثيق لشخص يقرؤه وسجّل الأسئلة التي سألها.', 'Give the docs to someone to read and note the questions they ask.')
      ],
      words: [
        W('architecture', 'الشكل العام للنظام وأجزاؤه وعلاقاتها', 'the overall shape of a system, its parts and their relations', 'Draw the architecture before you build.'),
        W('diagram', 'رسمة توضح الأجزاء والعلاقات', 'a drawing that shows parts and relations', 'Keep the diagram in Git.'),
        W('adr', 'سجل قرار معماري: السياق والقرار والبدائل', 'an architecture decision record: context, decision, alternatives', 'Write an ADR for the queue choice.'),
        W('owner', 'الشخص المسؤول عن جزء', 'the person responsible for a part', 'Every workflow needs an owner.'),
        W('mermaid', 'لغة نصية لرسم المخططات', 'a text language for drawing diagrams', 'GitHub renders Mermaid diagrams.')
      ],
      read: [{ t: 'Mermaid: Flowchart syntax', url: 'https://mermaid.js.org/syntax/flowchart.html', what: B('اقرأ الجزء الأول وأنشئ رسمة بسيطة.', 'Read the first part and draw a simple chart.') }, { t: 'Architecture decision records (adr.github.io)', url: 'https://adr.github.io/', what: B('انظر إلى قالب ADR بسيط.', 'Look at a simple ADR template.') }],
      challenge: B('وثّق مشروعاً كاملاً: رسمة Mermaid، وصفحة لكل workflow، و2 ADR، وتأكد أن شخصاً غيرك فهمه من التوثيق فقط.', 'Document a whole project: a Mermaid diagram, a page per workflow and 2 ADRs, and check someone else understood it from the docs alone.'),
      quiz: [
        Q(B('يُكتب في ADR:', 'An ADR records:'), [['السياق والقرار والبدائل', 'the context, decision and alternatives'], ['كل الكود', 'all the code'], ['كلمات السر', 'passwords']], 0, B('لماذا فعلنا هذا.', 'Why we did it.')),
        Q(B('لماذا Mermaid بدلاً من صورة؟', 'Why Mermaid instead of an image?'), [['نص في Git يسهل تحديثه ومراجعته', 'text in Git, easy to update and review'], ['أجمل', 'prettier'], ['أسرع في التشغيل', 'runs faster']], 0, B('يُعامل مثل الكود.', 'It is treated like code.')),
        Q(B('أهم خانة وقت العطل:', 'The most useful field during an incident:'), [['ماذا يحدث إذا فشل ومن المسؤول', 'what happens on failure and the owner'], ['لون الـ workflow', 'the workflow colour'], ['تاريخ الإنشاء', 'the creation date']], 0, B('تصل إلى الحل بسرعة.', 'Reach the fix fast.'))
      ] },

    { title: B('مراجعة الأسبوع ومشروعه', 'Week review and project'),
      goal: B('تجمع الأنماط والخدمات والإعدادات والطوابير والتوثيق في نظام واحد.', 'Combine patterns, services, settings, queues and documentation in one system.'),
      review: [
        B('الأنماط: خط مستقيم، موزّع، منسّق وعمّال — ومتى تستخدم كل واحد.', 'Patterns: pipeline, router, orchestrator and workers — and when to use each.'),
        B('الـ sub-workflows كخدمات بمدخلات محددة ورد ثابت وإصدارات.', 'Sub-workflows as services with defined inputs, a fixed response and versions.'),
        B('الإعدادات في مكان واحد، والحالة بين التشغيلات، والـ feature flags.', 'Settings in one place, state between runs, and feature flags.'),
        B('الطابور: استقبل بسرعة، عالج بدفعات، حالات ومحاولات وdead letter.', 'The queue: receive fast, process in batches, statuses, attempts and a dead letter.'),
        B('التوثيق: رسمة، صفحة لكل workflow، وADR.', 'Docs: a diagram, a page per workflow, and ADRs.')
      ],
      project: B('أعد بناء نظام حجوزات (أو طلبات) بالمعمارية الجديدة: webhook استقبال بطابور في جدول، عامل بدفعات، موزّع حسب نوع الطلب، 3 خدمات (notify، find customer، format phone)، إعدادات وflags في مكان واحد، وتوثيق كامل (Mermaid + صفحات + ADR). اختبره بـ 200 حدث.', 'Rebuild a booking (or order) system with the new architecture: an intake webhook with a table queue, a batch worker, a router by request type, 3 services (notify, find customer, format phone), settings and flags in one place, and full docs (Mermaid + pages + ADR). Test it with 200 events.'),
      test: [
        Q(B('نمط مناسب لمدخل واحد بأنواع كثيرة:', 'A pattern for one entry with many kinds of input:'), [['الموزّع', 'the router'], ['الخط المستقيم فقط', 'only the pipeline'], ['لا يوجد', 'none']], 0, B('Switch يوزّع.', 'A Switch routes.')),
        Q(B('المنسّق يقوم بـ:', 'The orchestrator:'), [['تقسيم العمل وجمع النتائج', 'splits the work and collects results'], ['معالجة كل عنصر وحده', 'processes every item itself'], ['تخزين الإعدادات', 'stores settings']], 0, B('العمّال يعالجون.', 'Workers do the processing.')),
        Q(B('خدمة تُرجع شكلاً مختلفاً كل مرة:', 'A service returning a different shape each time:'), [['تصعّب الأمر على المستدعي', 'makes life hard for callers'], ['عادي', 'is fine'], ['أسرع', 'is faster']], 0, B('رد ثابت.', 'Keep a fixed response.')),
        Q(B('تغيير يكسر في خدمة:', 'A breaking change to a service:'), [['أنشئ v2', 'create v2'], ['عدّل وانتهى', 'just edit it'], ['امسح القديمة فوراً', 'delete the old one at once']], 0, B('نقل تدريجي.', 'Gradual move.')),
        Q(B('نسبة الضريبة مكتوبة في 15 نود. الحل:', 'The tax rate is typed in 15 nodes. Fix:'), [['مكان إعدادات واحد', 'one settings place'], ['تتركها', 'leave it'], ['تكتبها في 16', 'type it in a 16th']], 0, B('مصدر واحد.', 'A single source.')),
        Q(B('static data لا تُحفظ في:', 'Static data is not saved in:'), [['التشغيل اليدوي من المحرر', 'manual runs from the editor'], ['التشغيل بالتريجر', 'trigger runs'], ['الإنتاج', 'production']], 0, B('للتجربة استخدم جدول.', 'Use a table for tests.')),
        Q(B('يُنشأ الـ feature flag بـ:', 'A feature flag is built with:'), [['IF على قيمة في الإعدادات', 'an IF on a settings value'], ['تعديل الـ workflow كل مرة', 'editing the workflow each time'], ['نود Wait', 'a Wait node']], 0, B('تشغيل/إيقاف من الإعدادات.', 'On/off from settings.')),
        Q(B('الـ webhook في نظام بطابور:', 'The webhook in a queue system:'), [['يحفظ ويرد بسرعة', 'saves and replies quickly'], ['يعالج كل شيء أولاً', 'processes everything first'], ['لا يرد', 'never replies']], 0, B('المعالجة لاحقاً.', 'Processing comes later.')),
        Q(B('بعد 5 محاولات فاشلة يذهب الحدث إلى:', 'After 5 failed attempts the event goes to:'), [['dead letter', 'the dead letter'], ['يُمسح', 'deletion'], ['يُعاد إلى الأبد', 'endless retries']], 0, B('ترجع إليه بعد الإصلاح.', 'Come back after the fix.')),
        Q(B('طابور مفيد لما:', 'A queue is useful when:'), [['هناك دفعات كبيرة فجأة أو معالجة بطيئة', 'there are sudden bursts or slow processing'], ['دائماً', 'always'], ['أبدًا', 'never']], 0, B('حسب الحاجة.', 'When needed.')),
        Q(B('ADR يجيب عن:', 'An ADR answers:'), [['لماذا اخترنا هذا', 'why we chose this'], ['أين الكود', 'where the code is'], ['من أجازه ومتى', 'who is on leave when']], 0, B('القرار وسياقه.', 'The decision and its context.')),
        Q(B('صفحة الـ workflow يجب أن تحتوي على:', 'A workflow page must include:'), [['المسؤول وما يحدث إذا فشل', 'the owner and what happens on failure'], ['كل الـ JSON', 'all the JSON'], ['لا شيء', 'nothing']], 0, B('لوقت الأعطال.', 'For incidents.'))
      ] }
  ]
};
