const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('تاريخ التعديلات', 'The history of the code'),
  goal: B('تعرف لماذا كُتب سطر من تاريخ التعديلات، وتقرأ رسائل commit وتكتب مثلها، وتحكي قصة ملف.', 'Find out from the history why a line is there, read and write commit messages, and tell the story of a file.'),
  learn: [
    L(B('رسائل لها شكل ثابت', 'Messages with a fixed form'),
      B("كثير من المشاريع تكتب رسائل **Conventional Commits**: النوع، ثم نقطتان، ثم الوصف.\n\n| النوع | المعنى |\n|---|---|\n| `feat:` | ميزة جديدة |\n| `fix:` | إصلاح خلل |\n| `docs:` | الوثائق فقط |\n| `refactor:` | ترتيب الكود بلا تغيير في عمله |\n| `test:` | اختبارات |\n| `perf:` | أسرع |\n| `chore:` | أعمال صيانة |\n\nوقد ترى مكاناً بين قوسين: `fix(login): keep the user signed in`\n\nوعلامة `!` قبل النقطتين = يعطل شيئاً قديماً: `feat!: remove the old export`", "Many projects write **Conventional Commits**: the type, a colon, and then what it does.\n\n| Type | Meaning |\n|---|---|\n| `feat:` | a new feature |\n| `fix:` | a bug is fixed |\n| `docs:` | only the docs |\n| `refactor:` | the code is tidier, and does the same thing |\n| `test:` | tests |\n| `perf:` | it is faster |\n| `chore:` | small jobs that keep the project clean |\n\nYou may see a place in brackets: `fix(login): keep the user signed in`\n\nA `!` before the colon = it breaks something old: `feat!: remove the old export`"),
      'This commit only changes the docs.',
      B('chore في البيت أعمال التنظيف، وهنا أعمال الصيانة: تحديث مكتبة، أو ترتيب ملف.', 'At home, chores are cleaning and cooking. Here a chore is a small job, like a new version of a library.')),
    L(B('أفعال رسائل commit', 'Verbs in commit messages'),
      B("الرسالة تبدأ بفعل أمر، كأنك تكمل: **This commit will …**\n- **add** / **remove**\n- **bump** a library to 2.3 = يرفع إصدارها\n- **revert** «…» = يلغي تعديلاً سابقاً\n- **rename** a **to** b\n- **move** x **into** y\n- **handle** an empty list = يتعامل مع حالة\n- **prevent** a crash = يمنع\n- **drop** support for = يتوقف عن دعم\n- **clean up** = يرتب\n\n✗ fixed stuff\n✗ update\n✓ fix: handle orders with no email\n\nبعد سنة، من يقرأ **update** لن يعرف شيئاً، وقد تكون أنت.", "The message starts with a command, as if you complete: **This commit will …**\n- **add** / **remove**\n- **bump** a library to 2.3 = take a newer version\n- **revert** «…» = undo an older change\n- **rename** a **to** b\n- **move** x **into** y\n- **handle** an empty list = do the right thing in this case\n- **prevent** a crash = stop it before it happens\n- **drop** support for = stop working with\n- **clean up** = make tidy\n\n✗ fixed stuff\n✗ update\n✓ fix: handle orders with no email\n\nA year later, the person who reads **update** knows nothing. That person can be you."),
      'Fix: handle orders with no email.',
      B('✗ fix: added a check ✓ fix: add a check. الأمر بلا ed هو المعتاد.', '✗ fix: added a check ✓ fix: add a check. Most projects use a command, with no ed.')),
    L(B('لماذا هذا السطر هنا؟', 'Why is this line here?'),
      B("سطر غريب بلا تعليق؟ اسأل التاريخ:\n1. افتح الملف على GitHub، واضغط **Blame**.\n2. بجانب كل سطر ترى آخر commit غيّره.\n3. افتح الـ commit، ثم الـ **PR** الذي جاء منه.\n4. هناك السبب غالباً، والنقاش أيضاً.\n\nكلمة **blame** تعني اللوم، ولكن الهدف ليس اللوم، بل السبب.\n\nلغة ما وجدته:\n- This line **was added in** 2024 **to fix** #88.\n- It **goes back to** version 1.\n- **The reason was** a slow store app.\n- **Since then**, the store app has changed.\n- **So we may not need it any more.**", "A strange line with no comment? Ask the history:\n1. Open the file on GitHub, and press **Blame**.\n2. Next to each line, you see the last commit that changed it.\n3. Open the commit, and then the **PR** that it came from.\n4. The reason is often there, and the discussion too.\n\nTo **blame** somebody is to say that it is their fault. Here nobody is looking for a fault. We want the reason.\n\nThe language for what you find:\n- This line **was added in** 2024 **to fix** #88.\n- It **goes back to** version 1.\n- **The reason was** a slow store app.\n- **Since then**, the store app has changed.\n- **So we may not need it any more.**"),
      'This line was added to fix a problem with old stores.',
      B('Blame تريك آخر من لمس السطر، لا من كتب الفكرة. قد يكون غيّر المسافات فقط، فارجع خطوة أخرى.', 'Blame shows who touched the line last, and not who had the idea. They may have changed only the spaces, so go one more step back.')),
    L(B('كلمات عن الفروع والإصدارات', 'Words for branches and versions'),
      B("- **branch** = فرع\n- **merge** = يدمج\n- **conflict** = تعارض بين تعديلين\n- **squash** = يجمع عدة commits في واحد\n- **rebase** = ينقل عملك فوق آخر نسخة\n- **cherry-pick** = يأخذ commit واحداً فقط\n- **backport** = ينقل إصلاحاً إلى إصدار أقدم\n- **hotfix** = إصلاح عاجل\n- **tag** = اسم ثابت لنسخة، مثل v2.4.1\n\nفي جمل:\n- I **resolved** the conflict in two files.\n- The fix was **backported to** 2.4.\n- Please **rebase on** main, and push again.\n- **Which tag** has this fix?", "- **branch** = a copy of the code where you work alone\n- **merge** = to join two branches\n- **conflict** = two changes in the same place\n- **squash** = to make one commit from many\n- **rebase** = to move your work on top of the newest version\n- **cherry-pick** = to take only one commit\n- **backport** = to bring a fix to an older version\n- **hotfix** = a fix that cannot wait\n- **tag** = a fixed name for a version, like v2.4.1\n\nIn sentences:\n- I **resolved** the conflict in two files.\n- The fix was **backported to** 2.4.\n- Please **rebase on** main, and push again.\n- **Which tag** has this fix?"),
      'The fix was backported to version 2.4.',
      B('✗ I solved the conflict (مفهومة) ✓ I resolved the conflict هي المعتادة مع git.', '✗ I solved the conflict (people will understand it) ✓ I resolved the conflict is the normal way with git.')),
    L(B('احكِ قصة ملف', 'Tell the story of a file'),
      B("القصة تجمع أزمنة تعرفها:\n\n«This file **was created** in 2022. **At first**, it only **sent** emails. **A year later**, somebody **added** chat alerts. The big change **came** in version 3, **when** they **moved** the settings into a new file. **Since then**, it **has not changed** much. **Today**, it **sends** both.»\n\n- الماضي البسيط لكل حدث له تاريخ\n- **Since then** مع has / have\n- **Today** مع المضارع\n\nالقصة نافعة في اليوم الأول لزميل جديد، وفي مقابلة، وقبل أن تعيد كتابة شيء.", "The story uses tenses that you know:\n\n«This file **was created** in 2022. **At first**, it only **sent** emails. **A year later**, somebody **added** chat alerts. The big change **came** in version 3, **when** they **moved** the settings into a new file. **Since then**, it **has not changed** much. **Today**, it **sends** both.»\n\n- the past simple for each event with a date\n- **Since then** with has / have\n- **Today** with the present\n\nA story like this helps a new teammate on day one. It helps in an interview, and before you write something again."),
      'Since then, the file has not changed much.',
      B('✗ Since then, it did not change. ✓ Since then, it has not changed.', '✗ Since then, it did not change. ✓ Since then, it has not changed.'))
  ],
  practice: [
    P('ما النوع؟ «a clearer README» / «the total was wrong» / «dark mode» / «same work, tidier code»', 'What type is it? «a clearer README» / «the total was wrong» / «dark mode» / «same work, tidier code»',
      'docs / fix / feat / refactor', 'docs / fix / feat / refactor'),
    P('أصلح الرسالة: update / fixed bug / changes', 'Make these messages better: update / fixed bug / changes',
      'مثل: fix: handle orders with no email / feat: add dark mode / docs: explain the setup', 'For example: fix: handle orders with no email / feat: add dark mode / docs: explain the setup'),
    P('أكمل: The fix was backported ___ 2.4. / Rebase ___ main. / I resolved the ___ in two files.', 'Complete: The fix was backported ___ 2.4. / Rebase ___ main. / I resolved the ___ in two files.',
      'to / on / conflict', 'to / on / conflict'),
    P('ما معنى هذه الرسالة؟ feat(export)!: drop support for old files', 'What does this message tell you? feat(export)!: drop support for old files',
      'تغيير في التصدير، ويعطل شيئاً: الملفات القديمة لم تعد تعمل.', 'A change in the export, and it breaks something: old files do not work any more.'),
    P('افتح ملفاً في مشروع مفتوح المصدر، واضغط Blame. اختر سطراً، واعرف متى أُضيف ولماذا.', 'Open a file in an open-source project, and press Blame. Choose a line, and find out when it was added and why.',
      'جملتان: This line was added in … The reason was …', 'Two sentences: This line was added in … The reason was …'),
    P('احكِ بصوتك قصة ملف من مشروعك في دقيقة، من أول يوم إلى اليوم.', 'Tell the story of a file in your own project in one minute, from its first day to today.',
      'فيها: At first، و A year later أو Then، و Since then، و Today.', 'It has: At first, A year later or Then, Since then, and Today.')
  ],
  code: [
    { u: B('رسالة commit كاملة', 'A full commit message'), p: 'fix(orders): handle orders with no email\n\nGuests can order with only a phone number. The alert step\nstopped, and the orders after it had to wait.\n\nNow the alert goes to the store phone.\n\nFixes #88' },
    { u: B('قصة سطر', 'The story of a line'), p: 'This line was added in ___ to fix ___ (PR #___).\nThe reason was ___ .\nSince then, ___ has changed.\nSo we ___ need it any more.' }
  ],
  words: [
    W('chore', 'عمل صيانة صغير', 'a small job that you have to do', 'This commit is only a chore.'),
    W('bump', 'يرفع رقم الإصدار', 'to take a newer version', 'Bump the library to 2.3.'),
    W('blame', 'يلوم', 'to say that something is the fault of a person', 'Do not blame the author.'),
    W('backport', 'ينقل إصلاحاً إلى إصدار أقدم', 'to bring a fix to an older version', 'Can you backport this fix to 2.4?'),
    W('tidier', 'أكثر ترتيباً', 'cleaner, and in better order', 'The code is tidier now.'),
    W('at first', 'في البداية', 'at the start, before a change', 'At first, it only sent emails.'),
    W('since then', 'منذ ذلك الحين', 'from that time until now', 'Since then, nothing has changed.'),
    W('go back to', 'يعود تاريخه إلى', 'to be from that time', 'This code goes back to 2019.')
  ],
  drills: [
    SAY('This line was added to fix a problem with old stores.'),
    FIX('Since then, the file did not change.', ['Since then, the file has not changed.', "Since then, the file hasn't changed."], [B('مع Since then نستعمل has والتصريف الثالث.', 'With Since then, use has and the third form.')]),
    WRITE('اكتب رسالة commit من نوع fix، بفعل أمر: لقد تعاملتَ مع الطلبات التي بلا إيميل (handle orders with no email).', 'Write a commit message of the type fix, as a command: you handled orders with no email.', ['fix: handle orders with no email', 'fix(orders): handle orders with no email', 'fix: handle orders without an email', 'fix: handle orders without email'], [B('fix ثم نقطتان ثم الفعل بلا ed.', 'fix, a colon, and then the verb with no ed.')]),
    FIX('The fix was backport to version 2.4.', ['The fix was backported to version 2.4.'], [B('المجهول يحتاج التصريف الثالث.', 'The passive needs the third form.')]),
    FREE('احكِ قصة ملف أو مشروع صغير في أربع جمل على الأقل. استعمل At first، و Since then، و Today.', 'Tell the story of a file or a small project in at least four sentences. Use At first, Since then and Today.',
      'I made this tool in 2023. At first, it only sent emails. A year later, I added chat alerts. Since then, it has not changed much. Today, it sends both.',
      [RU('\\bat first\\b', 'At first', 'At first'), RU("\\bsince then\\b[^.]*\\b(has|have|hasn't|haven't|it's)\\b", 'Since then مع has أو have', 'Since then with has or have'), RU('\\b(today|now)\\b', 'Today', 'Today'), RU('\\b(added|moved|changed|removed|made|was|sent|created|started|built|wrote)\\b', 'فعل في الماضي', 'a verb in the past'), SENT(4)],
      ['At first, it was small. Since then, I added chat. Today, it is big. It is good.', 'I made it in 2023. It sends emails. I like it. Today it works.'],
      [B('حدث لكل جملة، وبالترتيب.', 'One event in each sentence, in order.')])
  ],
  read: [
    R('Conventional Commits', 'https://www.conventionalcommits.org/en/v1.0.0/', 'اقرأ Summary و Examples. والباقي مواصفة بكلمات MUST و MAY!', 'Read the Summary and the Examples. The rest is a spec, with MUST and MAY!'),
    R('GitHub Docs — Viewing the history of a line', 'https://docs.github.com/en/repositories/working-with-files/using-files/viewing-and-understanding-files', 'القسم الثاني يشرح Blame خطوة بخطوة.', 'The second section explains Blame step by step.')
  ],
  challenge: B('افتح آخر عشرين commit في مشروعك، وأعد كتابة عناوينها في ملف منفصل بالشكل الصحيح. لا تغيّر التاريخ نفسه. ثم اكتب الرسائل العشر القادمة بهذا الشكل من البداية.', 'Look at the last twenty commits in your project, and write better titles for them in another file. Do not change the history itself. Then write your next ten messages in this form from the start.'),
  quiz: [
    Q(B('تحديث إصدار مكتبة، بلا ميزة جديدة. ما النوع الأقرب؟', 'You take a newer version of a library, with no new feature. Which type is nearest?'), ['chore', 'feat', 'docs', 'test'], B('chore لأعمال الصيانة التي لا يراها المستخدم.', 'chore is for small jobs that the user does not see.')),
    Q(B('refactor تعني:', 'refactor means:'), [B('ترتيب الكود، وعمله لا يتغير', 'the code is tidier, and does the same thing'), B('إصلاح خلل يراه المستخدم في الصفحة', 'a bug that the user can see is fixed'), B('حذف كل الاختبارات', 'all the tests are gone'), B('ميزة جديدة', 'a new feature')], B('من الخارج لا يتغير شيء، ومن الداخل صار أوضح.', 'From outside nothing changes, and inside it is clearer.')),
    Q(B('أيّ رسالة أفضل؟', 'Which message is better?'), ['fix: stop sending the same alert twice', 'fix: fixed the thing that we talked about yesterday', 'update', 'Fixed!!!'], B('فعل أمر، ونعرف منها ماذا تغيّر بعد سنة أيضاً.', 'It is a command, and we still understand it a year later.')),
    Q(B('الهدف من git blame هو أن:', 'We use git blame to:'), [B('نعرف لماذا كُتب السطر', 'find out why the line is there'), B('نعاقب من أخطأ في الكود', 'punish the person with the mistake'), B('نحذف السطر', 'delete the line'), B('نرسل شكوى', 'send a complaint')], B('الاسم قاسٍ، ولكننا نبحث عن السبب لا عن المذنب.', 'The name sounds hard, but we look for the reason.')),
    Q(B('The fix was backported to 2.4. الإصدار الحالي 3.1. ماذا حدث؟', 'The fix was backported to 2.4. The newest version is 3.1. What happened?'), [B('أُضيف الإصلاح إلى إصدار أقدم', 'an older version got the fix too'), B('رجع المشروع كله إلى الإصدار 2.4', 'the full project went back to 2.4'), B('أُلغي الإصلاح', 'the fix was undone'), B('أُصلح في 3.1 فقط', 'only 3.1 has the fix')], B('هكذا يستفيد منه من لا يستطيع أن يرقّي الآن.', 'It helps people who cannot upgrade now.')),
    Q(B('Since then, we ___ it twice.', 'Since then, we ___ it twice.'), ['have changed', 'changed', 'change', 'are changed'], B('Since then من الماضي إلى الآن، فنستعمل have.', 'Since then is from the past until now, so we use have.')),
    T(B('أكمل بكلمة واحدة: I ___ the conflict in two files. (resolve)', 'Complete with one word: I ___ the conflict in two files. (resolve)'), ['resolved', "'ve resolved"], B('resolve فعل منتظم، والماضي منه بحرف d: resolved.', 'resolve is a regular verb, and the past takes a d.')),
    T(B('اكتب النوع: رسالة commit غيّرت ملف README فقط.', 'Write the type: a commit that changed only the README.'), ['docs', 'docs:'], B('docs لكل تغيير في الوثائق وحدها بلا الكود.', 'docs is for a change in the docs only, with no code.')),
    O(B('رتّب قصة الملف:', 'Put the story of the file in order:'), ['The file was created in 2022.', 'At first, it only sent emails.', 'A year later, chat alerts were added.', 'Since then, it has not changed much.'], B('البداية، ثم ما كان يفعله، ثم التغيير، ثم منذ ذلك الحين.', 'The start, what it did, the change, and then the time until now.'))
  ]
};
