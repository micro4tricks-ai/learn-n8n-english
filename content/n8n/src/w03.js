// n8n week 3 — Triggers and scheduling.
const B = (ar, en) => ({ ar, en });
module.exports = {
  level: B('مبتدئ', 'Beginner'),
  title: B('الـ Triggers والجدولة', 'Triggers and scheduling'),
  goal: B('تختار الـ trigger المناسب لكل مهمة: جدول زمني، أو Webhook، أو trigger من تطبيق، أو نموذج، أو محادثة، وتضبط المواعيد والتوقيت، وتمنع التكرار في الـ polling.',
          'Choose the right trigger for each job — a schedule, a webhook, an app trigger, a form or a chat — set times and timezones correctly, and avoid duplicates when polling.'),
  days: [
    { title: B('أنواع الـ triggers', 'Kinds of triggers'),
      goal: B('تعرف الفرق بين الـ triggers وتختار الأنسب، وتفهم معنى workflow active.', 'Know the difference between triggers, choose the best one, and understand what an active workflow is.'),
      learn: [
        { h: B('4 عائلات', 'Four families'),
          p: B('Manual (للتجربة)، وSchedule (موعد)، وWebhook/Form/Chat (شخص يرسل إليك)، وApp triggers (مثل Gmail Trigger، وهذا غالباً polling أو webhook من الخدمة). الـ workflow يبدأ من trigger واحد أو أكثر.', 'Manual (for testing), Schedule (a time), Webhook/Form/Chat (someone sends you something), and app triggers (such as Gmail Trigger, usually polling or a webhook from the service). A workflow starts from one trigger or more.'),
          ex: 'Every day at 8:00        → Schedule Trigger\nNew form submission      → n8n Form Trigger\nNew email in Gmail       → Gmail Trigger (polling)\nPayment from Stripe      → Webhook / Stripe Trigger' },
        { h: B('active (published)', 'Active (published)'),
          p: B('الـ trigger يعمل وحده فقط عندما يكون الـ workflow في حالة active / published. وأثناء البناء، Execute workflow يجرّب مرة واحدة. لا تنسَ تفعيله بعد أن تنتهي.', 'A trigger runs on its own only when the workflow is active / published. While building, Execute workflow tests it once. Don\'t forget to activate it when you finish.'),
          ex: 'Built → tested with Execute → activated → check Executions next morning' },
        { h: B('اختر بشكل صحيح', 'Choosing well'),
          p: B('إذا كانت الخدمة ترسل webhook فاستخدمه (فوري وأوفر). وإذا لم يوجد، polling كل فترة. وإذا كانت المهمة مرتبطة بوقت، Schedule.', 'If the service can send a webhook, use it (instant and cheaper). If not, poll every so often. If the job depends on time, use Schedule.'),
          ex: 'Webhook: instant, 1 request per event\nPolling every 5 min: up to 5 min late, 288 checks a day' }
      ],
      practice: [
        B('اكتب 6 مهام من عملك ولكل واحدة الـ trigger المناسب والسبب.', 'List 6 tasks from your work and the right trigger for each, with the reason.'),
        B('أنشئ workflow بـ Manual Trigger ثم استبدله بـ Schedule وفعّله.', 'Build a workflow with a Manual Trigger, then switch it to a Schedule and activate it.'),
        B('افتح Executions بعد ساعة وتأكد أنه عمل وحده.', 'Open Executions an hour later and check that it ran on its own.'),
        B('أنشئ workflow بـ triggerين (Schedule + Manual) للخطوات نفسها.', 'Build a workflow with two triggers (Schedule + Manual) feeding the same steps.')
      ],
      words: ['activate / publish', 'Gmail Trigger',
        { t: 'event', m: B('حدث يقع فيشغّل الـ workflow (رسالة، دفع، نموذج)', 'something that happens and starts a workflow (a message, a payment, a form)'), ex: 'Each new order is an event.' },
        { t: 'multiple triggers', m: B('أكثر من trigger في الـ workflow نفسه', 'more than one trigger in the same workflow'), ex: 'Run it every hour, or manually when needed.' },
        { t: 'instant vs polling', m: B('فوري (الخدمة ترسل) مقابل فحص دوري (أنت تسأل)', 'instant (the service pushes) vs. periodic checks (you ask)'), ex: 'Webhooks are instant; polling can be minutes late.' }],
      read: ['lib:n8n Course: Level 1', { lib: 'n8n Docs: Webhook node', what: B('اقرأ المقدمة والفرق بين Test URL وProduction URL.', 'Read the introduction and the difference between the test and production URLs.') }],
      challenge: B('أنشئ جدول «trigger map» لكل workflows عندك: الـ trigger، والتكرار، وأقصى تأخير مقبول.', 'Make a "trigger map" table for all your workflows: the trigger, how often, and the maximum acceptable delay.'),
      quiz: [
        { q: B('متى يعمل الـ Schedule Trigger وحده؟', 'When does a Schedule Trigger run on its own?'), o: [B('عندما يكون الـ workflow في حالة active', 'when the workflow is active'), B('دائماً', 'always'), B('عندما تفتح n8n', 'when you open n8n')], a: 0, why: B('دون تفعيل، يعمل فقط عندما تجرّبه.', 'Without activation it only runs when you test.') },
        { q: B('الخدمة تدعم webhooks. الأفضل:', 'The service supports webhooks. Better to use:'), o: ['webhook', 'polling every minute', 'Manual Trigger'], a: 0, why: B('فوري وطلبات أقل.', 'Instant and fewer requests.') },
        { q: B('معنى polling كل 5 دقائق:', 'Polling every 5 minutes means:'), o: [B('قد تتأخر حتى 5 دقائق', 'you may be up to 5 minutes late'), B('فوري', 'instant'), B('مرة في اليوم', 'once a day')], a: 0, why: B('تسأل كل فترة.', 'You ask every interval.') }
      ] },

    { title: B('Schedule Trigger والـ cron', 'The Schedule Trigger and cron'),
      goal: B('تضبط مواعيد دقيقة بالـ intervals والـ cron، وتفهم التوقيت والتوقيت الصيفي.', 'Set precise times with intervals and cron, and understand timezones and daylight saving time.'),
      learn: [
        { h: B('interval أم cron', 'Interval or cron'),
          p: B('Schedule Trigger فيه intervals جاهزة (كل X دقيقة، كل يوم الساعة 8، كل أسبوع يوم الأحد…) وإذا احتجت شيئاً أدق: Custom (cron).', 'The Schedule Trigger has ready intervals (every X minutes, every day at 8, every week on Sunday…) and, for anything finer, Custom (cron).'),
          ex: 'Every weekday at 09:00 → cron: 0 9 * * 1-5\nEvery 15 minutes       → */15 * * * *\nFirst day of the month → 0 8 1 * *' },
        { h: B('اقرأ الـ cron', 'Reading cron'),
          p: B('5 خانات: الدقيقة، الساعة، يوم الشهر، الشهر، يوم الأسبوع. `*` = أي، `*/15` = كل 15، `1-5` = من الاثنين إلى الجمعة (0 = الأحد).', 'Five fields: minute, hour, day of month, month, day of week. `*` = any, `*/15` = every 15, `1-5` = Monday to Friday (0 = Sunday).'),
          ex: '┌ minute ┌ hour ┌ day ┌ month ┌ weekday\n   30      18     *     *      5     → Fridays at 18:30' },
        { h: B('التوقيت', 'Timezones'),
          p: B('في Workflow settings يوجد Timezone. إذا لم يكن مضبوطاً، فقد يصل تقرير «8 صباحاً» الساعة 5. وانتبه إلى التوقيت الصيفي في البلاد التي تغيّر الساعة.', 'Workflow settings have a Timezone. If it\'s wrong, your "8 am" report may arrive at 5. Watch out for daylight saving time in countries that change the clock.'),
          ex: 'Workflow settings → Timezone → Africa/Cairo' }
      ],
      practice: [
        B('اكتب cron لـ 5 مواعيد: كل ساعة، كل يوم 7 صباحاً، الأحد والأربعاء 10، أول يوم في الشهر، كل 10 دقائق في ساعات العمل.', 'Write cron for 5 schedules: hourly, daily at 7 am, Sunday and Wednesday at 10, the first of the month, every 10 minutes during working hours.'),
        B('جرّب كل cron في crontab.guru وتأكد.', 'Check every cron in crontab.guru.'),
        B('اضبط Timezone في workflow وتأكد من موعد التشغيل القادم.', 'Set the timezone in a workflow and check the next run time.'),
        B('أنشئ workflow يرسل لك رسالة كل يوم الساعة 9 بـ `{{ $now.toFormat("cccc dd LLL") }}`.', 'Build a workflow that messages you every day at 9 with `{{ $now.toFormat("cccc dd LLL") }}`.')
      ],
      words: [
        { t: 'interval', m: B('مسافة زمنية ثابتة بين كل تشغيل', 'a fixed time between runs'), ex: 'Run every 30 minutes.' },
        { t: 'cron expression', m: B('5 خانات تحدد موعد التشغيل', 'five fields that define when to run'), ex: '0 9 * * 1-5' },
        { t: 'day of week (cron)', m: B('آخر خانة في الـ cron: من 0 الأحد إلى 6 السبت', 'the last cron field: 0 Sunday to 6 Saturday'), ex: '1-5 = Monday to Friday' },
        { t: 'daylight saving time', m: B('تغيير الساعة في الصيف في بعض البلاد', 'moving the clock in summer in some countries'), ex: 'The run shifts by an hour after DST.' },
        { t: 'workflow settings', m: B('إعدادات الـ workflow: التوقيت، الـ error workflow، حفظ التنفيذات', 'a workflow\'s settings: timezone, error workflow, saving executions'), ex: 'Set the timezone in workflow settings.' }],
      read: ['lib:crontab.guru', 'lib:n8n Docs: Schedule Trigger'],
      challenge: B('أنشئ «daily digest»: كل يوم عمل الساعة 8:30 يجمع شيئاً (طقس أو أخبار أو مهام) ويرسله على Telegram، والتوقيت مضبوط.', 'Build a "daily digest": every working day at 8:30 it collects something (weather, news or tasks) and sends it to Telegram, with the timezone set correctly.'),
      quiz: [
        { q: B('معنى `0 9 * * 1-5`:', '`0 9 * * 1-5` means:'), o: [B('9 صباحاً من الاثنين إلى الجمعة', '9 am Monday to Friday'), B('كل 9 دقائق', 'every 9 minutes'), B('9 مساءً كل يوم', '9 pm every day')], a: 0, why: B('دقيقة 0، ساعة 9، أيام 1-5.', 'Minute 0, hour 9, days 1–5.') },
        { q: B('معنى `*/15 * * * *`:', '`*/15 * * * *` means:'), o: [B('كل 15 دقيقة', 'every 15 minutes'), B('الساعة 15', 'at 15:00'), B('يوم 15', 'on the 15th')], a: 0, why: B('*/15 في خانة الدقائق.', '*/15 in the minute field.') },
        { q: B('التقرير يصل متأخراً 3 ساعات. غالباً:', 'The report arrives 3 hours off. Most likely:'), o: [B('التوقيت (timezone) خاطئ', 'the timezone is wrong'), B('الإنترنت بطيء', 'slow internet'), B('الـ cron خاطئ', 'the cron is wrong')], a: 0, why: B('فرق التوقيت.', 'A timezone difference.') }
      ] },

    { title: B('triggers التطبيقات والـ polling', 'App triggers and polling'),
      goal: B('تستخدم app triggers والـ RSS، وتمنع معالجة العنصر نفسه مرتين.', 'Use app triggers and RSS, and avoid processing the same item twice.'),
      learn: [
        { h: B('كيف يعمل الـ polling', 'How polling works'),
          p: B('n8n يسأل الخدمة كل فترة «هل من جديد منذ آخر مرة؟». triggers مثل Gmail Trigger وGoogle Sheets Trigger فيها Poll Times تحدد أنت بها كل كم من الوقت.', 'n8n asks the service every so often, "anything new since last time?". Triggers such as Gmail Trigger and Google Sheets Trigger have Poll Times so you choose how often.'),
          ex: 'Gmail Trigger → Poll Times: every 5 minutes → Filter: label "invoices"' },
        { h: B('منع التكرار', 'Avoiding duplicates'),
          p: B('إذا كنت تقرأ من مصدر يعيد كل شيء في كل مرة (مثل RSS أو API)، استخدم Remove Duplicates بخيار «Remove Items Processed in Previous Executions» لكي لا ترسل الخبر نفسه مرة أخرى.', 'If a source returns everything each time (like RSS or an API), use Remove Duplicates with "Remove Items Processed in Previous Executions" so you don\'t send the same item again.'),
          ex: 'Schedule (hourly) → RSS Read → Remove Duplicates (by link, previous executions) → Telegram' },
        { h: B('الفلترة المبكرة', 'Filter early'),
          p: B('فلتر في الـ trigger إن أمكن (label، query، folder) بدلاً من أن تحضر كل شيء وتفلتر لاحقاً. أسرع وأقل استهلاكاً.', 'Filter in the trigger when you can (label, query, folder) instead of fetching everything and filtering later. Faster and lighter.'),
          ex: 'Gmail search: from:billing@ has:attachment newer_than:1d' }
      ],
      practice: [
        B('أنشئ Gmail Trigger بفلتر (label أو search) وتأكد أنه يلتقط الإيميلات الصحيحة.', 'Set up a Gmail Trigger with a filter (label or search) and check it catches the right emails.'),
        B('أنشئ RSS لموقع أخبار تقنية، كل ساعة، وأرسل الجديد فقط على Telegram.', 'Read a tech news RSS feed hourly and send only new items to Telegram.'),
        B('شغّل الـ workflow مرتين متتاليتين وتأكد أنه لم يُرسل شيء مرتين.', 'Run the workflow twice in a row and check nothing was sent twice.'),
        B('اكتب جدولاً: لكل trigger في عملك، polling أم webhook، وكل كم من الوقت.', 'Write a table: for each trigger in your work, polling or webhook, and how often.')
      ],
      words: ['RSS Read', 'Remove Items Processed in Previous Executions',
        { t: 'poll times', m: B('كل كم من الوقت يسأل الـ trigger الخدمة', 'how often a trigger checks the service'), ex: 'Poll Times: every 10 minutes' },
        { t: 'deduplication', m: B('منع تكرار العنصر نفسه', 'preventing the same item from being handled twice'), ex: 'Deduplicate by the article link.' },
        { t: 'search query (filter)', m: B('شرط بحث في الـ trigger يحضر ما تريده فقط', 'a search condition in the trigger that fetches only what you need'), ex: 'from:billing@ has:attachment' }],
      read: ['lib:n8n Docs: Gmail node', { lib: 'Public APIs', what: B('ابحث عن API أو RSS مجاني يمكنك أن تنفّذ عليه polling.', 'Find a free API or RSS feed you can poll.') }],
      challenge: B('أنشئ «news radar»: 3 مصادر RSS، كل ساعة، دون تكرار، ولا تُرسل إلا العناوين التي فيها كلمات معينة.', 'Build a "news radar": 3 RSS sources, hourly, no duplicates, sending only headlines that contain certain keywords.'),
      quiz: [
        { q: B('لماذا يحتاج RSS إلى Remove Duplicates؟', 'Why does RSS need Remove Duplicates?'), o: [B('يعيد الأخبار نفسها في كل مرة', 'it returns the same items every time'), B('من أجل السرعة', 'for speed'), B('لا يحتاج إليه', 'it doesn\'t')], a: 0, why: B('بدونه سترسل الخبر نفسه.', 'Without it you\'d resend the same item.') },
        { q: B('أفضل مكان للفلترة:', 'The best place to filter:'), o: [B('في الـ trigger إن أمكن', 'in the trigger when possible'), B('في آخر node', 'in the last node'), B('لا داعي', 'no need')], a: 0, why: B('بيانات أقل من البداية.', 'Less data from the start.') },
        { q: B('تحدد Poll Times:', 'Poll Times sets:'), o: [B('كل كم من الوقت يسأل الخدمة', 'how often to check the service'), B('كلمة المرور', 'the password'), B('عدد الـ items', 'the number of items')], a: 0, why: B('تكرار الفحص.', 'The check frequency.') }
      ] },

    { title: B('Webhook بعمق', 'Webhooks in depth'),
      goal: B('تضبط Webhook للإنتاج: الـ path، والـ method، والحماية، وطريقة الرد.', 'Set up a production webhook: path, method, protection and how it responds.'),
      learn: [
        { h: B('إعدادات الـ Webhook', 'Webhook settings'),
          p: B('HTTP Method (GET/POST…)، وPath (جزء الـ URL)، وAuthentication (Basic أو Header أو JWT)، وRespond: فوراً، أو عندما تنتهي آخر node، أو بـ Respond to Webhook.', 'HTTP Method (GET/POST…), Path (part of the URL), Authentication (Basic, Header or JWT), and Respond: immediately, when the last node finishes, or via Respond to Webhook.'),
          ex: 'POST /webhook/new-order\nAuthentication: Header Auth (X-Api-Key)\nRespond: Using "Respond to Webhook" node' },
        { h: B('رد بسرعة', 'Respond fast'),
          p: B('خدمات كثيرة تنتظر رداً خلال ثوانٍ وإلا أعادت الإرسال. إذا كان العمل ثقيلاً: رد بـ 200 مباشرة، ثم أكمل العمل.', 'Many services wait only a few seconds for a reply, then retry. If the work is heavy, reply 200 right away and do the work afterwards.'),
          ex: 'Webhook → Respond to Webhook (200 {"ok":true}) → heavy processing…' },
        { h: B('الـ URL في الإنتاج', 'The production URL'),
          p: B('على السيرفر، يجب أن يعرف n8n عنوانه العام لكي يكتب الـ Webhook URL بشكل صحيح: متغيّر WEBHOOK_URL. بدونه قد يظهر الـ URL على أنه localhost.', 'On a server, n8n must know its public address to show the right webhook URL: the WEBHOOK_URL variable. Without it the URL may show localhost.'),
          ex: 'WEBHOOK_URL=https://n8n.example.com/' }
      ],
      practice: [
        B('أنشئ Webhook بـ POST وHeader Auth، واختبره بـ curl مرة بالمفتاح ومرة دونه.', 'Create a POST webhook with Header Auth, and test it with curl once with the key and once without.'),
        B('أنشئ رداً بـ Respond to Webhook برمز 201 وbody JSON.', 'Reply with Respond to Webhook using code 201 and a JSON body.'),
        B('أنشئ webhook يرد فوراً ويكمل عملاً بطيئاً (Wait 10 ثوانٍ) بعدها.', 'Build a webhook that replies immediately and then does slow work (Wait 10 seconds).'),
        B('اكتب في README الـ Webhook URL والـ method والـ header المطلوب.', 'Document the webhook URL, method and required header in a README.')
      ],
      words: ['WEBHOOK_URL',
        { t: 'webhook path', m: B('الجزء الأخير من الـ URL الذي يحدد الـ webhook', 'the last part of the URL that identifies the webhook'), ex: '/webhook/new-order' },
        { t: 'Basic Auth', m: B('حماية باسم مستخدم وكلمة مرور في الطلب', 'protection with a username and password in the request'), ex: 'Authorization: Basic …' },
        { t: 'response code', m: B('الـ status الذي يرد به الـ webhook', 'the status code the webhook replies with'), ex: 'Respond with 201 Created.' },
        { t: 'Respond immediately', m: B('الـ webhook يرد مباشرة قبل أن ينتهي الـ workflow', 'the webhook replies at once, before the workflow finishes'), ex: 'Use it when the work takes long.' }],
      read: ['lib:n8n Docs: Webhook node', 'lib:Webhook.site'],
      challenge: B('أنشئ «order intake API»: POST محمي بـ header، يتحقق من الحقول، ويرد بـ 400 إذا نقص شيء و201 إذا كان كل شيء صحيحاً، ويسجّل الطلب في Sheet.', 'Build an "order intake API": a header-protected POST that validates fields, replies 400 when something is missing and 201 when it\'s fine, and logs the order to a sheet.'),
      quiz: [
        { q: B('لماذا ترد على الـ webhook بسرعة؟', 'Why reply to a webhook quickly?'), o: [B('قد تعيد الخدمة الإرسال إذا تأخرت', 'the sender may retry if you are slow'), B('من أجل الشكل', 'for looks'), B('غير مهم', 'it doesn\'t matter')], a: 0, why: B('timeout ثم retry.', 'timeout, then retry.') },
        { q: B('على السيرفر، يظهر الـ Webhook URL على أنه localhost. الحل:', 'On a server, the webhook URL shows localhost. The fix:'), o: [B('تضبط WEBHOOK_URL', 'set WEBHOOK_URL'), B('تغيّر الـ path', 'change the path'), B('تعيد تشغيل الجهاز', 'restart the machine')], a: 0, why: B('n8n يحتاج إلى عنوانه العام.', 'n8n needs its public address.') },
        { q: B('يقوم Header Auth في الـ Webhook بـ:', 'Header Auth on a webhook:'), o: [B('رفض الطلبات التي ليس فيها header صحيح', 'rejects requests without the right header'), B('تشفير البيانات', 'encrypts the data'), B('تسريع الرد', 'speeds up the reply')], a: 0, why: B('حماية بسيطة.', 'Simple protection.') }
      ] },

    { title: B('النماذج والمحادثة والـ sub-workflows', 'Forms, chat and called workflows'),
      goal: B('تستقبل بيانات بـ n8n Form، وتبدأ workflow من محادثة، وتجعل workflow يشغّل workflow آخر.', 'Collect data with an n8n form, start a workflow from a chat, and let one workflow call another.'),
      learn: [
        { h: B('n8n Form Trigger', 'The n8n Form Trigger'),
          p: B('ينشئ نموذجاً له رابط: تختار الحقول (نص، إيميل، رقم، قائمة، ملف)، وبعد الإرسال تعرض رسالة أو تحوّل إلى صفحة. ومع Form node يمكنك إنشاء نموذج من عدة صفحات.', 'It creates a form with a link: you choose the fields (text, email, number, dropdown, file), and after submission show a message or redirect. With the Form node you can build multi-page forms.'),
          ex: 'Form Trigger (name, email, service) → Google Sheets → Telegram alert → "Thanks, we\'ll reply within 24 hours."' },
        { h: B('Chat Trigger', 'The Chat Trigger'),
          p: B('ينشئ واجهة محادثة (أو يستقبل من ويدجت)، وغالباً يُوصل بـ AI Agent. سنستخدمه كثيراً في الشهر الخامس.', 'It provides a chat interface (or receives messages from a widget), usually connected to an AI Agent. We\'ll use it a lot in month 5.'),
          ex: 'Chat Trigger → AI Agent → reply in the chat' },
        { h: B('When Executed by Another Workflow', 'When Executed by Another Workflow'),
          p: B('trigger يجعل هذا الـ workflow يُستدعى من workflow آخر (بـ Execute Workflow)، ويستقبل بيانات منه. هذا أساس الـ sub-workflows.', 'A trigger that lets this workflow be called from another (via Execute Workflow) and receive data from it. It is the basis of sub-workflows.'),
          ex: 'Main: … → Execute Workflow (Send alert)\nSub: When Executed by Another Workflow → Telegram' }
      ],
      practice: [
        B('أنشئ n8n Form لطلب خدمة فيه 5 حقول، وأوصله بـ Sheet.', 'Build an n8n form for service requests with 5 fields, connected to a sheet.'),
        B('أضف رسالة شكر بعد الإرسال فيها اسم الشخص.', 'Add a thank-you message after submission that includes the person\'s name.'),
        B('أنشئ sub-workflow اسمه «Send alert» يرسل Telegram، واستدعه من workflowين.', 'Build a sub-workflow called "Send alert" that sends a Telegram message, and call it from two workflows.'),
        B('جرّب Chat Trigger وانظر شكل البيانات التي تصل.', 'Try the Chat Trigger and look at the shape of the incoming data.')
      ],
      words: ['n8n Form Trigger',
        { t: 'Form node', m: B('نود تضيف صفحة ثانية للنموذج أو صفحة نهاية', 'a node that adds another form page or an ending page'), ex: 'Page 1: contact details → Page 2: project details' },
        { t: 'form field', m: B('خانة في النموذج (نص، إيميل، قائمة…)', 'a box in the form (text, email, dropdown…)'), ex: 'Field type: Email, required' },
        { t: 'Chat Trigger', m: B('trigger يبدأ الـ workflow من رسالة محادثة', 'a trigger that starts the workflow from a chat message'), ex: 'Chat Trigger → AI Agent' },
        { t: 'When Executed by Another Workflow', m: B('trigger يجعل workflow آخر يشغّل هذا الـ workflow', 'a trigger that lets another workflow run this one'), ex: 'The start of every sub-workflow.' }],
      read: ['lib:n8n Docs: Sub-workflows', 'lib:n8n Course: Level 2'],
      challenge: B('أنشئ «lead capture»: نموذج ← تحقق من الإيميل ← Sheet ← sub-workflow تنبيه ← رسالة شكر، وانشر رابط النموذج لصديقك ليجرّبه.', 'Build "lead capture": form → email check → sheet → alert sub-workflow → thank-you message, and send the form link to a friend to try.'),
      quiz: [
        { q: B('ما الذي ينشئه n8n Form Trigger؟', 'The n8n Form Trigger creates:'), o: [B('نموذج له رابط ويشغّل الـ workflow', 'a form with a link that starts the workflow'), B('إيميل', 'an email'), B('جدول', 'a table')], a: 0, why: B('نموذج جاهز دون كود.', 'A ready form with no code.') },
        { q: B('يبدأ sub-workflow بـ:', 'A sub-workflow starts with:'), o: ['When Executed by Another Workflow', 'Schedule Trigger', 'Manual Trigger only'], a: 0, why: B('لكي يُستدعى من workflow آخر.', 'So another workflow can call it.') },
        { q: B('يُوصل Chat Trigger غالباً بـ:', 'The Chat Trigger is usually connected to:'), o: ['AI Agent', 'Google Sheets', 'Wait'], a: 0, why: B('للمحادثة بالذكاء الاصطناعي.', 'For AI conversations.') }
      ] },

    { title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
      goal: B('راجع الأيام الخمسة، وسلّم مشروع الأسبوع، وخذ الاختبار الأسبوعي. الأسبوع 4 يُفتح عندما تحصل على 70% أو أكثر.', 'Review the five days, hand in the weekly project, and take the weekly test. Week 4 opens when you score 70% or more.'),
      review: [
        B('4 عائلات triggers، والـ workflow يجب أن يكون active.', 'Four trigger families, and the workflow must be active.'),
        B('interval وcron والـ timezone.', 'Intervals, cron and the timezone.'),
        B('polling وPoll Times ومنع التكرار.', 'Polling, Poll Times and avoiding duplicates.'),
        B('Webhook: method وpath وauth وطريقة الرد، وWEBHOOK_URL.', 'Webhook: method, path, auth, how it responds, and WEBHOOK_URL.'),
        B('Form Trigger وForm node وChat Trigger والـ sub-workflows.', 'Form Trigger, the Form node, Chat Trigger and sub-workflows.')
      ],
      project: B('ابنِ «نظام طلبات صغيراً» بـ 4 triggers: نموذج طلب خدمة (Form)، وAPI للطلبات من موقعك (Webhook محمي)، وملخص يومي الساعة 9 (Schedule بالتوقيت الصحيح)، وتنبيه عندما يصل إيميل من عميل مهم (Gmail Trigger بفلتر). كلها تستخدم sub-workflow واحداً للتنبيه، ووثّقها في README.',
                 'Build a "small request system" with 4 triggers: a service-request form (Form), an API for orders from your site (a protected Webhook), a daily summary at 9 (Schedule with the right timezone), and an alert when an important client emails (Gmail Trigger with a filter). All of them use one alert sub-workflow; document them in a README.'),
      test: [
        { q: B('لتقرير كل يوم الساعة 8:', 'For a report every day at 8:'), o: ['Schedule Trigger', 'Webhook', 'Chat Trigger'], a: 0, why: B('مرتبط بالوقت.', 'It depends on time.') },
        { q: B('معنى `0 8 1 * *`:', '`0 8 1 * *` means:'), o: [B('8 صباحاً أول كل شهر', '8 am on the first of every month'), B('كل 8 دقائق', 'every 8 minutes'), B('يوم الاثنين 8', 'Mondays at 8')], a: 0, why: B('يوم الشهر = 1.', 'Day of month = 1.') },
        { q: B('معنى `30 18 * * 5`:', '`30 18 * * 5` means:'), o: [B('الجمعة 6:30 مساءً', 'Fridays at 18:30'), B('كل 30 دقيقة', 'every 30 minutes'), B('يوم 5 الساعة 18', 'on the 5th at 18:00')], a: 0, why: B('5 = الجمعة في آخر خانة.', '5 = Friday in the last field.') },
        { q: B('الـ workflow لا يعمل وحده. أول ما تتأكد منه:', 'The workflow never runs on its own. First check:'), o: [B('أنه active / published', 'that it is active / published'), B('اسم الـ node', 'the node name'), B('اللون', 'the colour')], a: 0, why: B('دون تفعيل لا يوجد تشغيل تلقائي.', 'No activation, no automatic runs.') },
        { q: B('يعمل Gmail Trigger غالباً بـ:', 'The Gmail Trigger usually works by:'), o: ['polling', 'SMS', 'FTP'], a: 0, why: B('يسأل كل فترة.', 'It checks at intervals.') },
        { q: B('لكي لا يرسل RSS الخبر نفسه:', 'So RSS doesn\'t resend the same item:'), o: ['Remove Duplicates (previous executions)', 'Wait', 'Merge'], a: 0, why: B('يتذكر ما عولج من قبل.', 'It remembers what was processed.') },
        { q: B('Webhook يجب أن يرد خلال ثوانٍ والعمل يستغرق دقيقة. الحل:', 'A webhook must reply in seconds but the work takes a minute. The fix:'), o: [B('رد فوراً وأكمل بعدها', 'reply immediately, then continue'), B('اجعله ينتظر', 'make the sender wait'), B('ألغِ العمل', 'cancel the work')], a: 0, why: B('Respond immediately / Respond to Webhook أولًا.', 'Respond immediately / Respond to Webhook first.') },
        { q: B('يحدد WEBHOOK_URL:', 'WEBHOOK_URL sets:'), o: [B('العنوان العام الذي يظهر في روابط الـ webhooks', 'the public address shown in webhook URLs'), B('كلمة المرور', 'the password'), B('التوقيت', 'the timezone')], a: 0, why: B('مهم على السيرفر.', 'Important on a server.') },
        { q: B('Header Auth في الـ Webhook:', 'Header Auth on a webhook:'), o: [B('يطلب header معيناً في كل طلب', 'requires a specific header on every request'), B('يشفّر الرد', 'encrypts the reply'), B('يسجّل log', 'writes a log')], a: 0, why: B('حماية بمفتاح.', 'Protection with a key.') },
        { q: B('يستخدم نموذج من عدة صفحات:', 'A multi-page form uses:'), o: [B('Form Trigger + Form node', 'Form Trigger + the Form node'), B('Webhook فقط', 'only a Webhook'), B('Schedule', 'a Schedule')], a: 0, why: B('Form node يضيف صفحات.', 'The Form node adds pages.') },
        { q: B('Execute Workflow يستدعي workflow يبدأ بـ:', 'Execute Workflow calls a workflow that starts with:'), o: ['When Executed by Another Workflow', 'Gmail Trigger', 'RSS Read'], a: 0, why: B('هذا هو الـ sub-workflow trigger.', 'That is the sub-workflow trigger.') },
        { q: B('يُضبط الـ timezone الخاص بالـ workflow في:', 'A workflow\'s timezone is set in:'), o: ['Workflow settings', 'the Sheet', 'the browser'], a: 0, why: B('ويمكن أيضاً GENERIC_TIMEZONE للسيرفر كله.', 'And GENERIC_TIMEZONE for the whole server.') }
      ] }
  ]
};
