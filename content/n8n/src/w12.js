// n8n week 12 — Errors and sub-workflows (end of month 3).
const B = (ar, en) => ({ ar, en });
module.exports = {
  level: B('متوسط', 'Intermediate'),
  title: B('الأخطاء والـ Sub-workflows', 'Errors and sub-workflows'),
  goal: B('تبني workflows تتحمل الأخطاء: تختار سلوك كل node عند الخطأ، وتنشئ Error Workflow مركزياً، وتقسّم العمل إلى sub-workflows قابلة لإعادة الاستخدام، وتنفّذ debug للتنفيذات، وتحفظ الـ items التي فشلت لكي تعيدها.',
          'Build workflows that survive errors: choose each node\'s error behaviour, create a central error workflow, split work into reusable sub-workflows, debug executions, and keep failed items so you can replay them.'),
  days: [
    { title: B('سلوك الـ node عند الخطأ', 'A node\'s behaviour on error'),
      goal: B('تختار بين Stop وContinue وerror output لكل node.', 'Choose between Stop, Continue and the error output for each node.'),
      learn: [
        { h: B('3 اختيارات', 'Three choices'),
          p: B('Settings ← On Error: Stop Workflow (الافتراضي، يتوقف كل شيء)، Continue (يكمل كأن شيئاً لم يحدث)، Continue (using error output) (الـ items التي فشلت تذهب إلى مخرج أحمر منفصل).', 'Settings → On Error: Stop Workflow (the default; everything stops), Continue (carry on as if nothing happened), Continue (using error output) (failed items go to a separate red output).'),
          ex: 'HTTP Request (On Error: error output)\n  success → Sheet\n  error   → log failed + alert' },
        { h: B('فشل جزئي', 'Partial failure'),
          p: B('إذا كان هناك 100 طلب وفشل منها 3، فالأفضل أن تكمل الـ 97 وتسجّل الـ 3 بدلاً من أن يتوقف كل شيء. وهذا بالضبط ما يفعله error output.', 'If 3 of 100 requests fail, it\'s better to finish the 97 and record the 3 than to stop everything. That\'s exactly what the error output does.'),
          ex: '97 → success output\n3  → error output → "failed_items" sheet' },
        { h: B('متى يكون Stop أفضل', 'When Stop is better'),
          p: B('إذا كانت الخطوة أساسية والباقي لا معنى له من غيرها (لا توجد بيانات، أو فشل الدفع)، فاجعله يتوقف ويُرسل تنبيهاً. لا تكمل ببيانات ناقصة.', 'If the step is essential and the rest is meaningless without it (no data, or the payment failed), let it stop and send an alert. Don\'t continue with incomplete data.'),
          ex: 'Payment failed → Stop → Error Workflow → alert' }
      ],
      practice: [
        B('نفّذ HTTP Request على 10 URLs منها 2 خاطئان بـ error output.', 'Call 10 URLs, 2 of them broken, with an error output.'),
        B('أرسل الـ errors إلى Sheet «failed_items» فيه السبب.', 'Send the errors to a "failed_items" sheet with the reason.'),
        B('جرّب نفس الـ workflow بـ Continue العادي ولاحظ الفرق.', 'Try the same workflow with plain Continue and see the difference.'),
        B('اكتب لكل node في workflow لديك الاختيار الصحيح ولماذا.', 'Write the right choice for every node in one of your workflows, and why.')
      ],
      words: [
        { t: 'Stop Workflow', m: B('يتوقف الـ workflow كله عند الخطأ', 'the whole workflow stops on error'), ex: 'The default On Error setting.' },
        { t: 'Continue (using error output)', m: B('الـ items التي فشلت تذهب إلى مخرج منفصل', 'failed items go to a separate output'), ex: 'error → failed_items sheet' },
        { t: 'partial failure', m: B('جزء من الـ items نجح وجزء فشل', 'some items succeeded and some failed'), ex: '97 ok, 3 failed' },
        { t: 'failed items log', m: B('مكان تسجّل فيه الـ items التي فشلت لكي تعيدها', 'a place recording failed items so you can retry them'), ex: 'Sheet: id, error, time' },
        { t: 'essential step', m: B('خطوة لا معنى للباقي من غيرها', 'a step the rest can\'t do without'), ex: 'No payment → stop.' }],
      read: ['lib:n8n Docs: Error handling'],
      challenge: B('خذ workflow لديك يتعامل مع items كثيرة، واجعله يكمل رغم الأخطاء، ويسجّل الفاشل، ويرسل في النهاية: كم نجح وكم فشل.', 'Take one of your multi-item workflows, make it continue despite errors, log failures, and send a final "succeeded / failed" count.'),
      quiz: [
        { q: B('100 item فشلت 3، وتريد إكمال الباقي:', '3 of 100 items fail and you want to finish the rest:'), o: ['Continue (using error output)', 'Stop Workflow', 'Wait'], a: 0, why: B('فشل جزئي.', 'Partial failure.') },
        { q: B('الدفع فشل:', 'The payment failed:'), o: [B('Stop وتنبيه', 'Stop and alert'), B('أكمل بشكل عادي', 'continue as normal'), B('تجاهل', 'ignore it')], a: 0, why: B('خطوة أساسية.', 'An essential step.') },
        { q: B('الافتراضي في On Error:', 'The default On Error setting:'), o: ['Stop Workflow', 'Continue', 'Retry forever'], a: 0, why: B('يتوقف.', 'It stops.') }
      ] },

    { title: B('Error Workflow مركزي', 'A central error workflow'),
      goal: B('تنشئ workflow واحداً يستقبل أخطاء كل الـ workflows ويرسل تنبيهاً مفيداً.', 'Build one workflow that receives every workflow\'s errors and sends a useful alert.'),
      learn: [
        { h: B('الفكرة', 'The idea'),
          p: B('workflow يبدأ بـ Error Trigger، وفي Settings كل workflow آخر تختاره كـ Error Workflow. وعندما يفشل أي واحد، يعمل هذا ببيانات الخطأ.', 'A workflow that starts with an Error Trigger; in every other workflow\'s settings you pick it as the Error Workflow. When any of them fails, this one runs with the error details.'),
          ex: 'Error Trigger → format message → Telegram + log sheet' },
        { h: B('التنبيه المفيد', 'A useful alert'),
          p: B('فيه: اسم الـ workflow، والـ node التي فشلت، ورسالة الخطأ، ورابط التنفيذ. ومن غير الرابط ستبحث كثيراً.', 'It contains: the workflow name, the node that failed, the error message and a link to the execution. Without the link you\'ll search for ages.'),
          ex: '🔴 {{ $json.workflow.name }}\nNode: {{ $json.execution.lastNodeExecuted }}\n{{ $json.execution.error.message }}\n{{ $json.execution.url }}' },
        { h: B('alert fatigue', 'Alert fatigue'),
          p: B('إذا كانت التنبيهات كثيرة، يتوقف الناس عن قراءتها. اجمع المكرر، وفرّق بين الخطير والعادي، وأرسل ملخصاً يومياً للأشياء الصغيرة.', 'If alerts are too frequent, people stop reading them. Group repeats, separate critical from minor, and send a daily digest for small issues.'),
          ex: 'critical → Telegram now\nminor → daily summary email' }
      ],
      practice: [
        B('أنشئ Error Workflow فيه Error Trigger وTelegram.', 'Build an Error Workflow with an Error Trigger and Telegram.'),
        B('اربطه بـ 3 workflows من Settings.', 'Link it to 3 workflows in their settings.'),
        B('أفشل workflow عمداً (Stop and Error) وتأكّد أن التنبيه وصل مع الرابط.', 'Make a workflow fail on purpose (Stop and Error) and check the alert arrives with the link.'),
        B('سجّل كل خطأ في Sheet أيضاً.', 'Also log every error in a sheet.')
      ],
      words: [
        { t: 'execution.url', m: B('رابط التنفيذ الذي فشل، داخل بيانات Error Trigger', 'the link to the failed execution, in the Error Trigger data'), ex: 'Put it in every alert.' },
        { t: 'lastNodeExecuted', m: B('اسم آخر node عملت (غالباً التي فشلت)', 'the name of the last node that ran (usually the one that failed)'), ex: '$json.execution.lastNodeExecuted' },
        { t: 'alert fatigue', m: B('تنبيهات كثيرة لدرجة أن لا أحد يقرؤها', 'so many alerts that nobody reads them'), ex: 'Group minor errors into a daily digest.' },
        { t: 'alert severity', m: B('درجة خطورة التنبيه', 'how serious an alert is'), ex: 'critical / warning / info' },
        { t: 'runbook', m: B('خطوات مكتوبة لما تفعله عندما يحدث خطأ معين', 'written steps for what to do when a given error occurs'), ex: 'If the token expired: reconnect the credential.' }],
      read: ['lib:n8n Docs: Error handling', { lib: 'n8n Workflow Templates', what: B('ابحث عن «error workflow» وقارن template بعملك.', 'Search for "error workflow" and compare a template with yours.') }],
      challenge: B('أنشئ Error Workflow «ذكياً»: يفرّق critical (الدفع، العملاء) عن minor بـ tag أو اسم، ويذهب الـ critical إلى Telegram فوراً، ويتجمّع الـ minor في ملخص يومي، ومع كل واحد سطر من الـ runbook.', 'Build a "smart" error workflow: it separates critical (payments, customers) from minor by tag or name; critical goes to Telegram at once, minor is grouped into a daily digest, and each carries a runbook line.'),
      quiz: [
        { q: B('Error Workflow يبدأ بـ:', 'An error workflow starts with:'), o: ['Error Trigger', 'Schedule Trigger', 'Webhook'], a: 0, why: B('يستقبل بيانات الخطأ.', 'It receives the error data.') },
        { q: B('أهم شيء في التنبيه:', 'The most important thing in an alert:'), o: [B('رابط التنفيذ', 'the execution link'), B('إيموجي', 'emoji'), B('الوقت فقط', 'only the time')], a: 0, why: B('تنتقل إلى الخطأ مباشرة.', 'It takes you straight to the error.') },
        { q: B('alert fatigue حلها:', 'The fix for alert fatigue:'), o: [B('اجمع وفرّق حسب الخطورة', 'group and separate by severity'), B('تنبيه لكل شيء', 'alert on everything'), B('أوقف التنبيهات', 'turn alerts off')], a: 0, why: B('تنبيهات أقل وأهم.', 'Fewer, more important alerts.') }
      ] },

    { title: B('تصميم sub-workflows', 'Designing sub-workflows'),
      goal: B('تقسّم workflow كبيراً إلى قطع صغيرة قابلة لإعادة الاستخدام بمدخلات ومخرجات واضحة.', 'Split a big workflow into small reusable pieces with clear inputs and outputs.'),
      learn: [
        { h: B('لماذا sub-workflows', 'Why sub-workflows'),
          p: B('ما يتكرر في أكثر من workflow (تنبيه، تنظيف عميل، إرسال فاتورة) أنشئه مرة واحدة واستدعه. تصلحه في مكان واحد، وتصبح الـ workflows الكبيرة أقصر وأوضح.', 'Something repeated across workflows (an alert, cleaning a customer, sending an invoice): build it once and call it. Fix it in one place, and big workflows become shorter and clearer.'),
          ex: 'Main flows → Execute Workflow: "Notify team"\n"Notify team" → Telegram + Slack + log' },
        { h: B('المدخلات والمخرجات', 'Inputs and outputs'),
          p: B('في «When Executed by Another Workflow» حدّد الحقول المتوقعة (name وtype). والـ sub-workflow يرجع بيانات آخر node إلى الـ workflow الذي استدعاه إذا اخترت انتظار النتيجة.', 'In "When Executed by Another Workflow", define the expected fields (name and type). The sub-workflow returns its last node\'s data to the caller when you choose to wait for the result.'),
          ex: 'Inputs: email (string), name (string)\nReturns: { ok, customer_id }' },
        { h: B('تنتظر أم لا', 'Wait or not'),
          p: B('Execute Workflow فيه «Wait for Sub-Workflow Completion»: إذا احتجت إلى النتيجة، فانتظر. وإذا كان مجرد تنبيه، فلا تنتظر وسيكمل الـ workflow الأساسي مباشرة.', 'Execute Workflow has "Wait for Sub-Workflow Completion": if you need the result, wait. If it\'s just a notification, don\'t wait and the main workflow continues immediately.'),
          ex: 'Get customer ID → wait\nSend alert → don\'t wait' }
      ],
      practice: [
        B('استخرج جزءاً متكرراً من 2 workflows إلى sub-workflow.', 'Move a repeated part of 2 workflows into a sub-workflow.'),
        B('عرّف المدخلات بأنواعها.', 'Define the inputs with their types.'),
        B('استدعِ الـ sub-workflow مرة مع الانتظار ومرة من غيره، وقارن السرعة.', 'Call the sub-workflow once waiting and once not, and compare the speed.'),
        B('اجعل الـ sub-workflow يرجع {ok, id} واستخدمه بعدها.', 'Make the sub-workflow return {ok, id} and use it afterwards.')
      ],
      words: [
        { t: 'workflow inputs', m: B('الحقول التي ينتظرها الـ sub-workflow ممن يستدعيه', 'the fields a sub-workflow expects from its caller'), ex: 'email (string), name (string)' },
        { t: 'Wait for Sub-Workflow Completion', m: B('خيار في Execute Workflow ينتظر النتيجة', 'an Execute Workflow option that waits for the result'), ex: 'Off for fire-and-forget alerts.' },
        { t: 'return data', m: B('البيانات التي يرجعها الـ sub-workflow', 'the data a sub-workflow sends back'), ex: 'The last node\'s output.' },
        { t: 'reusable module', m: B('قطعة عمل تستخدمها في أكثر من مكان', 'a piece of work used in several places'), ex: 'Notify team, Clean customer' },
        { t: 'fire and forget', m: B('ترسل العمل ولا تنتظر نتيجته', 'start a job without waiting for its result'), ex: 'Send the alert and move on.' }],
      read: ['lib:n8n Docs: Sub-workflows'],
      challenge: B('أنشئ «library» من 4 sub-workflows (تنبيه، تنظيف عميل، safe API call، إرسال فاتورة) بمدخلات موثّقة، واستخدمها في 2 workflows.', 'Build a "library" of 4 sub-workflows (alert, clean customer, safe API call, send invoice) with documented inputs, and use them in 2 workflows.'),
      quiz: [
        { q: B('إرسال تنبيه من workflow أساسي:', 'Sending an alert from a main workflow:'), o: [B('لا تنتظر النتيجة', 'don\'t wait for the result'), B('انتظر دائماً', 'always wait'), B('Loop', 'a loop')], a: 0, why: B('fire and forget.', 'fire and forget.') },
        { q: B('الـ sub-workflow يرجع:', 'A sub-workflow returns:'), o: [B('بيانات آخر node فيه', 'its last node\'s data'), B('لا شيء', 'nothing'), B('أول node', 'its first node')], a: 0, why: B('عندما تنتظر.', 'When you wait.') },
        { q: B('ميزة الـ sub-workflows:', 'An advantage of sub-workflows:'), o: [B('تصلح في مكان واحد', 'fix in one place'), B('أبطأ', 'slower'), B('يستحيل اختبارها', 'impossible to test')], a: 0, why: B('إعادة استخدام.', 'Reuse.') }
      ] },

    { title: B('الـ debug في التنفيذات', 'Debugging executions'),
      goal: B('تجد سبب أي فشل من Executions، وتعيد التنفيذ، وتستخدم إعدادات الحفظ بشكل صحيح.', 'Find the cause of any failure from Executions, rerun it, and use the saving settings well.'),
      learn: [
        { h: B('اقرأ التنفيذ', 'Reading an execution'),
          p: B('افتح التنفيذ الذي فشل: الـ node الحمراء فيها الخطأ، وكل node تقدر أن ترى مدخلها ومخرجها. قارنه بتنفيذ ناجح لنفس الـ workflow.', 'Open the failed execution: the red node holds the error, and you can see each node\'s input and output. Compare with a successful run of the same workflow.'),
          ex: 'Executions → filter: Error → open → red node → Input / Output' },
        { h: B('Retry وDebug in editor', 'Retry and Debug in editor'),
          p: B('Retry يعيد التنفيذ (يمكن من الـ node التي فشلت)، وDebug in editor يضع بيانات التنفيذ كـ pinned data في المحرر لكي تصلح وتجرّب على نفس البيانات بالضبط. (Debug in editor في Community يحتاج إلى تسجيل مجاني.)', 'Retry reruns the execution (possibly from the failed node), and Debug in editor loads that execution\'s data as pinned data so you can fix and test on exactly the same data. (In the Community Edition, Debug in editor needs a free registration.)'),
          ex: 'Failed at "Send invoice" → fix → Retry from failed node' },
        { h: B('إعدادات الحفظ', 'Saving settings'),
          p: B('في Workflow settings: حفظ التنفيذات الناجحة والفاشلة واليدوية وSave execution progress (يحفظ بعد كل node، أبطأ لكنه يسمح بالاستكمال). وعلى السيرفر أيضاً execution pruning حتى لا تكبر قاعدة البيانات.', 'In workflow settings: save successful, failed and manual executions, and Save execution progress (saves after each node — slower, but allows resuming). On a server, execution pruning keeps the database from growing.'),
          ex: 'Save successful: No (busy workflow)\nSave failed: Yes' }
      ],
      practice: [
        B('افتح آخر 5 تنفيذات فاشلة لديك واكتب سبب كل واحد في سطر.', 'Open your last 5 failed executions and write each cause in one line.'),
        B('استخدم Debug in editor على تنفيذ فاشل وأصلحه.', 'Use Debug in editor on a failed execution and fix it.'),
        B('جرّب Retry from failed node.', 'Try Retry from the failed node.'),
        B('اضبط إعدادات الحفظ لـ workflow يعمل كل دقيقة.', 'Set the saving options for a workflow that runs every minute.')
      ],
      words: ['execution pruning',
        { t: 'Retry execution', m: B('إعادة تشغيل تنفيذ فاشل', 'rerunning a failed execution'), ex: 'Retry from the failed node.' },
        { t: 'Save execution progress', m: B('حفظ بعد كل node لكي تستطيع الإكمال', 'saving after each node so you can resume'), ex: 'Slower, but safer for long workflows.' },
        { t: 'execution filter', m: B('فلترة التنفيذات حسب الحالة أو الوقت', 'filtering executions by status or time'), ex: 'Status: Error, last 24 h' },
        { t: 'workflow history', m: B('نسخ الـ workflow القديمة التي ترجع إليها', 'earlier versions of a workflow you can go back to'), ex: 'Restore yesterday\'s version.' }],
      read: [{ lib: 'n8n Docs: Error handling', what: B('اقرأ الجزء عن الـ executions والـ debugging.', 'Read the part about executions and debugging.') }],
      challenge: B('أنشئ «debug report» لأصعب مشكلة واجهتك هذا الشهر: التنفيذ، والسبب، وما جربته، والحل، وكيف ستمنعها مرة أخرى.', 'Write a "debug report" for the hardest problem you met this month: the execution, the cause, what you tried, the fix, and how you\'ll prevent it.'),
      quiz: [
        { q: B('تصلح على نفس بيانات التنفيذ الفاشل:', 'Fix using the exact data of a failed execution:'), o: ['Debug in editor', 'Execute Once', 'Wait'], a: 0, why: B('ينفّذ pin للبيانات.', 'It pins the data.') },
        { q: B('workflow كل دقيقة وقاعدة البيانات تكبر:', 'A workflow runs every minute and the database grows:'), o: [B('لا تحفظ الناجح + pruning', 'don\'t save successes + pruning'), B('احفظ كل شيء', 'save everything'), B('احذف n8n', 'delete n8n')], a: 0, why: B('حفظ أقل.', 'Save less.') },
        { q: B('ترجع إلى نسخة قديمة من الـ workflow:', 'Go back to an older version of the workflow:'), o: ['workflow history', 'Error Trigger', 'Merge'], a: 0, why: B('النسخ القديمة.', 'Earlier versions.') }
      ] },

    { title: B('الاعتمادية والإعادة', 'Reliability and replay'),
      goal: B('تبني workflow تقدر أن تعيد تشغيل الفاشل فيه من غير تكرار، وتختبره ببيانات تجريبية.', 'Build a workflow where you can replay failures without duplicates, and test it with test data.'),
      learn: [
        { h: B('dead letter', 'A dead-letter store'),
          p: B('أي item فشل بعد كل المحاولات يُحفظ في مكان (Sheet أو جدول) فيه البيانات والسبب والوقت. ثم يعيد workflow «replay» تشغيله عندما تُحل المشكلة.', 'Any item that fails after all retries is stored somewhere (a sheet or table) with its data, reason and time. Later a "replay" workflow reruns it once the problem is fixed.'),
          ex: 'failed_items: id | payload (JSON) | error | tries | created_at' },
        { h: B('الإعادة من غير تكرار', 'Replaying without duplicates'),
          p: B('لكي لا تنفّذ الإعادة الشيء مرتين، يجب أن يكون الـ workflow من نوع idempotent: قبل التنفيذ، تأكّد أنه لم يُنفَّذ (بـ ID)، واستخدم Append or Update.', 'So a replay doesn\'t do things twice, the workflow must be idempotent: before acting, check it hasn\'t been done (by ID), and use Append or Update.'),
          ex: 'Check "invoices_sent" for order_id → skip if found' },
        { h: B('بيانات تجريبية', 'Test data'),
          p: B('جهّز 10 items تجريبية تغطي الحالات: عادي، ناقص حقل، قيمة غريبة، مكرر، كبير جداً. شغّلها بعد أي تعديل (smoke test للـ workflow).', 'Prepare 10 test items covering the cases: normal, a missing field, an odd value, a duplicate, a very large one. Run them after every change (a smoke test for the workflow).'),
          ex: 'Manual Trigger → "Test data" (Code) → the real steps' }
      ],
      practice: [
        B('أنشئ failed_items sheet واربط به الـ error output.', 'Create a failed_items sheet and connect the error output to it.'),
        B('أنشئ workflow replay يعيد الفاشل بـ Manual Trigger.', 'Build a replay workflow that retries failures from a Manual Trigger.'),
        B('تأكّد أن الإعادة لا تكرر (أرسل نفس item مرتين).', 'Confirm replay doesn\'t duplicate (send the same item twice).'),
        B('جهّز 10 items تجريبية وشغّلها.', 'Prepare 10 test items and run them.')
      ],
      words: [
        { t: 'dead-letter store', m: B('مكان للـ items التي فشلت نهائياً', 'a place for items that failed for good'), ex: 'failed_items sheet' },
        { t: 'replay', m: B('إعادة تشغيل items فشلت من قبل', 'rerunning items that failed before'), ex: 'Replay after the API is back.' },
        { t: 'test data set', m: B('بيانات تجريبية تغطي الحالات المختلفة', 'test data covering the different cases'), ex: 'normal, missing field, duplicate…' },
        { t: 'workflow smoke test', m: B('تشغيل سريع ببيانات تجريبية بعد أي تعديل', 'a quick run with test data after every change'), ex: 'Run it before activating.' },
        { t: 'retry count', m: B('عدد المحاولات حتى الآن', 'the number of attempts so far'), ex: 'Give up after tries = 5.' }],
      read: ['lib:n8n Docs: Sub-workflows', 'lib:n8n Blog'],
      challenge: B('خذ أهم workflow لديك واجعله «production-ready»: error output، failed_items، replay، idempotent، 10 test items، Error Workflow، وREADME فيه runbook.', 'Make your most important workflow "production-ready": an error output, failed_items, replay, idempotency, 10 test items, an Error Workflow, and a README with a runbook.'),
      quiz: [
        { q: B('dead-letter store يحتفظ بـ:', 'A dead-letter store keeps:'), o: [B('الـ items التي فشلت نهائياً', 'items that failed for good'), B('كل الـ items', 'all items'), B('الـ credentials', 'credentials')], a: 0, why: B('للإعادة.', 'For replay.') },
        { q: B('لكي لا تكرر الإعادة العمل:', 'So a replay doesn\'t repeat work:'), o: ['idempotency (check by ID)', 'a longer Wait', 'more retries'], a: 0, why: B('تأكّد قبل أن تنفّذ.', 'Check before acting.') },
        { q: B('يجب أن تغطي البيانات التجريبية:', 'Test data should cover:'), o: [B('العادي والناقص والغريب والمكرر', 'normal, missing, odd and duplicate cases'), B('العادي فقط', 'only normal'), B('لا شيء', 'nothing')], a: 0, why: B('الـ edge cases.', 'The edge cases.') }
      ] },

    { title: B('مراجعة الشهر الثالث والاختبار', 'Month 3 review and test'),
      goal: B('راجع الأسبوع والشهر كله، وسلّم مشروع الشهر، وأدِّ الاختبار. الأسبوع 13 يُفتح عندما تحصل على 70% أو أكثر.', 'Review the week and the whole month, hand in the month project, and take the test. Week 13 opens when you score 70% or more.'),
      review: [
        B('Code node وJavaScript المتوسط (الأسبوع 9).', 'The Code node and intermediate JavaScript (week 9).'),
        B('Regex وتنظيف النصوص (الأسبوع 10).', 'Regex and cleaning text (week 10).'),
        B('التفرع والدمج والتكرار والانتظار (الأسبوع 11).', 'Branching, merging, looping and waiting (week 11).'),
        B('الأخطاء والـ sub-workflows والـ debug والإعادة (الأسبوع 12).', 'Errors, sub-workflows, debugging and replay (week 12).')
      ],
      project: B('مشروع الشهر: «order processing pipeline» موثوق: طلبات تصل من webhook، وتُنظَّف (regex)، وتُوجَّه (Switch)، وتُرسل إلى API خارجي على دفعات (Loop + Wait)، ويذهب الفاشل إلى failed_items ويُعاد بـ replay من غير تكرار، والموافقة على الطلبات الكبيرة بـ resumeUrl، وError Workflow مركزي، و3 sub-workflows قابلة لإعادة الاستخدام، و10 test items. كل ذلك في Git مع README وrunbook.',
                 'Month project: a reliable "order processing pipeline": orders arrive by webhook, get cleaned (regex), routed (Switch), and sent to an external API in batches (Loop + Wait); failures go to failed_items and are replayed without duplicates; large orders need approval via resumeUrl; there is a central error workflow, 3 reusable sub-workflows and 10 test items. Everything is in Git with a README and a runbook.'),
      test: [
        { q: B('Code node في All Items يرجع:', 'A Code node in All Items mode returns:'), o: ['[{ json: {...} }]', '{...}', 'true'], a: 0, why: B('array من items.', 'An array of items.') },
        { q: B('تجمّع المبيعات حسب المدينة في الكود:', 'Group sales by city in code:'), o: ['reduce', 'find', 'some'], a: 0, why: B('تجميع.', 'Aggregation.') },
        { q: B('`/INV-(\\d+)/` الأقواس تفعل:', 'In `/INV-(\\d+)/` the parentheses:'), o: [B('تلتقط الرقم', 'capture the number'), B('اختياري', 'make it optional'), B('لا شيء', 'do nothing')], a: 0, why: B('capture group.', 'a capture group.') },
        { q: B('تحذف كل شيء غير الأرقام:', 'Remove everything except digits:'), o: ['replace(/[^\\d]/g, "")', 'replace(/\\d/g, "")', 'trim()'], a: 0, why: B('^ = ليس.', '^ = not.') },
        { q: B('أكثر من مسارين:', 'More than two paths:'), o: ['Switch', 'IF', 'Filter'], a: 0, why: B('مخارج كثيرة.', 'Many outputs.') },
        { q: B('تحتاج إلى Loop Over Items عندما:', 'You need Loop Over Items when:'), o: [B('API بحدود وWait بين الدفعات', 'an API has limits and you wait between batches'), B('دائماً', 'always'), B('أبدًا', 'never')], a: 0, why: B('غالباً لا تحتاج إليه.', 'Usually not needed.') },
        { q: B('تكمل بعد موافقة برابط:', 'Continue after approval by link:'), o: ['Wait + $execution.resumeUrl', 'Schedule', 'Error Trigger'], a: 0, why: B('resume.', 'resume.') },
        { q: B('فشل 3 من 100 وتريد الإكمال:', '3 of 100 failed and you want to continue:'), o: ['Continue (using error output)', 'Stop Workflow', 'Execute Once'], a: 0, why: B('فشل جزئي.', 'Partial failure.') },
        { q: B('تنبيه مركزي لكل الأخطاء:', 'A central alert for every error:'), o: ['Error Workflow (Error Trigger)', 'a Sheet', 'Wait'], a: 0, why: B('workflow واحد للكل.', 'One workflow for all.') },
        { q: B('يبدأ sub-workflow بـ:', 'A sub-workflow starts with:'), o: ['When Executed by Another Workflow', 'Chat Trigger', 'Gmail Trigger'], a: 0, why: B('يُستدعى.', 'It is called.') },
        { q: B('تصلح على بيانات تنفيذ فاشل:', 'Fix using a failed execution\'s data:'), o: ['Debug in editor', 'Retry forever', 'No Operation'], a: 0, why: B('pinned data.', 'pinned data.') },
        { q: B('الإعادة من غير تكرار تحتاج إلى:', 'Replaying without duplicates needs:'), o: ['idempotency', 'more Wait', 'bigger batches'], a: 0, why: B('check by ID.', 'Check by ID.') }
      ] }
  ]
};
