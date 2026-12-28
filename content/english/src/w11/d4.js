const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('كم هو خطير؟ الخطورة والأثر والحالات الغريبة', 'How bad is it? Severity, impact and edge cases'),
  goal: B('تصف خطورة الخطأ وأثره بأرقام لا بانفعال، وتسأل عن الحالات الغريبة قبل أن تصل إلى المستخدم.', 'Describe how serious a bug is with numbers and not with feelings, and ask about strange cases before users find them.'),
  learn: [
    L(B('severity و priority', 'severity and priority'),
      B('- **severity** (الخطورة): كم الضرر؟\n  - **critical**: النظام متوقف أو البيانات تضيع\n  - **major**: ميزة مهمة لا تعمل\n  - **minor**: شيء صغير وله حل آخر\n- **priority** (الأولوية): متى نصلحه؟ high / medium / low\n\nليستا شيئاً واحداً: خطأ إملائي في اسم الشركة على الصفحة الأولى: severity minor، و priority high.', '- **severity**: how much damage is there?\n  - **critical**: the system is down, or data is lost\n  - **major**: an important feature does not work\n  - **minor**: something small, with another way to do it\n- **priority**: when do we fix it? high / medium / low\n\nThey are not the same: a typo in the name of the company on the home page has a minor severity, but a high priority.'),
      'Severity: major. Priority: high.',
      B('إذا كان كل شيء critical فلا شيء critical. احتفظ بها لما يستحق.', 'If everything is critical, nothing is critical. Keep the word for real emergencies.')),
    L(B('الأثر: من، وكم؟', 'Impact: who, and how many?'),
      B('- It **affects all users** on Android.\n- It **affects about 5%** of orders.\n- **Only** admins can see the problem.\n- **Three clients** have reported it **since** Monday.\n- We **lose** about 20 orders **a day**.\n- **No data is lost.**\n\n**affect** فعل (يؤثر في)، و **effect** اسم (أثر): It affects users. / It has a big effect.', '- It **affects all users** on Android.\n- It **affects about 5%** of orders.\n- **Only** admins can see the problem.\n- **Three clients** have reported it **since** Monday.\n- We **lose** about 20 orders **a day**.\n- **No data is lost.**\n\n**affect** is a verb, and **effect** is a noun: It affects users. / It has a big effect.'),
      'It affects about 5% of orders. No data is lost.',
      B('إذا لم تعدّ فقل ذلك: We don\'t know yet how many users are affected.', "If you did not count, say so: We don't know yet how many users are affected.")),
    L(B('كم مرة يحدث؟', 'How often does it happen?'),
      B('من الأكثر إلى الأقل:\n- **always** / **every time**\n- **usually** / **most of the time**\n- **often**\n- **sometimes** / **intermittently** (يظهر ويختفي)\n- **rarely**\n- **never**\n\nالمكان: قبل الفعل (It **often** fails)، وبعد be (It is **often** slow)، و every time في الآخر.\n\nوالرقم أفضل: It fails **about twice a week**.', 'From the most to the least:\n- **always** / **every time**\n- **usually** / **most of the time**\n- **often**\n- **sometimes** / **intermittently** (it comes and goes)\n- **rarely**\n- **never**\n\nThe place: before the verb (It **often** fails), after be (It is **often** slow), and every time goes at the end.\n\nA number is better: It fails **about twice a week**.'),
      'The search is sometimes slow. It takes over ten seconds about once a day.',
      B('intermittent لا تعني «نادراً»، بل يظهر أحياناً ويختفي من دون سبب واضح.', 'intermittent does not mean rare. It means that the bug comes and goes, and nobody knows why.')),
    L(B('الحالات الغريبة: edge cases', 'Edge cases'),
      B('**edge case**: حالة نادرة لكنها ممكنة:\n- قائمة **فارغة**، أو فيها عنصر واحد\n- **صفر** أو رقم **سالب** (negative)\n- اسم **طويل جداً**، أو بحروف عربية\n- ملف **ضخم** (huge)\n- **منطقة زمنية** أخرى، أو 29 فبراير\n- المستخدم يضغط الزر **مرتين**\n\nالسؤال دائماً: **What happens if** the list **is** empty?', 'An **edge case** is rare, but it can happen:\n- an **empty** list, or a list with one item\n- **zero** or a **negative** number\n- a **very long** name, or a name in Arabic letters\n- a **huge** file\n- another **time zone**, or 29 February\n- a user who clicks the button **twice**\n\nThe question is always: **What happens if** the list **is** empty?'),
      'What happens if the user clicks Pay twice?',
      B('بعد if هنا المضارع، بلا will: What happens if the file **is** empty?', 'After if we use the present, with no will: What happens if the file **is** empty?')),
    L(B('مكان only و even و also', 'The place of only, even and also'),
      B('ضع الكلمة **قبل ما تتكلم عنه** مباشرة:\n- It **only** fails on Safari. (لا يفشل في غيره)\n- **Only** Omar saw the error. (لا أحد غيره)\n- It fails **even** with a small file. (وهذا غريب)\n- It **also** fails on Android.\n\n**even if**: It crashes **even if** the list is empty. = حتى لو', 'Put the word directly **before the thing that you mean**:\n- It **only** fails on Safari. (not on any other browser)\n- **Only** Omar saw the error. (nobody else)\n- It fails **even** with a small file. (and that is strange)\n- It **also** fails on Android.\n\n**even if**: It crashes **even if** the list is empty.'),
      'It fails even with one row, and it also fails on Chrome.',
      B('also قبل الفعل وبعد be: It also fails. / It is also slow. وليس It fails also في الكتابة.', 'also goes before the verb and after be: It also fails. / It is also slow. In writing, avoid "It fails also".'))
  ],
  practice: [
    P('critical أم major أم minor؟ لون زر خطأ / ضياع طلبات العملاء / زر الطباعة لا يعمل / الموقع كله متوقف', 'critical, major or minor? A button with the wrong color / client orders are lost / the print button does not work / the full site is down',
      'minor / critical / major / critical', 'minor / critical / major / critical'),
    P('حوّل الانفعال إلى حقيقة: "Everything is broken!!!" / "Nobody can use this terrible page." / "It fails all the time."', 'Change feelings into facts: "Everything is broken!!!" / "Nobody can use this terrible page." / "It fails all the time."',
      'مثل: The home page and the orders page show error 500. / Users on Android cannot open this page. / It failed 9 out of 10 times this morning.', 'Like: The home page and the orders page show error 500. / Users on Android cannot open this page. / It failed 9 out of 10 times this morning.'),
    P('اكتب 5 أسئلة What happens if…؟ عن حقل العمر في نموذج.', 'Write 5 questions with What happens if…? about an Age field in a form.',
      'مثل: What happens if the age is zero? … if it is negative? … if it is 200? … if the user types letters? … if the field is empty?', 'Like: What happens if the age is zero? … if it is negative? … if it is 200? … if the user types letters? … if the field is empty?'),
    P('ضع الكلمة في مكانها: It fails on Monday. (always) / The page is slow. (often) / It fails with small files. (even) / It happens on Android. (also)', 'Put the word in its place: It fails on Monday. (always) / The page is slow. (often) / It fails with small files. (even) / It happens on Android. (also)',
      'It always fails on Monday. / The page is often slow. / It fails even with small files. / It also happens on Android.', 'It always fails on Monday. / The page is often slow. / It fails even with small files. / It also happens on Android.'),
    P('affect أم effect؟ The bug ___ all users. / The change had no ___. / Does it ___ old orders? / What is the ___ on speed?', 'affect or effect? The bug ___ all users. / The change had no ___. / Does it ___ old orders? / What is the ___ on speed?',
      'affects / effect / affect / effect', 'affects / effect / affect / effect'),
    P('قل لمديرك في 20 ثانية بصوتك: ما الخطأ، ومن يتأثر، وهل تضيع بيانات، ومتى يُصلح.', 'Tell your manager in 20 seconds, aloud: what the bug is, who is affected, whether data is lost and when it will be fixed.',
      "مثل: Clients on Android can't pay at the moment. It affects about 10% of our orders. No data is lost. We'll fix it today.", "Like: Clients on Android can't pay at the moment. It affects about 10% of our orders. No data is lost. We'll fix it today.")
  ],
  code: [
    { u: B('الخطورة والأثر', 'Severity and impact'), p: 'Severity: ___ (critical / major / minor)\nImpact: It affects ___.\nFrequency: It happens ___.\nNo data is lost. / ___ is lost.\nWorkaround: ___' },
    { u: B('أسئلة الحالات الغريبة', 'Questions about edge cases'), p: 'What happens if ___ is empty?\nWhat happens if the user ___s twice?\nDoes it also happen with ___?' }
  ],
  words: [
    W('severity', 'درجة الخطورة', 'how serious a problem is', 'The severity is minor.'),
    W('critical', 'حرج، خطير جداً', 'very serious and very important', 'This is a critical bug.'),
    W('minor', 'بسيط', 'small and not serious', 'It is only a minor problem.'),
    W('affect', 'يؤثر في', 'to change or damage something', 'The bug affects ten clients.'),
    W('frequency', 'معدل التكرار', 'how often something happens', 'Write the frequency in the report.'),
    W('intermittent', 'متقطع، يظهر ويختفي', 'coming and going, not all the time', 'Intermittent bugs are hard to fix.'),
    W('edge case', 'حالة نادرة لكنها ممكنة', 'a rare situation that can happen', 'An empty cart is an edge case.'),
    W('bottleneck', 'عنق الزجاجة: أبطأ جزء', 'the slow part that makes everything slow', 'The database is the bottleneck.')
  ],
  drills: [
    FIX('What happens if the list will be empty?', ['What happens if the list is empty?'], [B('بعد if لا نستخدم will.', 'We do not use will after if.')]),
    FIX('The bug effects all users.', ['The bug affects all users.'], [B('نحتاج هنا إلى فعل. أيّ حرف في أوله؟', 'Here we need a verb. Which letter does it start with?')]),
    WRITE('قل إنه يفشل حتى مع ملف صغير. ابدأ بـ It fails واستخدم even with a small file.', 'Say that a small file is a problem too, and that this is strange. Start with It fails, and use even with.', ['It fails even with a small file.', 'It fails even with small files.'],
      [B('even قبل ما هو غريب مباشرة: with a small file.', 'even comes directly before the strange part: with a small file.')]),
    SAY('What happens if the user clicks the button twice?'),
    FREE('اكتب 4 أسطر عن خطأ: Severity: ثم Impact: مع affects ورقم أو all، ثم Frequency: ثم جملة عن البيانات (No data is lost أو … is lost).', 'Write 4 lines about a bug: Severity:, Impact: with affects and a number or all, Frequency:, and a sentence about the data (No data is lost, or … is lost).',
      'Severity: major\nImpact: It affects about 5% of orders.\nFrequency: It happens every time on Android.\nNo data is lost.',
      [RU('severity: ?(critical|major|minor)\\b', '`Severity:` مع واحدة من الدرجات الثلاث', '`Severity:` and one of the three levels'), RU('impact: ?[^\\n]*\\baffects [^\\n]*(\\d|\\ball\\b|\\bonly\\b)', '`Impact:` مع `affects` ورقم أو `all`', '`Impact:` with `affects` and a number or `all`'), RU('frequency: ?\\S+ \\S+', '`Frequency:` وكم مرة يحدث', '`Frequency:` and how often it happens'), RU('\\b(is|are) lost\\b', '`No data is lost` أو ماذا يضيع', '`No data is lost`, or what is lost'), RU('!!|\\b(terrible|horrible|disaster)\\b', 'حقائق بلا انفعال', 'facts, with no feelings', { not: 1 })],
      ['Severity: very bad\nImpact: It affects 5% of orders.\nFrequency: It happens every time.\nNo data is lost.', 'Severity: major\nImpact: It effects all users.\nFrequency: It happens every time.\nNo data is lost.', 'Severity: major\nImpact: It affects all users!!!\nFrequency: It happens every time.\nNo data is lost.'],
      [B('القالب الأول في قسم الكود فيه الأسطر الأربعة.', 'The first pattern in the code section has the four lines.')])
  ],
  read: [
    R('Atlassian — Severity levels', 'https://www.atlassian.com/incident-management/kpis/severity-levels', 'اقرأ الجدول فقط: ما الفرق بين المستويات الثلاثة؟', 'Read only the table: what is the difference between the three levels?'),
    R('Firefox — Severity guide', 'https://firefox-source-docs.mozilla.org/bug-mgmt/guides/severity.html', 'كيف يصف مشروع كبير خطورة الأخطاء؟ اقرأ التعريفات.', 'How does a large project describe severity? Read the definitions.'),
    R('Cambridge Grammar — Even', 'https://dictionary.cambridge.org/grammar/british-grammar/even', 'اقرأ أول قسمين، وانتبه إلى مكان الكلمة.', 'Read the first two parts, and look at the place of the word.')
  ],
  challenge: B('خذ نموذجاً من موقعك أو من موقع مشهور، وجرّب فيه 6 حالات غريبة من درس اليوم (في حقولك أنت، من دون محاولة اختراق). اكتب ما حدث في كل واحدة.', 'Take a form on your site or on a well-known one, and try 6 edge cases from today (only normal typing, with no attacks). Write what happened in each case.'),
  quiz: [
    Q(B('طلبات العملاء تُحذف وحدها. الخطورة:', 'Client orders are deleted by themselves. The severity is:'), ['critical', 'minor', 'low', 'intermittent'], B('ضياع البيانات من أخطر الأخطاء، ولا يُصلح بإعادة التشغيل.', 'Losing data is one of the worst bugs, and a restart does not bring it back.')),
    Q(B('أيّ جملة تصف الأثر أفضل؟', 'Which sentence describes the impact best?'), ['It affects 12 clients who pay by card.', 'It is a terrible bug and everybody is angry.', 'It is very, very bad.', 'Please fix it soon.'], B('تقول من يتأثر بالخطأ وكم عددهم، من دون أي انفعال.', 'It says who is affected and how many, with no feelings.')),
    Q(B('الخطأ يظهر أحياناً ويختفي من دون سبب واضح. هو:', 'A bug comes and goes, and nobody knows why. It is:'), ['intermittent', 'consistent', 'critical', 'relevant'], B('intermittent متقطع، وهو أصعب نوع في الإصلاح.', 'intermittent means not all the time. This type is the hardest to fix.')),
    Q(B('الموقع بطيء، وكل الأجزاء سريعة إلا البحث. البحث هو:', 'The site is slow. All the parts are fast, but not the search. The search is the:'), ['bottleneck', 'edge case', 'workaround', 'priority'], B('عنق الزجاجة هو أبطأ جزء، وتحسين غيره لا يفيد.', 'The bottleneck is the slowest part. Making the others faster does not help.')),
    Q(B('أيّ جملة تعني: لا أحد غير Sara رأى الخطأ؟', 'Which sentence says that nobody but Sara saw the error?'), ['Only Sara saw the error.', 'Sara only saw the error.', 'Sara saw even the error.', 'Sara also saw the error.'], B('only قبل Sara مباشرة، فهي عن الشخص نفسه.', 'only is directly before Sara, so it is about the person.')),
    Q(B('خطأ صغير في الاسم على الصفحة الأولى يراه كل زائر:', 'A small typo in the name on the home page, and every visitor sees it:'), [B('خطورته قليلة وأولويته عالية', 'the severity is minor, the priority is high'), B('خطورته حرجة وأولويته منخفضة', 'the severity is critical, the priority is low'), B('ليس له خطورة ولا أولوية', 'it has no severity and no priority'), B('الخطورة والأولوية شيء واحد', 'severity and priority are the same')], B('لا ضرر تقنياً، لكن الشكل مهم وإصلاحه سريع.', 'There is no technical damage, but everybody sees it and it is quick to fix.')),
    T(B('أكمل بكلمة واحدة: The bug ___ (يؤثر في) all users.', 'Complete with one word: The bug ___ (changes or damages things for) all users.'), ['affects'], B('الفعل affect يبدأ بحرف a، والفاعل مفرد فنضيف s.', 'The verb affect starts with a, and the subject is singular, so add s.')),
    T(B('أكمل بكلمة واحدة: What happens ___ the file is empty?', 'Complete with one word: What happens ___ the file is empty?'), ['if', 'when'], B('السؤال عن حالة ممكنة، فنستخدم if ثم المضارع.', 'We ask about a possible case, so we use if and the present.')),
    O(B('رتّب من الأكثر إلى الأقل:', 'Put these in order, from the most to the least:'), ['always', 'usually', 'sometimes', 'rarely', 'never'], B('من كل مرة، إلى معظم المرات، ثم أحياناً، ثم نادراً، ثم أبداً.', 'From every time to most times, some times, a few times, and then no times.'))
  ]
};
