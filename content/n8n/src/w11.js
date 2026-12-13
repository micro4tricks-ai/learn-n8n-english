// n8n week 11 — Branching, merging and looping.
const B = (ar, en) => ({ ar, en });
module.exports = {
  level: B('متوسط', 'Intermediate'),
  title: B('التفرع والدمج والتكرار', 'Branching, merging and looping'),
  goal: B('تتحكم في مسار الـ workflow بثقة: شروط مركبة، وفروع تُنفَّذ بترتيب معروف، وتكرار عند الحاجة فقط، وانتظار لحدث أو موعد، وأنماط fan-out/fan-in.',
          'Control a workflow\'s path with confidence: compound conditions, branches that run in a known order, loops only when you need them, waiting for an event or a time, and fan-out/fan-in patterns.'),
  days: [
    { title: B('IF وSwitch بعمق', 'IF and Switch in depth'),
      goal: B('تكتب شروطاً مركبة وتختار بين IF وSwitch وFilter.', 'Write compound conditions and choose between IF, Switch and Filter.'),
      learn: [
        { h: B('AND وOR', 'AND and OR'),
          p: B('في IF تقدر أن تضع عدة شروط وتختار AND (كلها) أو OR (أي واحد). وإذا كان الشرط معقداً، فاكتبه expression واحداً يرجع boolean.', 'In IF you can add several conditions and choose AND (all) or OR (any). If it gets complex, write one expression that returns a boolean.'),
          ex: 'AND: total > 1000 · country = "EG"\nExpression: {{ $json.total > 1000 && ["EG","SA"].includes($json.country) }}' },
        { h: B('الأنواع في المقارنة', 'Types in comparisons'),
          p: B('إذا جاءت القيمة كنص ("100")، فقد تفشل المقارنة كرقم. فعّل «Convert types where required» أو حوّلها بـ Number. وانتبه لـ case-sensitive في النصوص.', 'If the value arrives as text ("100"), a number comparison may fail. Turn on "Convert types where required" or convert with Number. Watch out for case-sensitivity with strings.'),
          ex: '"Paid" ≠ "paid" unless you ignore case' },
        { h: B('IF أم Switch أم Filter', 'IF, Switch or Filter'),
          p: B('Filter = تريد حذف items (مخرج واحد). IF = مساران. Switch = 3 مسارات أو أكثر (Rules أو Expression يرجع رقم المخرج).', 'Filter = drop items (one output). IF = two paths. Switch = three or more paths (Rules, or an Expression that returns the output number).'),
          ex: 'Switch (Expression mode): {{ ["low","mid","high"].indexOf($json.tier) }}' }
      ],
      practice: [
        B('اكتب IF بشرطين AND وآخر بـ OR.', 'Write an IF with two AND conditions and one with OR.'),
        B('أنشئ مقارنة تفشل بسبب نص وأصلحها.', 'Make a comparison that fails because of text, and fix it.'),
        B('استبدل 3 IF متتالية بـ Switch واحد.', 'Replace three chained IFs with one Switch.'),
        B('جرّب Switch في Expression mode.', 'Try a Switch in Expression mode.')
      ],
      words: [
        { t: 'AND / OR (conditions)', m: B('كل الشروط يجب أن تتحقق / أي شرط يكفي', 'all conditions must pass / any one is enough'), ex: 'total > 1000 AND country = EG' },
        { t: 'Convert types where required', m: B('خيار يحوّل النص إلى رقم أو boolean وقت المقارنة', 'an option that converts text to number or boolean when comparing'), ex: '"100" > 50 → true' },
        { t: 'Rules mode (Switch)', m: B('Switch بقواعد، قاعدة لكل مخرج', 'a Switch with rules, one per output'), ex: 'Rule 1: status = paid' },
        { t: 'Expression mode (Switch)', m: B('Switch يحدد المخرج برقم من expression', 'a Switch that picks the output by a number from an expression'), ex: '{{ $json.priority }}' },
        { t: 'case-sensitive', m: B('يفرّق بين الحروف الكبيرة والصغيرة', 'treats capital and small letters as different'), ex: '"Paid" vs "paid"' }],
      read: ['lib:n8n Docs: Splitting with conditionals'],
      challenge: B('أنشئ «order router»: طلبات تُوجَّه إلى 5 فرق حسب (الدولة، والمبلغ، ونوع المنتج) بـ Switch واحد وشروط واضحة.', 'Build an "order router": orders go to 5 teams by country, amount and product type, using one Switch with clear conditions.'),
      quiz: [
        { q: B('4 مسارات:', 'Four paths:'), o: ['Switch', 'IF', 'Filter'], a: 0, why: B('IF اثنان فقط.', 'IF has only two.') },
        { q: B('المقارنة "100" > 50 تفشل. الحل:', 'The comparison "100" > 50 fails. The fix:'), o: [B('Convert types أو Number()', 'Convert types or Number()'), B('تحذف الـ IF', 'delete the IF'), B('Wait', 'a Wait')], a: 0, why: B('النوع نص.', 'The type is text.') },
        { q: B('تحذف items غير مطلوبة:', 'Drop unwanted items:'), o: ['Filter', 'Merge', 'Switch'], a: 0, why: B('مخرج واحد.', 'One output.') }
      ] },

    { title: B('كيف يشغّل n8n الفروع', 'How n8n runs branches'),
      goal: B('تفهم ترتيب تنفيذ الفروع، والفروع الفارغة، وكيف تجمعها مرة أخرى.', 'Understand the order branches run in, empty branches, and how to bring them back together.'),
      learn: [
        { h: B('فرع بعد فرع', 'One branch after another'),
          p: B('في n8n (الترتيب v1) لا تعمل الفروع معاً في نفس اللحظة: ينتهي فرع حتى آخره ثم يبدأ الذي بعده، حسب ترتيبها على الـ canvas (من أعلى إلى أسفل). وهذا مهم إذا كان فرع يعتمد على الآخر.', 'In n8n (v1 execution order) branches don\'t run at the same moment: it finishes one branch completely, then the next, in their order on the canvas (top to bottom). This matters when one branch depends on another.'),
          ex: 'IF true  (upper) → runs first to the end\nIF false (lower) → runs after' },
        { h: B('الفرع الفارغ', 'Empty branches'),
          p: B('إذا لم تذهب أي items إلى فرع، فإن الـ nodes الخاصة به لا تعمل إطلاقاً. وإذا احتجت إلى الإكمال حتى لو كان فارغاً: Always Output Data على الـ node التي قبله.', 'If no items reach a branch, its nodes don\'t run at all. If you must continue even when it\'s empty, turn on Always Output Data on the node before it.'),
          ex: 'Filter → 0 items → Send email never runs' },
        { h: B('No Operation', 'No Operation'),
          p: B('«No Operation, do nothing» node مفيدة كنهاية واضحة لفرع لا تريد أن تفعل فيه شيئاً، أو كنقطة تجميع لتسهيل القراءة.', 'The "No Operation, do nothing" node is useful as a clear end of a branch where you don\'t want to do anything, or as a readable gathering point.'),
          ex: 'IF spam → No Operation (ignore)' }
      ],
      practice: [
        B('أنشئ IF بفرعين كل واحد يسجّل الوقت، ولاحظ أيهما عمل أولاً.', 'Build an IF with two branches that each log a time, and see which ran first.'),
        B('بدّل مكان الفرعين على الـ canvas ولاحظ تغيّر الترتيب.', 'Swap the branches\' positions on the canvas and see the order change.'),
        B('أنشئ Filter يخرج 0 items ولاحظ أن ما بعده لا يعمل، ثم جرّب Always Output Data.', 'Make a Filter output 0 items, see the next node not run, then try Always Output Data.'),
        B('استخدم No Operation لفرع «تجاهل».', 'Use No Operation for an "ignore" branch.')
      ],
      words: [
        { t: 'execution order', m: B('الترتيب الذي يشغّل به n8n الـ nodes والفروع', 'the order in which n8n runs nodes and branches'), ex: 'Top branch first, then the next.' },
        { t: 'branch', m: B('مسار في الـ workflow بعد IF أو Switch', 'a path in the workflow after an IF or Switch'), ex: 'The "true" branch' },
        { t: 'empty branch', m: B('فرع لا توجد فيه items فلا يعمل', 'a branch with no items, so it doesn\'t run'), ex: 'Use Always Output Data if needed.' },
        { t: 'No Operation', m: B('node لا تفعل شيئاً، تُستخدم كنهاية واضحة', 'a node that does nothing, used as a clear end'), ex: 'IF spam → No Operation' },
        { t: 'canvas position', m: B('مكان الـ node على الشاشة، يؤثر على ترتيب الفروع', 'a node\'s place on screen, which affects branch order'), ex: 'Upper branches run first.' }],
      read: [{ lib: 'n8n Docs: Merging data', what: B('اقرأ الجزء عن ترتيب التنفيذ والـ Merge.', 'Read the part about execution order and Merge.') }],
      challenge: B('أنشئ workflow فيه 3 فروع يجب أن تعمل بترتيب (سجّل ← أرسل ← أكّد)، ورتّبها على الـ canvas بشكل صحيح، وأثبت الترتيب في الـ Executions.', 'Build a workflow with 3 branches that must run in order (log → send → confirm), arrange them correctly on the canvas, and prove the order in Executions.'),
      quiz: [
        { q: B('في ترتيب v1، الفروع:', 'In v1 execution order, branches:'), o: [B('تعمل فرعاً بعد فرع', 'run one after another'), B('كلها في نفس اللحظة', 'all at the same moment'), B('عشوائي', 'randomly')], a: 0, why: B('حسب المكان على الـ canvas.', 'By canvas position.') },
        { q: B('فرع لا توجد فيه items:', 'A branch with no items:'), o: [B('لا يعمل', 'doesn\'t run'), B('يعمل مرة', 'runs once'), B('يخرج خطأ', 'throws an error')], a: 0, why: B('لا توجد بيانات.', 'No data.') },
        { q: B('تكمل حتى لو لم توجد بيانات:', 'Continue even when there is no data:'), o: ['Always Output Data', 'Retry On Fail', 'Execute Once'], a: 0, why: B('يخرج item فارغاً.', 'It outputs an empty item.') }
      ] },

    { title: B('التكرار', 'Looping'),
      goal: B('تعرف متى يكرر n8n وحده، ومتى تحتاج إلى Loop Over Items، وتتجنب الـ infinite loops.', 'Know when n8n repeats on its own, when you need Loop Over Items, and how to avoid infinite loops.'),
      learn: [
        { h: B('غالباً لا تحتاج إلى loop', 'Usually you don\'t need a loop'),
          p: B('كل node تعمل على كل الـ items وحدها. تحتاج إلى Loop Over Items فقط إذا: كان API يقبل item واحداً في المرة بحدود، أو تريد Wait بين الدفعات، أو كانت node قديمة تأخذ أول item فقط.', 'Every node already runs on all items. You need Loop Over Items only if an API accepts one item at a time with limits, you want a Wait between batches, or a node only handles the first item.'),
          ex: '100 emails → Gmail sends 100 (no loop needed)\n100 rows → API allows 10/min → Loop (10) + Wait 60s' },
        { h: B('مخارج Loop Over Items', 'Loop Over Items outputs'),
          p: B('loop = الدفعة الحالية، وتعيد آخر node إلى مدخل الـ Loop. done = بعد انتهاء كل الدفعات، وفيه كل النتائج. Batch Size = كم item في الدفعة.', 'loop = the current batch; wire the last node back into the Loop. done = after every batch, with all results. Batch Size = items per batch.'),
          ex: 'Loop (10) → HTTP → Wait 5s ─┐\n   ↑─────────────────────────┘\n   done → Summary' },
        { h: B('احذر الـ infinite loop', 'Beware of infinite loops'),
          p: B('إذا أرجعت items جديدة إلى الـ loop كل مرة، فقد لا ينتهي. ضع شرط خروج (IF على عدد أو صفحة) وحداً أقصى للتكرار.', 'If you feed new items back into the loop every time, it may never end. Add an exit condition (an IF on a count or page) and a maximum number of rounds.'),
          ex: 'IF page < 50 AND has_more → loop again\nelse → done' }
      ],
      practice: [
        B('أرسل 30 item إلى API بـ Loop Over Items (Batch 5) وWait 3 ثوانٍ.', 'Send 30 items to an API with Loop Over Items (batch 5) and a 3-second Wait.'),
        B('اجمع النتائج من done وعدّها.', 'Collect the results from done and count them.'),
        B('نفّذ نفس المهمة من غير loop وقارن.', 'Do the same job without a loop and compare.'),
        B('أنشئ loop pagination بشرط خروج وحد أقصى.', 'Build a pagination loop with an exit condition and a maximum.')
      ],
      words: [
        { t: 'Batch Size', m: B('عدد الـ items في كل دفعة', 'the number of items per batch'), ex: 'Batch Size: 10' },
        { t: 'loop output', m: B('مخرج Loop Over Items للدفعة الحالية', 'the Loop Over Items output for the current batch'), ex: 'Wire it back into the loop.' },
        { t: 'done output', m: B('مخرج Loop Over Items بعد انتهاء الكل', 'the Loop Over Items output after everything is finished'), ex: 'done → summary email' },
        { t: 'exit condition', m: B('الشرط الذي يوقف التكرار', 'the condition that stops a loop'), ex: 'has_more = false' },
        { t: 'max iterations', m: B('حد أقصى لعدد الدورات للأمان', 'a safety cap on the number of rounds'), ex: 'Stop after 50 pages.' }],
      read: ['lib:n8n Docs: Looping'],
      challenge: B('أنشئ «bulk sender» يرسل رسائل إلى 200 عميل على دفعات من 20 مع Wait دقيقة، ويكمل إذا فشل واحد، وفي النهاية يرسل لك: كم أُرسل وكم فشل.', 'Build a "bulk sender" that messages 200 customers in batches of 20 with a one-minute Wait, continues when one fails, and finally tells you how many were sent and how many failed.'),
      quiz: [
        { q: B('100 إيميل عادي من Gmail node:', '100 plain emails from the Gmail node:'), o: [B('لا تحتاج إلى loop', 'need no loop'), B('يلزم loop', 'need a loop'), B('مستحيل', 'impossible')], a: 0, why: B('الـ node تعمل على كل item.', 'The node runs for every item.') },
        { q: B('كل النتائج بعد انتهاء التكرار في:', 'All results after looping come out of:'), o: ['done', 'loop', 'error'], a: 0, why: B('done.', 'done.') },
        { q: B('لكي لا يصبح loop لانهائياً:', 'To keep a loop from running forever:'), o: [B('شرط خروج وحد أقصى', 'an exit condition and a maximum'), B('Wait أطول', 'a longer Wait'), B('لا يوجد حل', 'no fix')], a: 0, why: B('حماية.', 'Safety.') }
      ] },

    { title: B('الانتظار', 'Waiting'),
      goal: B('توقف الـ workflow لمدة، أو حتى موعد، أو حتى يحدث حدث (webhook أو فورم).', 'Pause a workflow for a time, until a date, or until an event happens (a webhook or a form).'),
      learn: [
        { h: B('أنواع Wait', 'Kinds of Wait'),
          p: B('After Time Interval (بعد مدة)، At Specified Time (حتى موعد)، On Webhook Call (حتى يستدعي شخص URL)، On Form Submitted (حتى يُملأ فورم).', 'After Time Interval, At Specified Time, On Webhook Call (until someone calls a URL), On Form Submitted (until a form is filled in).'),
          ex: 'Send quote → Wait (On Webhook Call) → client clicks Accept link → continue' },
        { h: B('resume URL', 'The resume URL'),
          p: B('في On Webhook Call، `$execution.resumeUrl` هو الرابط الذي يكمل هذا التنفيذ تحديداً. تضعه في إيميل أو زر، وعندما يفتحه شخص يكمل الـ workflow من مكانه.', 'With On Webhook Call, `$execution.resumeUrl` is the link that resumes this exact execution. Put it in an email or button; when someone opens it, the workflow continues where it paused.'),
          ex: '<a href="{{ $execution.resumeUrl }}?answer=yes">Approve</a>' },
        { h: B('الانتظار الطويل', 'Long waits'),
          p: B('Wait الطويل (أيام) يُحفظ في قاعدة البيانات ولا يستهلك الذاكرة، لكن انتبه: إذا عُدّل الـ workflow أو نُقل السيرفر، فقد تتأثر التنفيذات المنتظرة. للمتابعات الطويلة يكون Schedule يقرأ من Sheet أوضح أحياناً.', 'A long Wait (days) is saved in the database and doesn\'t use memory, but be careful: editing the workflow or moving the server can affect waiting executions. For long follow-ups, a Schedule reading from a sheet is sometimes clearer.'),
          ex: 'Follow up after 3 days → Wait 3 days, or a daily Schedule checking "follow_up_at"' }
      ],
      practice: [
        B('أنشئ Wait 30 ثانية وشاهد التنفيذ في حالة waiting.', 'Add a 30-second Wait and see the execution in the waiting state.'),
        B('أنشئ موافقة برابط: إيميل فيه resumeUrl، وعندما تفتحه يكمل.', 'Build approval by link: an email with the resumeUrl that continues when you open it.'),
        B('أرسل query مع الـ resumeUrl (answer=yes/no) واستخدمه بعد الـ Wait.', 'Pass a query with the resumeUrl (answer=yes/no) and use it after the Wait.'),
        B('أنشئ follow-up بعد يومين مرة بـ Wait ومرة بـ Schedule وقارن.', 'Build a two-day follow-up once with Wait and once with Schedule, and compare.')
      ],
      words: [{ t: 'At Specified Time', m: B('وضع Wait ينتظر حتى تاريخ وساعة محددين', 'a Wait mode that pauses until a set date and time'), ex: 'Resume at 09:00 on Monday.' },
        { t: '$execution.resumeUrl', m: B('رابط يكمل تنفيذاً متوقفاً في Wait', 'a link that resumes an execution paused in a Wait'), ex: 'Put it in an Approve button.' },
        { t: 'On Webhook Call', m: B('وضع Wait ينتظر حتى يستدعي شخص الـ resume URL', 'a Wait mode that pauses until the resume URL is called'), ex: 'Wait for the client to accept.' },
        { t: 'waiting execution', m: B('تنفيذ متوقف ينتظر وقتاً أو حدثاً', 'an execution paused for a time or an event'), ex: 'Shown as "Waiting" in Executions.' },
        { t: 'follow-up', m: B('متابعة بعد مدة (تذكير، سؤال)', 'a later check-in (a reminder, a question)'), ex: 'Follow up after 3 days.' }],
      read: [{ lib: 'n8n Community Forum', what: B('ابحث عن «wait resume url» واقرأ مثالين.', 'Search for "wait resume url" and read two examples.') }],
      challenge: B('أنشئ «quote approval»: عرض سعر يُرسل للعميل بزرّين (Accept/Reject) بـ resumeUrl، وإذا قبل يُنشأ invoice، وإذا لم يرد خلال 3 أيام يُرسل له تذكير.', 'Build "quote approval": a quote goes to the client with Accept/Reject buttons using the resumeUrl; acceptance creates an invoice, and no answer in 3 days sends a reminder.'),
      quiz: [
        { q: B('تكمل عندما يضغط العميل رابطاً:', 'Continue when the client clicks a link:'), o: ['Wait: On Webhook Call + resumeUrl', 'Wait: 5 seconds', 'IF'], a: 0, why: B('الـ resume URL.', 'The resume URL.') },
        { q: B('`$execution.resumeUrl` خاص بـ:', '`$execution.resumeUrl` belongs to:'), o: [B('هذا التنفيذ تحديداً', 'this particular execution'), B('كل التنفيذات', 'every execution'), B('الـ workflow كله', 'the whole workflow')], a: 0, why: B('لكل تنفيذ رابط.', 'Each execution has its own.') },
        { q: B('Wait طويل أيام:', 'A Wait lasting days:'), o: [B('يُحفظ في قاعدة البيانات', 'is saved in the database'), B('يعطّل n8n', 'crashes n8n'), B('ممنوع', 'is forbidden')], a: 0, why: B('ليس في الذاكرة.', 'Not in memory.') }
      ] },

    { title: B('أنماط fan-out وfan-in', 'Fan-out and fan-in patterns'),
      goal: B('تفرّق العمل على مسارات وترجعه في نتيجة واحدة، وتجمّع items في item واحد.', 'Spread work over paths and bring it back into one result, and gather items into one item.'),
      learn: [
        { h: B('fan-out', 'Fan-out'),
          p: B('item واحد يخرج منه عمل كثير: يذهب نفس الطلب إلى Sheet وEmail وSlack في فروع منفصلة من نفس الـ node.', 'One item leads to many jobs: the same order goes to a sheet, an email and Slack in separate branches from the same node.'),
          ex: 'Webhook ─┬─ Sheet\n         ├─ Email\n         └─ Slack' },
        { h: B('fan-in', 'Fan-in'),
          p: B('ترجع الفروع إلى نتيجة: Merge (Append أو Choose Branch)، ثم Aggregate (All Item Data) لكي تنشئ item واحداً فيه list.', 'Bring the branches back: Merge (Append or Choose Branch), then Aggregate (All Item Data) to make one item holding a list.'),
          ex: 'Merge → Aggregate (All Item Data) → one summary email' },
        { h: B('item linking', 'Item linking'),
          p: B('بعد Aggregate أو Code، ينقطع الربط بين الـ items الأصلية، فقد يفشل `$("Node").item`. اقرأ بـ `.first()` أو احمل معك في الـ item الحقول التي تحتاج إليها.', 'After Aggregate or Code, the link to the original items is lost, so `$("Node").item` may fail. Read with `.first()` or carry the fields you need along in the item.'),
          ex: 'Keep order_id in every item instead of looking back.' }
      ],
      practice: [
        B('أنشئ fan-out إلى 3 وجهات من webhook واحد.', 'Fan out to 3 destinations from one webhook.'),
        B('أرجع الفروع بـ Merge وأنشئ ملخصاً بـ Aggregate.', 'Bring the branches back with Merge and summarise with Aggregate.'),
        B('أنشئ item linking error بنفسك وأصلحه بـ .first().', 'Cause an item-linking error on purpose and fix it with .first().'),
        B('ارسم الـ workflow على ورقة قبل أن تبنيه.', 'Sketch the workflow on paper before building it.')
      ],
      words: [
        { t: 'fan-out', m: B('توزيع نفس البيانات على مسارات كثيرة', 'sending the same data down many paths'), ex: 'Order → sheet, email, Slack' },
        { t: 'fan-in', m: B('تجميع نتائج مسارات كثيرة في مكان واحد', 'gathering the results of many paths into one'), ex: 'Merge → Aggregate' },
        { t: 'All Item Data', m: B('خيار Aggregate يجمع كل الـ items في list', 'an Aggregate option that collects all items into a list'), ex: 'One item with data: [...]' },
        { t: 'item linking', m: B('الربط بين item ومصدره في nodes قبله', 'the link between an item and its source in earlier nodes'), ex: 'Broken after a Code node.' },
        { t: 'workflow diagram', m: B('رسم الـ workflow قبل البناء', 'a sketch of the workflow before building'), ex: 'Boxes and arrows on paper.' }],
      read: ['lib:n8n Docs: Merging data', 'lib:n8n Workflow Templates'],
      challenge: B('أنشئ «new customer onboarding»: عميل جديد ← (CRM، إيميل ترحيب، Telegram للفريق، مهمة في Sheet) بالتوازي، ثم ملخص واحد فيه نتيجة كل خطوة.', 'Build "new customer onboarding": a new customer → (CRM, welcome email, team Telegram, a sheet task) in branches, then one summary with each step\'s result.'),
      quiz: [
        { q: B('نفس الطلب إلى 3 أماكن:', 'The same order to 3 places:'), o: ['fan-out', 'fan-in', 'a loop'], a: 0, why: B('توزيع.', 'Distribution.') },
        { q: B('items كثيرة ← item واحد فيه list:', 'Many items → one item with a list:'), o: ['Aggregate (All Item Data)', 'Split Out', 'Filter'], a: 0, why: B('تجميع.', 'Gathering.') },
        { q: B('بعد Aggregate، فشل `.item`. الحل:', 'After Aggregate, `.item` fails. The fix:'), o: ['.first() or carry fields along', 'restart n8n', 'delete Aggregate'], a: 0, why: B('انقطع الربط.', 'The link was broken.') }
      ] },

    { title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
      goal: B('راجع الأيام الخمسة، وسلّم مشروع الأسبوع، وأدِّ الاختبار الأسبوعي. الأسبوع 12 يُفتح عندما تحصل على 70% أو أكثر.', 'Review the five days, hand in the weekly project, and take the weekly test. Week 12 opens when you score 70% or more.'),
      review: [
        B('AND/OR، الأنواع في المقارنة، وIF / Switch / Filter.', 'AND/OR, types in comparisons, and IF / Switch / Filter.'),
        B('الفروع تعمل بالترتيب، والفرع الفارغ، وNo Operation.', 'Branches run in order, empty branches, and No Operation.'),
        B('Loop Over Items فقط عندما تحتاج إليه، loop/done، وشرط خروج.', 'Loop Over Items only when needed, loop/done, and an exit condition.'),
        B('Wait بأنواعه وresumeUrl.', 'Wait in its modes, and the resumeUrl.'),
        B('fan-out وfan-in وAggregate وitem linking.', 'Fan-out, fan-in, Aggregate and item linking.')
      ],
      project: B('ابنِ «approval workflow» كاملاً: طلب شراء يصل من فورم، ويُوجَّه حسب المبلغ (أقل من 1000 موافقة تلقائية، وأكثر يذهب إلى المدير برابط Approve/Reject بـ resumeUrl، وأكثر من 10000 إلى مديرَين)، وإذا لم يصل رد خلال يومين يُرسل تذكير، وفي النهاية fan-out للقرار (Sheet، إيميل للطالب، Telegram للمحاسبة) وملخص واحد.',
                 'Build a complete "approval workflow": a purchase request arrives from a form and is routed by amount (under 1,000 auto-approved; above it goes to the manager with Approve/Reject links via resumeUrl; above 10,000 to two managers), with a reminder after two days without an answer, and finally a fan-out of the decision (sheet, email to the requester, Telegram to accounting) and one summary.'),
      test: [
        { q: B('IF بشرطين يجب تحققهما معاً:', 'An IF where both conditions must pass:'), o: ['AND', 'OR', 'NOT'], a: 0, why: B('كلهم.', 'All of them.') },
        { q: B('5 مسارات حسب الحالة:', 'Five paths by status:'), o: ['Switch', 'IF', 'Merge'], a: 0, why: B('أكثر من اثنين.', 'More than two.') },
        { q: B('Switch في Expression mode يرجع:', 'A Switch in Expression mode returns:'), o: [B('رقم المخرج', 'the output number'), B('true/false', 'true/false'), B('نص', 'text')], a: 0, why: B('0، 1، 2…', '0, 1, 2…') },
        { q: B('الفرع الأعلى على الـ canvas:', 'The upper branch on the canvas:'), o: [B('يعمل أولاً', 'runs first'), B('يعمل أخيراً', 'runs last'), B('لا يعمل', 'doesn\'t run')], a: 0, why: B('ترتيب v1.', 'v1 order.') },
        { q: B('نهاية واضحة لفرع لا تريد أن تفعل فيه شيئاً:', 'A clear end for a do-nothing branch:'), o: ['No Operation', 'Wait', 'Code'], a: 0, why: B('do nothing.', 'do nothing.') },
        { q: B('API يقبل 10 في الدقيقة و200 item:', 'An API allows 10 per minute and you have 200 items:'), o: ['Loop Over Items (10) + Wait', 'one HTTP call', 'Filter'], a: 0, why: B('دفعات وانتظار.', 'Batches and waits.') },
        { q: B('مخرج done في Loop Over Items:', 'The done output of Loop Over Items:'), o: [B('بعد انتهاء كل الدفعات', 'after all batches finish'), B('كل دفعة', 'every batch'), B('عند الخطأ', 'on error')], a: 0, why: B('النتيجة النهائية.', 'The final result.') },
        { q: B('تكمل عندما يوافق العميل من إيميل:', 'Continue when the client approves from an email:'), o: ['Wait On Webhook Call + $execution.resumeUrl', 'Schedule', 'Merge'], a: 0, why: B('رابط الاستكمال.', 'The resume link.') },
        { q: B('Wait 3 أيام:', 'A 3-day Wait:'), o: [B('يُحفظ في قاعدة البيانات', 'is stored in the database'), B('يستهلك الذاكرة 3 أيام', 'uses memory for 3 days'), B('مستحيل', 'is impossible')], a: 0, why: B('ليس في الذاكرة.', 'Not in memory.') },
        { q: B('fan-in معناه:', 'fan-in means:'), o: [B('تجميع نتائج الفروع', 'gathering branch results'), B('توزيع', 'distributing'), B('حذف', 'deleting')], a: 0, why: B('عكس fan-out.', 'The opposite of fan-out.') },
        { q: B('Aggregate (All Item Data) يخرج:', 'Aggregate (All Item Data) outputs:'), o: [B('item واحد فيه list', 'one item with a list'), B('items كثيرة', 'many items'), B('لا شيء', 'nothing')], a: 0, why: B('تجميع.', 'Gathering.') },
        { q: B('شرط خروج في loop pagination:', 'An exit condition in a pagination loop:'), o: ['has_more = false or page limit', 'Wait 1s', 'Retry On Fail'], a: 0, why: B('لكي يتوقف.', 'So it stops.') }
      ] }
  ]
};
