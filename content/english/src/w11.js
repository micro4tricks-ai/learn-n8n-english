// Week 11 — Bug reports.
const B = (ar, en) => ({ ar, en });
module.exports = {
  level: 'B1',
  title: B('تقارير الأخطاء (Bug reports)', 'Bug reports'),
  goal: B('تكتب bug report يجعل أي شخص يكرر المشكلة في دقيقتين: عنوان محدد، وخطوات، ومتوقع مقابل فعلي، والبيئة، والـ logs، وتحكي ما حدث بالماضي المستمر والتام.',
          'Write a bug report that lets anyone reproduce the problem in two minutes: a specific title, steps, expected vs. actual, the environment and logs, telling what happened with the past continuous and past perfect.'),
  days: [
    { title: B('العنوان والخطوات', 'The title and the steps'),
      goal: B('تكتب عنوان bug محدداً وخطوات تكرار مرقمة بأفعال واجهة.', 'Write a specific bug title and numbered reproduction steps with UI verbs.'),
      learn: [
        { h: B('عنوان الـ bug', 'The bug title'),
          p: B('[أين] + [ماذا حدث] + [متى]. ✗ «Login broken» ✓ «Login fails with 500 when the email has a plus sign».', '[Where] + [what happens] + [when]. ✗ "Login broken" ✓ "Login fails with 500 when the email has a plus sign".'),
          ex: 'Export button does nothing on Safari 17\nInvoice total is wrong when the discount is 100%' },
        { h: B('خطوات التكرار', 'Steps to reproduce'),
          p: B('مرقمة، كل خطوة فعل واحد، دون «then I tried…». وابدأ من حالة معروفة: Log in as a new user.', 'Numbered, one action per step, no "then I tried…". Start from a known state: Log in as a new user.'),
          ex: 'Steps to reproduce:\n1. Log in as test@example.com.\n2. Open Reports.\n3. Press Ctrl+E.\nExpected: a CSV file downloads.\nActual: nothing happens; the console shows TypeError.' },
        'g:الجملة الناقصة (fragment)'
      ],
      practice: [
        B('أعد كتابة 5 عناوين bugs غامضة إلى عناوين محددة.', 'Rewrite 5 vague bug titles as specific ones.'),
        B('اختر bug حقيقياً (أو أنشئ واحداً) واكتب خطوات تكراره في 5 خطوات.', 'Pick a real bug (or create one) and write its reproduction steps in 5 steps.'),
        B('اكتب Expected وActual لـ 4 مشاكل مختلفة.', 'Write Expected and Actual for 4 different problems.'),
        B('صحّح الجمل الناقصة: `Because the token expired.` و`When clicking Save.`', 'Fix the fragments: `Because the token expired.` and `When clicking Save.`')
      ],
      words: ['result', 'user', 'access', 'press (a key)', 'click / double-click', 'drag', 'hotkey / shortcut', { t: 'steps to reproduce', m: { ar: 'خطوات تكرار المشكلة', en: 'The steps to make the problem happen again' }, ex: 'Steps to reproduce: 1. Open settings 2. Click Save' }, { t: 'expected / actual behavior', m: { ar: 'السلوك المتوقع / ما حدث فعلاً', en: 'What should happen / what actually happened' }, ex: 'Expected: a message. Actual: a crash.' }],
      read: [{ lib: 'Stack Overflow: How to ask a good question', what: B('اقرأ قسم «Help others reproduce the problem».', 'Read the section "Help others reproduce the problem".') }],
      challenge: B('افتح issue حقيقياً (في مشروعك أو أي مشروع مفتوح) بعنوان محدد وخطوات تكرار.', 'Open a real issue (in your project or any open-source one) with a specific title and reproduction steps.'),
      quiz: [
        { q: B('أفضل عنوان bug:', 'The best bug title:'), o: ['It doesn\'t work', 'Upload fails for files over 10 MB on Firefox', 'Help!!!'], a: 1, why: B('أين، وماذا، ومتى.', 'Where, what, and when.') },
        { q: B('خطوة تكرار جيدة:', 'A good reproduction step:'), o: ['3. Click Export.', '3. Then I clicked some buttons and tried again.', '3. Do the thing.'], a: 0, why: B('فعل واحد محدد.', 'One specific action.') },
        { q: B('Actual behavior هو:', 'Actual behavior is:'), o: [B('ما حدث فعلاً', 'what really happened'), B('ما يجب أن يحدث', 'what should happen'), B('الحل', 'the fix')], a: 0, why: B('actual = الفعلي.', 'actual = what really happened.') }
      ] },

    { title: B('البيئة والـ logs', 'Environment and logs'),
      goal: B('تكتب قسم Environment كاملاً، وتلصق الـ logs بشكل صحيح، وتصف أعراض الأداء.', 'Write a complete Environment section, paste logs properly, and describe performance symptoms.'),
      learn: [
        { h: B('قسم Environment', 'The Environment section'),
          p: B('OS والإصدار، والمتصفح، وإصدار التطبيق، واللغة أو الـ runtime، وأي إعداد مختلف. دونها قد لا يعرف أحد كيف يكرر المشكلة.', 'The OS and version, the browser, the app version, the language or runtime, and any unusual setting. Without them, nobody may be able to reproduce it.'),
          ex: 'Environment:\n- OS: Windows 11 23H2\n- Browser: Chrome 129\n- App version: 2.4.1\n- Python 3.12' },
        { h: B('وصف الأداء', 'Describing performance'),
          p: B('The page freezes for 10 seconds. / CPU usage goes up to 100%. / Memory keeps growing until it crashes. / It only happens when the cache is empty.', 'The page freezes for 10 seconds. / CPU usage goes up to 100%. / Memory keeps growing until it crashes. / It only happens when the cache is empty.'),
          ex: 'After about 2 hours, the worker uses 4 GB of RAM and restarts.' },
        'g:موضع even و also'
      ],
      practice: [
        B('اكتب قسم Environment لجهازك الحالي.', 'Write an Environment section for your current machine.'),
        B('خذ log حقيقياً والصقه في Markdown code block، وعلّم على أهم سطرين.', 'Take a real log, paste it in a Markdown code block, and point out the two most important lines.'),
        B('اكتب 5 جمل تصف مشاكل أداء بالأرقام.', 'Write 5 sentences describing performance problems with numbers.'),
        B('ضع also وeven في مكانهما في 4 جمل: It also fails on Linux. It even fails with an empty file.', 'Put also and even in the right place in 4 sentences: It also fails on Linux. It even fails with an empty file.')
      ],
      words: ['operating system (OS)', 'CPU', 'RAM / memory', 'thread', 'cache', 'storage (full)', 'restart / reboot', { t: 'workaround', m: { ar: 'حل مؤقت إلى أن تُصلَح المشكلة', en: 'A temporary fix until the real problem is solved' }, ex: 'As a workaround, restart the app.' }],
      read: [{ t: 'GitHub Docs', url: 'https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/about-issue-and-pull-request-templates', what: B('ابحث عن «About issue and pull request templates» واقرأ مثال bug report template.', 'Search for "About issue and pull request templates" and read the bug-report template example.') }],
      challenge: B('أنشئ issue template لمشروعك (bug_report.md) فيه كل الأقسام.', 'Create an issue template for your project (bug_report.md) with all the sections.'),
      quiz: [
        { q: B('لماذا قسم Environment مهم؟', 'Why does the Environment section matter?'), o: [B('لأن المشكلة قد تحدث على نظام معيّن فقط', 'because the bug may happen only on one system'), B('من أجل الشكل', 'for looks'), B('غير مهم', 'it doesn\'t')], a: 0, why: B('دونه يصعب التكرار.', 'Without it, reproduction is hard.') },
        { q: B('أين also؟', 'Where does also go?'), o: ['It fails also on macOS.', 'It also fails on macOS.', 'Also it fails also.'], a: 1, why: B('قبل الفعل العادي.', 'Before the main verb.') },
        { q: B('«Memory keeps growing» معناها:', '"Memory keeps growing" means:'), o: [B('الذاكرة تزداد باستمرار', 'memory use goes up and up'), B('الذاكرة ثابتة', 'memory is stable'), B('الذاكرة مُسحت', 'memory was cleared')], a: 0, why: B('keep + ing = يستمر.', 'keep + -ing = continue.') }
      ] },

    { title: B('احكِ ما حدث', 'Telling what happened'),
      goal: B('تحكي قصة المشكلة: ماذا كنت تفعل (past continuous)، وماذا كان قد حدث قبلها (past perfect).', 'Tell the story of the problem: what you were doing (past continuous) and what had happened before (past perfect).'),
      learn: [
        'g:Past continuous',
        'g:Past perfect',
        { h: B('قصة bug في 3 أزمنة', 'A bug story in three tenses'),
          p: B('I was importing a CSV (past continuous) when the app crashed (past simple). I had changed the delimiter the day before (past perfect).', 'I was importing a CSV (past continuous) when the app crashed (past simple). I had changed the delimiter the day before (past perfect).'),
          ex: 'While the job was running, the database restarted.\nThe migration had already dropped the old column, so the rollback failed.' }
      ],
      practice: [
        B('احكِ 3 مشاكل حدثت لك بجملة past continuous + past simple.', 'Tell 3 problems that happened to you with a past continuous + past simple sentence.'),
        B('اكتب 3 جمل past perfect عن سبب مشكلة (had changed / had deleted).', 'Write 3 past-perfect sentences about the cause of a problem (had changed / had deleted).'),
        B('اكتب try/except لكود يقرأ ملفاً، وجملة تشرح ماذا يحدث إذا كان الملف غير موجود.', 'Write a try/except for code that reads a file, with a sentence explaining what happens if the file is missing.'),
        B('اكتب «Timeline» لمشكلة في 5 أسطر بالأوقات والأزمنة الصحيحة.', 'Write a 5-line "Timeline" of a problem with times and the right tenses.')
      ],
      words: ['fail-safe', 'local / global', 'try / except', 'key / value', 'nested list', 'append', 'constructor'],
      read: [{ t: 'Perfect English Grammar', url: 'https://www.perfect-english-grammar.com/past-continuous.html', what: B('اقرأ «Past continuous» و«Past perfect» وحل تمريناً من كل واحد.', 'Read "Past continuous" and "Past perfect" and do one exercise from each.') }],
      challenge: B('اكتب قسم «What happened» لـ bug report في 6 جمل بالأزمنة الثلاثة.', 'Write a 6-sentence "What happened" section for a bug report using all three tenses.'),
      quiz: [
        { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['I uploaded the file when the page crashed.', 'I was uploading the file when the page crashed.', 'I have uploaded the file when the page crashed.'], a: 1, why: B('شيء كان مستمراً وانقطع: was + ing.', 'Something in progress that was interrupted: was + -ing.') },
        { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['The rollback failed because someone deleted had the backup.', 'The rollback failed because someone had deleted the backup.', 'The rollback failed because someone has deleted the backup.'], a: 1, why: B('شيء حدث قبل شيء آخر في الماضي: had + participle.', 'Something that happened before another past event: had + participle.') },
        { q: B('try / except يُستخدم لـ:', 'try / except is used to:'), o: [B('التقاط الأخطاء والتعامل معها', 'catch errors and handle them'), B('تكرار الكود', 'repeat code'), B('تعريف كلاس', 'define a class')], a: 0, why: B('exception handling.', 'exception handling.') }
      ] },

    { title: B('الأولوية والحالات الحدّية', 'Severity and edge cases'),
      goal: B('تقول ما مدى خطورة الـ bug وعلى من يؤثر، وتتكلم عن الـ edge cases والمتطلبات.', 'Say how serious a bug is and who it affects, and talk about edge cases and requirements.'),
      learn: [
        { h: B('severity وpriority', 'Severity and priority'),
          p: B('severity = ما مدى خطورة المشكلة (critical، major، minor). priority = متى سنصلحها (high، medium، low). والتأثير: It affects all users / only admins / about 5% of orders.', 'severity = how serious it is (critical, major, minor). priority = when we will fix it (high, medium, low). Impact: It affects all users / only admins / about 5% of orders.'),
          ex: 'Severity: major — payments fail for saved cards.\nImpact: about 12% of checkouts since Monday.\nWorkaround: pay with a new card.' },
        { h: B('edge case', 'Edge cases'),
          p: B('الحالة الحدّية: قائمة فارغة، رقم صفر أو سالب، اسم فيه حروف عربية، ملف ضخم، timezone مختلفة. «It only fails for this edge case.»', 'An edge case: an empty list, zero or a negative number, a name with non-Latin letters, a huge file, a different timezone. "It only fails for this edge case."'),
          ex: 'Edge cases to test:\n- an empty cart\n- a 100% discount\n- a customer in UTC+14' },
        'g:الوصف الذي في المكان الخطأ (dangling modifier)'
      ],
      practice: [
        B('صنّف 5 bugs (حقيقية أو متخيّلة) حسب severity وpriority، وجملة Impact لكل واحد.', 'Classify 5 bugs (real or imagined) by severity and priority, with an Impact sentence for each.'),
        B('اكتب 6 edge cases لدالة تحسب الخصم.', 'Write 6 edge cases for a function that calculates a discount.'),
        B('اكتب user story واحدة وacceptance criteria لها في 3 بنود.', 'Write one user story and 3 acceptance criteria for it.'),
        B('صحّح: `After clicking Save, the page reloads.` إذا كان المقصود أنّ المستخدم هو الذي يضغط.', 'Fix: `After clicking Save, the page reloads.` when you mean the user clicks.')
      ],
      words: ['edge case', 'bottleneck', 'requirement', 'stakeholder', 'sprint (Agile)', 'acceptance testing', 'user story'],
      read: [{ t: 'The Scrum Guide', url: 'https://scrumguides.org/scrum-guide.html', what: B('اقرأ تعريف «Product Backlog» و«Sprint» فقط.', 'Read only the definitions of "Product Backlog" and "Sprint".') }],
      challenge: B('اكتب bug report لـ edge case في كودك، بـ severity وimpact وworkaround.', 'Write a bug report for an edge case in your code, with severity, impact and a workaround.'),
      quiz: [
        { q: B('priority تقول:', 'priority tells:'), o: [B('متى سنصلحها', 'when we will fix it'), B('ما مدى خطورة المشكلة', 'how serious it is'), B('من وجدها', 'who found it')], a: 0, why: B('severity = الخطورة، priority = ترتيب العمل.', 'severity = seriousness; priority = order of work.') },
        { q: B('أيّ edge case؟', 'Which is an edge case?'), o: ['a normal order', 'an order with zero items', 'a logged-in user'], a: 1, why: B('حالة على الحدود.', 'A case at the boundary.') },
        { q: B('user story تُكتب غالباً:', 'A user story is usually written as:'), o: ['As a [user], I want [goal] so that [reason].', 'The system must crash.', 'Fix the bug.'], a: 0, why: B('القالب المشهور.', 'The well-known template.') }
      ] },

    { title: B('Regex في الـ debugging', 'Regex in debugging'),
      goal: B('تصف regex بالإنجليزية وتكتب bug report عن نمط لا يطابق.', 'Describe a regex in English and write a bug report about a pattern that doesn\'t match.'),
      learn: [
        { h: B('اقرأ regex بصوت عالٍ', 'Read a regex out loud'),
          p: B('`^\\d{3}-\\d{4}$` = starts with three digits, then a dash, then four digits, and ends there. و`.*` = any characters، و`[A-Z]` = one capital letter.', '`^\\d{3}-\\d{4}$` = starts with three digits, then a dash, then four digits, and ends there. `.*` = any characters, and `[A-Z]` = one capital letter.'),
          ex: 'The pattern matches "555-1234" but not "5551234".\nThe group captures the domain name.' },
        { h: B('وصف مشكلة regex', 'Describing a regex problem'),
          p: B('The pattern doesn\'t match emails with a plus sign. / It matches too much (greedy). / The search is case-sensitive, so "Error" is not found.', 'The pattern doesn\'t match emails with a plus sign. / It matches too much (greedy). / The search is case-sensitive, so "Error" is not found.'),
          ex: 'Expected: "a+b@x.com" matches.\nActual: no match.' },
        'g:الجمل الملتصقة (run-on / comma splice)'
      ],
      practice: [
        B('اشرح 4 regex patterns بالإنجليزية جملة جملة.', 'Explain 4 regex patterns in English, sentence by sentence.'),
        B('جرّب pattern على 5 نصوص في regex101 أو بايثون، واكتب matches / doesn\'t match لكل واحد.', 'Test a pattern on 5 strings in regex101 or Python, and write matches / doesn\'t match for each.'),
        B('اكتب bug report صغيراً لـ regex يطابق أكثر من اللازم.', 'Write a small bug report for a regex that matches too much.'),
        B('صحّح الجمل الملتصقة: `The regex is wrong it matches spaces.`', 'Fix the run-on: `The regex is wrong it matches spaces.`')
      ],
      words: ['regular expression (regex)', 'pattern', 'match', 'search', 'group', 'wildcard', 'case-insensitive'],
      read: [{ lib: 'Automate the Boring Stuff (النسخة الإنجليزية)', what: B('اقرأ فصل «Pattern Matching with Regular Expressions» حتى «Grouping».', 'Read the chapter "Pattern Matching with Regular Expressions" up to "Grouping".') }],
      challenge: B('اكتب regex يتحقق من رقم هاتف مصري، و5 tests، وREADME صغيراً يشرحه بالإنجليزية.', 'Write a regex that validates an Egyptian phone number, 5 tests, and a small English README explaining it.'),
      quiz: [
        { q: B('`^` في regex معناها:', '`^` in a regex means:'), o: ['start of the string', 'end of the string', 'any character'], a: 0, why: B('^ = البداية، $ = النهاية.', '^ = start, $ = end.') },
        { q: B('case-insensitive يعني:', 'case-insensitive means:'), o: [B('لا يفرّق بين كبير وصغير', 'capital and small letters are treated the same'), B('حساس لحالة الحروف', 'sensitive to case'), B('دون أرقام', 'without numbers')], a: 0, why: B('Error = error.', 'Error = error.') },
        { q: B('صحّح: `The test failed it timed out.`', 'Fix: `The test failed it timed out.`'), o: ['The test failed, it timed out.', 'The test failed because it timed out.', 'The test failed it, timed out.'], a: 1, why: B('اربط الجملتين بأداة أو نقطة.', 'Join the two clauses with a linking word or a full stop.') }
      ] },

    { title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
      goal: B('راجع الأيام الخمسة، وسلّم مشروع الأسبوع، وأدِّ الاختبار الأسبوعي. الأسبوع 12 يُفتح عندما تحصل على 70% أو أكثر.', 'Review the five days, hand in the weekly project, and take the weekly test. Week 12 opens when you score 70% or more.'),
      review: [
        B('عنوان bug: أين + ماذا + متى، وخطوات مرقمة بفعل واحد.', 'A bug title: where + what + when, and numbered steps with one action each.'),
        B('Expected / Actual، وEnvironment، والـ logs في code block.', 'Expected / Actual, Environment, and logs in a code block.'),
        B('was + ing لما كان يحدث، وhad + participle لما حدث قبلها.', 'was + -ing for what was happening, had + participle for what happened before.'),
        B('severity مقابل priority، والـ impact، والـ edge cases.', 'Severity vs. priority, impact, and edge cases.'),
        B('اقرأ regex بالإنجليزية، ودون جمل ملتصقة أو ناقصة.', 'Read regexes in English, with no run-ons or fragments.')
      ],
      project: B('اكتب 3 bug reports كاملة لمشاكل حقيقية في مشروعك (أو مشروع مفتوح المصدر): عنوان، Steps، Expected/Actual، Environment، Logs، Severity، Impact، Workaround. وافتح واحداً منها فعلاً كـ issue، وأصلح واحداً واكتب PR يغلقه (Fixes #12).',
                 'Write 3 complete bug reports for real problems in your project (or an open-source one): title, Steps, Expected/Actual, Environment, Logs, Severity, Impact and Workaround. Actually open one as an issue, and fix one with a PR that closes it (Fixes #12).'),
      test: [
        { q: B('أفضل عنوان bug:', 'The best bug title:'), o: ['Bug in reports', 'Report PDF is empty when the date range crosses a year', 'PDF problem!!'], a: 1, why: B('محدد: أين، وماذا، ومتى.', 'Specific: where, what and when.') },
        { q: B('يجب أن تكون خطوات التكرار:', 'Reproduction steps should be:'), o: [B('مرقمة وكل خطوة فعل واحد', 'numbered, one action per step'), B('فقرة طويلة', 'one long paragraph'), B('دون ترتيب', 'in any order')], a: 0, why: B('لكي يستطيع أي شخص تكرارها.', 'So anyone can repeat them.') },
        { q: B('اختر الجملة الكاملة:', 'Choose the complete sentence:'), o: ['Because the cache was empty.', 'The page was slow because the cache was empty.', 'When the cache empty.'], a: 1, why: B('فيها فاعل وفعل رئيسي.', 'It has a subject and a main verb.') },
        { q: B('قسم Environment فيه:', 'The Environment section contains:'), o: [B('النظام والمتصفح والإصدارات', 'OS, browser and versions'), B('اسم المدير', 'the manager\'s name'), B('الحل', 'the fix')], a: 0, why: B('لأن المشكلة قد تكون في بيئة معينة.', 'Because the bug may be environment-specific.') },
        { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['It even fails with one row.', 'It fails even with one row even.', 'Even it fails with one row.'], a: 0, why: B('even قبل الفعل أو قبل الجزء الذي تؤكده.', 'even goes before the verb or the part it stresses.') },
        { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['I was deploying when the server went down.', 'I deployed when the server was going down always.', 'I have deployed when the server went down.'], a: 0, why: B('مستمر + حدث قطعه.', 'An ongoing action + an event that interrupted it.') },
        { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['The job failed because someone had changed the password.', 'The job failed because someone has changed the password.', 'The job failed because someone changes the password.'], a: 0, why: B('حصل قبل الفشل: had changed.', 'It happened before the failure: had changed.') },
        { q: B('severity critical معناها:', 'Critical severity means:'), o: [B('خطيرة جداً وتوقف شيئاً أساسياً', 'very serious; it stops something essential'), B('الشكل فقط', 'cosmetic only'), B('أُصلحت', 'fixed')], a: 0, why: B('أعلى درجة خطورة.', 'The highest severity.') },
        { q: B('workaround هو:', 'A workaround is:'), o: [B('طريقة مؤقتة تتجنب بها المشكلة', 'a temporary way around the problem'), B('الإصلاح النهائي', 'the final fix'), B('bug جديد', 'a new bug')], a: 0, why: B('حل مؤقت.', 'A temporary solution.') },
        { q: B('bottleneck هو:', 'A bottleneck is:'), o: [B('الجزء الذي يبطّئ السيستم كله', 'the part that slows the whole system'), B('زجاجة', 'a bottle'), B('نسخة احتياطية', 'a backup')], a: 0, why: B('عنق الزجاجة.', 'The narrow neck that limits the flow.') },
        { q: B('`[0-9]+` بتطابق:', '`[0-9]+` matches:'), o: [B('رقم واحد أو أكثر', 'one or more digits'), B('حروف فقط', 'letters only'), B('مسافات', 'spaces')], a: 0, why: B('+ = واحد أو أكثر.', '+ = one or more.') },
        { q: B('في PR، ماذا يفعل «Fixes #12»:', 'In a PR, "Fixes #12" does:'), o: [B('يغلق issue رقم 12 عند تنفيذ merge', 'closes issue 12 when merged'), B('يمسح issue 12', 'deletes issue 12'), B('يفتح issue جديداً', 'opens a new issue')], a: 0, why: B('كلمة مفتاحية في GitHub.', 'A GitHub keyword.') }
      ] }
  ]
};
