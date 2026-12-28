const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('رسالة الـ commit', 'The commit message'),
  goal: B('تكتب رسالة commit يفهمها زميلك بعد سنة: ماذا تغيّر في السطر الأول، ولماذا في الباقي.', 'Write a commit message that a colleague understands a year later: what changed in the first line, and why in the rest.'),
  learn: [
    L(B('السطر الأول: فعل أمر', 'The first line: a command verb'),
      B('ابدأ بالفعل كما هو، من دون ed ومن دون s ومن دون I:\n- ✓ **Add** a search box\n- ✗ Added a search box / Adds a search box / I added…\n\nاختبار: أكمل الجملة «If I use this commit, it will ___»:\nit will **add a search box** ✓\nit will **added** a search box ✗', 'Start with the plain verb, with no ed, no s and no I:\n- ✓ **Add** a search box\n- ✗ Added a search box / Adds a search box / I added…\n\nA test: complete the sentence "If I use this commit, it will ___":\nit will **add a search box** ✓\nit will **added** a search box ✗'),
      'Add a search box to the orders page\nFix the total for orders with a discount\nRemove the old login page',
      B('هذا أسلوب Git نفسه: عندما يدمج يكتب Merge branch، وليس Merged.', 'Git writes in the same way: when it merges, it writes Merge branch, not Merged.')),
    L(B('شكل الرسالة كلها', 'The form of the full message'),
      B('1. **السطر الأول**: قصير (حوالي 50 حرفاً)، يبدأ بحرف كبير، وبلا نقطة في آخره\n2. **سطر فارغ**\n3. **الباقي** (عند الحاجة): **لماذا** غيّرت، وما الذي كان يحدث من قبل\n\nلا تشرح كيف. الكود نفسه يقول ذلك.', '1. **the first line**: short (about 50 characters), with a capital letter and no full stop at the end\n2. **an empty line**\n3. **the rest** (when you need it): **why** you changed it, and what happened before\n\nDo not explain how. The code itself shows that.'),
      'Limit photo size to 5 MB\n\nBig photos made the page slow on phones. Now the form\nshows a message when a photo is too big.',
      B('تغيير صغير واضح لا يحتاج إلى أكثر من السطر الأول: Fix a typo in the README.', 'A small, clear change needs only the first line: Fix a typo in the README.')),
    L(B('أفعال دقيقة', 'Exact verbs'),
      B('- **Add**: شيء جديد. **Remove**: حذف\n- **Fix**: إصلاح خطأ\n- **Update**: تحديث نسخة أو نص\n- **Rename** / **Move**: اسم أو مكان جديد\n- **Refactor**: ترتيب الكود من دون تغيير عمله\n- **Improve**: تحسين، وقل ماذا: Improve the speed of the search\n- **Revert**: إلغاء commit سابق', '- **Add**: something new. **Remove**: take it out\n- **Fix**: correct a bug\n- **Update**: a newer version or text\n- **Rename** / **Move**: a new name or place\n- **Refactor**: clean the code, and it still does the same\n- **Improve**: say what gets better: Improve the speed of the search\n- **Revert**: cancel an earlier commit'),
      'Rename the Users page to Team\nRevert "Add a search box"',
      B('"Update code" و "Fix bug" و "Changes" لا تقول شيئاً. أيّ كود؟ وأيّ خطأ؟', '"Update code", "Fix bug" and "Changes" say nothing. Which code? Which bug?')),
    L(B('أسلوب Conventional Commits', 'Conventional Commits'),
      B('فرق كثيرة تبدأ السطر بنوع التغيير:\n**type(scope): description**\n- **feat**: ميزة جديدة\n- **fix**: إصلاح خطأ\n- **docs**: توثيق فقط\n- **test**: اختبارات\n- **refactor**: ترتيب الكود\n\nعلامة **!** أو سطر BREAKING CHANGE تعني: هذا التغيير يكسر عمل من يستخدم النسخة القديمة.', 'Many teams start the line with the type of the change:\n**type(scope): description**\n- **feat**: a new feature\n- **fix**: a bug fix\n- **docs**: only documentation\n- **test**: tests\n- **refactor**: cleaner code\n\nThe mark **!** or a BREAKING CHANGE line means: this change breaks things for people who use the old version.'),
      'feat(orders): add a search box\nfix: send the invoice only once\nfeat!: remove the old API',
      B('scope اختياري، وهو الجزء الذي تغيّر: orders أو login. اتبع أسلوب الفريق، ولا تخترع أنواعاً جديدة.', 'The scope is optional. It is the part that changed, like orders or login. Follow the style of your team, and do not invent new types.')),
    L(B('من قبل والآن', 'Before and now'),
      B('جملتان تشرحان معظم التغييرات:\n- **Before**, the form accepted an empty name. **Now** it shows a message.\n- **Previously**, the page loaded all orders. **Now** it loads 50.\n\nوالسبب بـ because أو so that:\n- Load 50 orders at a time **so that** the page opens faster.', 'Two sentences explain most changes:\n- **Before**, the form accepted an empty name. **Now** it shows a message.\n- **Previously**, the page loaded all orders. **Now** it loads 50.\n\nGive the reason with because or so that:\n- Load 50 orders at a time **so that** the page opens faster.'),
      'Send the invoice only once\n\nBefore, the invoice was sent twice when the user clicked Send two times. Now the button is turned off after the first click.',
      B('الماضي لما كان يحدث (accepted)، والحاضر لما يحدث الآن (shows).', 'Use the past for what happened before (accepted), and the present for now (shows).'))
  ],
  practice: [
    P('أصلح السطر الأول: added dark mode. / Fixes bug / I have updated the prices page. / changes', 'Correct these first lines: added dark mode. / Fixes bug / I have updated the prices page. / changes',
      'مثل: Add dark mode / Fix the wrong total in the invoice / Update the prices page / Rename two buttons on the home page', 'Like: Add dark mode / Fix the wrong total in the invoice / Update the prices page / Rename two buttons on the home page'),
    P('أيّ نوع في Conventional Commits؟ زر تصدير جديد / تصحيح README / المجموع كان خطأ / ترتيب ملف طويل / اختبار للبحث', 'Which type in Conventional Commits? A new export button / a correction in the README / the total was wrong / cleaning a long file / a test for the search',
      'feat / docs / fix / refactor / test', 'feat / docs / fix / refactor / test'),
    P('اكتب رسالة كاملة (سطر أول، وسطر فارغ، وجملتان) لهذا التغيير: كلمة المرور كانت تقبل 4 أحرف، والآن 12 على الأقل.', 'Write a full message (first line, empty line, two sentences) for this change: a password could have 4 characters, and now it needs 12 or more.',
      'مثل:\nRequire 12 characters in passwords\n\nBefore, a password with 4 characters was accepted. Now the form shows a message if the password is too short.', 'Like:\nRequire 12 characters in passwords\n\nBefore, a password with 4 characters was accepted. Now the form shows a message if the password is too short.'),
    P('افتح تاريخ أي مشروع مشهور على GitHub (زر Commits)، واختر أوضح رسالتين وأسوأ رسالة. ما السبب؟', 'Open the history of a well-known project on GitHub (the Commits button). Choose the two clearest messages and the worst one. Why?',
      'الأوضح: فعل، ثم شيء محدد. والأسوأ كلمة عامة مثل update أو wip.', 'The clear ones have a verb and an exact thing. The worst one has a general word, like update or wip.'),
    P('عندك commit واحد فيه: ميزة بحث، وتصحيح كلمة، وحذف ملف قديم. ماذا تفعل؟ اكتب السطور الأولى.', 'One commit has a search feature, a corrected word and an old file that you deleted. What do you do? Write the first lines.',
      'أقسمه إلى ثلاثة: Add a search box / Fix a typo in the title / Remove the old report file', 'Make three commits: Add a search box / Fix a typo in the title / Remove the old report file'),
    P('قل بصوتك ثلاث جمل Before / Now عن تغييرات في حياتك أو عملك.', 'Say three Before / Now sentences about changes in your life or work.',
      'مثل: Before, I saved my files on one computer. Now I keep a copy in the cloud.', 'Like: Before, I saved my files on one computer. Now I keep a copy in the cloud.')
  ],
  code: [
    { u: B('رسالة كاملة', 'A full message'), p: '___ (verb) the ___\n\nBefore, ___.\nNow ___ so that ___.' },
    { u: 'Conventional Commits', p: 'feat(___): add ___\nfix(___): ___\ndocs: ___' }
  ],
  words: [
    W('imperative', 'صيغة الأمر', 'the command form of a verb, like Add or Fix', 'Write the first line in the imperative.'),
    W('revert', 'يلغي تغييراً سابقاً', 'to cancel an earlier change', 'We reverted the commit after the crash.'),
    W('squash', 'يجمع عدة commits في واحد', 'to put many commits into one', 'Squash the three small commits.'),
    W('rebase', 'ينقل عمله فوق آخر نسخة', 'to move your commits on top of the newest version', 'Rebase your branch onto main.'),
    W('history', 'تاريخ التغييرات', 'all the commits of a project in order', 'The history shows who changed this line.'),
    W('scope', 'الجزء الذي يخصه التغيير؛ نطاق', 'the part that a change is about', 'The scope of this fix is the login page.'),
    W('previously', 'سابقاً', 'before now', 'Previously, the page had no search.'),
    W('up to date', 'محدّث إلى آخر نسخة', 'with all the newest changes', 'My branch is up to date with main.')
  ],
  drills: [
    FIX('Added a search box to the orders page', ['Add a search box to the orders page'], [B('السطر الأول يبدأ بفعل الأمر، من دون ed.', 'The first line starts with the command form, with no ed.')]),
    FIX('Before, the form accept an empty name.', ['Before, the form accepted an empty name.'], [B('ما كان يحدث من قبل يحتاج إلى الماضي.', 'What happened before needs the past.')]),
    WRITE('اكتب السطر الأول بأسلوب Conventional Commits، بلا scope: إصلاح المجموع الخاطئ (the wrong total).', 'Write a first line in Conventional Commits, with no scope. The change corrects the wrong total. Use the words the wrong total.', ['fix: correct the wrong total', 'fix: fix the wrong total', 'fix: the wrong total'],
      [B('النوع، ثم نقطتان ومسافة، ثم فعل، ثم الشيء.', 'The type, a colon and a space, a verb, and then the thing.')]),
    SAY('Before, the invoice was sent twice.'),
    FREE('اكتب رسالة commit كاملة: سطر أول يبدأ بـ Add أو Fix أو Remove أو Update بلا نقطة، ثم سطر فارغ، ثم جملة بـ Before وجملة بـ Now.', 'Write a full commit message: a first line that starts with Add, Fix, Remove or Update and has no full stop, an empty line, and then one sentence with Before and one with Now.',
      'Fix the total for orders with a discount\n\nBefore, the discount was counted twice. Now it is counted once.',
      [RU('^(Add|Fix|Remove|Update) [^\\n]{5,70}[^\\n.]\\n', 'سطر أول يبدأ بفعل أمر، وبلا نقطة في آخره', 'a first line with a command verb and no full stop at the end', { cs: 1 }), RU('^[^\\n]+\\n[ \\t]*\\n\\S', 'سطر فارغ بعد السطر الأول', 'an empty line after the first line'), RU('\\bbefore, ', 'جملة تبدأ بـ `Before,`', 'a sentence that starts with `Before,`'), RU('\\bnow\\b', 'جملة فيها `Now`', 'a sentence with `Now`')],
      ['Fixed the total for orders with a discount\n\nBefore, the discount was counted twice. Now it is counted once.', 'Fix the total for orders with a discount.\n\nBefore, the discount was counted twice. Now it is counted once.', 'Fix the total for orders with a discount\nBefore, the discount was counted twice. Now it is counted once.'],
      [B('القالب الأول في قسم الكود هو الرسالة كلها.', 'The first pattern in the code section is the full message.')])
  ],
  read: [
    R('How to Write a Git Commit Message', 'https://cbea.ms/git-commit/', 'المقال الأشهر في الموضوع. اقرأ القواعد السبع وأمثلتها فقط.', 'The best-known article about this. Read only the seven rules and their examples.'),
    R('Conventional Commits', 'https://www.conventionalcommits.org/en/v1.0.0/', 'اقرأ Summary و Examples، ثم قل: ما الفرق بين feat و fix؟', 'Read Summary and Examples. Then say the difference between feat and fix.'),
    R('Git — git commit', 'https://git-scm.com/docs/git-commit', 'ابحث في الصفحة عن DISCUSSION. ماذا تقول عن السطر الأول؟', 'Look for DISCUSSION on the page. What does it say about the first line?')
  ],
  challenge: B('راجع آخر عشر رسائل commit كتبتها، أو عشر رسائل في مشروع مفتوح، وأعد كتابة أضعف ثلاث على ورق. لا تغيّر التاريخ نفسه.', 'Look at the last ten commit messages that you wrote, or ten in an open project. Write the three weakest again on paper. Do not change the history itself.'),
  quiz: [
    Q(B('أفضل سطر أول:', 'The best first line is:'), ['Add an export button to the reports page', 'Added export button.', 'export', 'I have added a new button for you'], B('فعل أمر، ثم شيء محدد، من دون نقطة في الآخر.', 'A command verb and an exact thing, with no full stop at the end.')),
    Q(B('ماذا نكتب بعد السطر الفارغ؟', 'What do we write after the empty line?'), [B('لماذا تغيّر، وما كان يحدث', 'why it changed, and what happened before'), B('شرح كل سطر من الكود الجديد بالتفصيل', 'every line of the new code in detail'), B('أسماء كل الملفات', 'the names of all the files'), B('تاريخ اليوم والساعة', 'the date and time')], B('الكود يقول كيف، و Git يحفظ الملفات والوقت. السبب عندك وحدك.', 'The code shows how, and Git saves the files and the time. Only you know the reason.')),
    Q(B('تعديل في README فقط. ما النوع؟', 'You changed only the README. Which type is it?'), ['docs', 'feat', 'fix', 'test'], B('README من التوثيق، فالنوع docs حسب Conventional Commits.', 'The README is documentation, so the type is docs.')),
    Q(B('`feat!: remove version 1 of the API`. ماذا تعني علامة ! هنا؟', '`feat!: remove version 1 of the API`. What does the ! mean here?'), [B('تغيير يكسر عمل من يستخدم القديم', 'it breaks things for people who use the old version'), B('ميزة رائعة يفخر بها الفريق كله', 'it is a great feature and the team is proud'), B('التغيير عاجل', 'the change is urgent'), B('خطأ في الكتابة', 'it is a typo')], B('هي علامة breaking change: راجع كودك قبل الترقية.', 'It is the mark of a breaking change: check your code before you upgrade.')),
    Q(B('commit سبّب عطلاً، وتريد إلغاءه. الفعل:', 'A commit caused a problem, and you want to cancel it. The verb is:'), ['revert', 'rename', 'refactor', 'clone'], B('revert يضيف commit جديداً يلغي تأثير القديم، والتاريخ يبقى.', 'revert adds a new commit that cancels the old one, and the history stays.')),
    Q(B('Previously, the page ___ all the orders. Now it shows 50.', 'Previously, the page ___ all the orders. Now it shows 50.'), ['showed', 'shows', 'show', 'is showing'], B('Previously تعني من قبل، فنستخدم الماضي: showed.', 'Previously means before now, so we use the past: showed.')),
    T(B('حوّل إلى سطر commit صحيح بكلمة واحدة: Removed the old page → ___ the old page', 'Change one word for a correct commit line: Removed the old page → ___ the old page'), ['Remove'], B('صيغة الأمر هي الفعل كما هو من دون ed: Remove.', 'The command form is the plain verb with no ed: Remove.')),
    T(B('أكمل النوع: ___: add a dark mode (ميزة جديدة)', 'Complete the type: ___: add a dark mode (a new feature)'), ['feat'], B('الميزة الجديدة نوعها feat، وهي اختصار feature.', 'A new feature has the type feat, which is short for feature.')),
    O(B('رتّب رسالة الـ commit:', 'Put the commit message in order:'), ['Limit photo size to 5 MB', '(an empty line)', 'Before, big photos made the page slow.', 'Now the form shows a message.'], B('السطر الأول، ثم سطر فارغ، ثم ما كان، ثم ما صار.', 'The first line, the empty line, what happened before, and then now.'))
  ]
};
