// n8n week 28 — Testing, versions, environments and the month project.
const B = (ar, en) => ({ ar, en });
const L = (h, p, ex) => ({ h, p, ex });
const W = (t, ar, en, ex) => ({ t, m: B(ar, en), ex });
const Q = (q, o, a, why) => ({ q, o: o.map(x => B(x[0], x[1])), a, why });
module.exports = {
  level: B('محترف', 'Professional'),
  title: B('الاختبار والإصدارات والبيئات ومشروع الشهر', 'Testing, versions, environments and the month project'),
  goal: B('تغيّر في نظام يعمل من دون خوف: اختبارات آلية للـ workflows، وكل تغيير في Git، وبيئة تجربة منفصلة عن الإنتاج، وخطة نشر ورجوع.',
          'Change a live system without fear: automated tests for workflows, every change in Git, a test environment separate from production, and a deploy and rollback plan.'),
  days: [
    { title: B('اختبار الـ workflows', 'Testing workflows'),
      goal: B('تعرف أن الـ workflow ما زال يعمل بشكل صحيح بعد أي تعديل، من دون أن تجرّب بيدك.', 'Know the workflow still works after any change, without testing by hand.'),
      learn: [
        L(B('fixtures: بيانات اختبار ثابتة', 'Fixtures: fixed test data'),
          B('**fixture** مثال مدخل ثابت ونتيجته معروفة: طلب عادي، طلب من دون رقم موبايل، طلب بمبلغ سالب، رسالة بالعربية، رسالة فارغة. احفظها في ملف JSON أو شيت `test_cases` بجانب كل workflow. الحالات الغريبة أهم من العادية.', 'A **fixture** is a fixed input example with a known result: a normal order, an order without a phone, one with a negative amount, an Arabic message, an empty message. Keep them in a JSON file or a `test_cases` sheet next to each workflow. The odd cases matter more than the normal ones.'),
          '[{ "name": "normal", "input": {"phone": "01012345678"}, "expected": {"ok": true} },\n { "name": "no phone", "input": {}, "expected": {"ok": false, "error": "missing phone"} }]'),
        L(B('الـ sub-workflows يسهل اختبارها', 'Sub-workflows are easy to test'),
          B('لأن الخدمة sub-workflow بمدخلات ومخرجات واضحة، يمكنك استدعاؤها بكل fixture ومقارنة الرد بالمتوقع. هذا سبب آخر لتقسيم النظام إلى خدمات صغيرة: لكل واحدة اختباراتها.', 'Because a service is a sub-workflow with clear inputs and outputs, you can call it with each fixture and compare the reply with the expected one. Another reason to split the system into small services: each has its own tests.'),
          'Test runner → read test_cases → for each → Execute Workflow [svc: format phone]\n→ compare output with expected → collect pass/fail'),
        L(B('test runner workflow', 'A test runner workflow'),
          B('workflow باسم `tests: run all` (يدوي أو كل ليلة) يمر على الاختبارات، ويقارن، ويُخرج تقريراً: كم نجح وكم فشل وما الفرق. شغّله قبل أي نشر. وإذا كان هناك فشل، تذكر الرسالة الحالة والمتوقع والناتج.', 'A workflow named `tests: run all` (manual or nightly) walks through the tests, compares, and outputs a report: how many passed, how many failed, and what differed. Run it before every deploy. If something fails, the message names the case, the expected and the actual result.'),
          "const fails = $input.all().filter(i => JSON.stringify(i.json.actual) !== JSON.stringify(i.json.expected));\nreturn [{ json: { total: $input.all().length, failed: fails.length,\n  details: fails.map(f => `${f.json.name}: expected ${JSON.stringify(f.json.expected)}, got ${JSON.stringify(f.json.actual)}`) } }];")
      ],
      practice: [
        B('اكتب 8 fixtures لخدمة لديك (4 منها حالات غريبة).', 'Write 8 fixtures for one of your services (4 of them odd cases).'),
        B('ابنِ test runner يستدعيها ويقارن.', 'Build a test runner that calls it and compares.'),
        B('غيّر الخدمة عمداً بخطأ وتأكد أن الاختبار يكشفه.', 'Break the service on purpose and see the test catch it.'),
        B('اجعل الـ runner يعمل كل ليلة ويرسل تقريراً في حالة الفشل فقط.', 'Run the runner nightly and send a report only when something fails.')
      ],
      words: [
        W('test fixture', 'مثال مدخل ثابت للاختبار نتيجته معروفة', 'a fixed test input with a known result', 'Add a test fixture for an empty message.'),
        W('expected output', 'النتيجة المفترض ظهورها', 'the result that should come out', 'Compare the reply with the expected output.'),
        W('test runner', 'أداة أو workflow يشغّل الاختبارات ويقارن', 'a tool or workflow that runs tests and compares', 'Run the test runner before each deploy.'),
        W('edge input', 'مدخل غريب أو على الحدود', 'an unusual or borderline input', 'A negative amount is an edge input.'),
        W('pass rate', 'نسبة الاختبارات التي نجحت', 'the share of tests that passed', 'The pass rate must be 100% to deploy.')
      ],
      read: ['lib:n8n Docs: Data pinning', { lib: 'n8n Docs: Sub-workflows', what: B('تعامل مع كل sub-workflow كوحدة تُختبر وحدها.', 'Think of each sub-workflow as a unit tested on its own.') }],
      challenge: B('أنشئ اختبارات لـ 3 خدمات (24 fixture على الأقل) وtest runner بتقرير، واكتشف به خطأً حقيقياً واحداً على الأقل في كودك القديم.', 'Write tests for 3 services (at least 24 fixtures) and a test runner with a report, and use it to find at least one real bug in your old work.'),
      quiz: [
        Q(B('أهم fixtures:', 'The most valuable fixtures:'), [['الحالات الغريبة والحدود', 'odd and borderline cases'], ['الحالة العادية فقط', 'only the normal case'], ['بيانات عملاء حقيقية', 'real customer data']], 0, B('منها تأتي الأعطال.', 'Failures come from them.')),
        Q(B('لماذا الـ sub-workflows أسهل في الاختبار؟', 'Why are sub-workflows easier to test?'), [['مدخلات ومخرجات واضحة', 'clear inputs and outputs'], ['أسرع', 'faster'], ['لا تحتاج إلى اختبار', 'they need no tests']], 0, B('تستدعيها وتقارن.', 'Call and compare.')),
        Q(B('تقرير الاختبار الفاشل يجب أن يذكر:', 'A failed test report must say:'), [['الحالة والمتوقع والناتج', 'the case, the expected and the actual'], ['«هناك مشكلة» فقط', 'just «there is a problem»'], ['لا شيء', 'nothing']], 0, B('لكي تصلح بسرعة.', 'So you can fix it fast.'))
      ] },

    { title: B('بيانات تجريبية وخدمات وهمية', 'Mock data and fake services'),
      goal: B('تختبر من دون أن ترسل بريداً حقيقياً أو تلمس بيانات العملاء.', 'Test without sending real emails or touching customer data.'),
      learn: [
        L(B('وضع التجربة (dry run)', 'Dry-run mode'),
          B('flag في الإعدادات `dry_run: true` يجعل كل نود «فعل» (بريد، رسالة، دفع، كتابة في CRM) تُستبدل بتسجيل «كان سيرسل كذا». IF قبل كل فعل، أو خدمة `svc: notify` نفسها تحترم الـ flag. هكذا تختبر الـ workflow كاملاً بأمان.', 'A settings flag `dry_run: true` turns every «action» node (email, message, payment, CRM write) into a log line «would have sent this». An IF before each action, or `svc: notify` itself respects the flag. You can then test the whole workflow safely.'),
          'svc: notify\n  IF config.dry_run → append to test_log { channel, to, text }\n  else → send for real'),
        L(B('خدمات وهمية', 'Fake services'),
          B('بدلاً من API الحقيقي في الاختبار، أنشئ webhook صغيراً في n8n يقلّد ردوده (نجاح، 429، 500، رد بطيء) حسب بارامتر. أو استخدم أدوات مثل webhook.site وhttpbin. واجعل عنوان الـ API في الإعدادات لتبدّله بين الحقيقي والوهمي.', 'Instead of the real API in tests, make a small n8n webhook that imitates its replies (success, 429, 500, a slow reply) depending on a parameter. Or use tools like webhook.site and httpbin. Keep the API address in settings so you can swap between real and fake.'),
          'config.crm_base_url = "https://crm.example.com/api"        # production\nconfig.crm_base_url = "https://n8n.local/webhook/fake-crm"  # tests\nfake-crm?mode=429 → Respond 429 with Retry-After: 2'),
        L(B('بيانات وهمية واقعية', 'Realistic mock data'),
          B('بيانات الاختبار يجب أن تشبه الحقيقة: أسماء عربية وإنجليزية، أرقام بأشكال مختلفة، حقول ناقصة، نصوص طويلة. ولّدها بـ Code node أو AI، **ولا تنسخ** بيانات عملاء حقيقيين إلى بيئة التجربة.', 'Test data must look like the real thing: Arabic and English names, numbers in different forms, missing fields, long texts. Generate it with a Code node or an AI, and **never copy** real customers’ data into the test environment.'),
          "const names = ['سارة أحمد', 'Omar Ali', 'منى', ''];\nreturn Array.from({ length: 20 }, (_, i) => ({ json: {\n  name: names[i % names.length], phone: i % 5 ? '010' + String(10000000 + i) : null } }));")
      ],
      practice: [
        B('أضف dry_run إلى workflow فيه 3 أفعال واختبره كاملاً.', 'Add dry_run to a workflow with 3 actions and test it fully.'),
        B('أنشئ fake CRM webhook يرد بأشكال مختلفة حسب mode.', 'Build a fake CRM webhook that replies differently by mode.'),
        B('ولّد 50 عميلاً وهمياً واقعياً.', 'Generate 50 realistic fake customers.'),
        B('بدّل عنوان الـ API من الإعدادات وتأكد أنه لا يوجد عنوان مكتوب في نود.', 'Swap the API address from settings and check no address is typed into a node.')
      ],
      words: [
        W('dry run', 'تشغيل تجريبي يسجّل الأفعال من دون تنفيذها', 'a trial run that logs actions without doing them', 'Run the campaign as a dry run first.'),
        W('mock data', 'بيانات وهمية شبه حقيقية للاختبار', 'fake data that looks real, for testing', 'Generate mock data with Arabic names.'),
        W('fake service', 'خدمة وهمية تقلّد ردود خدمة حقيقية', 'a pretend service that imitates a real one’s replies', 'The fake service returns 429 on demand.'),
        W('endpoint swap', 'تبديل عنوان API بين الحقيقي والوهمي من الإعدادات', 'switching an API address between real and fake from settings', 'An endpoint swap points tests at the fake CRM.'),
        W('test log', 'سجل يُكتب فيه ما كان سيُنفّذ', 'a log of what would have been done', 'Check the test log after the dry run.')
      ],
      read: ['lib:Webhook.site', 'lib:httpbin'],
      challenge: B('اجعل مشروعك كله قابلاً للاختبار في dry run بخدمات وهمية: صفر بريد حقيقي، وكل الأفعال في test_log، وتقرير بالمقارنة مع المتوقع.', 'Make your whole project testable in dry run with fake services: zero real emails, every action in test_log, and a report compared with the expected.'),
      quiz: [
        Q(B('dry run يقوم بـ:', 'A dry run:'), [['تسجيل الأفعال من دون تنفيذ', 'logs actions without doing them'], ['الإرسال إلى كل العملاء', 'sends to every customer'], ['مسح البيانات', 'deletes the data']], 0, B('اختبار آمن.', 'Safe testing.')),
        Q(B('بيانات عملاء حقيقيين في بيئة التجربة:', 'Real customer data in the test environment:'), [['لا', 'no'], ['عادي', 'fine'], ['إذا كانت قليلة', 'if only a little']], 0, B('خصوصية وأمان.', 'Privacy and safety.')),
        Q(B('لكي تبدّل بين API حقيقي ووهمي:', 'To swap between a real and a fake API:'), [['العنوان في الإعدادات', 'keep the address in settings'], ['تعدّل كل نود', 'edit every node'], ['مستحيل', 'impossible']], 0, B('مكان واحد.', 'One place.'))
      ] },

    { title: B('الإصدارات في Git', 'Versions in Git'),
      goal: B('كل تغيير مسجَّل ومفهوم، ويمكنك الرجوع إلى أي نسخة.', 'Every change is recorded and understood, and you can go back to any version.'),
      learn: [
        L(B('سجل الـ workflow وGit', 'Workflow history and Git'),
          B('n8n يحفظ نسخاً قديمة لكل workflow (history) — مفيد للرجوع السريع. لكن Git أقوى: كل المشروع معاً، ورسائل commit تشرح السبب، وdiff يعرض لك ما تغير، وbackup خارج الخادم. صدّر بـ CLI أو n8n API وأنشئ commit بانتظام. انتبه: من دون Pro أو Enterprise يحتفظ الـ history بآخر 24 ساعة فقط (Pro خمسة أيام، Enterprise كاملاً).', 'n8n keeps old versions of each workflow (history) — handy for a quick rollback. But Git is stronger: the whole project together, commit messages explaining why, a diff showing what changed, and a backup off the server. Export with the CLI or the n8n API and commit regularly. Note: without Pro or Enterprise, history covers only the last 24 hours (Pro: five days; Enterprise: full).'),
          'n8n export:workflow --all --separate --pretty --output=workflows/\ngit add workflows/ && git commit -m "Add retry to CRM sync"'),
        L(B('diff مقروء', 'A readable diff'),
          B('ملف الـ workflow JSON فيه أشياء تتغيّر من دون سبب (مكان النود، ids). ليبقى الـ diff مفهوماً: صدّر بـ `--pretty`، ويمكن لـ script صغير أن يرتّب المفاتيح ويزيل `updatedAt`. وفي الـ commit اكتب التغيير بالكلمات.', 'A workflow JSON file has fields that change for no real reason (node positions, ids). To keep the diff readable: export with `--pretty`, and maybe a small script that sorts keys and removes `updatedAt`. In the commit, describe the change in words.'),
          'git diff workflows/crm-sync.json\n-  "timeout": 10000\n+  "timeout": 15000\n+  "retryOnFail": true'),
        L(B('tags للإصدارات', 'Tags for releases'),
          B('عندما تنشر نسخة مستقرة للإنتاج، أنشئ tag في Git: `git tag v1.4.0 -m "Bookings: WhatsApp fallback"`. هكذا تعرف بالضبط ما الذي كان يعمل في يوم معيّن، وترجع إليه إذا حدثت مشكلة. واكتب سطرين في ملف CHANGELOG.', 'When you deploy a stable version to production, tag it in Git: `git tag v1.4.0 -m "Bookings: WhatsApp fallback"`. You then know exactly what was running on a given day, and can go back to it if there is a problem. Add two lines to a CHANGELOG file.'),
          'git tag v1.4.0 -m "Bookings: WhatsApp fallback"\ngit push --tags\nCHANGELOG: v1.4.0 — email fallback when WhatsApp fails; retry on CRM 429')
      ],
      practice: [
        B('صدّر كل الـ workflows بـ --pretty وأنشئ أول commit.', 'Export every workflow with --pretty and make the first commit.'),
        B('عدّل شيئاً صغيراً وانظر إلى الـ diff، واكتب commit message جيدة.', 'Make a small change, look at the diff, and write a good commit message.'),
        B('أنشئ tag لأول إصدار وCHANGELOG.', 'Tag the first release and start a CHANGELOG.'),
        B('أنشئ workflow يصدّر وينفّذ commit كل ليلة (Execute Command أو API).', 'Build a workflow that exports and commits every night (Execute Command or the API).')
      ],
      words: [
        W('release tag', 'علامة في Git على نسخة نُشرت', 'a Git marker on a version that was deployed', 'Create a release tag for v1.4.0.'),
        W('version history', 'كل النسخ القديمة لملف أو workflow', 'all the older versions of a file or workflow', 'Open the version history to compare.'),
        W('semantic versioning', 'ترقيم إصدارات كبير.متوسط.صغير', 'numbering releases major.minor.patch', 'v1.4.0 follows semantic versioning.'),
        W('pretty print', 'كتابة JSON بمسافات وأسطر مقروءة', 'writing JSON with readable spaces and lines', 'Pretty print the export for clean diffs.'),
        W('change log', 'ملف يسجّل التغييرات في كل إصدار', 'a file recording the changes in each release', 'Update the change log before tagging.')
      ],
      read: ['lib:n8n Docs: CLI commands', 'lib:Pro Git', { t: B('وحدة مشتركة: Git', 'Shared module: Git'), url: 'modules.html#git', what: B('شرح الموضوع في مكان واحد: أمثلة وأخطاء شائعة وتمارين محلولة.', 'The topic in one place: examples, common mistakes and solved tasks.') }],
      challenge: B('أنشئ backup آلياً لكل الـ workflows في repo خاص على GitHub كل ليلة، بـ commit message فيها أسماء ما تغيّر، وtags للإصدارات التي تنشرها.', 'Set up an automatic nightly backup of all workflows to a private GitHub repo, with a commit message naming what changed, and tags for the releases you deploy.'),
      quiz: [
        Q(B('ميزة Git على history الـ workflow:', 'Git’s advantage over workflow history:'), [['المشروع كله وأسباب التغيير وbackup خارجي', 'the whole project, reasons for changes, and an off-server backup'], ['أسرع', 'faster'], ['لا يوجد فرق', 'no difference']], 0, B('مرجع كامل.', 'A full record.')),
        Q(B('`--pretty` في التصدير مفيد لأنه:', '`--pretty` in exports helps because:'), [['يبقى الـ diff مقروءاً', 'the diff stays readable'], ['يصغر الملف', 'the file is smaller'], ['يسرّع التشغيل', 'it runs faster']], 0, B('أسطر واضحة.', 'Clear lines.')),
        Q(B('v2.0.0 بعد v1.9.3 معناها غالباً:', 'v2.0.0 after v1.9.3 usually means:'), [['تغيير كبير قد يكسر', 'a big, possibly breaking change'], ['إصلاح صغير', 'a small fix'], ['نفس الإصدار', 'the same release']], 0, B('الرقم الكبير.', 'The major number.'))
      ] },

    { title: B('البيئات: تطوير وتجربة وإنتاج', 'Environments: development, staging and production'),
      goal: B('تجرّب في مكان آمن وتنقل إلى الإنتاج بخطوات واضحة.', 'Try things in a safe place and move to production with clear steps.'),
      learn: [
        L(B('3 بيئات', 'Three environments'),
          B('**dev** (عندك: تجرب وتكسر)، **staging** (نسخة شبه الإنتاج ببيانات وهمية: الاختبار النهائي)، **production** (العملاء الحقيقيون: لا أحد يعدّل فيها مباشرة). أبسط تطبيق: خادمان n8n (أو حساب cloud + محلي)، ولكل واحد credentials وإعدادات خاصة به.', '**dev** (yours: try and break), **staging** (a near-copy of production with fake data: the final test), **production** (real customers: nobody edits it directly). The simplest setup: two n8n servers (or a cloud account + a local one), each with its own credentials and settings.'),
          'dev (laptop) → staging (small VPS, fake data) → production (main server)\neach: own credentials · own config · own webhook URLs'),
        L(B('الترقية من بيئة لبيئة', 'Promoting between environments'),
          B('يُنقل الـ workflow كـ JSON (Git، أو export/import، أو n8n API، أو ميزة Source control في النسخ التي تدعمها). الأشياء التي تختلف بين البيئات (عناوين، chat ids، أسماء credentials) يجب أن تأتي من إعدادات خاصة بكل بيئة (جدول config مثلاً؛ و`$env` فقط إذا سمح الخادم، لأن n8n 2 يمنعه افتراضياً) — لا أن تُكتب في النود — وإلا فسترسل من staging إلى العملاء الحقيقيين. ميزة Source control والـ environments تحتاج إلى رخصة مدفوعة.', 'A workflow moves as JSON (Git, export/import, the n8n API, or the Source control feature on editions that support it). Whatever differs between environments (URLs, chat ids, credential names) must come from settings or `$env` — not typed into the node — or staging will send to real customers. The Source control and environments features need a paid licence.'),
          'staging: config table → crm_base_url = https://n8n-staging/webhook/fake-crm\nprod:    config table → crm_base_url = https://crm.example.com/api\nnode:    {{ $("Get config").first().json.crm_base_url }}/contacts'),
        L(B('تطابق البيئات', 'Environment parity'),
          B('staging يجب أن تشبه الإنتاج: إصدار n8n نفسه، والـ community nodes نفسها، ومتغيّرات البيئة نفسها (بقيم مختلفة). إذا اختلفت، فلا قيمة للاختبار في staging. اكتب ملف `.env.example` بكل المتغيّرات المطلوبة.', 'Staging must match production: the same n8n version, the same community nodes, the same environment variables (with different values). If they differ, testing on staging is worthless. Keep a `.env.example` with every required variable.'),
          '.env.example\nN8N_VERSION=1.x\nCRM_BASE_URL=\nALERTS_CHAT_ID=\nDRY_RUN=false')
      ],
      practice: [
        B('شغّل n8n آخر (Docker) كـ staging بإعدادات مختلفة.', 'Run a second n8n (Docker) as staging with different settings.'),
        B('انقل workflow من dev إلى staging بـ export/import.', 'Move a workflow from dev to staging with export/import.'),
        B('ابحث عن أي قيمة خاصة بالبيئة مكتوبة في نود وانقلها إلى إعدادات خاصة بكل بيئة.', 'Find any environment-specific value typed into a node and move it to per-environment settings.'),
        B('اكتب .env.example للمشروع.', 'Write a .env.example for the project.')
      ],
      words: [
        W('staging', 'بيئة شبه الإنتاج للاختبار النهائي', 'a near-production environment for final testing', 'Test the release on staging first.'),
        W('production', 'البيئة الحقيقية التي يستخدمها العملاء', 'the real environment customers use', 'Never edit production directly.'),
        W('promote', 'تنقل نسخة من بيئة إلى البيئة الأعلى', 'to move a version up to the next environment', 'Promote the workflow from staging to production.'),
        W('environment parity', 'أن تكون البيئات متشابهة قدر الإمكان', 'keeping environments as alike as possible', 'Environment parity makes staging tests meaningful.'),
        W('source control', 'تتبّع التغييرات بأداة مثل Git', 'tracking changes with a tool like Git', 'Use source control for all workflows.')
      ],
      read: ['lib:n8n Docs: Source control and environments', 'lib:n8n Docs: Environment variables'],
      challenge: B('أنشئ dev وstaging حقيقيين: الـ workflows نفسها بإعدادات مختلفة، وانقل تغييراً من dev إلى staging عن طريق Git، وتأكد أن staging لا يرسل إلى أي عنوان حقيقي.', 'Set up real dev and staging: the same workflows with different settings; move a change from dev to staging through Git, and make sure staging never sends to a real address.'),
      quiz: [
        Q(B('من يعدّل في الإنتاج مباشرة؟', 'Who edits production directly?'), [['لا أحد', 'nobody'], ['أي شخص', 'anyone'], ['العميل', 'the client']], 0, B('التغيير يمر على staging.', 'Changes go through staging.')),
        Q(B('عنوان API مكتوب في نود وأنت تنقل إلى staging:', 'An API address typed into a node when moving to staging:'), [['خطر: قد يخاطب staging الإنتاج', 'danger: staging may call production'], ['عادي', 'fine'], ['أسرع', 'faster']], 0, B('من إعدادات البيئة.', 'Use per-environment settings.')),
        Q(B('تطابق البيئات يعني:', 'Environment parity means:'), [['الإصدارات والمتغيّرات نفسها بقيم مختلفة', 'same versions and variables, different values'], ['البيانات الحقيقية نفسها', 'the same real data'], ['خادم واحد', 'one server']], 0, B('حتى يكون للاختبار معنى.', 'So testing means something.'))
      ] },

    { title: B('النشر والرجوع', 'Deploying and rolling back'),
      goal: B('تنشر بخطة، وتعرف كيف ترجع في دقيقة إذا تعطّل شيء.', 'Deploy with a plan, and know how to go back in a minute if something breaks.'),
      learn: [
        L(B('checklist قبل النشر', 'The pre-deploy checklist'),
          B('قبل أي نشر: هل نجحت الاختبارات 100%؟ هل تم dry run في staging؟ هل المتغيّرات الجديدة موجودة في الإنتاج؟ هل الـ credentials موصولة؟ هل الـ error workflow مربوط؟ هل هناك backup؟ هل وقت النشر مناسب (لا ليلة الخميس قبل عطلة نهاية الأسبوع)؟', 'Before any deploy: tests at 100%? A dry run on staging? New variables present in production? Credentials connected? Error workflow linked? A backup exists? Is the timing right (not Thursday night before the weekend)?'),
          '☐ tests 100%  ☐ staging dry run  ☐ new env vars in prod  ☐ credentials\n☐ error workflow linked  ☐ backup + tag  ☐ deploy window agreed'),
        L(B('بعد النشر: smoke test والمراقبة', 'After deploying: smoke test and watching'),
          B('بمجرد أن تنشر: **smoke test** — حالة حقيقية صغيرة واحدة من البداية إلى النهاية (طلب تجريبي باسمك). ثم راقب ساعة: التنفيذات، الأخطاء، الطابور. لا تغادر بعد النشر مباشرة.', 'Right after deploying: a **smoke test** — one small real case from start to finish (a test order in your name). Then watch for an hour: executions, errors, the queue. Do not walk away right after a deploy.'),
          'deploy → smoke test (1 real order) → watch executions 60 min\n→ all good → announce · problems → roll back'),
        L(B('خطة الرجوع', 'The rollback plan'),
          B('قبل النشر اعرف كيف ترجع: النسخة القديمة مصدَّرة ولها tag، وخطوة الرجوع مكتوبة (import القديم + activate)، والأحداث التي وصلت وقت المشكلة في الطابور تُعاد بعد الرجوع. إذا استغرق الرجوع أكثر من 5 دقائق، فالخطة تحتاج إلى تحسين.', 'Before deploying, know how to go back: the old version exported and tagged, the rollback step written (import the old one + activate), and events that arrived during the problem replayed from the queue afterwards. If rolling back takes more than 5 minutes, the plan needs work.'),
          'rollback v1.4.0 → v1.3.2:\n1. git checkout v1.3.2 -- workflows/bookings.json\n2. n8n import:workflow --input=workflows/bookings.json\n3. activate · 4. replay events from 14:00')
      ],
      practice: [
        B('اكتب checklist نشر لمشروعك واطبعها.', 'Write a deploy checklist for your project and print it.'),
        B('نفّذ نشراً حقيقياً من staging إلى الإنتاج باتباعها.', 'Do a real deploy from staging to production following it.'),
        B('نفّذ smoke test وراقب ساعة.', 'Run a smoke test and watch for an hour.'),
        B('جرّب rollback متعمداً وقس الوقت.', 'Try a deliberate rollback and time it.')
      ],
      words: [
        W('smoke test', 'اختبار سريع لحالة واحدة من البداية إلى النهاية بعد النشر', 'a quick end-to-end check of one case after deploying', 'Run a smoke test with a test order.'),
        W('pre-flight check', 'فحص قبل البدء مثل الطيارين', 'a check before starting, like pilots do', 'The pre-flight check found a missing variable.'),
        W('deploy window', 'الوقت المتفق عليه للنشر', 'the agreed time for deploying', 'Our deploy window is Sunday morning.'),
        W('roll back', 'ترجع إلى نسخة قديمة تعمل', 'to return to an older working version', 'Roll back to v1.3.2 in two minutes.'),
        W('hotfix', 'إصلاح سريع ومستعجل في الإنتاج', 'a quick, urgent fix in production', 'Ship the hotfix after a staging check.')
      ],
      read: ['lib:n8n Docs: Export and import', { lib: 'n8n Docs: Updating self-hosted n8n', what: B('اقرأ خطوات التحديث وفكّر في خطة الرجوع.', 'Read the update steps and think about the rollback plan.') }],
      challenge: B('نفّذ «يوم نشر» كاملاً: checklist، نشر لنسخة جديدة، smoke test، مراقبة، وrollback متعمد ورجوع إلى النسخة الجديدة — واكتب تقريراً قصيراً بالأوقات.', 'Run a full «deploy day»: checklist, deploy a new version, smoke test, watching, a deliberate rollback and back to the new version — and write a short report with the times.'),
      quiz: [
        Q(B('smoke test هو:', 'A smoke test is:'), [['حالة حقيقية صغيرة من البداية إلى النهاية', 'one small real case end to end'], ['كل الاختبارات', 'every test'], ['اختبار الأداء', 'a performance test']], 0, B('بعد النشر مباشرة.', 'Right after deploying.')),
        Q(B('أفضل وقت للنشر:', 'The best time to deploy:'), [['وقت متفق عليه وأنت موجود لتراقب', 'an agreed time when you are there to watch'], ['قبل أن تغادر مباشرة', 'right before you leave'], ['ليلاً في عطلة نهاية الأسبوع', 'at night on the weekend']], 0, B('لكي تلحق المشكلات.', 'To catch problems.')),
        Q(B('خطة الرجوع الجيدة تستغرق:', 'A good rollback plan takes:'), [['دقائق قليلة', 'a few minutes'], ['يوم', 'a day'], ['لا نحتاج إلى خطة', 'no plan needed']], 0, B('اكتبها وجرّبها.', 'Write it and test it.'))
      ] },

    { title: B('مراجعة الشهر السابع ومشروعه', 'Month 7 review and project'),
      goal: B('تجمع معمارية الشهر كله في نظام إنتاج حقيقي.', 'Bring the whole month’s architecture together in a real production system.'),
      review: [
        B('الأنماط والخدمات والإعدادات والطوابير والتوثيق (أسبوع 25).', 'Patterns, services, settings, queues and docs (week 25).'),
        B('الـ binary والتحويل والدمج والتجميع والبيانات الكبيرة (أسبوع 26).', 'Binary, conversion, merging, aggregation and big data (week 26).'),
        B('أنواع الفشل والإعادة والـ idempotency والـ DLQ وقاطع الدائرة (أسبوع 27).', 'Failure families, retries, idempotency, the DLQ and circuit breakers (week 27).'),
        B('الاختبار بالـ fixtures والـ dry run والخدمات الوهمية.', 'Testing with fixtures, dry runs and fake services.'),
        B('Git والـ tags والبيئات والنشر والرجوع.', 'Git, tags, environments, deploying and rolling back.')
      ],
      project: B('مشروع الشهر السابع: «منصة طلبات للإنتاج» لمحل أو عيادة: استقبال بطابور، خدمات (notify، find customer، format phone، call with retry)، dead letter وإعادة، قاطع دائرة وقناة بديلة، تقارير بالـ Summarize، 30 اختبار fixture وtest runner، dev وstaging، Git مع tags، وchecklist نشر وخطة رجوع مجرّبة. سلّم رسمة Mermaid وREADME وفيديو 5 دقائق.', 'Month 7 project: a «production order platform» for a shop or clinic: queued intake, services (notify, find customer, format phone, call with retry), a dead letter and replay, a circuit breaker and fallback channel, Summarize reports, 30 fixture tests and a test runner, dev and staging, Git with tags, and a deploy checklist with a tested rollback plan. Deliver a Mermaid diagram, a README and a 5-minute video.'),
      test: [
        Q(B('fixture هو:', 'A fixture is:'), [['مدخل اختبار ثابت نتيجته معروفة', 'a fixed test input with a known result'], ['نود جديدة', 'a new node'], ['credential', 'a credential']], 0, B('للمقارنة.', 'For comparing.')),
        Q(B('متى يعمل الـ test runner؟', 'When does the test runner run?'), [['قبل كل نشر وكل ليلة', 'before each deploy and nightly'], ['مرة في السنة', 'once a year'], ['أبدًا', 'never']], 0, B('اكتشاف مبكر.', 'Early detection.')),
        Q(B('dry_run في svc: notify:', 'dry_run in svc: notify:'), [['يسجّل بدلاً من الإرسال', 'logs instead of sending'], ['يرسل مرتين', 'sends twice'], ['يوقف الـ workflow', 'stops the workflow']], 0, B('اختبار آمن.', 'Safe testing.')),
        Q(B('بيانات الاختبار:', 'Test data should be:'), [['وهمية لكن واقعية', 'fake but realistic'], ['نسخة من العملاء', 'a copy of customers'], ['فارغة', 'empty']], 0, B('من دون بيانات حقيقية.', 'No real data.')),
        Q(B('لماذا Git للـ workflows؟', 'Why Git for workflows?'), [['تاريخ وأسباب وbackup', 'history, reasons and a backup'], ['أسرع تنفيذ', 'faster runs'], ['غير مهم', 'not important']], 0, B('مرجع كامل.', 'A full record.')),
        Q(B('tag v1.4.0 يخبرك:', 'A v1.4.0 tag tells you:'), [['النسخة التي نُشرت', 'the version that was deployed'], ['عدد العملاء', 'the customer count'], ['اسم السيرفر', 'the server name']], 0, B('ترجع إليها.', 'You can return to it.')),
        Q(B('staging:', 'Staging is:'), [['شبه الإنتاج ببيانات وهمية', 'near-production with fake data'], ['الإنتاج نفسه', 'production itself'], ['جهازك فقط', 'only your laptop']], 0, B('الاختبار النهائي.', 'The final test.')),
        Q(B('قيمة تختلف بين البيئات تأتي من:', 'A value that differs between environments comes from:'), [['إعدادات كل بيئة', 'per-environment settings'], ['النود مباشرة', 'the node directly'], ['اسم الـ workflow', 'the workflow name']], 0, B('لا تُكتب في النود.', 'Never typed into the node.')),
        Q(B('بعد النشر مباشرة:', 'Right after a deploy:'), [['smoke test ومراقبة', 'a smoke test and watching'], ['تغلق اللابتوب', 'close the laptop'], ['تنشر مرة أخرى', 'deploy again']], 0, B('ساعة مراقبة.', 'An hour of watching.')),
        Q(B('الرجوع إلى نسخة قديمة يكون:', 'Going back to an older version is:'), [['rollback', 'a rollback'], ['hotfix', 'a hotfix'], ['merge', 'a merge']], 0, B('بخطة مكتوبة.', 'With a written plan.')),
        Q(B('الأحداث التي وصلت وقت المشكلة:', 'Events that arrived during the problem:'), [['تُعاد من الطابور بعد الرجوع', 'are replayed from the queue after rollback'], ['تضيع', 'are lost'], ['تُرسل إلى العميل كما هي', 'go to the client as they are']], 0, B('الطابور يحفظها.', 'The queue kept them.')),
        Q(B('checklist النشر تشمل:', 'The deploy checklist includes:'), [['الاختبارات والمتغيّرات والـ backup', 'tests, variables and a backup'], ['لون الـ canvas', 'the canvas colour'], ['عدد الـ nodes', 'the node count']], 0, B('أشياء تمنع المفاجآت.', 'Things that prevent surprises.'))
      ] }
  ]
};
