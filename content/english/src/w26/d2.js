const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('سجل التغييرات وأدلة الترقية', 'Changelogs and upgrade guides'),
  goal: B('تقرأ ما تغيّر قبل أن ترقّي، وتعرف ما الذي سيتعطل عندك، ثم تخبر الفريق في رسالة واضحة.', 'Read what changed before you upgrade, know what will break for you, and tell the team in one clear message.'),
  learn: [
    L(B('أقسام السجل', 'The parts of a changelog'),
      B("كثير من المشاريع تتبع **Keep a Changelog**، وفيه ستة أنواع:\n\n| القسم | المعنى |\n|---|---|\n| **Added** | جديد |\n| **Changed** | تغيّر في شيء موجود |\n| **Deprecated** | يعمل الآن، وسيُحذف قريباً |\n| **Removed** | حُذف |\n| **Fixed** | خلل أُصلح |\n| **Security** | ثغرة أُغلقت |\n\nابدأ بـ **Removed**، ثم **Changed**، ثم أيّ سطر فيه **BREAKING**.\n\nو **Security** تقول لك: لا تؤجل الترقية طويلاً.", "Many projects follow **Keep a Changelog**. It has six kinds of change:\n\n| Part | Meaning |\n|---|---|\n| **Added** | new |\n| **Changed** | something that was there is now different |\n| **Deprecated** | it works now, but it will be taken out soon |\n| **Removed** | it is gone |\n| **Fixed** | a bug was fixed |\n| **Security** | a hole was closed |\n\nStart with **Removed**, then **Changed**, and then any line with **BREAKING**.\n\n**Security** tells you: do not wait too long to upgrade."),
      'It was deprecated last year, and now it is removed.',
      B('deprecated ليست removed. الأولى ما زالت تعمل، والثانية اختفت.', 'deprecated is not removed. The first one still works, and the second one is gone.')),
    L(B('أرقام الإصدارات', 'Version numbers'),
      B("**MAJOR.MINOR.PATCH**، مثل 3.2.1:\n- **patch** (3.2.**2**): إصلاح فقط\n- **minor** (3.**3**.0): شيء جديد، والقديم يعمل\n- **major** (**4**.0.0): قد يتعطل شيء عندك\n\nتُقرأ: version three point two point one.\n\nوكلمات بجانب الرقم:\n- **alpha / beta** = للتجربة\n- **release candidate** (rc) = قريب جداً من النهائي\n- **stable** = مستقر\n- **LTS** (long-term support) = له إصلاحات لمدة طويلة\n- **end of life** (EOL) = لا إصلاحات بعد اليوم\n\nالقاعدة وعد من الكاتب، وليست ضماناً. جرّب دائماً.", "**MAJOR.MINOR.PATCH**, like 3.2.1:\n- **patch** (3.2.**2**): only a fix\n- **minor** (3.**3**.0): something new, and the old things still work\n- **major** (**4**.0.0): something of yours may break\n\nYou say it: version three point two point one.\n\nWords next to the number:\n- **alpha / beta** = for testing\n- **release candidate** (rc) = very near to the final one\n- **stable** = safe to use every day\n- **LTS** (long-term support) = it gets fixes for a long time\n- **end of life** (EOL) = no more fixes\n\nThe numbers are a promise from the author, and nobody can be fully sure. Always test."),
      'We are on version three point two point one.',
      B('لا تضع release candidate أو beta في عمل حقيقي يعتمد عليه عميل.', 'Do not use a beta or a release candidate for real work that a client needs.')),
    L(B('لغة دليل الترقية', 'The language of an upgrade guide'),
      B("الجمل نفسها تتكرر:\n- `get_user` **has been renamed to** `fetch_user`.\n- The limit **now defaults to** 50. (كان 100)\n- `send` **no longer accepts** a list.\n- You **must now** set a time zone.\n- **Replace** `a` **with** `b`.\n- This option **has no effect** any more.\n- **Drop support for** Node 18.\n\nلاحظ أخطرها: **now defaults to**. الكود لا يعطي خطأ، بل يعمل **بشكل مختلف** في صمت.\n\nولكل جملة اسأل: هل نستعمل هذا؟ ابحث في كودك.", "The same sentences come again and again:\n- `get_user` **has been renamed to** `fetch_user`.\n- The limit **now defaults to** 50. (it was 100)\n- `send` **no longer accepts** a list.\n- You **must now** set a time zone.\n- **Replace** `a` **with** `b`.\n- This option **has no effect** any more.\n- **Drop support for** Node 18.\n\nThe most dangerous one is **now defaults to**. Your code gives no error. It just works in **another way**, and says nothing.\n\nFor each sentence, ask: do we use this? Search in your code."),
      'The limit now defaults to fifty.',
      B('✗ replace a by b (تُقال أحياناً) ✓ replace a with b هي الأوضح في الأدلة.', '✗ replace a by b (people say it sometimes) ✓ replace a with b is clearer in a guide.')),
    L(B('من دليل إلى قائمة عمل', 'From a guide to a checklist'),
      B("لا ترقّ وأنت تقرأ. اصنع قائمة أولاً:\n\n| Change | Do we use it? | What to do |\n|---|---|---|\n| `get_user` renamed | yes, 3 places | rename |\n| limit is now 50 | yes | set it to 100 |\n| Node 18 dropped | no, we have 22 | nothing |\n\nو **upgrade path** = الطريق بين الإصدارين. أحياناً لا يمكنك القفز:\n**Upgrade to 2.9 first, and then to 3.0.**\n\nثم الترتيب: backup، ثم نسخة تجريبية، ثم الاختبارات، ثم الحقيقية.\n\nوقبل ذلك اسأل: **How do we roll back?**", "Do not upgrade while you read. First make a list:\n\n| Change | Do we use it? | What to do |\n|---|---|---|\n| `get_user` renamed | yes, 3 places | rename |\n| limit is now 50 | yes | set it to 100 |\n| Node 18 dropped | no, we have 22 | nothing |\n\nAn **upgrade path** is the way from one version to the other. Sometimes you cannot jump:\n**Upgrade to 2.9 first, and then to 3.0.**\n\nThen the order is: a backup, a test copy, the tests, and then the real one.\n\nBefore all that, ask: **How do we roll back?**"),
      'Upgrade to 2.9 first, and then to 3.0.',
      B('سطر لا يخصك اكتب بجانبه nothing to do. هكذا يعرف زميلك أنك رأيته.', 'When a line is not about you, write nothing to do. Then your teammate knows that you saw it.')),
    L(B('أخبر الفريق', 'Tell the team'),
      B("رسالة ترقية فيها: ماذا، ولماذا، وما يتعطل، ومتى، والرجوع:\n\n«I'd like to upgrade the order tool **from 2.8 to 3.0** on Sunday at 8.\n**Why:** 2.8 gets no more security fixes after March.\n**What breaks:** one function has a new name. We use it in three places, and I've changed them.\n**Tested:** all the tests pass on a copy.\n**If it goes wrong:** we go back to 2.8 in ten minutes.»\n\nلاحظ: from … to …، و gets no more fixes.\n\nوبعدها: **The upgrade is done. No problems so far.**", "A message about an upgrade says what, why, what breaks, when, and how to go back:\n\n«I'd like to upgrade the order tool **from 2.8 to 3.0** on Sunday at 8.\n**Why:** 2.8 gets no more security fixes after March.\n**What breaks:** one function has a new name. We use it in three places, and I've changed them.\n**Tested:** all the tests pass on a copy.\n**If it goes wrong:** we go back to 2.8 in ten minutes.»\n\nSee from … to …, and gets no more fixes.\n\nAfter it: **The upgrade is done. No problems so far.**"),
      "I'd like to upgrade the tool from 2.8 to 3.0 on Sunday.",
      B('لا تقل Nothing will break. قل ما اختبرته: All the tests pass on a copy.', 'Do not say Nothing will break. Say what you tested: All the tests pass on a copy.'))
  ],
  practice: [
    P('في أيّ قسم؟ «Fixed a hole that let guests see orders» / «The old export button is gone» / «New: dark mode»', 'Which part is it? «Fixed a hole that let guests see orders» / «The old export button is gone» / «New: dark mode»',
      'Security / Removed / Added', 'Security / Removed / Added'),
    P('هل تتوقع أن يتعطل شيء؟ 4.1.2 → 4.1.3 / 4.1.3 → 4.2.0 / 4.2.0 → 5.0.0', 'Do you expect a break? 4.1.2 → 4.1.3 / 4.1.3 → 4.2.0 / 4.2.0 → 5.0.0',
      'لا (patch) / لا غالباً (minor) / ربما، فاقرأ الدليل (major)', 'No (patch) / Not often (minor) / Maybe, so read the guide (major)'),
    P('أكمل: send no ___ accepts a list. / It now defaults ___ 50. / Replace a ___ b.', 'Complete: send no ___ accepts a list. / It now defaults ___ 50. / Replace a ___ b.',
      'longer / to / with', 'longer / to / with'),
    P('أيّ تغيير أخطر، ولماذا؟ (أ) get_user حُذفت (ب) المهلة صارت 5 ثوانٍ بدل 30', 'Which change is more dangerous, and why? (a) get_user was removed (b) the time limit is now 5 seconds and not 30',
      '(ب) غالباً: لا يعطي خطأ عند التشغيل، بل يفشل أحياناً وفي صمت.', 'Often (b): it gives no error at the start, and it only fails sometimes, and says nothing.'),
    P('افتح سجل تغييرات n8n، واختر إصداراً واحداً. اكتب ثلاثة أسطر: جديد، وإصلاح، وشيء يخصك.', 'Open the n8n changelog, and choose one release. Write three lines: one new thing, one fix, and one thing that matters to you.',
      'كل سطر جملة واحدة بكلماتك، ومعه رقم الإصدار.', 'Each line is one sentence in your own words, with the version number.'),
    P('اكتب رسالة ترقية لأداة تستعملها: ماذا، ولماذا، وما يتعطل، ومتى، والرجوع.', 'Write an upgrade message for a tool that you use: what, why, what breaks, when, and how to go back.',
      'خمسة أجزاء، وأقل من 90 كلمة.', 'Five parts, and under 90 words.')
  ],
  code: [
    { u: B('قائمة ترقية', 'An upgrade checklist'), p: 'Upgrade: ___ from ___ to ___\nPath: ___ first, and then ___\n\n| Change | Do we use it? | What to do |\n|---|---|---|\n| ___ | ___ | ___ |\n\n[ ] backup  [ ] test copy  [ ] tests pass  [ ] way back: ___' },
    { u: B('رسالة إلى الفريق', 'A message to the team'), p: "I'd like to upgrade ___ from ___ to ___ on ___ .\nWhy: ___\nWhat breaks: ___\nTested: ___\nIf it goes wrong: ___" }
  ],
  words: [
    W('upgrade path', 'طريق الترقية', 'the way from an old version to a new one', 'What is the upgrade path from 2.8?'),
    W('release candidate', 'نسخة شبه نهائية', 'a version that is almost final', 'This is only a release candidate.'),
    W('long-term support', 'دعم طويل المدة', 'fixes for a long time', 'This version has long-term support.'),
    W('end of life', 'نهاية الدعم', 'the date after which there are no more fixes', 'Version 2 reaches end of life in March.'),
    W('no longer', 'لم يعد', 'not any more', 'It no longer accepts a list.'),
    W('default to', 'قيمته التلقائية هي', 'to have this value if you say nothing', 'The limit defaults to 50.'),
    W('have no effect', 'لا أثر له', 'to change nothing', 'This option has no effect.'),
    W('stable', 'مستقر', 'safe, and not changing a lot', 'Use the stable version.')
  ],
  drills: [
    SAY('It works now, but it will be removed in version four.'),
    FIX('The tool no longer accept a list.', ['The tool no longer accepts a list.'], [B('الفاعل The tool مفرد.', 'The tool is one thing.')]),
    FIX('The function has been rename to fetch_user.', ['The function has been renamed to fetch_user.'], [B('بعد has been يأتي التصريف الثالث.', 'After has been comes the third form.')]),
    FIX('Replace the old name by the new one.', ['Replace the old name with the new one.'], [B('الكلمة الأوضح مع replace.', 'Which word is clearer with replace?')]),
    FREE('اكتب رسالة ترقية قصيرة: from … to …، ولماذا، وما يتعطل أو يتغير، وكيف ترجعون. من أربع إلى ست جمل.', 'Write a short upgrade message: from … to …, why, what breaks or changes, and how you go back. Write four to six sentences.',
      "I'd like to upgrade the order tool from 2.8 to 3.0 on Sunday. The old version gets no more security fixes. One function has a new name, and I have changed it in our code. All the tests pass on a copy. If it goes wrong, we go back to 2.8 in ten minutes.",
      [RU('\\bfrom\\b.*\\d.*\\bto\\b.*\\d', 'from … to … مع الرقمين', 'from … to … with the two numbers'), RU('\\b(fix|fixes|security|faster|support|because|need)\\b', 'السبب', 'the reason'), RU('\\b(new name|renamed|break|breaks|change|changes|changed|removed)\\b', 'ما يتغير', 'what changes'), RU('\\b(go back|roll back|return to)\\b', 'الرجوع', 'how to go back'), RU('\\bnothing will break\\b', 'لا وعد بأن شيئاً لن يتعطل', 'no promise that nothing will break', { not: 1 }), SENT(4)],
      ['We upgrade on Sunday. It is faster. One name changed. We can go back.', 'I will upgrade from 2.8 to 3.0. It is good. Nothing will break. We go back if we need.'],
      [B('جملة لكل جزء: ماذا، ولماذا، وما يتغير، والرجوع.', 'One sentence for each part: what, why, what changes, and the way back.')])
  ],
  read: [
    R('Keep a Changelog', 'https://keepachangelog.com/en/1.1.0/', 'الأقسام الستة ولماذا وُجدت، بلغة سهلة. اقرأ حتى Types of changes.', 'The six parts and why we have them, in easy English. Read as far as Types of changes.'),
    R('Semantic Versioning', 'https://semver.org/', 'اقرأ Summary، ثم لاحظ أين تظهر MUST و MAY من الأسبوع الماضي.', 'Read the Summary, and then see where MUST and MAY from last week come in.'),
    R('n8n — Release notes', 'https://docs.n8n.io/release-notes/', 'سجل حقيقي لأداة تعرفها. اقرأ إصداراً واحداً فقط.', 'A real changelog of a tool that you know. Read only one release.')
  ],
  challenge: B('ابحث عن دليل ترقية لإصدار major من أداة تستعملها. اصنع جدول «Do we use it?» لخمسة تغييرات، ثم قل بصوتك في دقيقة: هل ترقّي الآن أم تنتظر؟ ولماذا؟', 'Find the upgrade guide for a major version of a tool that you use. Make the «Do we use it?» table for five changes. Then say in one minute: would you upgrade now, or wait? Why?'),
  quiz: [
    Q(B('Deprecated: the old export. هل يعمل اليوم؟', 'Deprecated: the old export. Does it work today?'), [B('نعم، ولكنه سيُحذف', 'yes, but it will be taken out'), B('لا، حُذف قبل هذا الإصدار', 'no, it was taken out before this version'), B('نعم، وهو جديد', 'yes, and it is new'), B('لا، فيه ثغرة', 'no, there is a hole in it')], B('deprecated تحذير مبكر، و removed هي الحذف الفعلي.', 'deprecated is an early warning. removed is when it is gone.')),
    Q(B('ماذا تقرأ أولاً قبل ترقية كبيرة؟', 'What do you read first before a big upgrade?'), ['Removed and BREAKING', 'Added', 'the names of the authors', 'the oldest version'], B('ابدأ بما قد يعطل عملك، ثم اقرأ الجديد بعد ذلك.', 'Start with what can break your work, and read the new things later.')),
    Q(B('من 5.3.0 إلى 6.0.0. ماذا يعني؟', 'From 5.3.0 to 6.0.0. What does it mean?'), [B('إصدار major وقد يتعطل شيء', 'a major version, so something may break'), B('إصلاح صغير فقط', 'only a small fix'), B('ستون ميزة جديدة', 'sixty new features'), B('نسخة للتجربة فقط', 'a version only for testing')], B('تغيّر الرقم الأول، فاقرأ دليل الترقية قبل أيّ شيء.', 'The first number changed, so read the upgrade guide first.')),
    Q(B('The time limit now defaults to 5 seconds. لماذا هذا خطر؟', 'The time limit now defaults to 5 seconds. Why is it a danger?'), [B('يتغير السلوك بلا رسالة خطأ', 'it works in another way, with no error message'), B('لأنه يحذف كل ملفاتك', 'it deletes all your files'), B('لأن الرقم 5 غير مسموح', 'the number 5 is not allowed'), B('لا خطر أبداً', 'there is no danger at all')], B('الكود يعمل، ولكن الطلب الذي يأخذ عشر ثوانٍ سيفشل.', 'The code runs, but a request that takes ten seconds now fails.')),
    Q(B('Upgrade to 2.9 first, and then to 3.0. ما اسم هذا؟', 'Upgrade to 2.9 first, and then to 3.0. What do we call this?'), ['the upgrade path', 'the end of life', 'a release candidate', 'the entry point'], B('هو الطريق بين الإصدارين، وفيه محطة في الوسط.', 'It is the way between two versions, with a stop in the middle.')),
    Q(B('It no longer ___ old files.', 'It no longer ___ old files.'), ['opens', 'open', 'opening', 'opened to'], B('الفاعل It، فالفعل بحرف s، و no longer تأتي قبله.', 'With It, the verb takes an s, and no longer comes before it.')),
    T(B('أكمل بكلمة واحدة: Replace the old key ___ the new one.', 'Complete with one word: Replace the old key ___ the new one.'), ['with'], B('replace القديم with الجديد: القديم يأتي أولاً.', 'It is replace the old with the new, and the old one comes first.')),
    T(B('أكمل بكلمة واحدة: The option has been ___ to limit. (rename)', 'Complete with one word: The option has been ___ to limit. (rename)'), ['renamed'], B('has been ثم التصريف الثالث: renamed بحرف d.', 'After has been comes the third form: renamed, with a d.')),
    O(B('رتّب الترقية:', 'Put the upgrade in order:'), ['Read the upgrade guide.', 'Make a backup.', 'Try it on a test copy.', 'Run all the tests.', 'Upgrade the real one.'], B('اقرأ، ثم احفظ نسخة، ثم جرّب، ثم اختبر، ثم الحقيقية.', 'Read, make a backup, try it, test it, and only then do the real one.'))
  ]
};
